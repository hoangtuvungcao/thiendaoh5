// Thiên Kiếp Lục — src/game/windows/PlayerFrame.js
import "../core/rolldownRuntime.js";
import { U as e } from "../core/client.js";
import { Wt as t, c as n } from "../data/nguyenThan.js";
import { Qs as r } from "../data/maps.js";
import { $r as i, o as a } from "../data/tinhVuc.js";
import { l as o, p as s } from "../hud/PkModeSelectorHud.js";
import { m as c, n as l, o as ee } from "../data/artIndex.js";
import { S as te, _ as u, d as ne, r as re, v as d } from "../core/i18nTranslator.js";
import { r as f } from "../core/gameSessionStore.js";
import { o as ie, t as ae } from "../core/responsiveUiScaler.js";
import { d as oe } from "../core/windowManagerStore.js";
import { D as se, I as ce, c as le, m as ue, nt as p, rt as de } from "../hud/BossDamageRankingHud.js";
import { t as fe } from "../data/vietnameseDisplayNames.js";
import { c as pe } from "../data/shared.js";
import { a as me } from "../core/indexClient.js";
import { Yo as he, o as ge, qo as _e } from "../network/net.js";
import { i as ve, s as ye } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { t as m } from "../engine/phaser.js";
import { Q as h, a as be, ct as xe, dt as Se, i as Ce, n as g, r as _, rt as we, tt as Te, z as density } from "../ui/canvasFlexLayoutNode.js";
import { i as Ee, n as De, r as Oe } from "../ui/parts.js";
import { I as v, M as ke, T as Ae, _ as y, v as je } from "../ui/layout.js";
import { S as Me, _ as Ne, i as b } from "../ui/pop.js";
import { b as Pe, h as Fe, l as Ie, n as Le, s as Re, t as ze, y as Be } from "../ui/portrait.js";
import { O as Ve, T as He, t as Ue } from "../ui/canvasButtonsAndInputs.js";
import { E as We, J as Ge, O as Ke, Q as qe, k as Je } from "../ui/window.js";
import { X as Ye } from "../data/itemsAndEquipmentCatalog.js";
import { t as Xe } from "../data/money.js";
import { a as x, l as S, s as Ze } from "../core/hubSurface.js";
import { i as Qe } from "../core/nav.js";
import { t as $e } from "../core/vucFlag.js";
m();
function et(e2, t2) {
  return Math.min(1, ...[`l`, `r`, `t`, `b`].map((n2) => t2[n2] / Math.max(1, e2[n2])));
}
var tt = { peace: `lotus`, justice: `sun-priest`, party: `three-friends`, guild: `pagoda`, vuc: `tinh-vuc` }, nt = 1.15;
const playerTouchSize = (root, size) => d.touch ? Math.max(size, 44 * density() / root.k) : size;
const playerChipLayout = (root, height, gap, pad) => ({ dir: `row`, gap, align: `center`, h: playerTouchSize(root, height), ...d.touch ? { minW: playerTouchSize(root, 0), shrink: 0 } : {}, pad });
function C(m2) {
  let C2 = d.narrow, w2 = C2 && !d.short, T = d.dev === `tablet`, rt = w2 ? nt : 1, E = (C2 ? ae : 1) * ie() * rt, D = new ke(m2, { hub: true, cluster: true, zoom: rt, depth: 30, place: () => [y().cornerL / E, y().edgeTop / E] }), it = D.top, O = d.short ? Math.round(26 + (y().face / E - 26) * 0.94) : y().face * rt / E, k = Math.min(1, O / 550), A = C2 ? 100 : Math.round(140 * k), at = A / 2, ot = Math.round(A * (C2 ? 0.06 : 0.1));
  it.lay = { w: O, pad: [ot, 0, 0, 0] };
  let j = C2 ? [11, w2 ? 20 : 16, 10, 4] : [Math.round(5 * k) + (k < 0.95 ? 5 : 0), Math.round(14 * k), Math.round(11 * k) - (k < 0.95 ? 3 : 0), 0], M = C2 || T, st = it.add(new Fe(D, { w: O, dir: M ? `col` : `row`, align: `stretch`, gap: M ? 3 : Math.round(10 * k), pad: j }, `pfSlim`, x())), ct = M ? st.add(new _(D, { dir: `row`, align: `start`, gap: 6 })) : st, lt = -(ot + j[0]), N = A + (w2 ? -8 : C2 ? -4 : Math.round(2 * k)), ut = w2 ? N / 2 - 4 : C2 ? N / 2 - 2 : N / 2, P = lt + at - (M ? 0 : 3), F = M ? A : Math.round(A * 147 / 139), I = M ? ut : ut + 0.8 * k, L = M ? P : P - 1.5 * k, dt = Be(F), R = ct.add(new _(D, { w: N, h: 1, shrink: 0 })), z = R.add(new ze(D, { abs: { x: I - dt / 2, y: L - dt / 2 } }, { size: dt, ring: `none`, bare: true, under: true, bust: Ie, motion: true, motionPriority: 2 })), ft = R.add(Pe(D, F, I, L)), pt = Math.round(F * 1.02), mt = 0, ht = R.add(new Me(D, { abs: { x: I - pt / 2, y: L - pt / 2 }, w: pt, h: pt }, (e2, t2, n2, r2) => {
    let i2 = n2 / 2, a2 = r2 / 2, o2 = mt >= 1, s2 = (dt / 2 + 2) * t2;
    if (o2) {
      let r3 = n2 / 2 - 2 * t2, o3 = (s2 + r3) / 2, c3 = r3 - s2;
      e2.save(), e2.shadowColor = `rgba(255,214,90,0.9)`, e2.shadowBlur = 10 * t2;
      let l2 = e2.createLinearGradient(0, a2 - r3, 0, a2 + r3);
      l2.addColorStop(0, `#fff1a8`), l2.addColorStop(0.45, `#f4c13c`), l2.addColorStop(1, `#c98a14`), e2.lineWidth = c3, e2.strokeStyle = l2, e2.beginPath(), e2.arc(i2, a2, o3, 0, Math.PI * 2), e2.stroke(), e2.restore(), e2.lineWidth = 1.2 * t2, e2.strokeStyle = `#8a5a00`;
      for (let t3 of [s2, r3]) e2.beginPath(), e2.arc(i2, a2, t3, 0, Math.PI * 2), e2.stroke();
      e2.strokeStyle = `rgba(255,255,255,0.75)`, e2.lineWidth = 1.5 * t2, e2.beginPath(), e2.arc(i2, a2, r3 - 2 * t2, Math.PI * 1.1, Math.PI * 1.75), e2.stroke();
      return;
    }
    let c2 = s2 + 1.5 * t2;
    e2.lineCap = `round`, e2.lineWidth = 3 * t2, e2.strokeStyle = `rgba(20, 30, 60, 0.22)`, e2.beginPath(), e2.arc(i2, a2, c2, 0, Math.PI * 2), e2.stroke(), !(mt <= 0) && (e2.strokeStyle = `#e8a91c`, e2.beginPath(), e2.arc(i2, a2, c2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, mt)), e2.stroke());
  }, 10));
  ht.shown = false;
  let gt = Math.round(F * 1.3), _t = R.add(new _(D, { abs: { x: I - gt / 2, y: L + F * 0.4 }, w: gt, dir: `row`, justify: `center` })), vt = _t.add(new Ue(D, {}, { variant: `gold`, size: `xs`, text: u(`ui.pt.tap`, { name: `` }).trim() }, () => {
    cn() && ge(`phapTuong`, {});
  }));
  _t.shown = false;
  let yt = Math.round(A * 46 / 140), B = Math.round(A * 28 / 140), bt = R.add(new Ce(D, { abs: { x: ut - A * 39.5 / 140 - yt / 2, y: P - A * 45.5 / 140 - B / 2 }, w: yt, h: B, dir: `row`, align: `center`, justify: `center` }, `vip-seal${B}`, { r: Math.round(B * 0.42), border: [1.5, `#f7dca8`], fill: [[0, `#f8685a`], [0.5, `#e8433c`], [1, `#c9262a`]], drop: [[1, 0, Se(0.25)]] })), xt = bt.add(new g(D, {}, { px: d.short ? B * D.k * 0.6 : D.fs(`sm`), weight: 900, color: `#ffffff`, halo: `#a81f26`, stroke: 2, shadowY: 1 })), V = Math.max(10, Math.round(A * 16 / 140)), St = R.add(new Ce(D, { abs: { x: ut + A * 53.5 / 140 - V / 2, y: P - A * 44.5 / 140 - V / 2 }, w: V, h: V }, `pf-dot${V}`, { r: we.pill, border: [1.5, `#f7e3bd`], fill: [[0, `#f0544b`], [1, `#c4202a`]], drop: [[1, 0, Se(0.25)]] })), Ct = ct.add(new _(D, { dir: `col`, align: `stretch`, gap: M ? 2 : 0, grow: 1, shrink: 1 })), wt = !(C2 || T) && k >= 0.95, Tt = wt ? 10 : 0, H = Ct.add(new _(D, { dir: `row`, align: `center`, justify: `between`, gap: wt ? 4 : 6, pad: [0, -Tt, 0, 0] })), Et = H.add(new _(D, { dir: `row`, align: `center`, gap: wt ? 4 : 5, grow: 1, shrink: 1 })), Dt = w2 ? `lg` : T || C2 ? `md` : k >= 0.95 ? `xl` : `lg`, Ot = w2 ? `xs` : M ? `md` : k >= 0.95 ? `lg` : `md`, U = M ? 0 : -0.8, kt = U ? -1.5 : 0, At = U ? -1 : 0, W = Et.add(new g(D, { shrink: 1 }, { px: D.fs(Dt), weight: 800, ...S(), ls: kt }));
  W.shown = true;
  let jt = Et.add(new $e(D, Math.max(8, Math.round(D.fs(Dt) / D.k * 0.72)))), G = Et.add(new g(D, { shrink: 0 }, { px: D.fs(Ot), weight: 800, ...S(), ls: U })), Mt = !x(), Nt = w2 ? 14 : Math.round(22 * Math.max(0.7, k)), Pt = w2 ? 2 : Math.round(6 * k), K = Ct.add(new _(D, { dir: `row`, align: `center`, gap: Pt, pad: M ? 0 : [Math.round(2 * k), Math.round(10 * k), 0, 0] }));
  K.add(new Re(D, Nt, `hp`));
  let Ft = K.add(new De(D, { h: C2 ? 10 : Math.max(12, Math.round(21 * k)), grow: 1 }, `hp`, false, Mt)), It = K.add(new g(D, { shrink: 0 }, { px: D.fs(w2 || M ? `xs` : k >= 0.95 ? `lg` : `md`), weight: 800, ...S(), ls: At })), Lt = Ct.add(new _(D, { dir: `row`, align: `center`, gap: Pt, pad: M ? 0 : [Math.round(5 * k), Math.round(10 * k), 0, 0] }));
  Lt.add(new Re(D, Nt, `mp`));
  let Rt = Lt.add(new _(D, { dir: `col`, align: `stretch`, gap: M ? 2 : 1, grow: 1, shrink: 1 })), zt = Rt.add(new De(D, { h: C2 ? 7 : Math.max(7, Math.round(12 * k)) }, `mp`, false, Mt)), Bt = Rt.add(new De(D, { h: C2 ? 5 : Math.max(6, Math.round(12 * k)) }, `ma`, false, Mt)), Vt = C2 || T, q = H.add(new Ee(D, { h: Vt ? 18 : Math.round(29 * k) }, Vt ? `xs` : k >= 0.95 ? `xl` : `sm`));
  q.dark(x());
  let J = j[3] + N + (M ? 6 : st.lay.gap ?? 0), Ht = C2 ? 2 : 4, chipGap = d.touch ? 6 * density() / D.k : C2 ? 5 : 6, Y = it.add(new _(D, { dir: `row`, align: `center`, gap: chipGap, pad: [Ht, 0, 0, J] })), Ut = w2 ? 13 : C2 ? 15 : T ? 17 : 19, Wt = w2 ? 14 : 16, Gt = D.fs(C2 ? `sm` : `md`), Kt = S(), qt = (e2) => x() ? { r: we.pill, fill: `rgba(0,0,0,0.272)` } : { r: we.pill, fill: e2 ? [[0, `#fffaf0`], [1, `#f7e6c0`]] : [[0, `#ffffff`], [1, `#faf6ee`]], drop: [[1, 2, Se(0.2)]] }, Jt = C2 ? 22 : T ? 24 : 26, Yt = (e2 = false) => Y.add(new Ce(D, playerChipLayout(D, Jt, C2 ? 2 : 3, [0, C2 ? 6 : 9, 0, C2 ? 3 : 5]), `pf-chip${Jt}${e2 ? `-w` : ``}${x() ? `-m` : ``}`, qt(e2))), Xt = Yt(), Zt = Xt.add(new be(D, { w: Wt, h: Wt })), Qt = Xt.add(new g(D, {}, { px: Gt, weight: 800, ...S(), ls: U })), $t = (e2, t2) => {
    let n2 = Yt();
    n2.add(new Oe(D, je(Ut), Xe[e2]));
    let r2 = n2.add(new g(D, {}, { px: Gt, weight: 800, ...Kt, ls: U }));
    return en.push(r2), n2.tapMin = d.touch ? 44 : 26, n2.tapFloor = !C2, n2.onTap(t2, () => Ne(m2, b(n2), u(`ui.money.${e2}`))), r2;
  }, en = [], tn = $t(`ngoc`, () => oe(`topup`)), nn = $t(`linhThach`, () => Ve(m2, b(nn.parent), (e2, t2, n2) => {
    e2.lay.gap = 8;
    let r2 = e2.add(new _(n2, { dir: `row`, align: `center`, gap: 12, pad: [0, 26, 0, 0] }));
    r2.add(new Ge(n2, {}, { size: d.short ? 44 : C2 ? 40 : 48, icon: Xe.linhThach }));
    let i2 = r2.add(new _(n2, { dir: `col`, align: `start`, shrink: 1 }));
    i2.add(new g(n2, { shrink: 1 }, { px: n2.fs(d.short ? `x2` : `xl`), weight: 900, color: Te.value }, ne(f.linhThach ?? 0))), i2.add(new g(n2, {}, { px: n2.fs(`sm`), weight: 700, color: Te.sub }, u(`ui.money.linhThach`))), qe(e2, u(`ui.jade.wash.more`)), e2.add(Ke(n2, Ye()));
  }, { width: 300, place: `side` })), X = Yt();
  X.add(new Oe(D, je(Ut), `skull-crossed-bones`, h.rose700));
  let rn = X.add(new g(D, {}, { px: Gt, weight: 800, ...Kt, ls: U })), Z = Yt(true), an = Z.add(new Oe(D, je(Ut), tt.peace)), on = Z.add(new g(D, {}, { px: Gt, weight: 800, ...S(), ls: U }));
  Z.add(new g(D, { dy: -1 }, { px: D.fs(`xs`), weight: 900, color: x() ? `#ffffff` : h.navy700 }, `▾`)), Z.tapMin = d.touch ? 44 : d.short ? 26 : C2 ? 30 : 44, Z.tapFloor = !C2;
  let Q = it.add(new g(D, { abs: { r: 0, y: -6 } }, { px: D.fs(`sm`), weight: 900, color: h.jade400, halo: h.navy900, stroke: 3 }));
  Q.shown = false;
  let sn = () => f.tuLuyen?.nt, cn = () => {
    let e2 = sn(), t2 = e2?.on ? n[e2.on] : void 0;
    return !!t2 && !f.effects?.find((e3) => e3.id === t2.effect) && (f.thanLuc ?? 0) >= 100;
  };
  z.onTap(() => cn() ? ge(`phapTuong`, {}) : oe(`character`), () => Ne(m2, b(z), cn() ? u(`ui.pt.tap`, { name: fe.phapTuong(sn().on) }) : u(`ui.char.open`)));
  let ln, un = () => le() ?? f.pk?.mode ?? `peace`, dn = () => s.filter((e2) => e2 !== `vuc` || a.on || un() === `vuc`);
  Z.onTap(() => {
    if (le()) {
      Ne(m2, b(Z), u(`ui.pk.tip`, { mode: u(`ui.pk.mode.${un()}`) }), u(`ui.pk.forced`));
      return;
    }
    Qe(m2, b(Z), dn().map((e2) => ({ icon: tt[e2], label: u(`ui.pk.mode.${e2}`), sub: u(`ui.pk.brief.${e2}`), checked: e2 === un(), onTap: () => ge(`pkMode`, { mode: e2 }) })), 250, { title: u(`ui.pk.title`), help: [...dn().map((e2) => [tt[e2], `${u(`ui.pk.mode.${e2}`)}${re()}${u(`ui.pk.desc.${e2}`)}`]), u(`ui.pk.newbie`)] });
  }, () => {
    let e2 = un(), t2 = [u(`ui.pk.brief.${e2}`), le() && u(`ui.pk.forced`), i(f) < 9 && u(`ui.pk.newbie`), f.pk?.karma && u(`ui.pk.karmaTitle`, { karma: f.pk.karma }), !ue() && !se() && u(`ui.pk.noPk`)].filter(Boolean);
    Ne(m2, b(Z), u(`ui.pk.tip`, { mode: u(`ui.pk.mode.${e2}`) }), t2.map((e3) => e3.trim()).join(`
`));
  });
  let fn = `tinhNghiepDan`;
  (d.touch || C2) && (X.tapFloor = false, X.tapMin = d.touch ? 44 : 26), X.onTap(() => Ve(m2, b(X), (e2, t2, n2) => {
    let i2 = He(m2, 300) - 28;
    e2.lay.gap = 6;
    let a2 = e2.add(new _(n2, { dir: `row`, align: `center`, gap: 12, pad: [0, 26, 0, 0] }));
    a2.add(new Ge(n2, {}, { size: d.short ? 44 : C2 ? 40 : 48, icon: `skull-crossed-bones` })), a2.add(new g(n2, { shrink: 1 }, { px: n2.fs(d.short ? `x2` : `xl`), weight: 900, color: Te.title }, u(`ui.pk.karmaTitle`, { karma: f.pk?.karma ?? 0 }))), e2.add(Je(n2, i2, u(`ui.pk.karmaFx`), h.ink900, { weight: 600 })), e2.add(Je(n2, i2, u(`ui.pk.karmaDecay`, { min: o / 6e4 }), h.ink700)), e2.add(Ke(n2, { src: [{ icon: r[fn].icon, text: u(`ui.pk.karmaWay`, { item: { $: `item`, id: fn }, n: r[fn].use?.karma ?? 0 }), run: () => We(m2, X, fn) }] }));
  }, { width: 300, place: `side` })), w2 && (K.onTap(() => Ne(m2, b(K), ``, `${p(f.hp ?? 0)} / ${p(f.stats?.maxHp ?? 0)}`)), K.tapFloor = false, K.tapMin = 26);
  let pn = ``, mn = ``, hn = ``, gn = !M && k >= 0.95, _n = -1, vn = -1, yn = ``, $ = () => {
    let e2 = O - j[1] - j[3] - (R.lay.w ?? N) - (M ? 6 : st.lay.gap ?? 0), t2 = w2 ? O - j[1] : O + (d.dev === `laptop` || T ? 100 : 0);
    G.style({ px: D.fs(Ot) }), M || q.role(gn ? `xl` : `sm`), q.bare = false, G.text = pn, G.shown = !w2, Qt.text = hn, Xt.shown = false, W.style({ px: D.fs(Dt) }), H.measure();
    let n2 = e2;
    H.mw > n2 && gn && (q.role(`lg`), H.measure()), H.mw > n2 && gn && (q.role(`md`), H.measure()), H.mw > n2 && gn && (W.style({ px: D.fs(`lg`) }), H.measure()), H.mw > n2 && !C2 && (G.style({ px: D.fs(`md`) }), H.measure()), H.mw > n2 && !C2 && (q.role(`xs`), H.measure()), H.mw > n2 && !C2 && (G.style({ px: D.fs(`sm`) }), H.measure()), H.mw > n2 && !C2 && !T && (W.style({ px: D.fs(`md`) }), H.measure()), H.mw > n2 && !C2 && (G.shown = false, Xt.shown = true, Qt.text = pn, H.measure()), H.mw > n2 && (G.text = mn, H.measure()), H.mw > n2 && (G.shown = false, H.measure()), H.mw > n2 && C2 && (W.style({ px: D.fs(`md`) }), H.measure()), H.mw > n2 && C2 && (W.style({ px: D.fs(`sm`) }), H.measure()), H.mw > n2 && C2 && (q.bare = true, H.measure()), on.shown = true;
    for (let e3 of en) e3.style({ px: Gt });
    if (Qt.style({ px: Gt }), Zt.shown = true, Y.lay.gap = chipGap, Y.lay.pad = [Ht, 0, 0, J], Y.measure(), w2 && Y.mw > O - j[1] && (Y.lay.pad = [Ht, 0, 0, Math.max(J - at * 0.6, J - (Y.mw - (O - j[1])))], Y.measure()), Y.mw > t2) {
      for (let e3 of en) e3.text = e3.text.replace(/\s/g, ``);
      Y.lay.gap = d.touch ? chipGap : 3, Y.measure();
    }
    if (Y.mw > t2 && !d.touch && (Y.lay.gap = 2), Y.mw > t2) {
      for (let e3 of en) e3.style({ px: D.fs(`xs`) });
      Qt.style({ px: D.fs(`xs`) }), Y.measure();
    }
    D.dirty();
  }, bn = [v(() => {
    let n2 = pe(f.realm ?? 0);
    W.text = f.name ?? ``, jt.set(ce()), mn = fe.realm(n2), pn = `${mn} ${u(`ui.stage.${f.layer ?? 1}`)}`, G.style({ color: xe(t[n2]?.color ?? `#c8d0dc`, x() ? 45 : 52, x() ? `#ffffff` : `#2e1600`) }), hn = u(`ui.stage.${f.layer ?? 1}`), Qt.text = hn;
    let r2 = c(n2);
    Zt.src(ee(r2) ? `ui:${r2}` : ``, ee(r2) ? l(r2) : void 0);
    let i2 = !!ve(f.name), a2 = i2 ? F : dt;
    ft.shown = !i2, st.bg.set(i2 ? `pfSlimF` : `pfSlim`);
    let o2 = i2 ? a2 * 0.31 + 10 : 0, s2 = Math.SQRT1_2;
    bt.lay.abs = i2 ? { x: I - o2 * s2 - yt / 2, y: L - o2 * s2 - B / 2 } : { x: ut - A * 39.5 / 140 - yt / 2, y: P - A * 45.5 / 140 - B / 2 }, St.lay.abs = i2 ? { x: I + o2 * s2 - V / 2, y: L - o2 * s2 - V / 2 } : { x: ut + A * 53.5 / 140 - V / 2, y: P - A * 44.5 / 140 - V / 2 };
    let te2 = ve(f.name);
    R.lay.w = N, Y.lay.pad = [Ht, 0, 0, J], te2 && Le(te2, a2).then((t2) => {
      if (!t2 || ve(f.name) !== te2 || !St.c.active) return;
      let n3 = ot + j[0] + L, r3 = 4 / E, i3 = et(t2.ext, { l: j[3] + I + Math.max(0, y().cornerL / E - r3), r: J - (j[3] + I) - 2, t: n3 + Math.max(0, y().edgeTop / E - r3), b: F * 1.05 - n3 }), o3 = a2 * i3, c2 = o3 * 0.31 + 10, l2 = { alpha: (e2, n4) => t2.alpha(e2 / i3, n4 / i3) };
      z.lay.abs = { x: I - o3 / 2, y: L - o3 / 2 }, z.set({ name: f.name, sect: f.sect, gender: f.appearance?.gender, realm: f.realm ?? 0, size: o3, ring: `none`, bare: true, under: true, bust: Ie, motion: true, motionPriority: 2 }), bt.lay.abs = { x: I - c2 * s2 - yt / 2, y: L - c2 * s2 - B / 2 };
      let ee2 = (e2, t3) => {
        let n4 = 0;
        for (let r4 = 0; r4 < 8; r4++) n4 += +(l2.alpha(e2 + Math.cos(r4 * Math.PI / 4) * V / 2, t3 + Math.sin(r4 * Math.PI / 4) * V / 2) > 90);
        return n4 + (l2.alpha(e2, t3) > 90 ? 2 : 0);
      }, u2 = { c: 1 / 0, x: 0, y: 0 };
      for (let e2 = 0; e2 <= 20; e2 += 4) for (let t3 = 45; t3 >= 15; t3 -= 5) for (let n4 of t3 === 45 ? [1] : [1, -1]) {
        let r4 = (45 + (t3 - 45) * n4) * Math.PI / 180, i4 = (c2 + e2) * Math.cos(r4), a3 = -(c2 + e2) * Math.sin(r4), o4 = ee2(i4, a3) * 10 + e2 * 0.2 + Math.abs(t3 - 45) * 0.05;
        o4 < u2.c && (u2 = { c: o4, x: i4, y: a3 });
      }
      St.lay.abs = { x: I + u2.x - V / 2, y: L + u2.y - V / 2 }, e($), D.dirty();
    }), z.lay.abs = { x: I - a2 / 2, y: L - a2 / 2 }, z.set({ name: f.name, sect: f.sect, gender: f.appearance?.gender, realm: f.realm ?? 0, size: a2, ring: `none`, bare: true, under: true, bust: Ie, motion: true, motionPriority: 2 }), e($);
  }), v(() => {
    let t2 = !!sn()?.on, n2 = Math.min(1, (f.thanLuc ?? 0) / 100), r2 = cn();
    e(() => {
      ht.shown = t2, mt = n2, t2 && ht.update(String(Math.round(n2 * 40))), _t.shown = r2, r2 && vt.set({ text: u(`ui.pt.tap`, { name: `` }).trim() }), D.dirty();
    });
  }), v(() => {
    let e2 = he();
    bt.shown = e2 > 0, xt.text = `V${e2}`, St.shown = (f.attrFree ?? 0) > 0 || (f.skillFree ?? 0) > 0 || ye().length > 0;
  }), v(() => {
    let t2 = f.stats?.maxHp ?? 0, n2 = f.stats?.maxMp ?? 0;
    Ft.value = t2 ? (f.hp ?? 0) / t2 : 0, It.text = w2 ? p(f.hp ?? 0).replace(/\s/g, ``) : `${p(f.hp ?? 0)} / ${p(t2)}`, It.text.length !== _n && (_n = It.text.length, e($)), zt.value = n2 ? (f.mp ?? 0) / n2 : 0;
    let r2 = f.sect === `tuLa` ? f.maKhi ?? 0 : -1;
    Bt.shown = r2 >= 0, Bt.value = r2 / 100;
  }), v(() => {
    let t2 = f.power;
    if (q.value = p(t2 ?? 0), e($), t2 !== void 0 && ln !== void 0 && t2 > ln) {
      Q.text = `▲ +${ne(t2 - ln)}`, Q.shown = true, Q.c.setAlpha(1), m2.tweens.killTweensOf(Q.c);
      let e2 = Q.c.y;
      m2.tweens.add({ targets: Q.c, y: e2 - 22 * D.k, alpha: 0, delay: 250, duration: 1350, ease: `Cubic.easeOut`, onComplete: () => {
        Q.shown = false, Q.c.y = e2;
      } });
    }
    t2 !== void 0 && (ln = t2);
  }), v(() => {
    tn && (tn.text = _e.walletLoaded ? de(_e.wallet.ngoc) : `…`), nn && (nn.text = de(f.linhThach ?? 0));
    let t2 = `${tn?.text ?? ``}|${nn?.text ?? ``}`.length;
    t2 !== vn && (vn = t2, e($));
  }), v(() => {
    me.sec;
    let t2 = un(), n2 = f.pk?.karma ?? 0, r2 = x() ? Ze() : h.navy800, i2 = `${t2}|${n2}|${r2}|${te.locale}`;
    i2 !== yn && (yn = i2, an.name(tt[t2], r2), on.text = u(`ui.pk.mode.${t2}`), X.shown = n2 > 0, rn.text = String(n2), e($));
  })];
  return { root: D, hideIn: [`story`, `decor`, `covered`], tick: (e2) => {
    Ft.tick(e2), zt.tick(e2), Bt.tick(e2), Ae((it.y + Math.max(Y.y + Y.h, F * 1.05) + 4) * E);
  }, destroy: () => {
    for (let e2 of bn) e2();
    m2.tweens.killTweensOf(Q.c), Ae(0), D.destroy();
  } };
}
var w = { id: `pf`, make: C, mist: true };
export { w as block, C as playerFrame };
