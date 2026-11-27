// Thiên Kiếp Lục — src/game/windows/WelfareAndGiftcodeWindow.js
import { $ as e, U as t } from "../core/client.js";
import { S as n, _ as r, v as i } from "../core/i18nTranslator.js";
import { d as a } from "../core/windowManagerStore.js";
import { a as o } from "../core/indexClient.js";
import { Go as s, qo as c } from "../network/net.js";
import { h as l } from "../hud/PartyAndTargetFramesHud.js";
import { Q as u, r as d } from "../ui/canvasFlexLayoutNode.js";
import { I as f } from "../ui/layout.js";
import { r as p } from "../ui/scroll.js";
import { t as m } from "../ui/canvasButtonsAndInputs.js";
import { Dt as h, Mt as g, Rt as _, kt as v } from "../ui/window.js";
import { a as y } from "../data/itemsAndEquipmentCatalog.js";
import { r as b } from "../core/nav.js";
import { a as x, n as ee, s as S } from "../ui/claim.js";
import { d as C, i as w, u as T } from "../shared/liveops.js";
import { t as E } from "./CharacterEquipmentWindow.js";
import { a as D, c as O, i as k, o as A, r as te, s as j, t as M } from "../shared/tabs.v2.js";
function N() {
  return e({ tab: `sign`, code: ``, recall: `half`, loginSel: {}, onlineSel: -1, onlineClaimed: -1 });
}
var P = { id: `welfare`, title: () => r(`ui.win.welfare`), icon: `present`, width: 920, get tall() {
  return i.dev === `tablet`;
}, get maxHeight() {
  return i.dev === `tablet` ? 760 : void 0;
}, make: F };
function F(e2) {
  let P2 = e2.root, F2 = N(), I = C(), L = new l(), R = new l(), z = new l(), B = new y(), V = [], H = null;
  e2.onDispose(() => {
    for (let e3 of V) e3();
    L.done(), R.done(), z.done(), B.done();
  });
  let U = e2.body.content.add(new E(P2, { dir: I ? `col` : `row`, align: `stretch`, gap: I ? 8 : 14, grow: 1 }, (t2) => I ? Math.min(e2.bodyMax(), t2 + K.content.mh) : e2.bodyMax(), true)), W = null, G = ``, K = U.add(new p(P2, { grow: 1, shrink: 1, ...I ? { h: 0 } : { w: 0 } }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: [0, 6, 0, 0] } })), q = K.content, J = { w: e2, r: P2, ui: F2, claiming: L, recalling: R, coding: z, buyer: B, claim: (e3) => S(L, e3), sec: () => o.sec, can: (e3) => ee(e3, o.sec), pending: () => s(`welfare`), paneW: () => e2.inner() - 6 - (I || !W ? 0 : (W.measure(), W.mw + 14)), paneH: () => e2.bodyMax() - (I && W ? (W.measure(), W.mh + (U.lay.gap ?? 0)) : 0), bind: (t2) => {
    let n2 = () => {
      try {
        t2();
      } catch (t3) {
        e2.crash(t3);
      }
    };
    H ? v(H, n2) : V.push(f(n2));
  }, goals: /* @__PURE__ */ new Map() }, Y = e2.foot;
  Y.lay.gap = 10;
  let X = Y.add(new _(P2, {}, { glyph: `ngoc-khoa`, label: r(`ui.money.khoa`), amount: 0, flat: true })), Z = Y.add(new m(P2, {}, { size: i.row, variant: `line`, icon: `treasure-pavilion`, text: r(`ui.win.treasure`) }, () => a(`treasure`, true))), ne = Y.add(new w(P2, { grow: 1, ...i.narrow ? { justify: `end` } : {} }, { n: () => J.pending().length, win: `welfare`, label: !i.narrow, busy: () => L.at(`all`), blocked: () => !!x() || L.on && !L.at(`all`), reason: () => x() ?? (L.on ? r(`ui.kit.loading`) : void 0), onclaim: () => {
    S(L, J.pending(), `all`);
  } }));
  e2.watch(() => {
    let e3 = c.wallet.khoa;
    X.set({ label: r(`ui.money.khoa`), amount: e3, dim: !e3 }), Z.set({ text: r(`ui.win.treasure`) }), ne.shown = J.pending().length >= 2 || L.at(`all`);
  });
  let Q = -1;
  e2.watch(() => {
    let e3 = c.welfareTab;
    e3 && t(() => {
      F2.tab = e3, c.welfareTab = ``, Q = c.welfareGift, c.welfareGift = -1;
    });
  }), e2.watch(() => {
    let e3 = o.sec;
    (F2.tab === `recall` && !A(e3).length || F2.tab === `back` && !D(e3)) && t(() => {
      F2.tab = `sign`;
    });
  });
  let $ = ``;
  e2.watch(() => {
    let e3 = o.sec, r2 = O(e3), i2 = `${n.locale}|${r2.map((e4) => e4[0]).join()}`, a2 = F2.tab, s2 = J.pending(), c2 = `${a2}|${r2.map((t2) => +j(t2[0], s2, e3)).join(``)}`;
    (i2 !== G || c2 !== $) && ($ = c2, t(() => {
      if (i2 !== G) {
        let e4 = K.pos;
        G = i2, W && U.remove(W), W = new b(P2, {}, { items: r2, value: a2, row: I, fill: !I, fade: u.sky100, dot: (e5) => j(e5, J.pending(), o.sec) }, (e5) => {
          F2.tab = e5;
        }), U.add(W), U.kids.splice(U.kids.indexOf(W), 1), U.kids.unshift(W), K.restore(e4);
      }
      W.value = a2, W.refresh();
    }));
  }), g(q, () => F2.tab, (t2, r2) => {
    let i2 = M[r2], a2 = false;
    h(t2, () => `${i2.key(J)}#${r2 === `code` || r2 === `wheel` ? `` : n.locale}`, () => {
      let e3 = K.pos;
      if (a2 || J.goals.clear(), r2 === `level` && Q >= 0) {
        let e4 = T(J.goals, `level`);
        e4.pick = Q, e4.x = null, Q = -1;
      }
      let n2 = t2.add(new d(P2, { dir: `col`, align: `stretch`, gap: q.lay.gap, grow: 1 }));
      H = n2;
      try {
        i2.build(J, n2);
      } finally {
        H = null;
      }
      let o2 = n2.kids[0];
      if (o2 instanceof te && K.pin(o2), k.has(r2) && n2.kids.length > 1) {
        let e4 = n2.add(new d(P2, { grow: 1 }));
        n2.kids.splice(n2.kids.indexOf(e4), 1), n2.kids.splice(n2.kids.length - 1, 0, e4), n2.add(new d(P2, { grow: 1 }));
      }
      a2 && K.restore(e3), a2 = true;
    }, (t3) => e2.crash(t3));
  }, { sc: K, fail: (t2) => e2.crash(t2), relabel: true });
}
export { P as win };
