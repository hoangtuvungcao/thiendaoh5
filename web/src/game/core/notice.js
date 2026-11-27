// Thiên Kiếp Lục — src/game/core/notice.js
import { r as e } from "./rolldownRuntime.js";
import { n as t, o as n } from "../data/artIndex.js";
import { _ as r, v as i } from "./i18nTranslator.js";
import { _i as a, vi as o } from "../network/net.js";
import { n as s, t as c } from "../engine/motion.js";
import { C as l } from "../ui/copy.js";
import "./assets.js";
import { t as u } from "../engine/phaser.js";
import { Q as d, i as f, n as p, r as m, tt as h } from "../ui/canvasFlexLayoutNode.js";
import { r as g } from "../ui/parts.js";
import { v as _ } from "../ui/layout.js";
import { M as v, S as y, y as b } from "../ui/pop.js";
import { r as x } from "../ui/scroll.js";
import { M as S, _ as C, m as w, t as T, y as E } from "../ui/canvasButtonsAndInputs.js";
import { Ht as D, Q as O, at as k, l as A, zt as j } from "../ui/window.js";
import { fi as M, gi as N } from "../data/itemsAndEquipmentCatalog.js";
import { a as P, i as F } from "../data/reward.js";
import { t as I } from "../ui/modal.js";
import { r as L } from "./nav.js";
var R = e(u(), 1), z = { event: `paper-lantern`, update: `scroll-quill`, notice: `gong` }, B = { event: `accent`, update: `success`, notice: `warn` };
function V(e2) {
  let t2 = [];
  for (let n2 of e2.split(`
`)) {
    let e3 = n2.trim();
    if (!e3) continue;
    let r2 = /^[-•]\s+(.*)$/.exec(e3)?.[1], i2 = t2.at(-1);
    r2 === void 0 ? t2.push({ p: e3 }) : i2 && `ul` in i2 ? i2.ul.push(r2) : t2.push({ ul: [r2] });
  }
  return t2;
}
function H(e2, t2) {
  let r2 = e2.banner && n(e2.banner) ? e2.banner : ``, i2 = r2.startsWith(`art/win-`);
  return { art: r2, strip: i2, side: t2 && !!r2 && !i2, h: i2 ? t2 ? 60 : 100 : 220 };
}
var U = 560, W = (e2) => e2 <= U || i.narrow && !i.short, G = () => i.short ? 196 : 230, K = () => i.short || i.narrow ? 12 : 20, q = class extends b {
  constructor(e2, n2, r2, i2, a2) {
    super(e2, n2, t(r2), { focus: i2, overlay: a2 ? (e3, t2, n3) => {
      e3.globalCompositeOperation = `destination-in`;
      for (let r3 of [e3.createLinearGradient(0, 0, t2, 0), e3.createLinearGradient(0, 0, 0, n3)]) r3.addColorStop(0, `#000`), r3.addColorStop(0.86, `#000`), r3.addColorStop(1, `rgba(0,0,0,0)`), e3.fillStyle = r3, e3.fillRect(0, 0, t2, n3);
      e3.globalCompositeOperation = `source-over`;
    } : void 0 });
  }
}, J = () => {
}, Y = class extends m {
  pv;
  line;
  constructor(e2, t2, n2) {
    super(e2, { dir: `row`, align: `center` }), this.pv = this.add(new D(e2, {}, { amount: t2, cur: n2, size: `sm` })), this.pv.kids[1].style({ color: h.sub }), this.line = this.add(new f(e2, { abs: { x: 0, y: 0 }, h: 1 }, `notice-s`, { r: 0, fill: d.ink500 }));
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.pv.kids[1];
    this.line.lay.abs = { x: i2.x, y: Math.round(this.pv.y + i2.y + i2.h * 0.55) }, this.line.lay.w = i2.w, this.line.measure(), this.line.arrange(i2.x, Math.round(this.pv.y + i2.y + i2.h * 0.55), i2.w, 1);
  }
}, X = class extends m {
  n;
  side;
  pad;
  keyArt;
  art = null;
  head;
  title;
  meta1;
  meta2;
  span1 = null;
  span2 = null;
  left;
  leftL;
  paras = [];
  deal = null;
  ww = -1;
  fillH = 0;
  rewards = null;
  timer;
  constructor(e2, t2, n2, a2 = {}) {
    let s2 = H(n2, i.short), c2 = s2.side ? 6 : 10, l2 = a2.pad ?? 0;
    super(e2, { dir: `col`, align: `stretch`, gap: c2, ...t2 }), this.n = n2, this.side = s2.side, this.pad = l2, this.keyArt = !!s2.art && !s2.strip;
    let u2 = this.add(new m(e2, s2.side ? { dir: `row`, align: `start`, gap: 14, pad: [0, l2, 0, 0] } : { dir: `col`, align: `stretch`, gap: c2 }));
    s2.art && (this.art = u2.add(new q(e2, { h: s2.h }, s2.art, s2.strip ? [0.5, 0.4] : [0.5, 0.5], s2.side))), this.head = u2.add(new m(e2, { dir: `col`, align: `stretch`, gap: s2.side ? 8 : c2, grow: s2.side ? 1 : void 0, shrink: 1, pad: s2.side ? [l2 && 8, 0, l2, 0] : [s2.art ? 0 : l2, l2, l2, l2] }));
    let d2 = this.head.add(new m(e2, { dir: `col`, align: `stretch`, gap: 4 }));
    this.title = d2.add(new v(e2, {}, { px: i.narrow || i.short ? e2.fs(`xl`) : Math.max(e2.fs(`xl`), k(e2, 30)), weight: 800, color: h.title }, 1.3, 0, n2.title)), this.meta1 = d2.add(new m(e2, { dir: `row`, align: `center`, gap: 12 })), this.meta1.add(new C(e2, {}, { text: r(`ui.notice.kind.${n2.kind}`), tone: B[n2.kind], soft: true })), this.left = this.meta1.add(new m(e2, { dir: `row`, align: `center`, gap: 4 }));
    let f2 = !i.narrow && !i.short;
    this.left.add(new g(e2, f2 ? 24 : _(15), `hourglass`)), this.leftL = this.left.add(new v(e2, {}, { px: f2 ? k(e2, 19) : e2.fs(`sm`), weight: 700, color: h.sub })), this.meta2 = d2.add(new m(e2, { dir: `row`, align: `center` }));
    let b2 = o(n2);
    b2 && (this.span1 = this.meta1.add(new v(e2, {}, { px: f2 ? k(e2, 18) : e2.fs(`xs`), weight: 600, color: h.sub }, 1.45, 0, b2)), this.span2 = this.meta2.add(new v(e2, {}, { px: f2 ? k(e2, 18) : e2.fs(`xs`), weight: 600, color: h.sub }, 1.45, 0, b2))), this.meta2.shown = false;
    let x2 = this.head;
    if (n2.rewards) {
      let t3 = Z(x2, r(`ui.notice.rewards`));
      this.rewards = t3.body.add(new A(e2, {}, { gap: 8 }));
      let a3 = new F(e2, {}, n2.rewards, i.short ? 36 : i.narrow ? 48 : 56), o2 = [...a3.cells];
      for (let e3 of o2) a3.detach(e3), this.rewards.add(e3);
      a3.destroy(), P(o2, 1.5);
    }
    let S2 = V(n2.body);
    if (S2.length) {
      let t3 = x2.add(new m(e2, { dir: `col`, align: `stretch`, gap: 8 })), n3 = i.narrow || i.short ? e2.fs(`sm`) : Math.max(e2.fs(`sm`), k(e2, 19)), r2 = (t4, r3, i2) => {
        let a3 = t4.add(new N(e2, { shrink: 1 }, { px: n3, weight: 500, color: h.body }, r3, 1.55));
        this.paras.push({ l: a3, indent: i2 });
      };
      for (let n4 of S2) {
        if (`p` in n4) {
          r2(t3, n4.p, 0);
          continue;
        }
        let i2 = t3.add(new m(e2, { dir: `col`, align: `stretch`, gap: 4 }));
        for (let t4 of n4.ul) {
          let n5 = i2.add(new m(e2, { dir: `row`, align: `start` }));
          n5.add(new m(e2, { w: 20, pad: [0, 0, 0, 7] })).add(new v(e2, {}, { px: e2.fs(`sm`), weight: 500, color: h.body }, 1.55, 0, `•`)), r2(n5, t4, 20);
        }
      }
    }
    if (n2.deal && a2.ondeal) {
      let t3 = n2.deal, o2 = a2.ondeal, s3 = Z(x2, r(`ui.notice.deal`)).body.add(new m(e2, { dir: `col`, align: `stretch`, gap: 6, pad: [10, 12] })), c3 = s3.add(new y(e2, { abs: { x: 0, y: 0 } }, J)), l3 = s3.add(new m(e2, { dir: `row`, align: `center`, gap: 12 }));
      l3.add(new j(e2, t3.icon, i.short ? 36 : 46));
      let u3 = l3.add(new m(e2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
      u3.add(new p(e2, {}, { px: e2.fs(`sm`), weight: 700, color: h.title }, t3.name)), t3.pass && u3.add(new v(e2, {}, { px: e2.fs(`xs`), weight: 500, color: h.body }, 1.45, 0, r(`ui.notice.dealPass`)));
      let d3 = u3.add(new m(e2, { dir: `row`, align: `center`, gap: 8 }));
      t3.was && d3.add(new Y(e2, t3.was, t3.pay)), d3.add(new D(e2, {}, { amount: t3.price, cur: t3.pay }));
      let f3 = l3.add(new m(e2, { dir: `row`, shrink: 0 }));
      f3.add(new F(e2, {}, t3.give, 32));
      let g2 = l3.add(new T(e2, {}, { size: i.row, variant: `soft`, text: r(`ui.notice.dealGo`) }, () => o2(t3))), _2 = s3.add(new m(e2, { dir: `row` }));
      _2.shown = false, this.deal = { box: s3, bg: c3, give: f3, giveRow: _2, top: l3, dtx: u3, go: g2 };
    }
    this.tickLeft(), this.timer = this.scene.time.addEvent({ delay: 3e4, loop: true, callback: () => this.tickLeft() }), this.c.once(R.GameObjects.Events.DESTROY, () => this.timer.remove());
  }
  tickLeft() {
    let e2 = this.n.ends ? this.n.ends - Date.now() : 0;
    this.left.shown = e2 > 0, e2 > 0 && (this.leftL.text = r(`ui.notice.left`, { span: l(e2) }), this.leftL.style({ color: e2 <= 1728e5 ? h.warn : h.sub }));
  }
  fit(e2) {
    if (e2 = Math.round(e2), e2 === this.ww) return;
    this.ww = e2;
    let t2 = this.side ? Math.round(e2 * (i.short ? 0.38 : 0.44)) : e2, n2 = this.side ? e2 - t2 - 14 - this.pad : e2 - this.pad * 2;
    this.rewards && (this.rewards.lay.w = n2), this.art && (this.art.lay.w = this.side ? t2 : void 0, this.side ? this.art.lay.h = Math.max(Math.round(t2 * 0.75), this.fillH) : this.keyArt && this.pad && (this.art.lay.h = Math.round(e2 / (e2 <= U ? 2.35 : 2.95)))), E(this.title, n2);
    for (let e3 of this.paras) e3.l.wrapTo(n2 - e3.indent);
    if (this.span1 && this.span2) {
      this.span1.shown = true, this.meta1.measure();
      let e3 = this.meta1.mw > n2 + 0.5;
      this.span1.shown = !e3, this.meta2.shown = e3;
    }
    this.meta1.lay.dir = `row`, this.meta1.measure();
    let r2 = this.meta1.mw > n2 + 0.5;
    this.meta1.lay.dir = r2 ? `col` : `row`, this.meta1.lay.align = r2 ? `start` : `center`, this.leftL.setWrap(Math.max(60, n2 - _(15) - 4));
    let a2 = this.deal;
    if (a2) {
      let e3 = n2 <= U;
      if (e3 !== !a2.give.kids.length) {
        let t3 = e3 ? a2.give : a2.giveRow, n3 = e3 ? a2.giveRow : a2.give, r3 = t3.kids[0];
        t3.kids.splice(t3.kids.indexOf(r3), 1), t3.c.remove(r3.c, false), r3.parent = null, n3.add(r3);
      }
      a2.giveRow.shown = e3 && !i.short, a2.give.shown = !e3;
    }
    this.root.dirty();
  }
  fill(e2) {
    e2 = Math.round(e2), this.side && this.art && e2 !== this.fillH && (this.fillH = e2, this.ww = -1, this.root.dirty());
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2);
    let i2 = this.deal;
    i2 && (i2.bg.lay.w = i2.box.w, i2.bg.lay.h = i2.box.h, i2.bg.measure(), i2.bg.arrange(0, 0, i2.box.w, i2.box.h));
  }
};
function Z(e2, t2) {
  let n2 = e2.add(new m(e2.root, { dir: `col`, align: `stretch`, gap: 8 }));
  return O(n2, t2), { body: n2.add(new m(e2.root, { dir: `col`, align: `stretch`, gap: 6 })) };
}
function Q(e2, t2) {
  for (let n2 of e2.kids) {
    let e3 = n2.kids.find((e4) => e4 instanceof M), r2 = n2.lay.pad;
    if (!e3 || !Array.isArray(r2) || r2.length !== 4) continue;
    let i2 = e3.fontCtx(), a2 = (t3) => i2.measureText(t3).width / e3.k, o2 = e3.text.split(` `);
    if (o2.length < 2 || a2(e3.text) <= t2 - r2[1] - r2[3]) continue;
    let s2 = (e4) => Math.abs(a2(o2.slice(0, e4).join(` `)) - a2(o2.slice(e4).join(` `))), c2 = 1;
    for (let e4 = 2; e4 < o2.length; e4++) s2(e4) < s2(c2) && (c2 = e4);
    e3.text = `${o2.slice(0, c2).join(` `)}
${o2.slice(c2).join(` `)}`;
  }
}
var $ = class extends m {
  fn;
  constructor(e2, t2, n2) {
    super(e2, t2), this.fn = n2;
  }
  intrinsic() {
    return this.fn(), super.intrinsic();
  }
}, ee = class extends $ {
  o;
  narrow = false;
  nav = null;
  tabs = null;
  page = null;
  pageId = ``;
  key = ``;
  constructor(e2, t2, n2) {
    super(e2, { align: `start`, ...t2 }, () => this.fitAll()), this.o = n2, this.build();
  }
  set(e2, t2) {
    this.o.list = e2, this.o.value = t2, `${this.narrow}|${e2.map((e3) => `${e3.id}:${e3.title}:${e3.icon ?? e3.kind}`).join(`|`)}` === this.key ? this.select() : this.build();
  }
  cur() {
    return this.o.list.find((e2) => e2.id === this.o.value) ?? this.o.list[0];
  }
  build() {
    let e2 = this.root, t2 = this.o, n2 = t2.list;
    if (this.narrow = W(t2.width()), this.key = `${this.narrow}|${n2.map((e3) => `${e3.id}:${e3.title}:${e3.icon ?? e3.kind}`).join(`|`)}`, this.clear(), this.tabs = null, this.nav = null, this.page = null, this.pageId = ``, this.lay.dir = this.narrow ? `col` : `row`, this.lay.gap = this.narrow ? 8 : 0, this.lay.align = this.narrow ? `stretch` : `start`, n2.length > 1) {
      let r2 = (e3) => {
        e3 !== this.o.value && (this.o.value = e3, this.select(), t2.onPick?.(e3));
      }, i2 = n2.map((e3) => [e3.id, e3.title, e3.icon ?? z[e3.kind]]), a2 = this.cur()?.id ?? ``, o2 = K();
      if (this.narrow) this.tabs = this.add(new m(e2, { dir: `col`, align: `stretch`, pad: [8, o2, 0, o2] })).add(new L(e2, {}, { items: i2, value: a2, row: true }, r2));
      else {
        let n3 = this.nav = this.add(new x(e2, { w: G() + o2, shrink: 0 }, { content: { dir: `col`, align: `stretch`, pad: [o2, 10, o2, o2] }, max: t2.navMax }));
        this.tabs = n3.content.add(new L(e2, {}, { items: i2, value: a2, wrap: true }, r2)), Q(this.tabs, G() - 10), t2.pin?.(n3);
      }
    }
    this.select();
  }
  select() {
    let e2 = this.cur();
    if (this.tabs && e2 && (this.tabs.value = e2.id), !e2 || e2.id === this.pageId) return;
    this.pageId = e2.id, this.page && this.remove(this.page);
    let t2 = this.page = this.add(new X(this.root, { grow: this.narrow ? void 0 : 1, shrink: 1 }, e2, { ondeal: this.o.ondeal, pad: K() }));
    this.narrow || (t2.lay.w = this.pageW()), t2.fit(this.pageW()), s() || (t2.c.setAlpha(0), this.scene.tweens.add({ targets: t2.c, alpha: 1, duration: c.pop }));
  }
  pageW() {
    let e2 = this.o.width();
    return this.narrow || !this.nav ? e2 : e2 - G() - K();
  }
  fitAll() {
    if (W(this.o.width()) !== this.narrow) {
      this.build();
      return;
    }
    this.page && (this.narrow || (this.page.lay.w = this.pageW()), this.page.fit(this.pageW()));
  }
  arrange(e2, t2, n2, r2) {
    super.arrange(e2, t2, n2, r2), this.nav && this.page && this.page.fill(Math.min(this.nav.h, this.o.navMax?.() ?? this.nav.h));
  }
};
function te(e2, t2) {
  let n2 = i.short, o2 = n2 || i.narrow, s2 = i.narrow && !n2, c2 = null, l2 = new I(e2, { title: r(`ui.notice.title`), icon: `scroll-unfurled`, hub: true, onClose: t2.onClose, screen: t2.screen, depth: t2.depth, size: (e3, t3) => {
    let n3 = Math.min(960, e3);
    return s2 && c2 && (c2.lay.w = Math.round(n3 * 0.57)), { w: n3, maxH: Math.min(t3 > e3 ? 780 : 680, t3 * 0.86) };
  }, pad: 0, footPad: o2 ? [4, 12, 10, 12] : [6, 20, 16, 20] }), u2 = l2.root, d2 = l2.body.content, f2 = () => l2.body.hintW ?? (l2.panel.lay.w ?? 960) - 2;
  s2 && (l2.foot.lay.justify = `center`), c2 = l2.foot.add(new T(u2, {}, { size: `lg`, variant: `gold`, text: ` `, ...o2 ? { dims: { h: S(u2, n2 ? 32 : 36, 44), minW: 150 } } : { dims: { h: 50, minW: 200, pad: [0, 24] }, px: k(u2, 21) } })), l2.fit();
  let p2 = null, h2 = null;
  return { root: u2, box: l2, sync(e3) {
    if (l2.show(e3), !e3) return;
    let n3 = t2.list()?.map(a) ?? null, r2 = t2.value();
    n3 ? (h2 &&= (d2.remove(h2), null), p2 ? p2.set(n3, r2) : p2 = d2.add(new ee(u2, {}, { list: n3, value: r2, width: f2, ondeal: t2.ondeal, onPick: (e4) => {
      t2.onPick(e4), l2.body.toStart();
    }, pin: (e4) => l2.body.pin(e4), navMax: () => l2.bodyMax() }))) : (p2 &&= (d2.remove(p2), null), h2 || (h2 = d2.add(new m(u2, { dir: `col`, align: `stretch`, pad: K() }))).add(new w(u2, {}, { rows: 4 })));
    let i2 = n3?.find((e4) => e4.id === r2) ?? n3?.[0], o3 = t2.go?.(i2) ?? null;
    l2.foot.shown = !!o3, o3 && c2.set({ text: o3.text, icon: o3.icon ?? `` }).press(o3.run);
  }, update: () => l2.update(), destroy: () => l2.destroy() };
}
export { te as t };
