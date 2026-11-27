// Thiên Kiếp Lục — src/game/windows/WorldBossesWindow.js
import { worldBossWeek as localBossWeek } from "../plugins/nov22Ui.js";
import { $ as e, U as t } from "../core/client.js";
import { vt as n } from "../data/maps.js";
import { B as r, F as i } from "../data/tongVan.js";
import { au as a } from "../data/tinhVuc.js";
import { n as o } from "../shared/actRecord.js";
import { _ as s, d as c, v as l } from "../core/i18nTranslator.js";
import { r as u } from "../core/gameSessionStore.js";
import { f as d } from "../core/windowManagerStore.js";
import "../data/shared.js";
import { Tt as f, fo as p, o as m, vo as h } from "../network/net.js";
import { Q as g, n as _, r as v, tt as y } from "../ui/canvasFlexLayoutNode.js";
import { c as b } from "../ui/pop.js";
import { a as x, r as S } from "../ui/scroll.js";
import { O as C, _ as w, f as T, g as E, m as D, o as O, t as k } from "../ui/canvasButtonsAndInputs.js";
import { Dt as A, K as j, Mt as M, U as ee, at as te, d as N, kt as P, yt as F } from "../ui/window.js";
import { ui as I } from "../data/itemsAndEquipmentCatalog.js";
import { a as L, c as R, l as z, o as B, s as V, t as H } from "../shared/bosses.js";
import { o as U } from "../shared/exchange.js";
import { a as W, i as G } from "../shared/npc.js";
import { a as K, i as q, o as J, r as Y } from "../shared/parts.v5.js";
function X() {
  return e({ tab: `hunt`, pick: null, pop: false });
}
var Z = { id: `bosses`, title: () => s(`ui.win.bosses`), icon: `crowned-skull`, width: 920, make: ne, get tall() {
  return l.dev === `tablet`;
}, get maxHeight() {
  return l.dev === `tablet` ? 760 : void 0;
} }, Q = () => K().flOpen && a.fieldLeader.offers.length > 0, $ = (e2, t2) => l.narrow && !t2.pop ? null : L(e2, t2.pick);
function ne(e2) {
  let n2 = e2.root, r2 = X(), a2 = (t2) => e2.crash(t2);
  e2.onOpen(() => m(`bossList`, {}), 15e3), e2.watch(() => {
    let e3 = d.bossesTab;
    e3 && t(() => {
      r2.tab = e3, d.bossesTab = null;
    });
  });
  let f2 = e2.body.content, p2 = f2.add(new v(n2, { dir: `col`, align: `stretch` }));
  A(p2, () => String(Q()), () => {
    if (p2.shown = Q(), !Q()) return;
    let e3 = p2.add(new E(n2, {}, { items: [[`hunt`, s(`ui.bosses.tabHunt`), { icon: `crowned-skull` }], [`shop`, s(`ui.bosses.tabShop`), { icon: `an-thu-linh` }]], value: r2.tab }, (e4) => {
      r2.tab = e4;
    }));
    P(e3, () => {
      e3.value = r2.tab;
    }, a2);
  }, a2);
  let h2 = f2.add(new v(n2, { dir: `col`, align: `stretch` })), g2 = /* @__PURE__ */ new Map(), b2 = () => {
  };
  M(h2, () => r2.tab === `shop` && Q() ? `shop` : `hunt`, (t2, d2) => {
    if (d2 === `shop`) {
      let e3 = t2.add(new v(n2, { dir: `row`, align: `center`, gap: 6, pad: [0, 0, 8, 0] }));
      e3.add(new _(n2, { grow: 1, shrink: 1 }, { px: n2.fs(`xs`), weight: 500, color: y.body }, s(`ui.bosses.flShopSrc`, { n: i.tokens, mult: i.firstMult }))), e3.add(new k(n2, {}, { size: l.row, variant: `line`, icon: `crowned-skull`, text: s(`ui.bosses.tabHunt`) }, () => {
        r2.tab = `hunt`;
      })), U(t2, `fieldLeader`, { fail: a2 });
      return;
    }
    g2.clear(), t2.c.once(`destroy`, () => g2.clear()), b2 = re(e2, t2, r2, g2, a2), W(t2, { stats: () => [{ icon: `crowned-skull`, value: c(u.record?.bosses ?? 0), label: `${s(`ui.act.bosses`)} · ${G(`bosses`)}` }, { icon: `crossed-swords`, value: c(o(u.record, `worldBoss`).n), label: s(`ui.act.worldBoss`) }, { icon: `cycle`, value: c(o(u.record, `fieldLeader`).n), label: s(`ui.act.fieldLeader`) }], boards: [{ kind: `bosses`, label: s(`ui.rank.bosses`) }] }).lay.pad = [10, 0, 0, 0];
  }, { sc: e2.body, fail: a2 }), e2.scene.data.set(`bosses`, { pick: (e3) => b2(e3 ?? [...g2.keys()][0] ?? ``), filt: (e3) => {
    V.v = e3;
  }, tab: (e3) => {
    r2.tab = e3;
  } });
}
function re(e2, t2, i2, a2, o2) {
  localBossWeek(e2, t2);
  let c2 = e2.root, u2 = l.narrow, g2 = t2.add(new v(c2, { dir: `col`, align: `stretch`, gap: 10 })), _2 = g2.add(new I(c2, {}, { width: () => e2.inner(), gap: 6, rowGap: 4, justify: `between` })), T2 = _2.add(new j(c2, {}, R().map(([e3, t3]) => [e3, t3]), V.v, (e3) => {
    V.v = e3, b();
  }, { size: `sm`, track: true }));
  T2.tablist = true, P(T2, () => {
    T2.value = V.v;
  }, o2);
  let E2 = _2.add(new v(c2, { dir: `row`, align: `center`, gap: 8 }));
  E2.add(new k(c2, {}, { size: l.row, variant: `line`, icon: `calendar`, ...u2 ? { tip: s(`ui.bosses.roadTip`) } : { text: s(`ui.road.title`) } }, () => {
    b(), d.activityTab = `roadmap`, p(`activity`, true);
  }));
  let M2 = E2.add(new v(c2, { dir: `row`, align: `center`, gap: 6 }));
  A(M2, () => {
    let e3 = K();
    return `${e3.alive}|${e3.total}|${e3.world.length > 0}|${e3.leaders.length > 0}`;
  }, () => {
    let e3 = K();
    M2.add(new w(c2, {}, { text: s(`ui.bosses.alive`, { n: e3.alive, total: e3.total }), icon: `skull-crossed-bones`, tone: e3.alive ? `success` : `faint` })), M2.add(new ee(c2, {}, s(`ui.win.bosses`), [[`crowned-skull`, s(`ui.bosses.note`)], [`hourglass`, s(`ui.bosses.respawnNote`, { n: H })], ...e3.world.length ? [[`sparkles`, s(`ui.bosses.worldNote`)]] : [], ...e3.leaders.length ? [[`crowned-skull`, s(`ui.bosses.flNote`, { hours: r.join(` · `), per: 10 })]] : []]));
  }, o2);
  let N2 = (e3) => {
    let t3 = a2.get(e3);
    if (!t3) return;
    let n2 = C(c2.scene, x(t3), (t4, n3, r2) => {
      J(t4, e3, U2, o2), n3.add(new k(r2, { grow: 1 }, { size: l.ctl, variant: `gold`, icon: `crossed-swords`, text: s(e3 === `yeuVuongTranMon` ? `ui.tranMon.gate` : `ui.bosses.go`), disabled: e3 === `yeuVuongTranMon` && !!f(), reason: e3 === `yeuVuongTranMon` ? f() : void 0 }, () => {
        let t5 = K().rows.find((t6) => t6.r.id === e3);
        t5 && (z(t5.r.map, t5.r.id, t5.r), b());
      }));
    }, { width: 340, place: l.short ? `side` : `down` });
    i2.pop = true, n2.top.c.once(`destroy`, () => {
      i2.pick === e3 && (i2.pop = false);
    });
  }, L2 = (e3) => {
    i2.pick = e3, u2 && N2(e3);
  }, U2 = { see: L2, shop: () => {
    i2.tab = `shop`, b();
  } }, W2 = () => {
    let e3 = K(), t3 = $(e3, i2)?.r.id;
    for (let [n2, r2] of a2) {
      let i3 = e3.rows.find((e4) => e4.r.id === n2);
      i3 && r2.sync(i3, e3, t3 === n2);
    }
  }, G2 = g2.add(new v(c2, { dir: `col`, align: `stretch` }));
  return A(G2, () => {
    let e3 = K();
    return `${h.loaded}|${e3.rows.length > 0}|${e3.visible.length > 0}|${e3.visible.length ? `` : V.v}`;
  }, () => {
    let t3 = K();
    if (a2.clear(), !h.loaded) {
      G2.add(new D(c2, {}, { rows: 4, retry: () => m(`bossList`, {}) }));
      return;
    }
    if (!t3.rows.length) {
      G2.add(new O(c2, {}, { icon: `crowned-skull`, title: s(`ui.bosses.emptyList`), hint: s(`ui.bosses.emptyListHint`) })).act.add(new k(c2, {}, { size: l.ctl, variant: `gold`, icon: `cycle`, text: s(`ui.kit.retry`) }, () => m(`bossList`, {})));
      return;
    }
    if (!t3.visible.length) {
      let e3 = V.v === `up`;
      G2.add(new O(c2, {}, { icon: `crowned-skull`, title: s(e3 ? `ui.bosses.emptyUp` : `ui.bosses.emptyFit`), hint: e3 ? s(`ui.bosses.emptyUpHint`) : s(`ui.bosses.emptyFitHint`, { n: 8 }) })).act.add(new k(c2, {}, { size: l.ctl, variant: `line`, icon: `crowned-skull`, text: s(`ui.bosses.seeAll`) }, () => {
        V.v = `all`;
      }));
      return;
    }
    let r2 = G2.add(new v(c2, { dir: `row`, align: `start`, gap: 14 })), d2 = r2.add(new v(c2, { dir: `col`, align: `stretch`, w: 0, grow: 1 }));
    if (ie(c2, d2, a2, L2, W2, () => u2 ? e2.inner() : (e2.inner() - 14) / 2.05, o2), u2) return;
    let p2 = r2.add(new v(c2, { dir: `col`, align: `stretch`, w: 0, grow: 1.05 })), g3 = p2.add(new S(c2, { shrink: 1 }, { content: { dir: `col`, align: `stretch` }, max: () => e2.roomBelow(p2) - (_3.shown ? _3.mh : 0) })), _3 = p2.add(new v(c2, { dir: `row`, align: `center`, gap: 10, pad: [10, 0, 0, 0] })), b2 = _3.add(new F(c2, { grow: 1, shrink: 1, w: 0 }, { px: c2.fs(`sm`), weight: 500, color: y.body }, ``, 1.3)), x2 = _3.add(new k(c2, { grow: 1, w: 0 }, { size: `lg`, variant: `gold`, icon: `crossed-swords`, text: s(`ui.bosses.go`), ...l.short && { iconSize: 28, dims: { h: 44 }, px: te(c2, 20) } }, () => {
      let e3 = $(K(), i2);
      e3 && z(e3.r.map, e3.r.id, e3.r);
    }));
    P(_3, () => {
      let e3 = K(), t4 = $(e3, i2);
      _3.shown = !!t4;
      let r3 = t4?.r.id === n;
      x2.set({ text: s(r3 ? `ui.tranMon.gate` : `ui.bosses.go`), disabled: r3 && !!f(), reason: r3 ? f() : void 0 }), r3 ? b2.text = s(`ui.pk.mode.guild`) : t4 && (b2.text = `${t4.r.killer && !t4.up && !t4.r.event ? s(`ui.bosses.killedBy`, { name: t4.r.killer }) : ``}${s(`ui.bosses.youKilled`, { n: B(e3, t4).mine })}`);
    }, o2), e2.body.hold(p2), p2.c.once(`destroy`, () => e2.body.unpin(p2)), A(g3.content, () => $(K(), i2)?.r.id ?? ``, () => {
      let e3 = $(K(), i2);
      g3.keyed(e3?.r.id), e3 && J(g3.content, e3.r.id, U2, o2);
    }, o2);
  }, o2), P(G2, W2, o2), L2;
}
function ie(e2, t2, n2, r2, i2, a2, o2) {
  A(t2, () => {
    let e3 = K();
    return JSON.stringify([e3.flUp, e3.world.map((e4) => e4.r.id), e3.leaders.map((e4) => e4.r.id), e3.field.map((e4) => e4.r.id)]);
  }, () => {
    let c2 = K();
    n2.clear();
    let u2 = t2.add(new q(e2, {}, a2)), d2 = l.narrow ? 16 : 24, f2 = [], p2 = (t3, i3, o3, s2) => {
      if (!t3.length) return;
      let c3 = new T(e2, {}, { label: i3, icon: o3, tone: s2 }), l2 = c3.rows.add(new v(e2, { dir: `col`, align: `stretch`, pad: [8, 0, 10, 0] })).add(new N(e2, {}, { min: 104, gap: 8, rowGap: 10, width: () => (c3.lay.w ?? a2()) - d2 }));
      for (let i4 of t3) n2.set(i4.r.id, l2.add(new Y(e2, i4, (e3) => r2(e3.id))));
      f2.push({ g: c3, ids: t3.map((e3) => e3.r.id) }), u2.group(c3, t3.length);
    }, m2 = () => p2(c2.leaders, s(`ui.bosses.fieldLeader`), `an-thu-linh`, g.gold500);
    c2.flUp && m2(), p2(c2.world, s(`ui.lfgGoal.worldBoss`), `crowned-skull`, g.rose500), p2(c2.field, s(`ui.bosses.field`), `skull-crossed-bones`, g.sky700), c2.flUp || m2(), P(t2, () => {
      let e3 = new Set(K().visible.map((e4) => e4.r.id));
      for (let { g: t3, ids: r3 } of f2) {
        let i3 = 0;
        for (let t4 of r3) {
          let r4 = n2.get(t4), a3 = e3.has(t4);
          r4.shown !== a3 && (r4.shown = a3), a3 && i3++;
        }
        t3.shown = i3 > 0, u2.count(t3, i3);
      }
      t2.root.dirty();
    }, o2), i2();
  }, o2);
}
export { Z as win };
