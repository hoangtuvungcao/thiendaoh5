// Thiên Kiếp Lục — src/game/windows/FirstPay.js
import { U as e } from "../core/client.js";
import { Qs as t, Sa as n, as as r, ha as i } from "../data/maps.js";
import { V as a, ln as o } from "../data/liveops.js";
import { n as s, o as c } from "../data/artIndex.js";
import { S as l, _ as u, d, v as f } from "../core/i18nTranslator.js";
import { i as p, r as m } from "../core/gameSessionStore.js";
import { d as h } from "../core/responsiveUiScaler.js";
import { d as g, f as _ } from "../core/windowManagerStore.js";
import { at as v, lt as y, st as b } from "../hud/BossDamageRankingHud.js";
import { t as ee } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as x } from "../core/indexClient.js";
import { Sr as te, _r as S, br as C, gr as w, o as ne, qo as T, uo as re, vr as ie, xr as ae, yr as E, zr as D } from "../network/net.js";
import { C as oe, _ as se } from "../ui/copy.js";
import "../core/assets.js";
import { P as O, Q as k, U as A, dt as j, i as M, n as N, r as P, rt as F, tt as ce } from "../ui/canvasFlexLayoutNode.js";
import { r as I } from "../ui/parts.js";
import { I as L } from "../ui/layout.js";
import { M as le, N as R, P as ue, _ as z, n as de } from "../ui/pop.js";
import { a as B } from "../ui/scroll.js";
import { r as fe, t as pe } from "../ui/canvasButtonsAndInputs.js";
import { d as me, m as V, nt as H, zt as he } from "../ui/window.js";
import { Dt as ge, i as _e, li as ve } from "../data/itemsAndEquipmentCatalog.js";
import { t as U } from "../data/money.js";
import { t as W } from "../ui/modal.js";
import { t as ye } from "../engine/aura.js";
import { i as be, n as xe } from "../ui/claim.js";
var Se = [1, 2, 3], Ce = `art/napdau-stage`, G = `art/napdau-stage-tam-m`, we = `art/win-soDuyen`, Te = (e2) => {
  let t2 = i();
  return t2 === void 0 ? 0 : n(t2) + (e2 - 1) * 864e5;
}, Ee = (e2) => e2 >= 3600 ? oe(e2 * 1e3).replace(/(\d) /g, `$1 `) : v(e2), De = (e2) => !T.wallet.topupN || T.wallet.topupVnd < e2, Oe = (e2) => D(e2).replace(/ /g, ` `), ke = (e2) => r.findIndex((t2, n2) => !a(e2, n2));
function Ae(e2, t2, n2) {
  let i2 = r[t2], s2 = T.wallet, c2 = Te(i2.day), l2 = i2.need ? Math.min(1, (s2.topupN ? s2.topupVnd : 0) / i2.need) : 1;
  return a(e2, t2) ? { text: u(`ui.welfare.got`), tone: `got`, frac: 1 } : c2 > n2 ? { text: u(`ui.soDuyen.opensIn`, { time: Ee(b(c2, n2)) }), tone: `wait`, frac: l2 } : De(i2.need) ? i2.need ? { text: u(`ui.soDuyen.need`, { have: d(o(s2.topupN ? s2.topupVnd : 0)), need: Oe(i2.need) }).replace(/ \/ /g, ` / `), tone: `need`, frac: l2 } : { text: u(`ui.firstPay.any`), tone: `invite`, frac: l2 } : { text: u(`ui.soDuyen.ready`), tone: `ready`, frac: 1 };
}
var K = { weight: 800, color: `#ffffff`, halo: k.navy900, stroke: 4, shadowY: 1 }, je = () => f.narrow && !f.short, q = (e2, t2) => (je() ? t2 * A() / h() : t2 * A() * e2.tz) * O(), J = (e2, t2) => je() ? H(t2, e2) / h() : H(t2, e2), Me = 0.62, Ne = class extends V {
  wFn;
  hFn;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2, n2), this.wFn = r2, this.hFn = i2;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.hFn();
    super.arrange(e2, t2, this.wFn(), i2 < 0 ? (this.parent?.h ?? 2) - 2 : i2);
  }
}, Pe = (e2, t2) => (n2, r2, i2) => {
  n2.save(), n2.globalCompositeOperation = `destination-in`;
  let a2 = e2 === `x` ? n2.createLinearGradient(0, 0, r2, 0) : n2.createLinearGradient(0, 0, 0, i2);
  a2.addColorStop(0, `#000`), a2.addColorStop(t2, `#000`), a2.addColorStop(1, `rgba(0,0,0,0)`), n2.fillStyle = a2, n2.fillRect(0, 0, r2, i2), n2.restore();
}, Fe = Pe(`x`, 0.86), Ie = Pe(`y`, 0.9), Le = class extends P {
  track;
  fill;
  v = 0;
  constructor(e2, t2) {
    super(e2, t2), this.track = this.add(new M(e2, { abs: { x: 0, y: 0 } }, `fp-meter-t`, { r: F.pill, fill: [[0, `#c9d0de`], [1, `#d8dee8`]] })), this.fill = this.add(new M(e2, { abs: { x: 0, y: 0 } }, `fp-meter-f`, { r: F.pill, fill: [[0, `#ffe27e`], [0.55, `#fec43a`], [1, `#f6ad10`]] }));
  }
  intrinsic() {
    return [this.lay.w ?? 60, this.lay.h];
  }
  arrange(e2, t2, n2, r2) {
    this.track.lay.w = n2, this.track.lay.h = r2, this.track.measure(), this.fill.lay.w = Math.max(r2, n2 * this.v), this.fill.lay.h = r2, this.fill.measure(), super.arrange(e2, t2, n2, r2);
  }
}, Re = (e2) => [...e2.khoa ? [{ icon: U.khoa, count: y(e2.khoa), name: u(`ui.money.khoa`), amount: e2.khoa }] : [], ...e2.linhThach ? [{ icon: U.linhThach, count: y(e2.linhThach), name: u(`ui.money.linhThach`), amount: e2.linhThach }] : [], ...(e2.items ?? []).filter((e3) => !t[e3.id]?.box).map((e3) => ({ icon: t[e3.id]?.icon ?? ``, count: `×${d(e3.qty)}`, item: { uid: ``, id: e3.id, qty: e3.qty, plus: 0, bound: true, aff: [] } }))], Y = (e2, t2) => e2.onTap(() => `item` in t2 && t2.item ? _e(e2.scene, e2, { item: t2.item }) : z(e2.scene, B(e2), `name` in t2 ? t2.name : ``, `amount` in t2 ? d(t2.amount) : ``)), ze = { r: 12, fill: [[0, `#f8f9fd`], [1, `#e2e8f4`]], drop: [[2, 6, j(0.12)]] }, Be = { r: 12, fill: [[0, `#fff3dc`], [1, `#fde6a8`]], drop: [[2, 6, `rgba(196,133,24,0.22)`]] }, Ve = { r: 12, fill: [[0, `#dde2ec`], [1, `#ccd3e1`]], drop: [[2, 6, j(0.1)]] }, He = { r: 12, fill: [[0, `#fff7e2`], [1, `#feecbb`]] };
function Ue(e2, t2, n2, r2, i2) {
  let a2 = new M(e2, { w: t2, h: n2, dir: `row`, align: `center`, justify: `center` }, `fp-tile`, ze), o2 = a2.add(new he(e2, r2.icon, Math.round(n2 * 0.92)));
  o2.lay.dy = -2, a2.add(new N(e2, { abs: { r: Math.round(n2 * 0.06), b: Math.round(n2 * 0.02) } }, { px: i2, ...K, weight: 900, stroke: 3.5 }, r2.count));
  let s2 = Math.round(n2 * 0.27), c2 = a2.add(new I(e2, s2, `check-mark`));
  return c2.lay.abs = { r: Math.round(n2 * 0.05), y: Math.round(n2 * 0.04) }, c2.shown = false, Y(a2, r2), { p: a2, pic: o2, chk: c2 };
}
function We(e2, t2, n2, r2) {
  let i2 = new P(e2, { w: t2 * 1.15, h: t2, dir: `row`, justify: `center` });
  return i2.add(new he(e2, n2.icon, Math.round(t2 * 0.92))), i2.add(new N(e2, { abs: { r: 0, b: -Math.round(t2 * 0.08) } }, { px: r2, ...K, weight: 900, stroke: 3 }, n2.count)), Y(i2, n2), i2;
}
function Ge(n2) {
  let i2 = f.short, a2 = je(), o2 = (e2, t2) => a2 ? t2 : i2 ? e2 * Me : e2, v2 = (e2, t2) => i2 ? Math.max(12, e2 * Me) : o2(e2, t2), y2 = new W(n2, { title: u(`ui.win.soDuyen`), icon: `hop-tien-binh`, onClose: w, size: (e2, t2) => ({ w: Math.min(a2 ? e2 : 900, e2), maxH: t2 * 0.94 }), pad: [0, 0, 0, 0], footPad: i2 ? [4, 12, 6, 12] : a2 ? [6, 12, 10, 12] : [4, 16, 9, 16] }), D2 = y2.root, oe2 = y2.body.content.add(new P(D2, { dir: `col`, align: `stretch` })), O2 = y2.foot.add(new P(D2, { grow: 1, dir: `col`, align: `center`, gap: J(D2, o2(4, 4)) })), j2 = O2.add(new N(D2, { shrink: 1 }, { px: q(D2, v2(18, 9.5)), weight: 700, color: ce.sub, align: `center` }, ``)), z2 = { minW: J(D2, o2(712, 273)), ...a2 ? {} : { h: J(D2, o2(52, 0)) } }, B2 = O2.add(new pe(D2, {}, { size: `lg`, variant: `gold`, icon: `kim-phieu`, text: u(`ui.firstPay.go`), dims: z2 }, C)), V2 = O2.add(new fe(D2, {}, { size: `lg`, variant: `gold`, icon: `present`, text: ``, dims: z2, ready: () => {
    let e2 = p(), t2 = e2 ? ke(e2) : -1;
    return t2 >= 0 && xe({ k: `first`, i: t2 }, x.sec);
  } }, () => {
    let e2 = p(), t2 = e2 ? ke(e2) : -1;
    t2 >= 0 && be({ k: `first`, i: t2 });
  })), H2 = O2.add(new P(D2, { dir: `row`, align: `center`, gap: J(D2, o2(10, 5)), pad: [J(D2, o2(10, 6)), 0, J(D2, o2(10, 4)), 0] }));
  H2.add(new I(D2, J(D2, o2(26, 14)), `hourglass`, k.navy800, true));
  let U2 = H2.add(new N(D2, { shrink: 1 }, { px: q(D2, v2(22, 10.5)), weight: 800, color: k.navy800 }, ``));
  j2.shown = V2.shown = H2.shown = false, y2.title.shown = false, y2.panel.cloudIf = () => false, y2.panel.add(new de(D2, { abs: a2 ? { r: 6, y: 4 } : { r: 4, y: 6 } }, w, a2 ? 27 / h() : i2 ? 28 : 40));
  let Pe2 = () => (y2.panel.lay.w ?? 900) - 2, Y2 = 0, Ge2 = null, X2 = a2 && c(G) ? G : c(Ce) ? Ce : c(we) ? we : ``, Ke = X2 ? y2.panel.add(new Ne(D2, { abs: { x: 1, y: 1 } }, { url: s(X2), over: a2 ? Ie : Fe, key: a2 ? `fade-b` : `fade-r`, r: F.lg, flat: a2 ? `bottom` : `right`, focus: X2 === G ? [0.5, 0.5] : X2 === Ce ? [0.5, a2 ? 0.62 : 0.45] : [0.12, 0.5] }, () => Y2, () => a2 ? Ge2?.h ?? 0 : j2.shown || H2.shown ? y2.panel.h - y2.foot.h - 2 : -1)) : null;
  Ke && y2.panel.c.moveTo(Ke.c, 1);
  let Z = true, Q = null, qe = [], Je = [], $ = null, Ye = ``, Xe = () => {
    oe2.clear(), qe = [], Je = [], Q = null, $ = null, Ye = ``;
    let e2 = p();
    if (!e2) return;
    let n3 = Pe2(), s2 = J(D2, o2(16, 0)), c2 = a2 ? n3 : Math.round(n3 * (i2 ? 0.5 : 0.54)), l2 = oe2.add(new P(D2, { dir: a2 ? `col` : `row`, align: `stretch`, gap: s2 })), f2 = l2.add(new P(D2, { ...a2 ? { minH: Math.round(n3 * 0.56) } : { w: c2, minH: i2 ? 220 : J(D2, 518) }, shrink: 0, dir: `col`, align: `center`, justify: `start`, pad: a2 ? [J(D2, 3), 6, 0, 6] : [J(D2, o2(4, 0)), 8, J(D2, o2(10, 0)), 8], gap: 0 }));
    Y2 = a2 ? n3 : c2, Ge2 = f2;
    let m2 = a2 ? n3 - 12 : c2 - 16, h2 = f2.add(new N(D2, {}, { px: q(D2, v2(50, 29)), ...K, weight: 900, stroke: a2 ? 3.5 : 5, color: k.gold300 }, u(`ui.win.soDuyen`)));
    R(h2, q(D2, v2(50, 29)), m2, 0.6);
    let g2 = f2.add(new N(D2, { dy: a2 ? 0 : -J(D2, o2(4, 0)) }, { px: q(D2, v2(27, 14)), ...K, weight: 900, stroke: a2 ? 3 : 4 }, u(`ui.soDuyen.day`, { n: r[0].day, realm: u(`ui.realm.${Se[0]}`) })));
    R(g2, q(D2, v2(27, 14)), m2, 0.6);
    let _2 = f2.add(new P(D2, { dir: `row`, align: `center`, gap: J(D2, o2(8, 4)), dy: a2 ? 0 : -J(D2, o2(4, 0)) })), y3 = _2.add(new I(D2, J(D2, o2(30, 16)), `check-mark`));
    y3.shown = false, Q = { l: _2.add(new N(D2, {}, { px: q(D2, v2(24, 14)), ...K, weight: 900, stroke: a2 ? 3 : 4 }, u(`ui.firstPay.any`))), chk: y3 };
    let b2 = i2 ? 84 : J(D2, o2(195, 80)), x2 = Math.min(b2 * 1.7, c2 - 12), S2 = b2 * (a2 ? 1 : 1.1), C2 = Math.min(b2 * 1.75, c2 - 8), w2 = f2.add(new P(D2, { w: x2, h: S2, dir: `row`, align: `center`, justify: `center` })), ne2 = w2.add(new ye(D2, { abs: { x: (x2 - C2) / 2, y: (S2 - C2) / 2 } }, C2, { tilt: -Math.PI / 4, blue: true }));
    f2.c.moveTo(w2.c, 0);
    let T2 = ie(e2, 0), re2 = w2.add(new he(D2, T2 && t[T2.id]?.icon || `hop-tien-binh`, b2)), ae2 = q(D2, v2(27, 14.4)), E2 = f2.add(new le(D2, {}, { px: ae2, ...K, weight: 900, stroke: a2 ? 3 : 4, color: k.gold300, align: `center` }, 1.15, 2));
    E2.setWrap(m2);
    let O3 = a2 ? 30 : J(D2, o2(37, 0)), j3 = f2.add(new M(D2, { dir: `row`, align: `center`, pad: 2, gap: 0, dy: J(D2, o2(2, 1)) }, `fp-switch`, { r: F.pill, fill: `rgba(255,255,255,0.94)`, drop: [[2, 6, `rgba(29,42,72,0.22)`]] })), L2 = (e3, t2, n4) => {
      let r2 = j3.add(new M(D2, { w: t2, h: O3, dir: `row`, align: `center`, justify: `center` }, `fp-sw-off`, null)), i3 = r2.add(new N(D2, {}, { px: q(D2, v2(22, 11.5)), weight: 900, color: k.navy800 }, e3));
      return r2.onTap(n4), { p: r2, l: i3 };
    }, z3 = L2(`+0`, J(D2, o2(116, 52)), () => {
      Z = false, fe2();
    }), de2 = L2(`+10 ★10`, J(D2, o2(164, 82)), () => {
      Z = true, fe2();
    });
    re2.onTap(() => {
      let t2 = ie(e2, 0, Z ? 10 : 0);
      t2 && _e(re2.scene, re2, { item: t2, compare: true });
    }), f2.add(new P(D2, { grow: 1 }));
    let B3 = f2.add(a2 ? new ve(D2, { w: n3 - 8, pad: [0, 2, J(D2, 5), 2] }, J(D2, 7), J(D2, 2), `center`) : new P(D2, { dir: `col`, align: `start`, gap: J(D2, o2(5, 0)) })), fe2 = () => {
      let t2 = Z ? 10 : 0, n4 = te(e2, 0, t2);
      ne2.on = Z, E2.text = T2 ? `${ee.item(T2.id)}${t2 ? ` +${t2} ★${t2}` : ``}` : ``, ue(E2, ae2, m2, 0.6), B3.clear();
      let r2 = (n4?.rows ?? []).map((e3) => [ge[e3.k] ?? ``, se(e3.k), d(e3.from), t2 ? d(e3.to) : ``]);
      n4 && n4.gain > 0 && r2.push([`crossed-swords`, u(`ui.power.title`), ``, `+${d(n4.gain)}`]);
      for (let [e3, t3, n5, i3] of r2) {
        if (a2) {
          let r4 = B3.add(new P(D2, { dir: `row`, align: `center`, gap: J(D2, 2) }));
          r4.add(new I(D2, J(D2, 16), e3)), r4.add(new N(D2, {}, { px: q(D2, 9.2), ...K, stroke: 2.5, weight: 800 }, t3)), r4.add(new N(D2, {}, { px: q(D2, 12), ...K, stroke: 3, weight: 900, color: k.gold300 }, n5 && i3 ? `${n5}→${i3}` : n5 || i3));
          continue;
        }
        let r3 = B3.add(new P(D2, { dir: `row`, align: `center`, gap: J(D2, o2(12, 0)) }));
        r3.add(new I(D2, J(D2, o2(32, 0)), e3));
        let s3 = J(D2, o2(150, 0)), c3 = q(D2, v2(21, 0)), l3 = r3.add(new le(D2, { w: s3, shrink: 0 }, { px: c3, ...K, weight: 800 }, 1.05, 2, t3));
        l3.setWrap(0), R(l3, c3, s3, Math.min(1, Math.max(0.6, 9.5 * A() / c3))) && l3.boxW / l3.k > s3 + 0.5 && l3.setWrap(s3), r3.add(new N(D2, { w: J(D2, o2(48, 0)), shrink: 0 }, { px: q(D2, v2(27, 0)), ...K, weight: 900, align: `right` }, n5)), r3.add(new N(D2, { w: J(D2, o2(112, 0)), shrink: 0 }, { px: q(D2, v2(27, 0)), ...K, weight: 900, color: k.gold300 }, i3 ? n5 ? `→ ${i3}` : i3 : ``));
      }
      for (let [e3, t3] of [[z3, !Z], [de2, Z]]) e3.p.setSkin(t3 ? `fp-sw-on` : `fp-sw-off2`, t3 ? { r: F.pill, fill: [[0, `#fde692`], [1, `#fab723`]], drop: [[1, 2, `rgba(196,133,24,0.35)`]] } : { r: F.pill, fill: [[0, `#f6f8fd`], [1, `#e0e7f7`]] }), e3.l.style({ color: t3 ? k.navy900 : k.navy800 });
      D2.dirty();
    }, pe2 = a2 ? [J(D2, 5), J(D2, 11), 0, J(D2, 15)] : [J(D2, o2(10, 0)), J(D2, o2(14, 0)), 0, 0], V3 = l2.add(new P(D2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, pad: pe2 }));
    V3.add(new N(D2, {}, { px: q(D2, v2(27, 13.5)), weight: 900, color: k.navy900 }, u(`ui.firstPay.gifts`, { n: r[0].day })));
    let H3 = a2 ? 6 : 3, U3 = J(D2, o2(10, 3)), W2 = a2 ? n3 - J(D2, 26) : n3 - c2 - s2 - J(D2, o2(14, 0)), be2 = Math.floor((W2 - U3 * (H3 - 1)) / H3), xe2 = Math.round(be2 * (a2 ? 0.84 : 0.72)), Ce2 = V3.add(new me(D2, { dy: J(D2, o2(8, 4)) }, { cols: H3, gap: U3, rowGap: J(D2, o2(13, 3)), width: () => V3.w ? V3.w - pe2[1] - pe2[3] : W2 }));
    for (let e3 of Re(r[0].reward)) {
      let t2 = Ue(D2, be2, xe2, e3, q(D2, v2(23, 12)));
      Ce2.add(t2.p), qe.push(t2);
    }
    fe2();
    let G2 = () => V3.add(new M(D2, { h: 1, dy: 0 }, `fp-rule`, { r: 0, fill: `#e3e6ed` }));
    V3.add(new P(D2, { h: J(D2, o2(22, 8)) })), r.forEach((r2, i3) => {
      if (!i3) return;
      G2();
      let s3 = ie(e2, i3), c3 = V3.add(new M(D2, { dir: `col`, align: `stretch`, gap: J(D2, o2(2, 1)), pad: [J(D2, o2(8, 5)), J(D2, o2(4, 2)), J(D2, o2(10, 6)), J(D2, o2(2, 4))] }, `fp-day`, null));
      c3.add(new N(D2, {}, { px: q(D2, v2(20, 10.5)), weight: 900, color: k.navy900, maxLines: 1 }, u(`ui.soDuyen.day`, { n: r2.day, realm: u(`ui.realm.${Se[i3]}`) })));
      let l3 = c3.add(new P(D2, { dir: `row`, align: `center`, gap: J(D2, o2(12, 8)) }));
      if (s3) {
        let e3 = l3.add(new he(D2, t[s3.id]?.icon || `hop-tien-binh`, J(D2, o2(68, 38))));
        e3.onTap(() => _e(e3.scene, e3, { item: s3, compare: true }));
      }
      let d2 = l3.add(new P(D2, { dir: `col`, align: `stretch`, gap: J(D2, o2(5, 2)), grow: 1, shrink: 1 })), f3 = d2.add(new P(D2, { dir: `row`, align: `center`, gap: J(D2, o2(8, 6)) })), p2 = a2 ? f3.add(new P(D2, { dir: `col`, align: `start`, gap: J(D2, 2), grow: 1, shrink: 1 })) : f3, m3 = p2.add(new N(D2, { shrink: 0 }, { px: q(D2, v2(21, 11.8)), weight: 900, color: k.rose700 }, s3 ? ee.item(s3.id) : ``));
      a2 || f3.add(new P(D2, { grow: 1 }));
      let h3 = (a2 ? p2 : d2).add(new P(D2, { dir: `row`, align: `center`, gap: J(D2, o2(6, 3)) })), g3 = h3.add(new I(D2, J(D2, o2(20, 11)), `hourglass`, k.ink500, true)), _3 = h3.add(new I(D2, J(D2, o2(22, 12)), `check-mark`));
      g3.shown = _3.shown = false;
      let y4 = h3.add(new N(D2, { shrink: 1 }, { px: q(D2, v2(16, 9.7)), weight: 800, color: ce.sub }, ``)), b3 = f3.add(new P(D2, { dir: `row`, align: `center`, gap: J(D2, o2(3, 14)), shrink: 0 }));
      for (let e3 of Re(r2.reward)) b3.add(We(D2, J(D2, o2(42, 27)), e3, q(D2, v2(19, 12))));
      let x3 = (a2 ? p2 : d2).add(new Le(D2, { h: J(D2, o2(12, 6)), ...a2 ? { w: J(D2, 148) } : {} })), te2 = Re(r2.reward).length, S3 = te2 * J(D2, o2(42, 27)) * 1.15 + (te2 - 1) * J(D2, o2(3, 14)), C3 = (a2 ? n3 - J(D2, 26) : W2) - J(D2, o2(4, 2)) - J(D2, o2(2, 4)) - (s3 ? J(D2, o2(68, 38)) + J(D2, o2(12, 8)) : 0) - S3 - J(D2, o2(8, 6)) - J(D2, 14);
      R(m3, q(D2, v2(21, 11.8)), C3, 0.65), Je.push({ i: i3, face: c3, ico: g3, ok: _3, st: y4, bar: x3, fit: [q(D2, v2(16, 9.7)), a2 ? C3 - J(D2, 14) : W2 - J(D2, 110)] });
    }), $ = G2(), $.shown = false;
  }, Ze, Qe = false, $e = () => {
    clearTimeout(Ze), Ze = ae($e);
  }, et = [L(() => {
    let t2 = m.realm;
    e(() => E(t2));
  }), L($e), L(() => {
    let t2 = !!_.windows.soDuyen, n3 = t2 && re(`soDuyen`), r2 = S.open || n3, i3 = u(`ui.win.soDuyen`), a3 = u(`ui.firstPay.go`);
    e(() => {
      t2 && !n3 && g(`soDuyen`, false), y2.setTitle(i3), B2.set({ text: a3 }), r2 && (Qe || (Z = true, ne(`walletGet`, {})), Xe()), Qe = r2, y2.show(r2);
    });
  }), L(() => {
    if (!(S.open || _.windows.soDuyen)) {
      Ye = ``;
      return;
    }
    let t2 = x.sec, n3 = p(), i3 = n3 ? ke(n3) : -1, a3 = r[i3];
    if (!n3) return;
    let o3 = !!a3 && xe({ k: `first`, i: i3 }, t2), s2 = !!a3 && !o3 && De(a3.need), c2 = Ae(n3, 0, t2), d2 = Je.map((e2) => ({ x: e2, s: Ae(n3, e2.i, t2) })), f2 = a3 ? u(`ui.soDuyen.take`, { n: a3.day }) : ``, m2 = a3 && s2 && T.wallet.topupN ? u(`ui.soDuyen.needMore`, { n: Oe(a3.need - T.wallet.topupVnd), day: a3.day }) : ``, h2 = a3 ? ie(n3, i3) : null, g2 = a3 && !o3 && !s2 ? u(`ui.soDuyen.dayOpensFor`, { n: a3.day, time: Ee(b(Te(a3.day), t2)), name: h2 ? ee.item(h2.id) : `` }) : ``, v3 = JSON.stringify([c2, d2.map((e2) => e2.s), o3, s2, f2, m2, g2, l.locale]);
    v3 !== Ye && (Ye = v3, e(() => {
      Q && (Q.l.text = c2.tone === `got` || c2.tone === `ready` ? c2.text : u(`ui.firstPay.any`), Q.l.style({ color: c2.tone === `got` ? `#3fd25a` : c2.tone === `ready` ? k.gold300 : `#ffffff` }), Q.chk.shown = c2.tone === `got`);
      for (let e2 of qe) {
        let t3 = c2.tone === `got` ? Ve : c2.tone === `ready` ? Be : ze;
        e2.p.setSkin(`fp-tile-${c2.tone === `got` || c2.tone === `ready` ? c2.tone : `n`}`, t3), e2.pic.c.setAlpha(c2.tone === `got` ? 0.55 : 1), e2.chk.shown = c2.tone === `got`;
      }
      for (let { x: e2, s: t3 } of d2) e2.st.text = t3.text, R(e2.st, e2.fit[0], e2.fit[1], Math.min(1, Math.max(0.7, 9.5 * A() / e2.fit[0]))), e2.st.style({ color: t3.tone === `got` || t3.tone === `ready` ? k.jade700 : k.ink500 }), e2.ico.shown = t3.tone === `wait`, e2.ok.shown = t3.tone === `got`, e2.bar.shown = t3.tone !== `got`, e2.bar.v = t3.frac, e2.face.setSkin(t3.tone === `ready` ? `fp-day-ready` : `fp-day`, t3.tone === `ready` ? He : null);
      V2.shown = o3, B2.shown = !o3 && !g2, o3 && V2.btn.set({ text: f2 }), V2.sync(), j2.text = m2, j2.shown = !!m2 && B2.shown, U2.text = g2, H2.shown = !!g2, $ && ($.shown = !!g2), D2.dirty();
    }));
  })];
  return { root: D2, destroy: () => {
    clearTimeout(Ze), et.forEach((e2) => e2()), y2.destroy();
  } };
}
var X = { id: `firstPay`, layer: `top`, make: Ge };
export { X as block };
