// Thiên Kiếp Lục — src/game/windows/ArenaWindow.js
import { $ as e, U as t } from "../core/client.js";
import { nt as n } from "../data/activityDrops.js";
import { v as r } from "../network/track.js";
import { n as i, o as a } from "../data/artIndex.js";
import { _ as o, d as s, h as c, v as l } from "../core/i18nTranslator.js";
import { r as u } from "../core/gameSessionStore.js";
import { nt as d } from "../hud/BossDamageRankingHud.js";
import "../data/shared.js";
import { a as f } from "../core/indexClient.js";
import { o as p, x as m } from "../network/net.js";
import { n as h } from "../engine/motion.js";
import { h as g, m as _ } from "../hud/PartyAndTargetFramesHud.js";
import { C as v } from "../ui/copy.js";
import "../core/assets.js";
import { G as y, J as b, Q as x, W as S, i as C, n as w, r as T, rt as E, tt as D } from "../ui/canvasFlexLayoutNode.js";
import { D as O } from "../ui/layout.js";
import { F as k, M as A, N as j, _ as M } from "../ui/pop.js";
import { a as N } from "../ui/scroll.js";
import { P as ee, m as P, o as F, t as I } from "../ui/canvasButtonsAndInputs.js";
import { At as L, Dt as R, Mt as z, Ot as B, Q as te, U as V, at as H, et as ne, kt as U, t as re, yt as W, zt as ie } from "../ui/window.js";
import { a as ae, i as oe } from "../data/reward.js";
import { t as se } from "../ui/bar.js";
import { n as ce } from "../ui/plate.js";
import { i as le, s as ue } from "../engine/char.js";
import { g as de } from "../data/companion.js";
import { l as fe, n as pe, o as G, r as me } from "../core/combat.js";
import { n as he } from "../core/moment.js";
import { o as ge } from "../shared/exchange.js";
import { A as _e, C as ve, D as ye, E as be, O as xe, S as Se, T as Ce, _ as we, a as Te, b as Ee, c as De, d as K, f as q, g as Oe, h as ke, i as Ae, j as J, k as je, l as Me, m as Ne, o as Pe, p as Y, r as X, s as Z, t as Fe, u as Ie, v as Le, w as Re, x as ze, y as Be } from "../shared/parts.v3.js";
import { s as Ve } from "../shared/npc.js";
import { t as He } from "./CharacterEquipmentWindow.js";
import { k as Ue } from "../shared/upA.js";
function We() {
  return e({ view: `hall`, pick: 0 });
}
var Ge = { id: `arena`, title: () => o(`ui.win.arena`), icon: `sword-clash`, width: 920, make: Ye, get bleed() {
  return !l.short;
}, get tall() {
  return l.dev === `tablet` && !Ue();
}, get maxHeight() {
  return l.dev === `tablet` ? 760 : void 0;
} }, Ke = () => i(a(`map/luanKiemDai`) ? Oe : `art/win-arena`), qe = (e2, t2) => l.short ? t2.add(new He(e2.root, { dir: `col`, align: `stretch` }, () => e2.bodyMax())).add(new Fe(e2.root, { grow: 1 }, Ke())) : t2.add(new Fe(e2.root, { h: l.narrow ? 380 : 400, ...l.dev === `tablet` ? { grow: 1 } : {} }, Ke())), Q = (e2) => e2.srv ? `[${e2.srv}] ${ze(e2)}` : ze(e2), Je = () => {
  let e2 = Ee();
  return `${e2 ? o(`ui.arena.rank`, { n: e2 }) : o(`ui.arena.unranked`)} · ${o(`ui.arena.settle`, { time: v((f.sec, je())) })}`;
};
function Ye(e2) {
  let n2 = e2.root, i2 = We(), a2 = (t2) => e2.crash(t2);
  e2.onOpen(() => {
    p(`arenaInfo`, {}), p(`rank`, { kind: `arena` });
  });
  let s2 = new g(), c2 = new g();
  e2.onDispose(() => {
    s2.done(), c2.done();
  });
  let u2 = { fighting: s2, refreshing: c2, fight: () => {
    let e3 = i2.pick, t2 = m.result;
    s2.run(() => p(`arenaFight`, { i: e3 }), { until: () => m.result !== t2 });
  }, refresh: () => {
    let e3 = Re(m.msg?.opps ?? []);
    c2.run(() => p(`arenaInfo`, { refresh: true }), { until: () => Re(m.msg?.opps ?? []) !== e3 });
  } }, d2 = null;
  e2.watch(() => {
    let e3 = m.msg?.opps ?? [], n3 = Re(e3);
    n3 !== d2 && (d2 = n3, t(() => {
      i2.pick = Se(e3);
    }));
  });
  let f2 = null;
  e2.watch(() => {
    let e3 = m.result;
    e3 && e3 !== f2 && t(() => r.sfx(e3.win ? `big` : `stinger`, e3.win ? void 0 : { gain: 0.5 })), f2 = e3;
  });
  let h2 = e2.body.content.add(new T(n2, { dir: `col`, align: `stretch` })), _2 = !l.short;
  z(h2, () => m.result ? `res` : i2.view, (t2, r2) => {
    if (r2 === `hall` && _2) {
      v2 = rt(e2, t2, i2, u2, a2);
      return;
    }
    if (r2 === `res` && _2) {
      R(t2, () => JSON.stringify(m.result), () => {
        m.result && ut(e2, t2, a2);
      }, a2);
      return;
    }
    let s3 = L(e2, t2, new T(n2, { dir: `row`, align: `center`, gap: 6, grow: 1 })), c3 = _2 ? t2.add(new T(n2, { dir: `col`, align: `stretch`, pad: re() })) : t2;
    if (r2 === `res`) {
      R(c3, () => JSON.stringify(m.result), () => {
        s3.clear(), m.result && lt(e2, c3, s3, a2);
      }, a2);
      return;
    }
    if (r2 === `shop`) {
      let e3 = l.narrow && !l.short ? { h: Y(n2, 40), minW: Y(n2, 40) } : {};
      s3.add(new I(n2, e3, { size: l.ctl, variant: `soft`, icon: `plain-arrow`, arrow: `left`, tip: o(`ui.arena.back`) }, () => {
        i2.view = `hall`;
      })), s3.add(new T(n2, { grow: 1 })), ge(c3, `arena`, { foot: s3, fail: a2, art: `art/win-arena` });
      return;
    }
    Xe(e2, c3.add(new T(n2, { dir: `col`, align: `stretch` })), i2, u2, a2), v2 = ct(n2, s3, i2, a2);
  }, { sc: e2.body, fail: a2 });
  let v2 = null;
  e2.scene.data.set(`arena`, { pick: (e3) => {
    i2.pick = e3;
  }, view: (e3) => {
    i2.view = e3;
  }, top: () => {
    v2 && ke(v2.top, a2);
  }, ladder: () => {
    v2 && q(v2.lad);
  }, def: () => {
    v2 && Me(v2.def);
  } });
}
function Xe(e2, t2, r2, i2, a2) {
  let c2 = e2.root, l2 = t2.add(new T(c2, { dir: `col`, align: `stretch` }));
  R(l2, () => JSON.stringify([m.msg, u.name, u.power, u.realm, u.layer, u.sect, u.appearance]), () => {
    let t3 = m.msg, d2 = t3?.opps ?? [], f2 = xe(), p2 = ve(), h2 = Ce(), g2 = qe(e2, l2), v2 = _({ ...u, gender: u.appearance?.gender }), b2 = g2.put(new X(c2, v2, f2, 1), (e3, t4, n2) => [e3 * 0.18 - n2.mw / 2, t4 * 0.92 - n2.mh], (e3, t4, n2) => {
      n2.lay.w = e3 * 0.22, b2.maxW = e3 * 0.22;
    }).under.add(new me(c2, {}, { name: u.name ?? ``, realm: 0, realmShown: false, glow: true })), S2 = d2.map((e3, t4) => {
      let n2 = g2.put(new X(c2, _(e3), p2, 3, { disc: true }), (e4, n3, i4) => [e4 * (h2[t4] ?? 50) / 100 - i4.mw / 2, n3 * 0.58 - i4.mh - (r2.pick === t4 ? 3 : 0)], (e4, t5, n3) => {
        n3.lay.w = e4 * 0.16, i3.maxW = e4 * 0.16;
      }), i3 = n2.under.add(new me(c2, {}, { name: Q(e3), realm: 0, realmShown: false, glow: r2.pick === t4, wrap: true })), a3 = n2.under.add(new C(c2, { dir: `row`, align: `center`, gap: 3, pad: [1, 10] }, `mau-power-orange`, le)), o2 = a3.add(new ue(c2, {}, `xs`));
      o2.set(e3.power), o2.plate.dark(true, true);
      let s2 = Be(e3);
      return a3.add(new w(c2, {}, { ...k(c2.fs(`xs`), s2 === `hi` ? x.rose500 : s2 === `lo` ? x.jade400 : `#ffffff`, 3), weight: 900 }, s2 === `hi` ? `▲` : s2 === `lo` ? `▼` : `=`)), n2.onTap(() => {
        r2.pick = t4;
      }), { f: n2, nm: i3 };
    });
    U(g2, () => {
      let e3 = r2.pick;
      S2.forEach(({ f: t4, nm: n2 }, r3) => {
        t4.disc.shown = r3 === e3, n2.glow = r3 === e3;
      }), c2.dirty();
    }, a2);
    let E2 = n(t3?.pts ?? 0), D2 = g2.put(Ve(c2, { dir: `row`, align: `center`, gap: 6, pad: [6, 14, 6, 4] }), () => [4, 0], (e3, t4, n2) => {
      n2.lay.maxW = Math.min(440, e3 * 0.52);
    }), O2 = D2.add(new G(c2, {}, E2.i, 48));
    O2.onTap(() => q(O2));
    let A2 = D2.add(new T(c2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 })), j2 = A2.add(new T(c2, { dir: `row`, align: `center`, gap: 4 }));
    j2.add(new w(c2, {}, k(c2.fs(`sm`), x.gold200, 3.5), J(E2.i))), j2.add(new V(c2, {}, o(`ui.win.arena`), Ze(), 20));
    let M2 = A2.add(new T(c2, { dir: `row`, align: `end`, gap: 6 }));
    M2.add(new w(c2, { shrink: 0 }, k(c2.fs(`xl`), `#ffffff`, 4), t3 ? s(t3.pts) : `—`)), M2.add(new w(c2, { shrink: 1, pad: [0, 0, 2, 0] }, k(c2.fs(`xs`), x.gold200, 3), o(`ui.arena.pts`)));
    let N2 = g2.put(new C(c2, { dir: `col`, align: `stretch`, gap: 4, pad: [6, 8] }, `hud`, y.hud), (e3, t4, n2) => [e3 - 8 - n2.mw, t4 - 6 - n2.mh], (e3, t4, n2) => {
      n2.lay.maxW = e3 * 0.6;
    });
    R(N2, () => String(r2.pick), () => ot(c2, N2, r2, i2, a2), a2);
  }, a2);
}
var Ze = () => [[`sword-clash`, o(`ui.arena.rule`, { n: 5, d: 2 })], [`laurels`, o(`ui.arena.seasonRule`, { n: 4 })]], $ = () => l.dev === `phone`, Qe = () => {
  let e2 = `art/win-arena-stage-tam-${$() ? `m` : `d`}`;
  return i(a(e2) ? e2 : a(`art/win-arena-stage`) ? `art/win-arena-stage` : `art/win-arena`);
}, $e = { mid: [0.523, 0.6], left: [0.29, 0.545], right: [0.745, 0.545] }, et = { mid: [0.496, 0.499], left: [0.173, 0.459], right: [0.813, 0.459] }, tt = { mid: $e.mid, left: [0.2, 0.545], right: [0.82, 0.545] }, nt = (e2) => $() ? Math.min(1, e2.inner() / Y(e2.root, 375)) : 1;
function rt(e2, t2, r2, i2, a2) {
  let d2 = e2.root, p2 = $(), h2 = (e3) => Y(d2, e3), g2 = (e3) => Ne(d2, e3), _2 = (e3, t3, n2) => De(d2, e3, t3, n2), y2 = !p2 && l.dev === `tablet` && e2.inner() < h2(860), b2 = t2.add(new Fe(d2, {}, Qe(), { full: true, halo: false, fillH: () => Math.min(e2.bodyMax(b2), h2(p2 ? 527 : 601.5)) })), x2 = b2.add(new Z(d2, {}));
  let arenaStatsCaption = null;
  R(x2, () => JSON.stringify([m.msg?.pts, m.msg?.win, m.msg?.lose, p2]), () => {
    let e3 = m.msg, t3 = e3?.pts ?? 0, r3 = n(t3), i3 = r3.next ? o(`ui.arena.toTier`, { n: s(r3.next - t3), tier: J(r3.i + 1) }) : o(`ui.arena.topTier`), a3 = e3 ? `${e3.win} ${o(`ui.arena.winShort`)} · ${e3.lose} ${o(`ui.arena.loseShort`)}` : `—`;
    if (p2) {
      let n2 = x2.put(new T(d2, { dir: `row`, align: `center`, gap: h2(5) }), () => [h2(68.6), h2(4)]);
      n2.add(new w(d2, {}, _2(13), J(r3.i))), n2.add(new V(d2, {}, o(`ui.win.arena`), Ze(), Math.round(h2(17))));
      let c3 = (e4, t4) => (r4, i4, a4) => [h2(t4), n2.y + n2.h / 2 + h2(e4) - a4.mh / 2], l3 = x2.put(new G(d2, {}, r3.i, Math.round(h2(58))), c3(19, 6));
      l3.onTap(() => q(l3));
      let u3 = x2.put(new T(d2, { dir: `row`, align: `end`, gap: h2(6) }), c3(21.5, 66));
      u3.add(new w(d2, {}, _2(24, Pe, 900), e3 ? s(e3.pts) : `—`)), u3.add(new w(d2, { pad: [0, 0, h2(5), 0] }, _2(13.5), o(`ui.arena.pts`))), x2.put(new w(d2, {}, _2(12), a3), c3(40.5, 68));
      let f3 = x2.put(new se(d2, { w: h2(139) }, h2(8.5)), c3(58, 66));
      f3.value = r3.next ? Math.min(1, Math.max(0, (t3 - r3.min) / (r3.next - r3.min))) : 1, arenaStatsCaption = x2.put(new w(d2, {}, _2(11), i3), c3(73, 66));
      return;
    }
    let c2 = x2.put(new G(d2, {}, r3.i, Math.round(h2(81))), () => [h2(18), h2(16.5)]);
    c2.onTap(() => q(c2));
    let l2 = x2.put(new T(d2, { dir: `col`, align: `start`, gap: h2(4) }), () => [h2(106.5), h2(13)]), u2 = l2.add(new T(d2, { dir: `row`, align: `center`, gap: h2(7.5) }));
    u2.add(new w(d2, {}, _2(22), J(r3.i))), u2.add(new V(d2, {}, o(`ui.win.arena`), Ze(), Math.round(h2(30))));
    let f2 = l2.add(new T(d2, { dir: `row`, align: `end`, gap: h2(16) }));
    f2.add(new w(d2, {}, _2(40, Pe, 900), e3 ? s(e3.pts) : `—`)), f2.add(new w(d2, { pad: [0, 0, h2(4), 0] }, _2(22), o(`ui.arena.pts`))), l2.add(new w(d2, {}, _2(19), a3));
    let g3 = x2.put(new T(d2, { dir: `col`, align: `start`, gap: h2(4) }), () => [h2(86), l2.y + l2.h + h2(4)]), v2 = g3.add(new se(d2, { w: h2(202), pad: [0, 0, 0, h2(2)] }, h2(11)));
    v2.value = r3.next ? Math.min(1, Math.max(0, (t3 - r3.min) / (r3.next - r3.min))) : 1, g3.add(new w(d2, {}, _2(17), i3));
  }, a2);
  let S2 = b2.add(new Z(d2, {})), E2 = h2(p2 ? 8 : 22);
  R(S2, () => JSON.stringify([m.msg?.season ?? null, p2]), () => {
    let t3 = m.msg?.season, n2 = S2.put(new T(d2, { dir: `col`, align: `end`, gap: h2(p2 ? 3 : 4) }), (e3, t4, n3) => [e3 - E2 - n3.mw, h2(p2 ? 7 : 14)]);
    if (t3 && !p2) {
      let r4 = n2.add(new T(d2, { dir: `row`, align: `center`, gap: h2(8) }));
      r4.add(new ie(d2, `calendar`, Math.round(h2(25)))), r4.add(new w(d2, {}, _2(20), o(`ui.arena.weekOf`, { w: t3.week, n: 4 }))), r4.onTap(() => M(e2.scene, N(r4), o(`ui.arena.seasonChip`, { s: ye(), w: t3.week, n: 4 }), [t3.best ? o(`ui.arena.seasonBest`, { tier: J(t3.best) }) : ``, t3.best >= 2 ? o(`ui.arena.seasonNext`, { tier: J(t3.best - 1) }) : ``].filter(Boolean).join(` · `)));
    }
    let r3 = n2.add(new w(d2, { pad: [0, h2(p2 ? 7.4 : 0), 0, 0] }, _2(p2 ? 16.5 : 26), ``)), i3 = p2 && l.touch ? S2.put(new w(d2, {}, _2(10.5), ``), (e3, t4, n3) => [e3 - E2 - n3.mw, (arenaStatsCaption?.y ?? 0) + (arenaStatsCaption?.h ?? 0) + h2(4)]) : n2.add(new w(d2, {}, _2(p2 ? 10.5 : 17), ``));
    for (let e3 of [r3, i3]) e3.onTap(() => M(e3.scene, N(e3), Je)), e3.tapMin = p2 ? 40 : 28;
    U(S2, () => {
      let e3 = Ee();
      r3.text = e3 ? o(`ui.arena.rank`, { n: e3 }) : o(`ui.arena.unranked`), i3.text = o(`ui.arena.settle`, { time: v((f.sec, je())) });
    }, a2);
  }, a2);
  let k2 = b2.add(new Z(d2, {}));
  l.dev === `tablet` && b2.c.moveAbove(x2.c, k2.c), R(k2, () => JSON.stringify([!!m.msg, m.msg?.opps ?? null, r2.pick, u.power, p2]), () => it(d2, b2, k2, r2, a2, y2), a2);
  let j2 = b2.add(new Z(d2, {}));
  return R(j2, () => JSON.stringify([m.msg?.opps?.[r2.pick] ?? null, !!m.msg?.left, p2]), () => {
    let e3 = m.msg, t3 = e3?.opps?.[r2.pick];
    if (!t3) return;
    let n2 = _e(t3), i3 = p2 ? 131.5 : 109.5, a3 = (e4, t4) => e4 - h2(i3) - t4.mh / 2, s2 = o(`ui.arena.winLose`, { w: c(n2.w), l: c(n2.l) }), l2 = h2(p2 ? 14.4 : y2 ? 24 : 110), u2 = j2.put(new w(d2, {}, _2(p2 ? 13 : 20), s2), (e4, t4, n3) => [l2, a3(t4, n3)]);
    if (!p2) {
      let e4 = j2.put(new C(d2, { w: h2(1.5), h: h2(36) }, `arena-c-rule`, { r: 1, fill: `rgba(255,255,255,0.75)` }), (e5, t4, n3) => [Math.max(y2 ? 0 : h2(349), u2.x + u2.w + h2(20)), a3(t4, n3)]);
      j2.put(new w(d2, {}, _2(20), o(`ui.arena.winGain`)), (t4, n3, r3) => [e4.x + h2(24), a3(n3, r3)]);
    }
    let f2 = new oe(d2, { gap: h2(p2 ? 7 : 13) }, be(true), h2(p2 ? 42 : 58.5) / O(), { exact: true });
    ae(f2.cells), j2.put(f2, (e4, t4, n3) => [p2 || y2 ? e4 - h2(12) - n3.mw : h2(517), a3(t4, n3)]), e3?.left || j2.put(new A(d2, {}, p2 ? _2(9.5, `#ffffff`, 700) : { px: g2(13), weight: 700, color: D.body }, 1.2, 3, o(`ui.arena.buyNote`)), (e4, t4) => [l2, t4 - h2(i3) + h2(p2 ? 11 : 16)]).setWrap(h2(p2 ? 150 : 380));
  }, a2), at(d2, b2, r2, i2, a2, nt(e2), y2);
}
function it(e2, t2, n2, r2, i2, a2 = false) {
  let s2 = m.msg, c2 = s2?.opps ?? [], l2 = $(), u2 = (t3) => Y(e2, t3), f2 = (t3) => Ne(e2, t3), h2 = (t3, n3, r3) => De(e2, t3, n3, r3), g2 = (t3) => {
    t3(n2.put(new C(e2, { dir: `col`, align: `stretch`, gap: u2(6), pad: u2(l2 ? 10 : 16), w: u2(l2 ? 230 : 380) }, `arena-c-card`, y.card), (e3, t4, n3) => [(e3 - n3.mw) / 2, t4 * (l2 ? 0.4 : 0.5) - n3.mh / 2]));
  };
  if (!s2) {
    g2((t3) => t3.add(new P(e2, {}, { rows: 2, retry: () => p(`arenaInfo`, {}) })));
    return;
  }
  if (!c2.length) {
    g2((t3) => {
      t3.add(new W(e2, {}, { px: f2(l2 ? 14 : 22), weight: 800, color: D.title, align: `center` }, o(`ui.arena.noOppsTitle`), 1.2)), t3.add(new W(e2, {}, { px: f2(l2 ? 10.5 : 15), weight: 600, color: D.sub, align: `center` }, o(`ui.arena.noOppsSub`), 1.3));
    });
    return;
  }
  let v2 = l2 ? et : a2 ? tt : $e, x2 = Math.min(r2.pick, c2.length - 1), T2 = c2.map((e3, t3) => t3).filter((e3) => e3 !== x2), E2 = () => [t2, 0, 0, t2.w, t2.h];
  n2.put(new Te(e2, u2(l2 ? 112 : 244), u2(l2 ? 25 : 42)), (e3, t3, n3) => [e3 * v2.mid[0] - n3.mw / 2, t3 * v2.mid[1] - n3.mh / 2]);
  let O2 = (t3, i3, a3, s3) => {
    let p2 = c2[t3], m2 = Math.round(u2(l2 ? a3 ? 130 : 103 : a3 ? 214 : 158)), g3 = n2.put(new X(e2, _(p2), m2, s3, { frame: E2 }), (e3, t4, n3) => [e3 * i3[0] - n3.mw / 2, t4 * i3[1] - m2 * 1.02]);
    g3.under.lay.dy = -Math.round(m2 * 0.17), g3.under.lay.gap = u2(4.5);
    let v3 = u2(l2 ? a3 ? 100 : 96 : 250), y2 = g3.under.add(new A(e2, {}, { ...h2(l2 ? 12.5 : a3 ? 19.5 : 19), align: `center` }, 1.1, l2 ? 2 : 1, Q(p2)));
    Ie(y2, f2(l2 ? 12.5 : a3 ? 19.5 : 19), v3, l2 ? 2 : 1), fe(y2, v3);
    let x3 = g3.under.add(new C(e2, { dir: `row`, align: `center`, justify: `center`, gap: u2(l2 ? 3 : 6), h: u2(l2 ? 18 : 30), pad: [0, u2(l2 ? 12 : 22)] }, `arena-c-pw`, le)), T3 = (e3) => ({ px: f2(l2 ? 12.5 : 20), weight: 900, color: `#ffffff`, halo: `#b5420c`, stroke: l2 ? 2 : 2.5, shadowY: 0, italic: l2 && e3 });
    x3.add(new w(e2, {}, T3(true), o(`ui.power.short`))), x3.add(new w(e2, {}, T3(false), d(p2.power))), a3 && p2.bot && g3.under.add(new C(e2, { dir: `row`, align: `center`, justify: `center`, h: u2(l2 ? 14 : 24), pad: [0, u2(l2 ? 8 : 14)] }, `arena-c-bot`, b(S.white, Math.round(u2(l2 ? 14 : 24)), true, l2))).add(new w(e2, {}, { px: f2(l2 ? 10 : 16), weight: 800, color: D.title }, o(`ui.arena.botTag`))), g3.onTap(() => {
      r2.pick = t3;
    }), g3.tapMin = l2 ? 40 : 28;
  };
  T2[0] !== void 0 && O2(T2[0], v2.left, false, 1), T2[1] !== void 0 && O2(T2[1], v2.right, false, 3), O2(x2, v2.mid, true, 0);
}
function at(e2, t2, n2, r2, i2, a2 = 1, s2 = false) {
  let c2 = $(), l2 = (t3) => Y(e2, t3), u2 = (t3) => Y(e2, t3) * a2, d2 = (t3) => Ne(e2, t3), f2 = c2 ? u2(221.5) : l2(232), h2 = l2(c2 ? 47 : 60), g2 = c2 ? u2(121) : l2(146), _2 = l2(c2 ? 42.5 : 45), v2 = (e3) => c2 ? u2(11) : e3 - l2(12.5) - f2, y2 = (e3) => e3 - l2(c2 ? 45 : 11), b2 = t2.add(new Z(e2, {}));
  R(b2, () => `${!!m.msg?.left}|${!!m.msg?.opps?.length}`, () => {
    let t3 = !!m.msg?.opps?.length, n3 = !!m.msg?.left;
    if (t3 && !n3) {
      b2.put(new pe(e2, {}, `arena`, () => p(`arenaInfo`, {}), { variant: `gold`, dims: { w: f2, h: h2 }, px: d2(c2 ? 16 : 20) }, true), (e3, t4, n4) => [v2(e3) + (f2 - n4.mw) / 2, y2(t4) - n4.mh]);
      return;
    }
    let a3 = b2.put(new Ae(e2, f2, h2, { icon: l2(c2 ? 30 : 38), px: d2(c2 ? 18 : 23), sub: d2(c2 ? 13.5 : 17), gap: l2(c2 ? 12 : 14) }, r2.fight), (e3, t4) => [v2(e3), y2(t4) - h2]);
    t3 || a3.btn.set({ disabled: true, reason: o(`ui.arena.noOpps`) }), U(a3, () => {
      a3.set(o(`ui.arena.runs`, { n: m.msg?.left ?? 0, max: 5 }), r2.fighting.on);
    }, i2);
  }, i2);
  let x2 = t2.put(K(new I(e2, {}, { variant: `line`, icon: `cycle`, text: o(`ui.arena.refresh`), px: d2(c2 ? 14 : 18), dims: { w: g2, h: _2 } }, r2.refresh), _2), (e3, t3) => [c2 ? u2(240) : e3 - l2(12.5) - f2 - l2(14) - g2, y2(t3) - h2 / 2 - _2 / 2]);
  U(x2, () => {
    K(x2.set({ busy: r2.refreshing.on }), _2);
  }, i2);
  let S2 = [[`podium-winner`, o(`ui.arena.top`), (e3) => ke(e3, i2)], [`shield`, o(`ui.arena.defLog`), (e3) => Me(e3)], [`laurels`, o(`ui.arena.tiers`), (e3) => q(e3)], [`shop`, o(`ui.arena.shop`), () => {
    n2.view = `shop`;
  }]], C2 = [];
  if (c2) {
    let n3 = (e3) => (e3 - l2(12)) / 4;
    S2.forEach(([r3, i3, a3], o2) => {
      let s3 = t2.put(new T(e2, { dir: `row`, align: `center`, gap: l2(5) }), (e3, t3, r4) => [l2(6) + o2 * n3(e3) + (n3(e3) - r4.mw) / 2, t3 - l2(21.5) - r4.mh / 2], (e3, t3, r4) => {
        let i4 = n3(e3) - l2(19) - l2(5) - l2(4);
        Math.abs(i4 - c3) > 0.5 && (c3 = i4, j(r4.kids[1], d2(12), i4, 0.7));
      }), c3 = -1;
      s3.add(new ie(e2, r3, Math.round(l2(19)))), s3.add(new w(e2, {}, { px: d2(12), weight: 800, color: D.title }, i3)), s3.tapMin = 40, s3.onTap(() => a3(s3)), C2.push(s3);
    });
  } else {
    let n3 = s2 ? [0, 1, 2, 3].map((e3) => 13 + e3 * (_2 / l2(1) + 8)) : [13, 135, 259, 382];
    S2.forEach(([r3, i3, a3], o2) => {
      let c3 = t2.put(K(new I(e2, {}, s2 ? { variant: `line`, icon: r3, tip: i3, dims: { w: _2, h: _2, pad: 0 } } : { variant: `line`, icon: r3, text: i3, px: d2(16.5), iconSize: l2(18), dims: { w: l2(116), h: _2, pad: [0, l2(5)] } }, () => a3(c3)), _2), (e3, t3) => [l2(n3[o2]), y2(t3) - h2 / 2 - _2 / 2]);
      C2.push(c3);
    });
  }
  return { top: C2[0], def: C2[1], lad: C2[2] };
}
function ot(e2, t2, n2, r2, i2) {
  let a2 = m.msg, s2 = a2?.opps[n2.pick];
  if (!a2) {
    t2.add(new P(e2, {}, { rows: 2, retry: () => p(`arenaInfo`, {}) }));
    return;
  }
  if (!s2) {
    t2.add(new F(e2, {}, { icon: `sword-clash`, title: o(`ui.arena.noOpps`) }));
    return;
  }
  let l2 = _e(s2), u2 = t2.add(new T(e2, { dir: `row`, align: `center`, justify: `between`, gap: 8 }));
  u2.add(new w(e2, { shrink: 1 }, { px: e2.fs(`sm`), weight: 700, color: D.title }, Q(s2))), u2.add(new w(e2, {}, { px: e2.fs(`xs`), weight: 500, color: D.title }, o(`ui.arena.winLose`, { w: c(l2.w), l: c(l2.l) })));
  let d2 = t2.add(new T(e2, { dir: `row`, align: `center`, gap: 6 }));
  d2.add(new w(e2, {}, { px: e2.fs(`xs`), weight: 700, color: a2.left ? x.navy700 : D.down }, o(`ui.arena.runs`, { n: a2.left, max: 5 }))), d2.add(new T(e2, { grow: 1 })), st(e2, d2, r2, i2);
}
function st(e2, t2, n2, r2) {
  let i2 = t2.add(new T(e2, { dir: `row`, align: `center`, gap: 6 }));
  R(i2, () => `${!!m.msg?.left}|${!!m.msg?.opps?.length}`, () => {
    let t3 = !!m.msg?.left, a2 = i2.add(new I(e2, {}, { size: l.ctl, variant: `soft`, icon: `cycle`, tip: o(`ui.arena.refresh`) }, n2.refresh)), s2 = t3 ? i2.add(new I(e2, {}, { size: l.ctl, variant: `gold`, icon: `sword-clash`, text: o(`ui.arena.fight`) }, n2.fight)) : null;
    t3 || i2.add(new pe(e2, {}, `arena`, () => p(`arenaInfo`, {}), void 0, true)), U(i2, () => {
      a2.set({ busy: n2.refreshing.on }), s2?.set({ busy: n2.fighting.on });
    }, r2);
  }, r2);
}
function ct(e2, t2, n2, r2) {
  if (l.short) {
    let n3 = t2.add(new w(e2, { shrink: 1 }, { px: e2.fs(`xs`), weight: 700, color: x.navy700 }, ``));
    U(n3, () => {
      n3.text = Ee() ? o(`ui.arena.rank`, { n: Ee() }) : o(`ui.arena.unranked`);
    }, r2), t2.add(new T(e2, { grow: 1 }));
  }
  let i2 = t2, a2 = (e3, t3) => ({ size: l.ctl, variant: `line`, icon: e3, text: t3 }), s2 = i2.add(de(new I(e2, {}, a2(`podium-winner`, o(`ui.arena.top`)), () => ke(s2, r2)))), c2 = i2.add(de(new I(e2, {}, a2(`shield`, o(`ui.arena.defLog`)), () => Me(c2)))), u2 = i2.add(de(new I(e2, {}, a2(`laurels`, o(`ui.arena.tiers`)), () => q(u2))));
  return i2.add(de(new I(e2, {}, a2(`shop`, o(`ui.arena.shop`)), () => {
    n2.view = `shop`;
  }))), { top: s2, lad: u2, def: c2 };
}
function lt(e2, t2, r2, i2) {
  let a2 = e2.root, u2 = m.result, d2 = l.short, f2 = l.narrow && !d2, p2 = !l.narrow, g2 = xe(), v2 = u2.pts - u2.delta, y2 = n(u2.pts), b2 = y2.i > n(v2).i, S2 = qe(e2, t2), O2 = (e3, t3, n2, r3, i3) => {
    let o2 = S2.put(new X(a2, _(e3), g2, t3, { ko: r3 }), (e4, t4, r4) => [e4 * n2 - r4.mw / 2, t4 * (d2 ? 0.9 : 0.92) - r4.mh], (e4, t4, n3) => {
      n3.lay.w = e4 * 0.22, o2.maxW = e4 * 0.22;
    }).under.add(new me(a2, {}, { name: Q(e3), realm: 0, realmShown: false, glow: i3 }));
  };
  O2(u2.a, 1, d2 ? 0.14 : 0.2, u2.win ? 0 : -8, true), O2(u2.b, 3, d2 ? 0.86 : 0.8, u2.win ? 8 : 0, false);
  let A2 = p2 ? H(a2, 70) : d2 ? H(a2, 40) : H(a2, 44), j2 = (e3) => d2 ? 6 : e3 * 0.07;
  u2.win && S2.put(new ie(a2, `crossed-swords`, Math.round(A2 * 1.7)), (e3, t3, n2) => [(e3 - n2.mw) / 2, j2(t3) - A2 * 0.5]);
  let M2 = S2.put(new T(a2, { dir: `col`, align: `center`, gap: d2 ? 2 : 6 }), (e3, t3, n2) => [(e3 - n2.mw) / 2, j2(t3)], (e3, t3, n2) => {
    n2.lay.maxW = e3 * 0.7;
  });
  M2.add(new w(a2, {}, k(A2, u2.win ? `#ffd84a` : `#ffffff`, d2 ? 5 : 7), u2.win ? o(`ui.arena.win`) : o(`ui.arena.lose`)));
  let N2 = M2.add(new T(a2, { dir: `row`, align: `center`, gap: p2 ? 10 : 6 })), P2 = p2 ? H(a2, 38) : H(a2, d2 ? 24 : 26);
  if (N2.add(new w(a2, {}, k(P2, `#ffffff`, p2 ? 5 : 4), `${s(v2)} → ${s(u2.pts)}`)), N2.add(new C(a2, { dir: `row`, align: `center`, pad: p2 ? [2, 12] : [1, 8] }, `ares-d-${u2.delta > 0 ? `up` : `down`}`, { r: E.pill, fill: u2.delta > 0 ? [[0, x.jade400], [1, x.jade600]] : u2.delta < 0 ? [[0, x.rose500], [1, x.rose700]] : [[0, x.ink400], [1, x.ink600]], inset: [[2, `rgba(255,255,255,0.75)`]], drop: [[2, 0, `rgba(20,30,60,0.25)`]] })).add(new w(a2, {}, { px: p2 ? H(a2, 26) : a2.fs(`sm`), weight: 900, color: `#ffffff`, halo: x.navy900, stroke: 3 }, c(u2.delta))), b2) {
    let e3 = M2.add(new T(a2, { dir: `row`, align: `center`, gap: 4 })), t3 = new C(a2, { dir: `row`, align: `center`, pad: p2 ? [6, 22, 6, 30] : [3, 12, 3, 18] }, `ares-tier`, { r: E.pill, fill: [[0, `#fff2a8`], [0.55, `#ffd34d`], [1, `#f2a91c`]], inset: [[1.5, `rgba(255,255,255,0.8)`]], drop: [[3, 0, `rgba(120,70,10,0.3)`]] });
    e3.add(new G(a2, {}, y2.i, p2 ? 78 : d2 ? 34 : 46)), e3.add(t3).add(new w(a2, {}, { px: p2 ? H(a2, 26) : a2.fs(d2 ? `sm` : `md`), weight: 900, color: D.title }, o(`ui.arena.tierUp`, { tier: J(y2.i) }))), B(e3, () => ee(e3, void 0, 0.6, 200));
  }
  let F2 = u2.items.length || u2.tuVi, L2 = (e3) => {
    let t3 = ce(a2, { dir: `row`, align: `center`, justify: `start`, gap: p2 ? 24 : 10, pad: p2 ? [12, 28, 12, 28] : [6, 10], ...e3 }), n2 = t3.add(new T(a2, { dir: `col`, align: `stretch`, shrink: 0, ...p2 && { w: 230 } }));
    te(n2, o(`ui.arena.rewardMatch`)), p2 && t3.add(new C(a2, { w: 1.5, h: 72, shrink: 0 }, `arena-band-rule`, { r: 0, fill: `rgba(216,167,67,0.45)` }));
    let r3 = t3.add(new oe(a2, { gap: p2 ? 18 : 6 }, { items: u2.items, tuVi: u2.tuVi }, p2 ? 90 : d2 ? 36 : 46));
    return ae(r3.cells), t3;
  };
  F2 && d2 ? S2.put(L2({}), (e3, t3, n2) => [(e3 - n2.mw) / 2, t3 - 6 - n2.mh]) : F2 && t2.add(new T(a2, { dir: `col`, align: `stretch`, pad: p2 ? [12, 0, 2, 0] : [8, 0, 2, 0] })).add(L2({}));
  let z2 = r2.add(new T(a2, { dir: f2 ? `col` : `row`, align: f2 ? `start` : `center`, gap: p2 ? 10 : 3, shrink: 1 }));
  R(z2, () => String(m.msg?.left ?? 0), () => {
    let e3 = m.msg?.left ?? 0;
    z2.add(new w(a2, {}, { px: a2.fs(`md`), weight: 800, color: e3 ? x.navy800 : D.down }, o(`ui.arena.runs`, { n: e3, max: 5 }))), z2.add(ne(a2, Math.min(e3, 5), 5, p2 ? 22 : 14));
  }, i2), r2.add(new T(a2, { grow: 1 })), r2.add(new I(a2, {}, { size: l.ctl, variant: `line`, text: o(`ui.arena.closeRes`) }, Le));
  let V2 = r2.add(new I(a2, {}, { size: l.ctl, variant: `gold`, icon: `sword-clash`, text: o(`ui.arena.again`), reason: o(`ui.arena.noRunsLeft`) }, we));
  U(V2, () => {
    V2.set({ disabled: !m.msg?.left });
  }, i2), B(M2, () => {
    if (!u2.win || h()) return;
    S2.flash();
    let e3 = Math.round(M2.w * 0.6), t3 = S2.put(new he(a2, {}, { size: e3, border: 3, color: x.gold300 }), () => [M2.x + M2.w / 2 - e3 * 1.3, M2.y + M2.h / 2 - e3 * 1.3]);
    a2.dirty(), B(t3, () => t3.fire(80, 900));
  });
}
function ut(e2, t2, r2) {
  let i2 = e2.root, a2 = m.result, l2 = $(), u2 = (e3) => Y(i2, e3), d2 = (e3) => Ne(i2, e3), f2 = (e3, t3, n2) => De(i2, e3, t3, n2), p2 = a2.pts - a2.delta, g2 = n(a2.pts), v2 = g2.i > n(p2).i, y2 = t2.add(new Fe(i2, {}, Qe(), { full: true, halo: false, fillH: () => Math.min(e2.bodyMax(y2), u2(l2 ? 527 : 601.5)) })), k2 = () => [y2, 0, 0, y2.w, y2.h], j2 = (e3, t3, n2, r3) => {
    let a3 = Math.round(u2(l2 ? 150 : 200)), o2 = l2 ? 0.52 : 0.6, s2 = y2.put(new X(i2, _(e3), a3, t3, { ko: r3, frame: k2 }), (e4, t4, r4) => [e4 * n2 - r4.mw / 2, t4 * o2 - a3 * 1.02]);
    s2.under.lay.dy = -Math.round(a3 * 0.17);
    let c2 = s2.under.add(new A(i2, {}, { ...f2(l2 ? 12.5 : 19.5), align: `center` }, 1.1, 2, Q(e3)));
    Ie(c2, d2(l2 ? 12.5 : 19.5), u2(l2 ? 110 : 250), 2), fe(c2, u2(l2 ? 110 : 250));
  };
  j2(a2.a, 1, l2 ? 0.24 : 0.3, a2.win ? 0 : -8), j2(a2.b, 3, l2 ? 0.76 : 0.7, a2.win ? 8 : 0);
  let M2 = l2 ? 40 : 66, N2 = y2.put(new T(i2, { dir: `col`, align: `center`, gap: u2(l2 ? 2 : 4) }), (e3, t3, n2) => [(e3 - n2.mw) / 2, u2(l2 ? 6 : 14)]), P2 = N2.add(new T(i2, { dir: `row`, align: `center`, gap: u2(l2 ? 4 : 8) }));
  a2.win && P2.add(new ie(i2, `crossed-swords`, Math.round(u2(M2 * 0.9)))), P2.add(new w(i2, {}, f2(M2, a2.win ? Pe : `#ffffff`, 900), a2.win ? o(`ui.arena.win`) : o(`ui.arena.lose`)));
  let F2 = N2.add(new T(i2, { dir: `row`, align: `center`, gap: u2(l2 ? 6 : 10) }));
  if (F2.add(new w(i2, {}, f2(l2 ? 20 : 32, `#ffffff`, 900), `${s(p2)} → ${s(a2.pts)}`)), F2.add(new C(i2, { dir: `row`, align: `center`, pad: [u2(l2 ? 1 : 2), u2(l2 ? 8 : 12)] }, `ares-c-${a2.delta > 0 ? `up` : a2.delta < 0 ? `down` : `eq`}`, { r: E.pill, fill: a2.delta > 0 ? [[0, x.jade400], [1, x.jade600]] : a2.delta < 0 ? [[0, x.rose500], [1, x.rose700]] : [[0, x.ink400], [1, x.ink600]], drop: [[2, 0, `rgba(20,30,60,0.25)`]] })).add(new w(i2, {}, f2(l2 ? 15 : 24, `#ffffff`, 900), c(a2.delta))), v2) {
    let e3 = N2.add(new T(i2, { dir: `row`, align: `center`, gap: u2(4) }));
    e3.add(new G(i2, {}, g2.i, Math.round(u2(l2 ? 40 : 64)))), e3.add(new C(i2, { dir: `row`, align: `center`, pad: [u2(l2 ? 3 : 5), u2(l2 ? 12 : 20)] }, `ares-c-tier`, b(S.gold, Math.round(u2(l2 ? 26 : 40)), true, l2))).add(new w(i2, {}, { px: d2(l2 ? 14 : 22), weight: 900, color: x.navy950 }, o(`ui.arena.tierUp`, { tier: J(g2.i) }))), B(e3, () => ee(e3, void 0, 0.6, 200));
  }
  if (a2.items.length || a2.tuVi) {
    let e3 = l2 ? 131.5 : 109.5, t3 = y2.put(new w(i2, {}, l2 ? f2(13) : { px: d2(20), weight: 800, color: D.title }, o(`ui.arena.rewardMatch`)), (t4, n3, r3) => [u2(l2 ? 14.4 : 110), n3 - u2(e3) - r3.mh / 2]), n2 = new oe(i2, { gap: u2(l2 ? 7 : 13) }, { items: a2.items, tuVi: a2.tuVi }, u2(l2 ? 42 : 58.5) / O());
    ae(n2.cells), y2.put(n2, (n3, r3, i3) => [Math.max(u2(l2 ? 150 : 373), t3.x + t3.w + u2(l2 ? 10 : 24)), r3 - u2(e3) - i3.mh / 2]);
  }
  let L2 = nt(e2), z2 = (e3) => u2(e3) * L2, te2 = l2 ? z2(221.5) : u2(232), V2 = u2(l2 ? 47 : 60), H2 = l2 ? z2(121) : u2(146), re2 = u2(l2 ? 42.5 : 45), W2 = (e3) => e3 - u2(l2 ? 45 : 11), se2 = y2.put(K(new I(i2, {}, { variant: `gold`, icon: `sword-clash`, text: o(`ui.arena.again`), reason: o(`ui.arena.noRunsLeft`), px: d2(l2 ? 17 : 22), dims: { w: te2, h: V2 } }, we), V2), (e3, t3) => [l2 ? z2(11) : e3 - u2(12.5) - te2, W2(t3) - V2]);
  U(se2, () => {
    K(se2.set({ disabled: !m.msg?.left }), V2);
  }, r2), y2.put(K(new I(i2, {}, { variant: `line`, text: o(`ui.arena.closeRes`), px: d2(l2 ? 14 : 18), dims: { w: H2, h: re2 } }, Le), re2), (e3, t3) => [l2 ? z2(240) : e3 - u2(12.5) - te2 - u2(14) - H2, W2(t3) - V2 / 2 - re2 / 2]);
  let ce2 = y2.put(new T(i2, { dir: `row`, align: `center`, gap: u2(l2 ? 6 : 10) }), (e3, t3, n2) => [l2 ? (e3 - n2.mw) / 2 : u2(16), l2 ? t3 - u2(21.5) - n2.mh / 2 : W2(t3) - V2 / 2 - n2.mh / 2]);
  R(ce2, () => String(m.msg?.left ?? 0), () => {
    let e3 = m.msg?.left ?? 0;
    ce2.add(new w(i2, {}, l2 ? { px: d2(13), weight: 800, color: e3 ? D.title : D.down } : { px: d2(20), weight: 800, color: e3 ? D.title : D.down }, o(`ui.arena.runs`, { n: e3, max: 5 }))), ce2.add(ne(i2, Math.min(e3, 5), 5, Math.round(u2(l2 ? 14 : 22))));
  }, r2), B(N2, () => {
    if (!a2.win || h()) return;
    y2.flash();
    let e3 = Math.round(N2.w * 0.6), t3 = y2.put(new he(i2, {}, { size: e3, border: 3, color: x.gold300 }), () => [N2.x + N2.w / 2 - e3 * 1.3, N2.y + N2.h / 2 - e3 * 1.3]);
    i2.dirty(), B(t3, () => t3.fire(80, 900));
  });
}
export { Ge as win };
