// Thiên Kiếp Lục — src/game/hud/MainActionMenuBarHud.js
import { bindAutoGestures as localAutoGestures } from "../plugins/autoGestures.js";
import { U as e } from "../core/client.js";
import { u as t } from "../core/toastNoticeStore.js";
import { b as n } from "../data/contentRef.js";
import { S as r, _ as i, v as a, y as o } from "../core/i18nTranslator.js";
import { r as s } from "../core/gameSessionStore.js";
import { i as c } from "../core/phaserSceneBridge.js";
import { i as l, n as u } from "../core/store.js";
import { a as d } from "../screens/LoginAndServerGateScreen.js";
import { n as f, t as p } from "../core/pwa.js";
import { d as m, f as h } from "../core/windowManagerStore.js";
import "../data/shared.js";
import { a as g } from "../core/indexClient.js";
import { Dt as _, Ot as v, Sn as y, Xt as ee, Yt as te, _n as b, bn as ne, cn as re, fn as ie, gn as x, go as S, hn as ae, in as oe, mn as se, nn as ce, o as le, pn as ue, rn as de, tn as C, un as w, vn as fe, yn as pe, yo as me } from "../network/net.js";
import { $ as he, Q as T, i as ge, n as E, r as D, z as _e } from "../ui/canvasFlexLayoutNode.js";
import { t as ve } from "../ui/parts.js";
import { I as ye, M as be, _ as O, a as xe, h as Se, i as Ce, n as we, o as Te, r as k, s as Ee, w as A, x as De, y as j } from "../ui/layout.js";
import { I as Oe, M as MenuLabel, _ as ke, c as Ae, i as M, j as je } from "../ui/pop.js";
import { M as N } from "../ui/canvasButtonsAndInputs.js";
import { r as MenuScroll } from "../ui/scroll.js";
import { F as Me, z as Ne } from "../ui/window.js";
import { d as Pe, l as Fe, u as Ie } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as P } from "../core/coach.js";
import { i as Le, n as Re, r as ze, t as Be, a as HasDiscord } from "../core/community.js";
import { n as Ve, r as He, t as Ue } from "../core/gem.js";
var We = 20, Ge = [`gamotaLink`, `soDuyen`, `market`, `welfare`, `topup`, `activity`, `race`, `inventory`, `treasure`], Ke = [`market`, `activity`, `welfare`, `inventory`, `race`, `treasure`, `soDuyen`, `gamotaLink`, `topup`], qe = (e2, t2) => {
  let n2 = (180 + (e2 + 1) * 90 / (t2 + 1)) * Math.PI / 180;
  return [49 - 182 * Math.cos(n2), 49 - 182 * Math.sin(n2)];
};
const menuTouchSize = (root, size) => a.touch ? Math.max(size, 44 * _e() / root.k) : size;
function compactLandscapeActions(root) {
  const unit = _e() / root.k, height = root.scene.scale.height / _e();
  if (!a.touch || !a.short || height > 360.5) return null;
  const ui = O(), cellW = 64 * unit, gap = 8 * unit, w = 2 * cellW + gap;
  return { w, cellW, gap, x: Math.max(ui.edge, root.scene.scale.width / root.k - ui.edgeR - Math.max(ui.lootRight ?? 0, 200 * unit) - 12 * unit - w), bottom: root.scene.scale.height / root.k - ui.dockBottom - 56 * unit };
}
function mountCompactActions(root, host, actions, wrap, fit) {
  const frame = compactLandscapeActions(root);
  if (!frame) return false;
  for (const action of actions) host.detach(action);
  Object.assign(host.lay, { w: frame.w, h: void 0, dir: `row`, align: `start`, gap: frame.gap });
  const tile = (action) => {
    action.halo = false, action.tapMin = 44, action.tapRound = 44, action.tapFloor = true;
    const node = wrap(root, action);
    node.lay.w = frame.cellW, fit(node, frame.cellW);
    node.kids.at(-1)?.style({ color: `#ffffff`, halo: T.navy900, stroke: 3.5, shadowY: 1 });
    return node;
  };
  host.add(tile(actions[0]));
  const toggle = new Ue(root, 44 * _e() / root.k, ``).on(() => {
    w.selfOpen = !w.selfOpen, w.more = false, w.railOpen = false;
  }, () => [i(`ui.menu.more`), ``]);
  toggle.caption(i(`ui.menu.caption.more`), { floating: true });
  toggle.disc = true;
  toggle.state = { selected: w.selfOpen };
  toggle.add(new D(root, { abs: { x: 0, y: 0 }, w: toggle.size, h: toggle.size, dir: `row`, align: `center`, justify: `center` })).add(new E(root, {}, { px: root.fs(`xl`), weight: 800, color: T.navy900 }, w.selfOpen ? `×` : `⋯`));
  host.add(tile(toggle));
  if (w.selfOpen) {
    const items = actions.slice(1).map((action) => {
      const tap = action.tapFn;
      action.onTap(() => { tap?.(); w.selfOpen = false; });
      return wrap(root, action);
    });
    host.add(makeTouchMenuTray(root, items, { side: `above`, maxCols: 3, iconSize: actions[0].size, fit }));
  } else {
    // Detaching a Phaser container returns it to the scene display list. Keep
    // collapsed actions under the HUD so they stay hidden and are destroyed with it.
    const collapsed = host.add(new D(root, { abs: { x: 0, y: 0 } }));
    collapsed.shown = false;
    for (const action of actions.slice(1)) collapsed.add(action);
  }
  return true;
}
function landscapeTouchMenu(root, entries = []) {
  const ui = O(), unit = _e() / root.k;
  const left = ui.cornerL + ui.face + 8, right = root.scene.scale.width / root.k - ui.cornerR - Math.max(ui.minimapW, 104 * unit + 6) - 16;
  const iconSize = menuTouchSize(root, 52), toggleSize = menuTouchSize(root, 28), gap = 6 * unit;
  const count = Math.max(0, Math.min(4, Math.floor((right - left - toggleSize) / (iconSize + gap))));
  const priority = [`inventory`, `character`, `skills`, `activity`];
  const ordered = [...priority.map((id) => entries.find((entry) => entry[0] === id)).filter(Boolean), ...entries.filter((entry) => !priority.includes(entry[0]))];
  const visible = ordered.slice(0, count), ids = new Set(visible.map((entry) => entry[0]));
  return { left, right, iconSize, toggleSize, gap, visible, hidden: entries.filter((entry) => !ids.has(entry[0])) };
}
function menuTrayAnchor(node) {
  let x = 0, y = 0;
  for (let parent = node; parent; parent = parent.parent) x += parent.x, y += parent.y;
  return { x, y, w: node.w, h: node.h };
}
function menuTouchTrayFrame(root, anchor, { side = `below`, align = `end`, maxCols = 7, iconSize, itemHeight, count }) {
  const unit = _e() / root.k, ui = O(), gap = 6 * unit, pad = 8 * unit, gutter = 8 * unit;
  const left = ui.edge, top = ui.edgeTop, right = root.scene.scale.width / root.k - ui.edgeR, bottom = root.scene.scale.height / root.k - ui.dockBottom;
  const safeW = Math.max(0, right - left), safeH = Math.max(0, bottom - top), cellMin = Math.max(44 * unit, iconSize), preferred = Math.max(64 * unit, cellMin + 16 * unit);
  let maxW = side === `left` ? anchor.x - gap - left : safeW;
  // A cramped side rail can use the safe viewport while keeping every action scrollable.
  if (maxW < cellMin + pad * 2 + gutter) maxW = safeW;
  maxW = Math.min(safeW, maxW);
  const cols = Math.max(1, Math.min(Math.max(1, count), maxCols, Math.floor((maxW - pad * 2 - gutter + gap) / (preferred + gap))));
  const cellW = Math.min(preferred, Math.max(cellMin, (maxW - pad * 2 - gutter - gap * (cols - 1)) / cols));
  const gridW = cols * cellW + Math.max(0, cols - 1) * gap, w = Math.min(safeW, gridW + pad * 2 + gutter);
  const rowH = Math.max(44 * unit, itemHeight), rows = Math.ceil(count / cols), contentH = rows * rowH + Math.max(0, rows - 1) * gap;
  const above = Math.max(0, anchor.y - gap - top), below = Math.max(0, bottom - anchor.y - anchor.h - gap), oneRow = rowH + pad * 2;
  if (side === `above` && above < oneRow && below > above) side = `below`;
  else if (side === `below` && below < oneRow && above > below) side = `above`;
  const room = side === `above` ? above : side === `below` ? below : safeH, h = Math.min(safeH, contentH + pad * 2, room);
  const requestedX = side === `left` ? anchor.x - gap - w : align === `start` ? anchor.x : anchor.x + anchor.w - w;
  const requestedY = side === `above` ? anchor.y - gap - h : side === `below` ? anchor.y + anchor.h + gap : anchor.y;
  return { x: Math.max(left, Math.min(right - w, requestedX)), y: Math.max(top, Math.min(bottom - h, requestedY)), w, h, cols, cellW, rowH, contentH, gap, pad, gutter };
}
function makeTouchMenuTray(root, items, options) {
  class TouchMenuTray extends Ve {
    constructor(root, items, options) {
      super(root, { abs: { x: 0, y: 0 }, dir: `col` });
      this.items = items, this.options = options, this.columns = 0;
      this.scroll = this.add(new MenuScroll(root, { shrink: 0 }, { contain: true, gutter: false, content: { dir: `col`, align: `start` } }));
    }
    intrinsic() {
      const unit = _e() / this.k, anchor = menuTrayAnchor(this.parent), initial = menuTouchTrayFrame(this.root, anchor, { ...this.options, itemHeight: 44 * unit, count: this.items.length });
      if (this.columns !== initial.cols) {
        for (const item of this.items) item.parent?.detach(item);
        this.scroll.content.clear(), this.columns = initial.cols;
        for (let index = 0; index < this.items.length; index += this.columns) {
          const row = this.scroll.content.add(new D(this.root, { dir: `row`, align: `start`, shrink: 0 }));
          for (const item of this.items.slice(index, index + this.columns)) row.add(item);
        }
      }
      let itemHeight = 44 * unit;
      for (const item of this.items) {
        this.options.fit(item, initial.cellW - 4 * unit), item.lay.w = initial.cellW, item.lay.minH = 44 * unit, item.lay.shrink = 0, item.measure();
        itemHeight = Math.max(itemHeight, item.mh);
      }
      const frame = this.frame = menuTouchTrayFrame(this.root, anchor, { ...this.options, itemHeight, count: this.items.length });
      this.lay.w = frame.w, this.lay.h = frame.h, this.lay.pad = frame.pad;
      this.scroll.lay.w = Math.max(0, frame.w - 2 * frame.pad), this.scroll.lay.h = Math.max(0, frame.h - 2 * frame.pad);
      this.scroll.content.lay.gap = frame.gap, this.scroll.content.lay.pad = [0, frame.gutter, 0, 0];
      for (const row of this.scroll.content.kids) {
        row.lay.gap = frame.gap, row.lay.h = itemHeight;
        for (const item of row.kids) item.lay.minH = itemHeight;
      }
      this.scroll.measure();
      return [frame.w, frame.h];
    }
    arrange() {
      this.measure();
      const anchor = menuTrayAnchor(this.parent), frame = this.frame;
      super.arrange(frame.x - anchor.x, frame.y - anchor.y, frame.w, frame.h);
    }
  }
  return new TouchMenuTray(root, items, options);
}
function F(F2) {
  let I2 = a.narrow, L = a.short, R = se(), z = !I2 && a.mid, Je = y(), B = a.dev === `desktop`, Ye = B || a.dev === `laptop`, Xe = B ? `tkl_menuDesk` : `tkl_menuOpen`;
  B ? w.deskOpen = u(Xe) !== `0` : Ye && (w.more = u(Xe) === `1`);
  let V = new be(F2, { depth: 24, place: (e2, t2, n2, r2) => {
    const compact = compactLandscapeActions(V);
    return compact ? [compact.x, compact.bottom - r2] : [e2 - O().edgeR - n2, t2 - (L ? O().dockBottom : R ? O().menuBottom : O().menuBottom + 6) - r2];
  }, lay: { dir: `col`, gap: 10, align: `end` } }), H = R ? new be(F2, { depth: 24, lay: { dir: `col`, gap: 6, align: `start` }, place: (e2, t2, n2, r2) => [O().edge, Math.min(t2 - O().menuBottom - De() - 44 - j(), t2 - O().menuBottom - r2)] }) : null, U = new be(F2, { depth: 24, place: (e2, t2, n2) => {
    let r2 = O().edge, i2 = O().edgeR;
    return L ? [(a.touch ? landscapeTouchMenu(U).right : e2 - O().cornerR - O().minimapW - 16) - n2, O().edgeTop + 6] : R ? [e2 - i2 - n2, 334 + O().edgeTop - 6] : z ? [e2 - i2 - n2, 244] : [e2 - O().cornerR - O().minimapW - 16 - n2, r2];
  }, lay: L ? { dir: `col`, gap: 6, align: `end` } : R ? { dir: `col`, align: `end` } : z ? { dir: `col`, gap: 14, align: `end`, pad: [4, 0, 8, 0] } : { dir: `col`, gap: 6, align: `end`, pad: [8, 12, 16, 12] } }), W = /* @__PURE__ */ new Map(), G = [], Ze = null, K = null, q = null, Qe = null, $e = [], J = null, et = [], tt = Ge, Y = (e2, t2, n2, r2, a2, o2, s2, c2 = true) => {
    let l2 = new Ue(e2, n2, r2, a2).on(o2, s2);
    return l2.caption(i(`ui.menu.caption.${t2}`), { floating: (L || R) && [`auto`, `meditate`, `ride`, `tuLuyen`].includes(t2) }), W.set(t2, l2), c2 && G.push(He(t2, l2, () => e2.layout())), l2;
  }, X = (e2, t2, n2, r2) => {
    let [i2, a2, o2, s2] = t2, c2 = () => de(o2, s2), l2 = Y(e2, i2, n2, a2, void 0, () => {
      let e3 = !h.windows[i2], t3 = () => {
        m(i2, e3), r2?.();
      };
      e3 && (i2 === `inventory` || i2 === `character` || i2 === `companion`) && !F2.game.scene.getScene(`win:${i2}`) ? l2.afterPressFrame(t3) : t3();
    }, () => [``, c2()]);
    return l2;
  }, nt = (e2, t2) => {
    let n2 = new D(e2, { dir: `col`, align: `center`, gap: a.touch ? 3 * _e() / e2.k : 3 }), r2 = t2.captionText;
    t2.caption(``, { floating: true });
    let [i2, a2] = t2.tip();
    n2.add(t2);
    let o2 = r2 || i2 || a2;
    if (a.touch) {
      const px = Math.max(e2.fs(r2 ? `micro` : `xs`), 12 * _e()), label = n2.add(new MenuLabel(e2, { shrink: 0 }, { px, weight: 800, color: T.navy900, align: `center` }, 1.2, 2, o2));
      t2.lay.shrink = 0, t2.tapMin = 44, label.setWrap(Math.max(t2.size, 44 * _e() / e2.k));
      return it.set(n2, (width) => label.setWrap(Math.max(1, width))), n2;
    }
    if (r2) {
      let t3 = Math.max(e2.fs(`micro`), a.touch ? 12 * _e() : 0), r3 = n2.add(new E(e2, { shrink: 0 }, { px: t3, weight: 800, color: T.navy900 }, o2));
      return it.set(n2, (e3) => rt.fit(r3, t3, e3)), n2;
    }
    let s2 = e2.fs(`xs`), c2 = n2.add(new E(e2, { shrink: 0 }, { px: s2, weight: 800, color: T.navy900 }, o2));
    return it.set(n2, (e3) => rt.fit(c2, s2, e3)), n2;
  }, rt = new je(), it = /* @__PURE__ */ new WeakMap(), at = (e2) => Math.max(0, ...e2.kids.map((e3) => e3.lay.h ?? 0)), ot = (e2, t2, n2) => {
    let r2 = Math.max(t2, Math.min(n2, Math.ceil(Math.max(0, ...e2.map((e3) => (e3.measure(), e3.mw)))) + 8));
    for (let t3 of e2) it.get(t3)?.(r2 - 4), t3.lay.w = r2;
    return r2;
  }, Z = (e2, t2) => t2 * e2.k / _e(), Q = (e2, t2, n2, r2, i2, a2) => {
    let o2 = t2.add(new D(e2, { dir: `col`, gap: a2, align: t2.lay.align === `end` ? `end` : `start` }));
    for (let t3 = 0; t3 < n2.length; t3 += r2) {
      let a3 = o2.add(new D(e2, { dir: `row`, gap: i2, align: L ? `center` : `start` }));
      for (let e3 of n2.slice(t3, t3 + r2)) a3.add(e3);
    }
    return o2;
  }, st = (e2, t2) => {
    let n2 = d.xinfo.home;
    if (!n2) return null;
    let r2 = Y(e2, `cross`, t2, `exit-door`, void 0, () => Me(F2, M(r2), { title: i(`ui.cross.backAsk`, { srv: n2 }), icon: `exit-door`, confirmLabel: i(`ui.cross.backNow`), onconfirm: () => {
      Ae(), le(`crossHome`, {});
    } }), () => [i(`ui.cross.back`), i(`ui.cross.backTip`, { srv: n2 })], false);
    return r2;
  }, ct = (e2, n2) => [...I2 && !p.installed ? [Y(e2, `pwa`, n2, `smartphone`, void 0, () => {
    w.more = false, f().then((e3) => {
      e3 && t(e3, `info`);
    });
  }, () => [i(`ui.pwa.install`), i(`ui.pwa.tip`)], false)] : [], ...Le() ? [Object.assign(Y(e2, `zalo`, n2, `zalo`, void 0, () => ze(Re()), () => [i(`ui.menu.zalo`), i(`ui.menu.zalo.tip`)], false), { brand: true })] : [], ...HasDiscord() ? [Object.assign(Y(e2, `discord`, n2, `discord`, void 0, () => ze(Be()), () => [i(`ui.menu.discord`), i(`ui.menu.discord.tip`)], false), { brand: true })] : []];
  function lt() {
    for (let e3 of G) e3();
    for (let e3 of W.values()) e3.destroy();
    rt = new je(), G = [], W.clear(), K = null, q = null, Qe = null, $e = [], V.top.clear(), U?.top.clear(), H?.top.clear(), J = null, (H ?? V).holder.setDepth(w.selfOpen ? 60 : 24), U.holder.setDepth(w.more || w.railOpen ? 60 : 24);
    let { q: e2, g: t2, gt: n2, gq: r2 } = oe(), o2 = compactLandscapeActions(V) ? 44 * _e() / V.k : menuTouchSize(V, a.touch && I2 ? L ? 46 : 52 : z ? r2 : e2), c2 = menuTouchSize(U, a.touch && I2 ? 52 : z ? n2 : t2), l2 = pe(), u2 = ae(l2), d2 = () => {
      w.more = false, w.railOpen = false, w.selfOpen = false;
    }, f2 = Ze = V.top.add(new D(V, L ? { w: 290, h: 290 } : R ? { w: xe, h: Ce } : z ? { dir: `row`, align: `end`, gap: 20, pad: [0, 0, 10, 0] } : a.dev === `desktop` ? { dir: `col`, align: `end`, gap: 16 } : { dir: `col`, align: `end`, gap: I2 ? 8 : 12 })), p2 = L || R ? f2 : f2.add(new D(V, { dir: z ? `col` : `row`, align: z ? `center` : `start`, gap: I2 ? 6 : z ? 10 : 14, pad: I2 || z ? 0 : [0, 4, 0, 0] })), h2 = V, g2 = p2.add(Y(h2, `auto`, o2, `hud-auto`, I2 ? void 0 : `R`, Fe, () => [i(`ui.menu.auto.full`), `Bấm: bật/tắt · 2 lần: Quái gần · 3 lần: Yêu Vương · Giữ: Người chơi · R: bật/tắt`], false));
    localAutoGestures(g2, { toggle: Fe, choose: (prio) => Fe(prio) });
    if (_.set(`auto`, () => P(F2, g2)), S() || p2.add(Y(h2, `meditate`, o2, `hud-meditate`, I2 ? void 0 : `T`, Ie, () => [i(`ui.menu.meditate`), i(`ui.menu.meditate.tip`)], false)), L && S()) {
      let e3 = st(V, o2);
      e3 && p2.add(e3);
    }
    if (s.sword && p2.add(Y(V, `ride`, o2, `hud-ride`, I2 ? void 0 : `Space`, Pe, () => [i(`ui.menu.ride`), i(`ui.menu.ride.tip`)], false)), S() || p2.add(Y(V, `tuLuyen`, o2, `hud-cultivate`, I2 ? void 0 : `B`, () => m(`tuLuyen`), () => [i(`ui.menu.breakthrough`), i(`ui.menu.breakthrough.tip`)])), L) {
      if (!mountCompactActions(V, p2, [...p2.kids], nt, (item, width) => it.get(item)?.(width))) {
        p2.kids.forEach((e4, t3, n3) => {
          let [r3, i2] = qe(t3, n3.length);
          e4.lay.abs = { r: r3 - o2 / 2, b: i2 - o2 / 2 };
          let a2 = Z(V, 1), s2 = 49 - r3, c3 = 49 - i2, l3 = Math.hypot(s2, c3) || 1;
          e4 instanceof Ue && (e4.capNudge = [3 / a2 * (s2 / l3), 3 / a2 * (c3 / l3)]);
        });
        let e3 = Math.min(44, Z(V, Math.min(53, 364 * Math.sin(Math.PI / 4 / (p2.kids.length + 1)))));
        for (let t3 of [`auto`, `meditate`, `cross`, `ride`, `tuLuyen`]) {
          let n3 = W.get(t3);
          n3 && (n3.halo = true, n3.tapRound = 44, n3.tapFloor = false, n3.tapMin = e3);
        }
      }
    }
    if (R) {
      let e3 = W.get(`tuLuyen`), t3 = p2.kids.filter((t4) => t4 !== e3);
      p2.kids.forEach((n4) => {
        let [r3, i2] = Se(k.r, n4 === e3 ? 180 : k.high - 18 * t3.indexOf(n4));
        n4.lay.abs = { r: r3 - o2 / 2, b: i2 - o2 / 2 };
      });
      let n3 = Z(V, Math.min(k.r - Te.r[1], 2 * k.r * Math.sin(Math.PI / 20)));
      for (let e4 of [`auto`, `meditate`, `ride`, `tuLuyen`]) {
        let t4 = W.get(e4);
        t4 && (t4.disc = true, t4.tapRound = 1, t4.tapFloor = false, t4.tapMin = n3, e4 !== `tuLuyen` && t4.caption(``, { floating: true }));
      }
    }
    if (!L && !R) {
      let e3 = f2.add(new D(V, { dir: z ? `col` : `row`, align: z ? `center` : `start`, gap: z ? 12 : 14, pad: I2 ? 0 : z ? 2 : [4, 2, 8, 2] }));
      for (let t3 of x()) e3.add(X(V, t3, c2));
    }
    if (R && H) {
      let e3 = O(), t3 = F2.scale.width / H.k - e3.edge - e3.edgeR - Ee - Te.quick / 2, n3 = [`inventory`, `character`, `skills`], r3 = [...x().sort((e4, t4) => n3.indexOf(e4[0]) - n3.indexOf(t4[0])), ...b()], iconSize = menuTouchSize(H, 44), iconGap = a.touch ? 6 * _e() / H.k : 6, iconPitch = iconSize + iconGap, a2 = r3.length * iconPitch <= t3, o3 = a2 ? r3.length : Math.max(0, Math.min(r3.length, Math.floor(t3 / iconPitch) - 1)), s2 = r3.slice(0, o3), l3 = r3.slice(o3);
      et = l3.map((e4) => e4[0]);
      let u3 = s2.length + +!!l3.length, f3 = Math.max(iconGap, (t3 - u3 * iconSize) / Math.max(1, u3)), p3 = a2 ? Math.min(f3, We) : f3, m2 = H.top.add(new D(H, { dir: `row`, gap: p3, align: `start` }));
      for (let e4 of s2) m2.add(X(H, e4, iconSize, d2).caption(i(`ui.menu.caption.${e4[0]}`), { width: iconSize + p3 }));
      if (l3.length) {
        let e4 = m2.add(new Ue(H, iconSize, ``).on(() => {
          w.selfOpen = !w.selfOpen, w.more = false, w.railOpen = false;
        }, () => [``, i(`ui.menu.more`)]));
        e4.add(new D(H, { abs: { x: 0, y: 0 }, w: iconSize, h: iconSize, dir: `row`, align: `center`, justify: `center` })).add(new E(H, {}, { px: H.fs(`xl`), weight: 800, color: T.navy900 }, w.selfOpen ? `▼` : `▲`)), e4.caption(i(`ui.menu.caption.more`), { width: iconSize + p3 }), J = e4;
      }
      for (let e4 of [...s2.map((e5) => W.get(e5[0])), J]) e4 && (e4.disc = true);
      if (l3.length && w.selfOpen) {
        let n4 = l3.map((e5) => nt(H, X(H, e5, c2, d2)));
        if (a.touch) m2.add(makeTouchMenuTray(H, n4, { side: `above`, align: `start`, maxCols: 5, iconSize: c2, fit: (item, width) => it.get(item)?.(width) }));
        else {
          let e4 = c2 + 18, t4 = m2.add(new Ve(H, { abs: { x: 0, b: at(m2) - j() + 6 }, dir: `col`, pad: 6 }));
          ot(n4, e4, e4), Q(H, t4, n4, 1, 0, 4);
        }
      }
    }
    if (L) {
      if (a.touch) {
        const entries = [...x(), ...l2], frame = landscapeTouchMenu(U, entries), row = U.top.add(new D(U, { dir: `row`, gap: frame.gap, align: `start` }));
        tt = frame.visible.map((entry) => entry[0]);
        K = row.add(new ge(U, { w: frame.toggleSize, h: frame.iconSize, dir: `row`, align: `center`, justify: `center` }, `menu-tog`, { r: 0 }));
        K.tapMin = 44;
        K.add(new E(U, {}, { px: U.fs(`xl`), weight: 800, color: `#ffffff`, halo: T.navy900, stroke: 3.5, shadowY: 1 }, w.more ? `▶` : `◀`));
        q = K.add(new ve(U, { abs: { r: 2, y: (frame.iconSize - 14) / 2 - 8 } }));
        K.onTap(() => { w.more = !w.more; }, () => ke(F2, M(K), ``, i(`ui.menu.more`)));
        G.push(He(`more`, K, () => U.layout(), frame.iconSize));
        for (const entry of frame.visible) row.add(X(U, entry, frame.iconSize, d2).caption(i(`ui.menu.caption.${entry[0]}`), { width: frame.iconSize + 6 }));
        if (w.more) {
          const items = [...frame.hidden.map((entry) => X(U, entry, frame.iconSize, d2)), ...[S() ? null : st(U, frame.iconSize)].filter(Boolean), ...ct(U, frame.iconSize)].map((item) => nt(U, item));
          row.add(makeTouchMenuTray(U, items, { side: `below`, maxCols: 5, iconSize: frame.iconSize, fit: (item, width) => it.get(item)?.(width) }));
        }
        return;
      }
      let e3 = O(), t3 = menuTouchSize(U, N(U, 28, 28)), n3 = F2.scale.width / U.k - e3.cornerR - e3.minimapW - 16 - (e3.cornerL + e3.face + 8) - t3, r3 = [...x(), ...l2], a2 = Ge.filter((e4) => r3.some((t4) => t4[0] === e4)), o3 = Math.max(0, Math.min(a2.length, Math.floor(n3 / (c2 + 8)))), s2 = Ke.filter((e4) => a2.includes(e4)).slice(0, a2.length - o3), u3 = a2.filter((e4) => !s2.includes(e4));
      tt = u3;
      let f3 = u3.map((e4) => r3.find((t4) => t4[0] === e4)).filter((e4) => !!e4), p3 = 8 + Math.max(0, (n3 - o3 * (c2 + 8)) / Math.max(1, o3)), m2 = Math.min(12, p3), h3 = U.top.add(new D(U, { dir: `row`, gap: m2, align: `start` })), g3 = t3;
      K = h3.add(new ge(U, { w: g3, h: c2, dir: `row`, align: `center`, justify: `center` }, `menu-tog`, { r: 0 })), K.add(new E(U, {}, { px: U.fs(`xl`), weight: 800, color: `#ffffff`, halo: T.navy900, stroke: 3.5, shadowY: 1 }, w.more ? `▶` : `◀`)), q = K.add(new ve(U, { abs: { r: 2, y: (c2 - 14) / 2 - 8 } })), K.onTap(() => {
        w.more = !w.more;
      }, () => ke(F2, M(K), ``, i(`ui.menu.more`))), G.push(He(`more`, K, () => U.layout(), c2));
      let _2 = f3.map((e4) => X(U, e4, c2, d2).caption(i(`ui.menu.caption.${e4[0]}`), { width: c2 + m2 })), v2 = _2.map((e4) => Math.ceil(e4.captionOver)), y2 = v2.at(-1) ?? 0, ee2 = _2.map((e4, t4) => t4 ? v2[t4 - 1] + v2[t4] + 6 + 4 : Math.max(m2, v2[0] + 2)), te2 = ee2.reduce((e4, t4) => e4 + t4, 0) + _2.length * c2 + y2, b2 = te2 > n3 ? Math.max(0, (n3 - _2.length * c2 - y2) / Math.max(1, te2 - _2.length * c2 - y2)) : 1;
      h3.lay.gap = 0, _2.forEach((e4, t4) => {
        h3.add(new D(U, { w: Math.max(4, Math.floor(ee2[t4] * b2)) })), h3.add(e4);
      }), h3.lay.pad = [0, y2, 0, 0];
      for (let e4 of _2) e4.tapMin = Math.min(a.touch ? 44 : 38, Z(U, c2 + 8));
      if (w.more) {
        let n4 = [...r3.filter((e4) => !u3.includes(e4[0])).map((e4) => X(U, e4, c2, d2)), ...[S() ? null : st(U, c2)].filter((e4) => !!e4), ...ct(U, c2)], a3 = n4.map((e4) => nt(U, e4));
        if (a.touch) h3.add(makeTouchMenuTray(U, a3, { side: `below`, iconSize: c2, fit: (item, width) => it.get(item)?.(width) }));
        else {
          let t4 = h3.add(new Ve(U, { abs: { r: 0, y: c2 + j() + 6 }, dir: `col`, pad: [10, 8] })), i2 = Math.max(4, Math.min(7, Math.ceil(n4.length / 4)));
          ot(a3, c2 + 18, Math.floor((F2.scale.width / U.k - e3.edge - e3.cornerR - e3.minimapW - 16 - 16) / i2));
          let o4 = Math.max(...a3.map((e4) => (e4.measure(), e4.mh)));
          for (let e4 of a3) e4.lay.minH = o4;
          Q(U, t4, a3, i2, 0, 4);
        }
      }
      return;
    }
    if (R) {
      let e3 = O(), t3 = menuTouchSize(U, N(U, 40, 28)), n3 = F2.scale.width / U.k, r3 = F2.scale.height / U.k, a2 = r3 - e3.menuBottom - Ce - 8 - (334 + e3.edgeTop - 6) - t3, o3 = st(U, c2), s2 = ee.length - +!!o3, u3 = [...l2.filter(([e4]) => te.includes(e4)), ...l2.filter(([e4]) => C(e4) > 0), ...ee.map((e4) => l2.find((t4) => t4[0] === e4)).filter((e4) => !!e4), ...l2], f3 = `800 ${U.fs(`xs`) * we}px ${he}`, p3 = (e4) => Oe(f3, i(`ui.menu.caption.${e4}`)) > c2 * 1.5 * U.k ? 2 : 1, m2 = a2 - (o3 ? c2 + 8 + j() : 0), h3 = /* @__PURE__ */ new Set();
      for (let e4 of new Set(u3.map((e5) => e5[0]))) {
        let t4 = c2 + 8 + p3(e4) * j();
        if (h3.size >= s2 || h3.size && t4 > m2) break;
        h3.add(e4), m2 -= t4;
      }
      $e = l2.filter((e4) => h3.has(e4[0])).map((e4) => e4[0]);
      let g3 = U.top.add(new D(U, { dir: `row`, gap: 8, align: `start` })), _2 = new D(U, { dir: `col`, gap: 8, align: `center` });
      o3 && _2.add(o3);
      for (let e4 of l2) h3.has(e4[0]) && _2.add(X(U, e4, c2, d2));
      for (let e4 of _2.kids) e4.tapMin = 44;
      let v2 = Math.ceil(Math.max(0, ..._2.kids.map((e4) => e4 instanceof Ue ? e4.captionOver : 0)));
      _2.lay.pad = [0, v2, 0, 0];
      let y2 = _2.add(new ge(U, { w: c2, h: t3, dir: `row`, align: `center`, justify: `center` }, `menu-tog`, { r: 0 }));
      if (y2.tapMin = 44, y2.add(new E(U, {}, { px: U.fs(`xl`) * 1.5, weight: 800, color: `#ffffff`, halo: T.navy900, stroke: 3.5, shadowY: 1 }, w.railOpen ? `▶` : `◀`)), Qe = y2.add(new ve(U, { abs: { r: 4, y: -2 } })), y2.onTap(() => {
        w.railOpen = !w.railOpen, w.selfOpen = false;
      }, () => ke(F2, M(y2), ``, i(`ui.menu.more`))), G.push(He(`more`, y2, () => U.layout(), c2)), w.railOpen) {
        let a3 = [...l2.filter((e4) => !h3.has(e4[0])).map((e4) => X(U, e4, c2, d2)), ...ct(U, c2)].map((e4) => nt(U, e4));
        if (a.touch) _2.add(makeTouchMenuTray(U, a3, { side: `left`, maxCols: 4, iconSize: c2, fit: (item, width) => it.get(item)?.(width) }));
        else {
          let t4 = c2 + 2 * v2 + 4, i2 = n3 - e3.edge - e3.edgeR - t4 - 16, o4 = ot(a3, c2 + 22, Math.floor(i2 / 4)), s3 = Math.max(3, Math.floor(i2 / o4)), u4 = _2.add(new Ve(U, { abs: { r: t4, y: 0 }, dir: `col`, pad: [10, 8] })), f4 = Math.max(0, ...a3.map((e4) => (e4.measure(), e4.mh)));
          for (let e4 of a3) e4.lay.minH = f4;
          let p4 = r3 - e3.menuBottom - Ce - 8 - (334 + e3.edgeTop - 6), m3 = Math.max(1, Math.floor((p4 - 16 + 4) / (f4 + 4)));
          Q(U, u4, a3, Math.min(s3, Math.max(4, Math.ceil(a3.length / m3))), 0, 4);
        }
      }
      g3.add(_2);
      return;
    }
    {
      let e3 = z ? 6 : 7, t3 = z ? 20 : 14, n3 = B ? w.deskOpen : w.more, r3 = () => {
        B ? w.deskOpen = !w.deskOpen : w.more = !w.more;
      }, a2 = st(U, c2), o3 = u2.slice(0, e3 - +!!a2), s2 = [...u2.slice(o3.length), ...re()];
      tt = o3.map((e4) => e4[0]);
      let l3 = U.top.add(new D(U, { dir: `row`, align: `start`, gap: t3 }));
      {
        let e4 = Math.round(c2 * 0.6), t4 = menuTouchSize(U, Math.max(N(U, 28, 28), e4)), a3 = K = l3.add(new ge(U, { w: t4, h: c2, dir: `row`, align: `center`, justify: `center` }, `menu-tog`, { r: 0 }));
        a3.add(new Ne(U, {}, n3 ? `right` : `left`, r3, { size: e4 })), q = a3.add(new ve(U, { abs: { r: (t4 - e4) / 2 - 4, y: (c2 - e4) / 2 - 6 } })), a3.onTap(r3, () => ke(F2, M(a3), ``, i(`ui.menu.more`))), G.push(He(`more`, a3, () => U.layout(), c2));
      }
      for (let e4 of [...o3.map((e5) => X(U, e5, c2, d2)), ...a2 ? [a2] : []]) l3.add(e4).caption(e4.captionText, { width: c2 + t3 });
      if (B) n3 && Q(U, U.top, [...s2.map((e4) => X(U, e4, c2, d2)), ...ct(U, c2)].map((e4) => e4.caption(e4.captionText, { width: c2 + t3 })), e3, t3, 6);
      else if (w.more) {
        let t4 = [...s2.map((e5) => X(U, e5, c2, d2)), ...ct(U, c2)].map((e5) => nt(U, e5));
        if (a.touch) l3.add(makeTouchMenuTray(U, t4, { side: `below`, maxCols: 6, iconSize: c2, fit: (item, width) => it.get(item)?.(width) }));
        else {
          let e4 = l3.add(new Ve(U, { abs: { r: 0, y: at(l3) + 14 }, dir: `col`, pad: [10, 8] }));
          ot(t4, c2 + 18, c2 * 2);
          let n4 = Math.max(...t4.map((e5) => (e5.measure(), e5.mh)));
          for (let e5 of t4) e5.lay.minH = n4;
          Q(U, e4, t4, 6, 0, 4);
        }
      }
    }
  }
  let ut = ``, dt = [ye(() => {
    let t2 = JSON.stringify([pe().map((e2) => e2[0]), I2 ? 0 : re().map((e2) => e2[0]), x().map((e2) => e2[0]), b().map((e2) => e2[0]), w.more, w.deskOpen, w.selfOpen, w.railOpen, r.locale, S(), !!s.sword, d.xinfo.home, d.xinfo.go, p.installed, oe(), L || R ? o.w : 0, R ? pe().filter(([e2]) => C(e2) > 0).map((e2) => e2[0]) : 0]);
    t2 !== ut && (ut = t2, e(() => {
      lt(), ft();
    }));
  }), ye(() => ft()), (() => {
    let e2 = () => {
      (R || L && a.touch) && (lt(), ft());
    };
    return F2.scale.on(`resize`, e2), () => {
      F2.scale.off(`resize`, e2);
    };
  })(), ye(() => {
    let t2 = B ? w.deskOpen : w.more;
    Ye && e(() => l(Xe, t2 ? `1` : `0`));
  }), ye(() => {
    let t2 = ue(g.sec);
    e(() => W.get(`race`)?.setTimer(t2));
  })];
  function ft() {
    let e2 = (e3) => W.get(e3), t2 = me(`auto`), r2 = me(`meditate`), a2 = ce(), o2 = e2(`auto`);
    if (o2) {
      o2.state = { active: !!s.auto, glow: a2, disabled: t2 || false };
      let e3 = n(s).prio;
      o2.mode = s.auto ? e3 : null;
      let r3 = a.touch ? i(`ui.menu.caption.auto`) : (s.auto ? `Đang đánh · ` : `Tự động · `) + i(`ui.auto.${e3}`);
      o2.captionText && o2.captionText !== r3 && o2.caption(r3, { floating: L || R });
    }
    let l2 = e2(`meditate`);
    l2 && (l2.state = { active: c.action === `meditate`, disabled: r2 || false });
    let u2 = e2(`ride`);
    u2 && (u2.state = { active: !!c.ride });
    let d2 = e2(`tuLuyen`);
    d2 && (d2.state = { glow: ne(), selected: !!h.windows.tuLuyen }, d2.count = fe());
    let f2 = pe(), p2 = ae(f2), m2 = I2 ? [] : re();
    for (let [t3] of [...f2, ...m2, ...x(), ...b()]) {
      let n2 = e2(t3);
      n2 && (n2.state = { selected: !!h.windows[t3], glow: !h.windows[t3] && ie(t3) }, n2.count = C(t3));
    }
    let g2 = e2(`more`);
    if (g2) {
      let e3 = R ? w.railOpen : w.more;
      g2.state = { selected: e3 }, g2.count = !e3 && R && f2.some(([e4]) => !p2.some((t3) => t3[0] === e4) && C(e4) > 0);
    }
    Qe && (Qe.count = !w.railOpen && f2.some(([e3]) => !$e.includes(e3) && C(e3) > 0)), q && (q.count = !(B ? w.deskOpen : w.more) && [...L ? x() : [], ...f2, ...m2].some(([e3]) => !tt.includes(e3) && C(e3) > 0)), J && (J.state = { selected: w.selfOpen, glow: !w.selfOpen && et.some((e3) => ie(e3)) }, J.count = !w.selfOpen && et.some((e3) => C(e3) > 0));
    let _2 = e2(`more-self`);
    _2 && (_2.state = { selected: w.selfOpen }, _2.count = !w.selfOpen && b().some(([e3]) => C(e3) > 0));
  }
  const refreshCommunityMenu = () => { lt(); ft(); };
  window.addEventListener("tkl-community-config-updated", refreshCommunityMenu);
  dt.push(() => window.removeEventListener("tkl-community-config-updated", refreshCommunityMenu));
  let $ = document.documentElement.style, pt = ``, mt = ``;
  return v.set(`mine`, () => P(F2, V.top)), v.set(`world`, () => P(F2, U.top)), H && v.set(`rail`, () => P(F2, H.top)), [{ root: V, hideIn: [`story`, `decor`, `covered`], tick: () => {
    if (A(`mine`, V.area()), A(L ? `top` : `rail`, U.area()), I2) return;
    let e2 = U && z ? `${Math.round(U.top.mh)}px` : ``;
    e2 !== pt && (pt = e2, e2 ? $.setProperty(`--hud-world-h`, e2) : $.removeProperty(`--hud-world-h`));
    let t2 = Ze ? `${Math.round(Ze.mh)}|${Math.round(Ze.mw)}` : ``;
    if (t2 !== mt) {
      mt = t2;
      let [e3, n2] = t2.split(`|`);
      $.setProperty(`--hud-mine-h`, `${e3}px`), $.setProperty(`--hud-mine-w`, `${n2}px`);
    }
  }, destroy: () => {
    _.delete(`auto`), v.delete(`mine`), v.delete(`rail`), A(`mine`, null), A(`rail`, null), A(`top`, null);
    for (let e2 of dt) e2();
    Je();
    for (let e2 of G) e2();
    $.removeProperty(`--hud-world-h`), $.removeProperty(`--hud-mine-h`), $.removeProperty(`--hud-mine-w`), V.destroy();
  } }, ...H ? [{ root: H, hideIn: [`story`, `decor`, `covered`], destroy: () => H.destroy() }] : [], { root: U, hideIn: [`story`, `decor`, `covered`], destroy: () => {
    v.delete(`world`), U.destroy();
  } }];
}
var I = { id: `menu`, make: F, mist: true };
export { I as block, F as menuBar };
