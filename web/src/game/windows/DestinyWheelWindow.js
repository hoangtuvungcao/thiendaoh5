// Thiên Kiếp Lục — src/game/windows/DestinyWheelWindow.js
import { $ as e, U as t, V as n, at as r, dt as i, rt as a, tt as o } from "../core/client.js";
import { u as s } from "../core/toastNoticeStore.js";
import { Ia as c } from "../data/maps.js";
import { Ss as l, is as u, ps as d } from "../data/tinhVuc.js";
import { v as f } from "../network/track.js";
import { n as p } from "../data/artIndex.js";
import { S as m, _ as h, d as g } from "../core/i18nTranslator.js";
import { r as _, u as v } from "../core/gameSessionStore.js";
import { f as y } from "../core/windowManagerStore.js";
import { nt as b } from "../hud/BossDamageRankingHud.js";
import { a as x } from "../data/shared.js";
import { a as S, o as C } from "../network/net.js";
import { h as w } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { Q as ee, i as te, n as ne, r as T, rt as re, tt as ie } from "../ui/canvasFlexLayoutNode.js";
import { r as E } from "../ui/parts.js";
import { S as ae, c as D } from "../ui/pop.js";
import { P as O, g as k } from "../ui/canvasButtonsAndInputs.js";
import { At as A, Dt as j, Mt as M, kt as N, t as P } from "../ui/window.js";
import { t as F } from "../core/art.js";
import { f as I, h as oe } from "../data/companion.js";
import { A as L, C as R, D as se, E as ce, G as z, K as B, P as le, S as ue, X as de, Y as fe, b as V, d as pe, et as me, j as he, k as H, q as ge, r as U, s as _e, x as W } from "../shared/upA.js";
import { i as ve, l as ye, r as be, s as xe } from "../core/soPage.js";
import { a as Se, c as Ce } from "../core/ml.js";
import { t as we } from "../shared/tabs.js";
var Te = class {
  #e = a(e({ tab: `forge`, pick: null, kind: `thuong`, washUid: null, locks: [], sel: [], fresh: [], gain: 0 }));
  get ui() {
    return n(this.#e);
  }
  set ui(e2) {
    o(this.#e, e2, true);
  }
  #t = r(() => _.ml);
  get st() {
    return n(this.#t);
  }
  set st(e2) {
    o(this.#t, e2);
  }
  #n = r(() => l(this.st));
  get worn() {
    return n(this.#n);
  }
  set worn(e2) {
    o(this.#n, e2);
  }
  #r = r(() => x(_));
  get myLv() {
    return n(this.#r);
  }
  set myLv(e2) {
    o(this.#r, e2);
  }
  #i = r(() => this.myLv >= 54);
  get open() {
    return n(this.#i);
  }
  set open(e2) {
    o(this.#i, e2);
  }
  #a = r(() => _.realm ?? 0);
  get realm() {
    return n(this.#a);
  }
  set realm(e2) {
    o(this.#a, e2);
  }
  #o = r(() => u(this.realm));
  get cap() {
    return n(this.#o);
  }
  set cap(e2) {
    o(this.#o, e2);
  }
  #s = r(() => d(this.realm));
  get lvCap() {
    return n(this.#s);
  }
  set lvCap(e2) {
    o(this.#s, e2);
  }
  #c = r(() => this.st?.lv ?? 0);
  get lv() {
    return n(this.#c);
  }
  set lv(e2) {
    o(this.#c, e2);
  }
  #l = r(() => this.st?.list ?? []);
  get list() {
    return n(this.#l);
  }
  set list(e2) {
    o(this.#l, e2);
  }
  #u = r(() => this.st?.pend);
  get pend() {
    return n(this.#u);
  }
  set pend(e2) {
    o(this.#u, e2);
  }
  #d = r(() => this.st?.free !== c(v()));
  get free() {
    return n(this.#d);
  }
  set free(e2) {
    o(this.#d, e2);
  }
  #f = r(() => this.list.find((e2) => e2.uid === this.ui.pick) ?? this.worn);
  get shown() {
    return n(this.#f);
  }
  set shown(e2) {
    o(this.#f, e2);
  }
  #p = r(() => this.list.find((e2) => e2.uid === this.ui.washUid));
  get washInst() {
    return n(this.#p);
  }
  set washInst(e2) {
    o(this.#p, e2);
  }
  #m = r(() => {
    let e2 = _.ml;
    return e2?.on, e2?.lv, e2?.nurture, e2?.list.length, this.worn?.q, this.worn?.lines, _.power, t(() => e2 ? B(_, i(e2)) : 0);
  });
  get pw() {
    return n(this.#m);
  }
  set pw(e2) {
    o(this.#m, e2);
  }
  #h = r(() => {
    let e2 = this.st, n2 = this.ui.pick, r2 = this.ui.tab === `wash`;
    return e2 ? (e2.on, e2.list.length, e2.pend, t(() => z(_, i(e2), n2, r2, this.pw))) : 0;
  });
  get cmp() {
    return n(this.#h);
  }
  set cmp(e2) {
    o(this.#h, e2);
  }
  #g = r(() => {
    let e2 = this.st, n2 = this.worn, r2 = this.lv, a2 = this.lvCap;
    return e2 && n2 && r2 < a2 ? t(() => {
      let t2 = i(e2);
      return Math.max(0, B(_, { ...t2, lv: r2 + 1 }) - B(_, t2));
    }) : 0;
  });
  get lvNextPw() {
    return n(this.#g);
  }
  set lvNextPw(e2) {
    o(this.#g, e2);
  }
}, G = { id: `menhLuan`, title: () => h(`ui.win.menhLuan`), icon: `menh-luan`, width: 760, phoneH: 0.9, phoneFrame: 634, get tall() {
  return H();
}, get maxHeight() {
  return H() ? 680 : void 0;
}, make: K };
function K(e2) {
  let n2 = e2.root, r2 = new Te(), i2 = r2.ui, a2 = new w(), o2 = (t2) => e2.crash(t2);
  e2.onDispose(() => a2.done()), e2.watch(() => {
    let e3 = y.mlTab;
    e3 && t(() => {
      i2.tab = e3, y.mlTab = ``;
    });
  }), e2.scene.data.set(`ml`, { tab: (e3) => {
    i2.tab = e3;
  } });
  let c2 = (e3, t2) => {
    let n3 = t2;
    return JSON.stringify([e3, { ...t2, ...n3.uids ? { uids: [...n3.uids].sort() } : {}, ...n3.locks ? { locks: [...n3.locks].sort((e4, t3) => e4 - t3) } : {} }, e3 === `mlLevel` || e3 === `mlFeed` ? r2.worn?.uid : null]);
  }, l2 = (e3, t2) => {
    if (a2.on) return;
    if (y.connection !== `ok` || !S.room) {
      s(h(`ui.api.offline`), `error`);
      return;
    }
    let n3 = r2.st, i3 = t2, o3 = i3.uid ?? n3?.on, l3 = new Set(n3?.list.map((e4) => e4.uid)), u3 = n3?.list.find((e4) => e4.uid === o3), d3 = () => false;
    switch (e3) {
      case `mlForge`:
        d3 = () => r2.list.some((e4) => !l3.has(e4.uid));
        break;
      case `mlLevel`:
        d3 = () => r2.st?.on === o3 && (r2.st?.lv ?? 0) > (n3?.lv ?? 0);
        break;
      case `mlEquip`:
        d3 = () => r2.st?.on === o3;
        break;
      case `mlWash`:
        d3 = () => r2.pend?.uid === o3;
        break;
      case `mlKeep`:
        d3 = () => !!n3?.pend && !r2.pend;
        break;
      case `mlSalvage`:
        d3 = () => !!i3.uids?.length && i3.uids.every((e4) => !r2.list.some((t3) => t3.uid === e4));
        break;
      case `mlFeed`:
        d3 = () => {
          let e4 = r2.list.find((e5) => e5.uid === o3);
          return !!e4 && (e4.q !== u3?.q || (e4.f ?? 0) !== (u3?.f ?? 0));
        };
    }
    a2.run(() => C(e3, t2), { key: c2(e3, t2), until: d3 });
  }, u2 = P(), d2 = e2.body.content.add(new be(n2, { dir: `col`, align: `stretch` }, { tint: U, edge: () => [u2[3], u2[0], u2[1], 0] }));
  e2.body.pin(d2);
  let _2 = d2.add(new T(n2, { dir: `col`, align: `stretch` }));
  j(_2, () => `${r2.open}|${!!r2.list.length}`, () => {
    if (d2.shown = r2.open, !r2.open) return;
    let e3 = _2.add(new k(n2, {}, { items: ge(r2.list.length), value: i2.tab }, (e4) => {
      i2.tab = e4;
    }));
    N(e3, () => {
      e3.items = ge(r2.list.length), e3.value = i2.tab;
    }, o2);
  }, o2);
  let v2 = he(e2, () => d2.shown ? d2.mh : 0, { sw: 352, band: () => V(n2, 0, 274), so: true }), { stage: x2, info: z2 } = v2, B2 = L(), H2 = v2.infoW, G2 = x2.tl.add(new _e(n2, { white: !B2, tint: U, h: V(n2, 39, 36), padX: V(n2, 12, 10), px: [W(n2, 17, 11.5), W(n2, 22, 14.5)], label: h(`ui.power.title`), two: B2, icon: V(n2, 30, 29) })), K2 = x2.tr.add(new _e(n2, { white: !B2, tint: U, h: V(n2, 45, 36), padX: V(n2, 12, 14), px: [W(n2, 15, 12), W(n2, 18, 15)], label: h(`ui.ml.tab.level`), two: true, center: true, icon: B2 ? 0 : V(n2, 26, 0) }));
  B2 || (G2.icon.add(new E(n2, V(n2, 30, 0), `broadsword`)), K2.icon.add(new E(n2, V(n2, 26, 0), `upgrade`))), x2.plate.shown = false;
  let q = null, J = null, Ee = -1, Y = true;
  N(x2, () => {
    let e3 = r2.shown, t2 = r2.open, a3 = e3?.q ?? 0;
    R(a3), v2.retint(U), d2.setTint(U), G2.retint(U), K2.retint(U);
    let o3 = Se(a3 || 1, true), s2 = !!e3 && e3.uid === r2.st?.on, c3 = !!e3 && i2.fresh.includes(e3.uid);
    if (x2.art(JSON.stringify([o3, t2, a3, s2, c3, r2.lv, r2.lvCap, !!e3, m.locale]), (i3, l3, u3) => {
      let d3 = (e4, t3) => V(n2, e4, t3), f2 = v2.one || v2.short ? 0 : v2.pd[2], p2 = u3 + v2.top + f2, m2 = v2.short ? Math.min(1, p2 / d3(508, 0)) : 1, g2 = (e4, t3) => d3(e4, t3) * m2, _3 = Math.max(0.7, m2), y2 = v2.cx(l3), b2 = v2.one ? l3 + v2.pd[1] + v2.pd[3] : l3 + v2.pd[3], S2 = y2 - b2 / 2, C2 = -v2.top, w2 = i3.add(new T(n2, { abs: { x: S2 + d3(8, 54), y: C2 + g2(10, 1) }, w: b2 - 2 * d3(8, 54), dir: `col`, align: `stretch`, gap: g2(2, 2) }));
      if (xe(n2, w2, t2 ? e3 ? h(`ui.ml.named`, { q: de(e3.q) }) : h(`ui.ml.noneYet`) : h(`ui.win.menhLuan`), U, W(n2, 33, 24) * _3, { orn: `wheel`, knot: g2(60, 49) }), t2 && e3) {
        let t3 = w2.add(new T(n2, { dir: `row`, justify: `center` })).add(B2 ? new T(n2, { dir: `row`, align: `center`, gap: d3(0, 8) }) : new te(n2, { dir: `row`, align: `center`, gap: d3(8, 0), h: g2(31.5, 0), pad: [0, d3(16, 0)] }, `so-sub-${U.tag}`, { r: re.pill, fill: U.tag }));
        t3.add(new ne(n2, { shrink: 1 }, { px: W(n2, 18, 14) * _3, weight: 800, color: B2 ? ie.body : U.ink }, s2 || c3 ? h(`ui.ml.wornLv`, { lv: r2.lv, max: r2.lvCap }) : h(`ui.ml.preview`))), (B2 || c3) && t3.add(ue(n2, c3 ? h(`ui.item.new`) : de(e3.q), c3 ? ee.danger : oe(fe(e3.q)), W(n2, 15, 12), d3(24, 15.5), d3(9, 7)));
      }
      J = w2;
      let D2 = v2.one && !B2 && !v2.short, O2 = C2 + g2(99, 56), k2 = Math.round(B2 ? d3(0, 208) : Math.min(b2 * 0.955, p2 - g2(99, 0) - g2(D2 ? 18 : 65, 0))), A2 = B2 ? C2 + d3(0, 60) : O2 + g2(D2 ? 6 : 31, 0), j2 = i3.add(new ve(n2, k2, U, void 0, e3 ? ye(a3) : void 0));
      j2.lay.abs = { x: y2 - k2 / 2, y: A2 };
      let M2 = Math.round(k2 * (B2 ? 0.85 : 0.866)), N2 = A2 + k2 / 2 - d3(2, 5);
      if (q = Ce(n2, i3, 2 * y2, u3, e3 || !t2 ? o3 : ``, t2 && !!e3, { s: M2, y: N2 / u3 }), !t2) {
        q.c.setAlpha(0.6);
        let e4 = i3.add(new E(n2, d3(44, 26), `padlock`));
        e4.lay.abs = { x: y2 - d3(22, 13), y: N2 + M2 * 0.17 };
      }
      t2 && !e3 && i3.add(new ae(n2, { abs: { x: y2 - M2 / 2, y: N2 - M2 / 2 }, w: M2, h: M2 }, (e4, t3, n3) => {
        e4.strokeStyle = `rgba(160,140,200,0.6)`, e4.lineWidth = 6 * t3, e4.setLineDash([10 * t3, 8 * t3]), e4.beginPath(), e4.arc(n3 / 2, n3 / 2, n3 / 2 - 4 * t3, 0, Math.PI * 2), e4.stroke();
      }));
      let P2 = A2 + d3(5, 29), F2 = t2 && !!e3 && (s2 || c3), I2 = (G2.shown ? G2.mw : 0) + (F2 ? K2.mw : 0) + d3(6, 0), L2 = B2 || I2 > k2;
      Y = B2 || I2 <= b2 - 2 * d3(2, 0), K2.shown = F2 && Y, x2.tl.lay.abs = { x: L2 ? S2 + d3(2, 17) : y2 - k2 / 2 + d3(1.5, 0), y: P2 - (G2.lay.h ?? 0) / 2 }, x2.tr.lay.abs = { r: l3 - (L2 ? S2 + b2 - d3(2, 18) : y2 + k2 / 2 - d3(4, 0)), y: P2 - (K2.lay.h ?? 0) / 2 };
      let R2 = d3(116, 50);
      if (ce(i3, U, R2, B2 ? S2 + b2 - R2 - 2 : S2 + 2, B2 ? C2 + d3(0, 4) : u3 + f2 - Math.round(R2 * 0.62) - 4, !B2), !v2.one) {
        let e4 = v2.short ? 10 : le(n2, 9);
        i3.add(se(n2, l3 + e4 / 2, C2 + d3(12, 0), u3 + f2 - C2 - d3(12, 0) - d3(20, 0)));
      }
    }), G2.shown = t2 && !!r2.st && !!e3, G2.set(b(r2.pw + r2.cmp), r2.cmp || i2.gain || void 0, b), K2.shown = t2 && !!e3 && (s2 || c3) && Y, K2.set(`${g(r2.lv)}/${g(r2.lvCap)}`), B2 && Ee !== a3) {
      Ee = a3, G2.icon.clear();
      let e4 = Se(a3 || 1, true);
      e4 && G2.icon.add(new F(n2, { w: V(n2, 0, 29), h: V(n2, 0, 29) }, p(e4)));
    }
  }, o2), N(x2, () => {
    let e3 = a2.on && i2.tab === `forge`;
    q?.c.active && q.c.setAlpha(r2.open ? e3 ? 0.92 : 1 : 0.6);
  }, o2);
  let De = (t2, n3) => {
    f.sfx(n3 ? `forge-ok` : `claim`), I(x2.fx, x2.w, x2.h, { color: fe(t2), flash: n3 ? { box: [0.1, 0.18, 0.1, 0.26], mixW: 40, ms: 1080, shape: `ml` } : void 0, wave: n3 ? { x: 0.32, y: 0.3, w: 0.36, border: 4, ms: 1200, delay: 50 } : { x: 0.38, y: 0.36, w: 0.24, border: 3, ms: 1200, delay: 50 } }), e2.scene.events.once(`postupdate`, () => {
      J?.c.active && O(J, 600, 0.85, 150, `Back.easeOut`), q?.c.active && O(q, 600, 0.7, 0, `Back.easeOut`);
    });
  }, X = -1, Z = -1;
  e2.watch(() => {
    let e3 = r2.list.length, n3 = r2.worn?.q ?? 0;
    t(() => {
      if (X >= 0 && e3 > X) {
        let e4 = r2.list.slice(X), t2 = e4.reduce((e5, t3) => me(t3) > me(e5) ? t3 : e5);
        i2.fresh = e4.map((e5) => e5.uid), i2.pick = t2.uid, De(t2.q, t2.q >= 4);
      } else Z > 0 && n3 > Z && De(n3, true);
      X = e3, Z = n3;
    });
  });
  let Q = 0, $ = -1;
  e2.watch(() => {
    let e3 = r2.pw;
    t(() => {
      $ >= 0 && e3 > $ && (i2.gain = e3 - $, clearTimeout(Q), Q = window.setTimeout(() => i2.gain = 0, 2500)), $ = e3;
    });
  }), e2.onDispose(() => clearTimeout(Q)), e2.watch(() => {
    let e3 = i2.washUid, n3 = r2.list, a3 = r2.pend?.uid ?? r2.worn?.uid ?? null;
    (!e3 || !n3.some((t2) => t2.uid === e3)) && t(() => {
      i2.washUid = a3;
    });
  });
  let Oe;
  e2.watch(() => {
    let e3 = i2.washUid;
    e3 !== Oe && (Oe = e3, t(() => {
      i2.locks = [];
    }));
  }), e2.watch(() => {
    let e3 = new Set(r2.list.map((e4) => e4.uid)), n3 = i2.sel, a3 = i2.fresh;
    n3.some((t2) => !e3.has(t2)) && t(() => {
      i2.sel = n3.filter((t2) => e3.has(t2));
    }), a3.some((t2) => !e3.has(t2)) && t(() => {
      i2.fresh = a3.filter((t2) => e3.has(t2));
    });
  }), e2.watch(() => {
    let e3 = i2.tab;
    t(() => {
      D(), e3 !== `bag` && i2.sel.length && (i2.sel = []), e3 !== `bag` && e3 !== `forge` && (i2.pick = null);
    });
  });
  let ke = { w: e2, v: r2, busy: a2, scope: c2, act: l2, infoW: H2 }, Ae = null;
  j(z2, () => String(r2.open), () => {
    Ae &&= (v2.host.foot.remove(Ae), null);
    let t2 = z2.add(new T(n2, { dir: `col`, align: `stretch`, gap: V(n2, 14, 9), grow: 1 }));
    if (!r2.open) {
      we(ke, t2, Ae = v2.host.foot.add(new pe(n2, v2))), v2.host.syncFoot();
      return;
    }
    M(t2, () => i2.tab, (e3, t3) => we(ke, e3, A(v2.host, e3, new pe(n2, v2)), t3), { sc: e2.body, fail: o2 });
  }, o2);
}
export { G as win };
