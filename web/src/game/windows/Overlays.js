// Thiên Kiếp Lục — src/game/windows/Overlays.js
import "../core/rolldownRuntime.js";
import { U as e } from "../core/client.js";
import { u as t } from "../core/toastNoticeStore.js";
import { wt as n } from "../data/nguyenThan.js";
import { m as r } from "../data/maps.js";
import { n as i } from "../data/artIndex.js";
import { _ as a, d as o, v as s } from "../core/i18nTranslator.js";
import { d as c } from "../core/responsiveUiScaler.js";
import { t as l } from "../core/clientHotReload.js";
import { h as u } from "../engine/tex.js";
import { n as ee } from "../core/worldEntryBoot.js";
import { y as d } from "../hud/social.js";
import { t as te } from "../core/windowManagerStore.js";
import { nt as ne } from "../hud/BossDamageRankingHud.js";
import { t as re } from "../data/vietnameseDisplayNames.js";
import { n as ie } from "../data/shared.js";
import { a as ae } from "../core/indexClient.js";
import { ct as oe, fo as se, o as ce, uo as le } from "../network/net.js";
import { n as ue } from "../engine/motion.js";
import { i as de } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { t as f } from "../engine/phaser.js";
import { P as fe, Q as p, U as pe, b as m, dt as h, i as me, n as g, r as _, rt as he, tt as v } from "../ui/canvasFlexLayoutNode.js";
import { r as y } from "../ui/parts.js";
import { I as ge, M as _e, _ as ve, f as ye, i as be } from "../ui/layout.js";
import { M as xe, S as b, t as Se } from "../ui/pop.js";
import { h as Ce, n as we, o as Te, r as Ee } from "../engine/fx.js";
import { b as De, d as Oe, l as ke, t as Ae, y as je } from "../ui/portrait.js";
import { P as Me, t as x } from "../ui/canvasButtonsAndInputs.js";
import { J as Ne, nt as Pe, zt as Fe } from "../ui/window.js";
import { t as Ie } from "../data/money.js";
import { n as Le } from "../ui/mauPick.js";
import { t as Re } from "../ui/scrim.js";
import { r as ze, t as Be, a as HasDiscord } from "../core/community.js";
import { a as Ve, o as He, t as S } from "../core/text.js";
import { i as Ue, n as We, r as Ge, t as Ke } from "../core/overlays.js";
f();
var qe = Te(0.2, 1.3, 0.4, 1), Je = Te(0.2, 0.8, 0.3, 1);
function Ye(e2) {
  let t2 = null, n2 = null;
  return (r2) => {
    let i2 = e2.sys?.game?.scene?.getScene(`world`) ?? null, a2 = i2?.sys.isActive() ? i2.cameras.main : null;
    if (r2 <= 0 || !a2?.filters) {
      t2 && n2?.filters && (n2.filters.external.remove(t2), m(n2.scene)), t2 = null, n2 = null;
      return;
    }
    n2 !== a2 && (t2 = a2.filters.external.addColorMatrix(), n2 = a2);
    let o2 = 0.6 * r2, s2 = 1 - 0.08 * r2, c2 = 1 - o2;
    t2.colorMatrix.set([s2 * (0.2126 + 0.7874 * c2), s2 * (0.7152 - 0.7152 * c2), s2 * (0.0722 - 0.0722 * c2), 0, 0, s2 * (0.2126 - 0.2126 * c2), s2 * (0.7152 + 0.2848 * c2), s2 * (0.0722 - 0.0722 * c2), 0, 0, s2 * (0.2126 - 0.2126 * c2), s2 * (0.7152 - 0.7152 * c2), s2 * (0.0722 + 0.9278 * c2), 0, 0, 0, 0, 0, 1, 0]);
  };
}
var Xe = { r: 22, fill: [[0, `#fffcf5`], [0.6, `#fef7ea`], [1, `#fcf0d8`]], border: [2, `#ecd9b2`], inset: [[1.5, `rgba(255,255,255,0.9)`]], drop: [[3, 0, h(0.2)], [10, 30, `rgba(10,14,30,0.35)`]] };
function C(f2) {
  let { m: m2, stop: Te2 } = Ue(), C2 = s.narrow, w2 = new _e(f2, { depth: 180, place: () => [0, 0] }), T = w2.top.add(new Ve(w2, { dir: `col`, align: `center`, justify: `center` })), E = (e2) => e2 * pe() / c() * fe(e2), D = (e2) => Pe(e2, w2) / c(), O = (e2, t2) => C2 ? t2 : e2, k = D(O(99, 56)), A = k * 400 / 390, Ze = A * O(0.7, 0.6), j = T.add(new He(w2, { dir: `col`, align: `stretch`, pad: [Ze, 0, 0, 0] })), Qe = D(O(28, 11)), M = j.add(new me(w2, { dir: `col`, align: `center`, gap: D(O(5, 4)), pad: [A - Ze + 2, Qe, D(O(18, 11)), Qe] }, `pop-face`, { ...Se, cloud: 0 })), N = j.add(new He(w2, { abs: { x: 0, y: 0 }, w: k, h: A })), $e = k * 0.87, et = (k - $e) / 2, tt = A * 0.51 - $e / 2;
  N.add(new b(w2, { abs: { x: et, y: tt }, w: $e, h: $e }, (e2, t2, n2) => {
    let r2 = n2 / 2, i2 = Math.hypot(0.5, 0.7) * n2, a2 = e2.createRadialGradient(r2, n2 * 0.3, 0, r2, n2 * 0.3, i2);
    a2.addColorStop(0, p.rose500), a2.addColorStop(1, p.rose700), e2.save(), e2.beginPath(), e2.arc(r2, r2, r2, 0, Math.PI * 2), e2.clip(), e2.fillStyle = a2, e2.fillRect(0, 0, n2, n2);
    let o2 = (n3, i3, a3) => {
      e2.save(), e2.shadowColor = a3, e2.shadowOffsetY = n3 * t2, e2.shadowBlur = i3 * t2, e2.lineWidth = 40 * t2, e2.strokeStyle = `#000`, e2.beginPath(), e2.arc(r2, r2, r2 + 20 * t2, 0, Math.PI * 2), e2.stroke(), e2.restore();
    };
    o2(2, 0, `rgba(255,255,255,0.22)`), o2(-3, 6, h(0.25)), e2.restore();
  }));
  let P = s.short, nt = N.add(new S(w2, {}, { px: E(O(39, 28)), weight: 800, color: `#ffffff`, align: `center`, lh: 1, shadows: [[2, 0, h(0.35)]] })), rt = N.add(new S(w2, {}, { px: E(O(17, 12)), weight: 800, color: `#ffffff`, align: `center`, lh: 1, shadows: [[1.5, 0, h(0.35)]] }, a(`ui.daoHoa.seconds`))), it = N.add(new y(w2, 30, `lotus`));
  it.lay.abs = { x: (k - 30) / 2, y: A * 0.51 - 15 };
  let at = null, ot = N.add(new b(w2, { abs: { x: 0, y: 0 }, w: k, h: A }, (e2, t2, n2, r2) => {
    at && (e2.shadowColor = h(0.3), e2.shadowOffsetY = 4 * t2, e2.shadowBlur = 8 * t2, e2.drawImage(at, 0, 0, n2, r2));
  }, 20));
  u(i(`ui/death-ring`), (e2) => {
    at = e2, ot.update(`1`);
  });
  let st = k * 0.95, ct = 1, lt = N.add(new b(w2, { abs: { x: (k - st) / 2, y: A * 0.51 - st / 2 }, w: st, h: st }, (e2, t2, n2) => {
    if (ct <= 0) return;
    let r2 = n2 / 2, i2 = n2 * 46 / 100;
    e2.lineWidth = n2 * 4 / 100, e2.lineCap = `round`, e2.strokeStyle = p.gold300, e2.shadowColor = `rgba(255,227,154,0.85)`, e2.shadowBlur = 4 * t2, e2.beginPath(), e2.arc(r2, r2, i2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, ct)), e2.stroke();
  }, 6)), ut = M.add(new S(w2, {}, { px: E(O(29, 20.6)), weight: 800, color: p.ink900, align: `center`, lh: 1.2 })), F = Math.round(D(O(136, 80))), dt = je(F), I = Math.round(F * 0.86), ft = D(O(21, 3)), pt = D(O(7, 4)), mt = M.add(new _(w2, { w: 1, h: D(O(6, 4)) })), L = M.add(new _(w2, { dir: `row`, align: `center`, gap: ft, pad: [0, 0, D(O(3, 0)), pt] })), R = L.add(new _(w2, { w: F, h: Math.round(F * (1 + Oe)) })), ht = R.add(new Ae(w2, { abs: { x: (F - dt) / 2, y: F / 2 - dt / 2 } }, { size: dt, ring: `none`, bare: true, under: true, bust: ke })), gt = R.add(De(w2, F, F / 2, F / 2)), _t = R.add(new Ae(w2, { abs: { x: (F - I) / 2, y: F / 2 - I / 2 } }, { size: I })), vt = R.add(new b(w2, { abs: { x: (F - I) / 2, y: F / 2 - I / 2 }, w: I, h: I }, (e2, t2, n2) => {
    let r2 = n2 / 2, i2 = n2 * 0.1, a2 = e2.createLinearGradient(0, 0, 0, n2);
    a2.addColorStop(0, `#fff1b0`), a2.addColorStop(0.45, `#f2c55e`), a2.addColorStop(1, `#d9a23e`), e2.fillStyle = a2, e2.beginPath(), e2.arc(r2, r2, r2 - 0.5 * t2, 0, Math.PI * 2), e2.arc(r2, r2, r2 - i2, 0, Math.PI * 2, true), e2.fill(), e2.lineWidth = 1.2 * t2, e2.strokeStyle = `rgba(255,248,210,0.95)`, e2.beginPath(), e2.arc(r2, r2, r2 - 2.2 * t2, 0, Math.PI * 2), e2.stroke(), e2.lineWidth = 1 * t2, e2.strokeStyle = `rgba(140,95,25,0.4)`, e2.beginPath(), e2.arc(r2, r2, r2 - i2, 0, Math.PI * 2), e2.stroke(), e2.lineWidth = 1.5 * t2, e2.strokeStyle = `#a8813a`, e2.beginPath(), e2.arc(r2, r2, r2 - 0.75 * t2, 0, Math.PI * 2), e2.stroke();
  })), yt = L.add(new _(w2, { dir: `col`, align: `start`, gap: D(O(3, 1)), shrink: 1 })), bt = yt.add(new g(w2, {}, { px: E(O(15, 10.5)), weight: 600, color: v.sub }, a(`ui.dead.byLabel`))), z = E(O(23, 14.3)), xt = z, B = yt.add(new xe(w2, { shrink: 1 }, { px: z, weight: 800, color: v.title }, 1.15, 2, ``)), St = yt.add(new _(w2, { dir: `row`, align: `center`, justify: `between`, gap: D(10), pad: [D(O(9, 0)), 0, 0, 0] })), Ct = E(O(16, 11.8)), wt = St.add(new xe(w2, { shrink: 1 }, { px: Ct, weight: 600, color: v.sub }, 1.35, 2, ``)), V = (C2 ? yt : St).add(new _(w2, { dir: `row`, align: `center`, gap: D(O(6, 5)) }));
  V.add(new g(w2, {}, { px: E(O(19.5, 13)), weight: 900, italic: C2, color: v.value }, a(`ui.power.short`)));
  let Tt = V.add(new g(w2, {}, { px: E(O(19.5, 14.5)), weight: 900, color: v.value })), Et = M.add(new me(w2, { dir: `col`, align: `center`, gap: D(O(3, 1)), pad: [D(O(6, 3)), D(O(14, 8)), D(O(6, 3)), D(O(14, 8))] }, O(`dead-band-d`, `dead-band-m`), { r: D(O(16, 10)), fill: O(`#fdf3df`, `#e4effb`) })), Dt = Et.add(new _(w2, { dir: `row`, align: `center`, gap: D(O(9, 6)) }));
  Dt.add(new y(w2, D(O(30, 18)), `compass`));
  let Ot = Dt.add(new xe(w2, { shrink: 1 }, { px: E(O(20.5, 12.4)), weight: 800, color: v.body, align: `center` }, 1.35, 3, ``)), kt = Et.add(new _(w2, { dir: `row`, align: `center`, gap: D(O(9, 6)) }));
  kt.add(new y(w2, D(O(34, 23)), `lotus`));
  let At = kt.add(new g(w2, {}, { px: E(O(22.7, 13.8)), weight: 800, color: v.down })), jt = M.add(new _(w2, { dir: `col`, align: `center`, gap: 4, pad: [D(O(5, 0)), 0, 0, 0] })), H = 0, U = 0, W = jt.add(new x(w2, P ? { minH: 54, gap: 19 } : { gap: C2 ? 12 : 18 }, { variant: `gold`, size: `lg`, text: a(`ui.dead.here`), fit: [a(`ui.dead.hereConfirm`)] }, () => {
    let e2 = m2.here;
    if (!(!e2 || e2.no || !e2.ok || H || performance.now() - nn < 600)) {
      if (e2.cur === `ngoc` && !U) {
        U = window.setTimeout(() => {
          U = 0, Bt();
        }, 3e3), Bt();
        return;
      }
      clearTimeout(U), U = 0, zt(true), H = window.setTimeout(() => zt(false), 3e3), ce(`reviveHere`, { n: e2.n });
    }
  })), Mt = P ? w2.fs(`x2`) : w2.fs(C2 ? `md` : `lg`), Nt = W.lay.h ?? 32;
  P && W.label.style({ px: Mt, weight: 800 });
  let Pt = W.add(new b(w2, { w: 2, h: P ? 24 : Math.round(Nt * 0.56) }, (e2, t2, n2, r2) => {
    e2.fillStyle = p.gold700, e2.fillRect(0, 0, 1.5 * t2, r2);
  })), Ft = W.add(new _(w2, { dir: `row`, align: `center`, gap: C2 ? 5 : 6 })), It = Ft.add(new Fe(w2, Ie.khoa, P ? 37 : Math.round(Nt * 0.7))), Lt = Ft.add(new g(w2, {}, { px: Mt, weight: 800, color: p.ink900 }, `5`)), Rt = jt.add(new xe(w2, { shrink: 1 }, { px: E(O(17, 12.4)), weight: 700, color: v.sub, align: `center` }, 1.35, 2, ``)), zt = (e2) => {
    e2 || (clearTimeout(H), H = 0), W.set({ busy: e2 }), Pt.shown = Ft.shown = !e2, w2.dirty();
  }, Bt = () => {
    let e2 = m2.here;
    jt.shown = !!e2, Ht.shown = Ut.shown && !e2, e2 && (W.shown = !e2.no, jt.lay.pad = [D(e2.no ? O(5, 0) : O(8, 5)), 0, 0, 0], e2.no || (It.name(Ie[e2.cur]), Lt.text = o(e2.cost), Lt.style({ color: e2.ok ? p.ink900 : p.danger }), W.set({ variant: U ? `danger` : `gold`, text: a(U ? `ui.dead.hereConfirm` : `ui.dead.here`), disabled: !e2.ok, reason: () => a(`ui.dead.hereLack`, { n: o(e2.cost) }) })), Rt.shown = !!e2.no, Rt.text = e2.no ? a(`ui.dead.hereNo.${e2.no}`, { n: 10 }) : ``, w2.dirty());
  }, Vt = D(O(30, 12.6)), Ht = M.add(new g(w2, {}, { px: E(O(15, 10.5)), weight: 600, color: v.sub }, a(`ui.dead.waysLead`))), Ut = M.add(new _(w2, { dir: `row`, gap: Vt, justify: `center`, pad: [D(O(8, 3)), 0, 0, 0] })), Wt = { variant: `line`, size: s.ctl, iconSize: D(O(28, 20)), px: E(O(19, 13.8)), dims: { minW: D(O(209, 134)), h: D(O(38, 29)), gap: D(O(10, 6)) } }, G = false, Gt = 0, Kt = Ut.add(new x(w2, {}, { ...Wt, icon: `anvil-impact`, text: a(`ui.dead.forge`) }, () => {
    G = !G, Kt.set({ selected: G }), G && t(a(`ui.dead.goAfter`, { name: a(`ui.dead.forge`) }), `info`);
  })), qt = Ut.add(new x(w2, {}, { ...Wt, icon: `hud-cultivate`, text: a(`ui.win.tuLuyen`) }, () => se(`tuLuyen`))), Jt = M.add(new _(w2, { dir: `row`, justify: `center`, pad: [4, 0, 0, 0] })), Yt = Jt.add(new x(w2, {}, { variant: `line`, size: s.ctl, icon: `exit-door`, text: a(`ui.dead.leaveTower`) }, () => ce(`vaultLeave`, {}))), K = 0, q = [];
  T.pre = (e2, t2) => {
    let n2 = C2 && !s.short, r2 = n2 ? ye(`rail`) : null, i2 = r2 ? Math.min(e2, r2.x - 6) : e2;
    T.lay.pad = [0, e2 - i2, 0, 0];
    let a2 = Math.min(D(O(585, 305)), i2 - 20);
    j.lay.w = a2, K = a2 - 2 * Qe, ut.setWrap(K), L.lay.w = Et.lay.w = K, W.lay.w = Math.round(a2 * (C2 ? 0.86 : 0.8)), Rt.setWrap(K), Kt.lay.maxW = qt.lay.maxW = Math.floor((K - Vt) / 2);
    let o2 = K - pt - F - ft, c2 = Ce(B.text, z, 800) / w2.k, l2 = c2 > o2 && c2 * 0.85 <= o2 ? z * o2 * 0.99 / c2 : z;
    l2 !== xt && B.style({ px: xt = l2 }), B.setWrap(o2), V.measure();
    let u2 = o2 - (C2 || !V.shown ? 0 : V.mw + D(10)), ee2 = q.join(` · `);
    wt.text = Ce(ee2, Ct, 600) <= u2 * w2.k ? ee2 : q.join(`
`), wt.setWrap(u2), C2 || (St.lay.w = o2), Ot.setWrap(K - 2 * D(O(14, 8)) - D(O(30, 18)) - D(O(9, 6)));
    let d2 = n2 ? ye(`side`) : null;
    if (d2) {
      let e3 = d2.y + d2.h + 6, n3 = t2 - (ve().dockBottom + 14 + be + 6);
      j.measure(), Ht.shown && e3 + j.mh > n3 && (Ht.shown = false, j.measure()), T.lay.pad[0] = Math.max(0, 2 * Math.min(e3, n3 - j.mh) - t2 + j.mh);
    }
  }, j.before = (e2) => {
    N.lay.abs = { x: (e2 - k) / 2, y: 0 };
  };
  let Xt = (e2, t2, n2) => {
    e2.measure(), e2.lay.abs = { x: t2 - e2.mw / 2, y: n2 - e2.mh / 2 };
  };
  N.before = () => {
    Xt(nt, k / 2, A * 0.34), Xt(rt, k / 2, A * 0.69);
  };
  let Zt = () => {
    let e2 = m2.died, t2 = e2?.pl, i2 = e2?.mon && r[e2.mon] ? e2.mon : ``, s2 = t2?.bot ? a(`ui.arena.bot`) : t2?.name ?? m2.killer, c2 = t2 ?? (s2 ? d.enemies?.find((e3) => e3.name === s2) : void 0), l2 = i2 ? 0 : t2?.power || (s2 && d.peekFor === s2 ? d.peek?.power : 0) || 0;
    if (L.shown = !!(s2 || i2), mt.shown = !L.shown, ht.shown = gt.shown = !i2, _t.shown = vt.shown = !!i2, V.shown = l2 > 0, R.lay.h = i2 ? C2 ? F : Math.round((F + I) / 2) : Math.round(F * (1 + Oe)), q = [], i2) {
      let e3 = r[i2];
      _t.set({ mob: i2, size: I, tone: e3.boss ? `gold` : `navy` }), B.text = re.monster(i2), B.style({ color: v.title }), q = [ie(e3.level)];
    } else if (s2) {
      let e3 = c2 && c2.sect in n ? n[c2.sect] : null, t3 = !!de(s2), r2 = t3 ? F : dt;
      gt.shown = !t3, ht.lay.abs = { x: (F - r2) / 2, y: (F - r2) / 2 }, ht.set({ name: s2, sect: c2?.sect, gender: c2?.gender, realm: c2?.realm ?? 0, size: r2, ring: `none`, bare: true, under: true, bust: ke }), B.text = s2, B.style({ color: v.title }), c2 && (q = [e3 ? re.sectShort(c2.sect) : ``, re.realmAt(c2.realm, c2.layer)].filter(Boolean)), l2 && (Tt.text = ne(l2));
    }
    wt.shown = q.length > 0, St.shown = wt.shown || !C2 && V.shown;
    let u2 = e2?.lost ?? 0;
    kt.shown = u2 > 0, At.text = u2 > 0 ? a(`ui.dead.lost`, { n: o(u2) }) : ``, Bt(), w2.dirty();
  }, Qt = () => m2.free && m2.wait && m2.where ? a(`ui.dead.reviveAt`, { map: m2.where, n: m2.secs }) : m2.note, $t = new Ee(M), en = new Ee(N), tn = Ye(f2), nn = 0, rn = false, an = 1, J = w2.top.add(new Ve(w2, {})), on = J.add(new Re(w2, `strong`)), Y = s.narrow, X = (e2) => Pe(e2, w2), Z = s.short ? 64 : Y ? 40 : 48, Q = on.box.add(new me(w2, { dir: `col`, align: `center`, gap: Y ? 8 : X(12), pad: Y ? [18, 18, 16, 18] : [X(24), X(34), X(24), X(34)] }, `conn-cream`, Xe));
  Q.add(new _(w2, { h: Math.max(4, Z / 2 - (Y ? 10 : X(18))), w: 1 }));
  let sn = new y(w2, Math.round(Z * 0.62), `portal`), cn = Q.add(new Ne(w2, { abs: { x: 0, y: -Z / 2 } }, { size: Z, node: sn })), ln = Q.add(new S(w2, {}, { px: w2.fs(s.short ? `x2` : `xl`), weight: 800, color: p.navy900, align: `center`, lh: 1.2, flow: `balance` })), un = Q.add(new S(w2, {}, { px: w2.fs(`md`), weight: 600, color: p.navy800, align: `center`, lh: 1.4, flow: `balance` })), dn = Q.add(new me(w2, { dir: `row`, align: `center`, gap: 6, pad: Y ? [3, 12, 3, 6] : [X(6), X(20), X(6), X(10)] }, `conn-safe`, { r: he.pill, fill: [[0, `#f2fff7`], [1, p.jade100]], border: [1.5, p.jade400], drop: [[1, 2, h(0.12)]] }));
  dn.add(new y(w2, Y ? 18 : 22, `checked-shield`, p.jade500, true));
  let fn = dn.add(new g(w2, {}, { px: w2.fs(`sm`), weight: 800, color: p.navy900 })), pn = Q.add(new b(w2, { h: 2 }, (e2, t2, n2) => {
    e2.fillStyle = p.sky400;
    for (let r2 = 0; r2 < n2; r2 += 6 * t2) e2.beginPath(), e2.arc(r2 + t2, t2, t2 * 0.9, 0, Math.PI * 2), e2.fill();
  })), $ = Q.add(new _(w2, { dir: `col`, gap: Y ? 8 : X(14), align: `center`, pad: [4, 0, 0, 0] }));
  J.pre = (e2) => {
    let t2 = Math.min(Y ? 360 : X(700), e2 * 0.9);
    Q.lay.w = t2, cn.lay.abs = { x: (t2 - Z) / 2, y: -Z / 2 };
    let n2 = t2 - (Y ? 36 : X(80));
    ln.setWrap(n2), un.setWrap(n2), pn.lay.w = n2;
    for (let e3 of $.kids) e3 instanceof x && (e3.lay.w = e3 === $.kids[0] ? n2 - (Y ? 0 : X(20)) : Math.min(n2, Y ? 220 : X(420)));
  };
  let mn = false, hn = 0, gn = 0, _n = [ge(() => {
    bt.text = a(`ui.dead.byLabel`), rt.text = a(`ui.daoHoa.seconds`), Kt.set({ text: a(`ui.dead.forge`) }), Ht.text = a(`ui.dead.waysLead`), qt.set({ text: a(`ui.win.tuLuyen`) }), Yt.set({ text: a(`ui.dead.leaveTower`) }), ut.text = m2.title, m2.dead && Zt();
  }), ge(() => {
    let t2 = m2.dead, n2 = te();
    e(() => {
      if (T.shown = t2 && !n2, t2 !== rn) {
        if (rn = t2, !t2) {
          tn(0), zt(false), clearTimeout(U), U = 0, G && (G = false, Gt = window.setTimeout(() => oe(`smith`), 400));
          return;
        }
        if (nn = performance.now(), ut.text = m2.title, Ot.text = Qt(), nt.shown = rt.shown = lt.shown = !!m2.wait, it.shown = !m2.wait, Ut.shown = m2.free, qt.shown = le(`tuLuyen`), Kt.set({ selected: false }), Jt.shown = m2.tower, Zt(), ue()) {
          tn(1);
          return;
        }
        an = 0, $t.play(300, (e2) => ({ a: we(e2), dy: 14 * (1 - Je(e2)) })), en.play(450, (e2) => {
          let t3 = qe(e2), n3 = 1.4 - 0.4 * t3;
          return { sx: n3, sy: n3, a: Math.min(1, t3) };
        }, { delay: 120 });
      }
    });
  }), ge(() => {
    m2.died, m2.killer, m2.here, e(() => {
      m2.dead && Zt();
    });
  }), ge(() => {
    ae.now;
    let t2 = m2.secs, n2 = m2.left, r2 = m2.wait;
    e(() => {
      m2.dead && (nt.text = String(t2), Ot.text = Qt(), ct = r2 ? Math.round(n2 / r2 * 240) / 240 : 0, lt.update(String(ct)));
    });
  }), ge(() => {
    let t2 = Ke(), n2 = Ge();
    e(() => {
      let e2 = J.shown;
      if (J.shown = t2, hn = t2 && n2.update ? Date.now() + 1e4 : 0, gn = 10, !t2) return;
      sn.name(n2.icon), ln.text = n2.title;
      let r2 = a(`ui.conn.saved`), i2 = !n2.banned && !n2.update && n2.msg.includes(r2);
      un.text = i2 ? n2.msg.replace(r2, ``).trim() : n2.msg, un.shown = !!un.text, dn.shown = i2, fn.text = r2, $.clear(), $.add(new x(w2, {}, { variant: `gold`, size: `lg`, icon: n2.banned ? `exit-door` : n2.update ? `cycle` : `portal`, text: n2.main }, We)), n2.toLogin && $.add(new x(w2, {}, { variant: `line`, size: s.ctl, icon: `exit-door`, text: a(`ui.conn.toLogin`), ...s.short ? { skin: Le } : {} }, () => void ee())), n2.banned && HasDiscord() && $.add(new x(w2, {}, { variant: `line`, size: s.ctl, icon: `discord`, text: a(`ui.menu.discord`), ...s.short ? { skin: Le } : {} }, () => ze(Be()))), J.pre?.(f2.scale.width / w2.k, f2.scale.height / w2.k), e2 || (on.fadeIn(), mn = true);
    });
  })];
  return { root: w2, tick: () => {
    if (mn && (mn = false, Me(Q, 200, 0.88, 0, `Cubic.easeOut`)), hn) {
      let e3 = Math.max(0, Math.ceil((hn - Date.now()) / 1e3));
      e3 !== gn && (gn = e3, un.text = Ge(e3).msg, w2.dirty()), e3 || (hn = 0, l());
    }
    if (!T.shown) return;
    let e2 = performance.now(), t2 = e2 - nn;
    for (let t3 of [$t, en]) t3.tick(e2);
    !ue() && an < 1 && (an = we(Math.min(1, t2 / 1e3)), tn(an));
  }, destroy: () => {
    for (let e2 of _n) e2();
    Te2(), tn(0), clearTimeout(Gt), clearTimeout(H), clearTimeout(U), w2.destroy();
  } };
}
var w = { id: `overlays`, layer: `top`, make: C };
export { w as block, C as overlays };
