// Thiên Kiếp Lục — src/game/windows/CompanionPetWindow.js
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { u as n } from "../core/toastNoticeStore.js";
import { tn as r } from "../data/nguyenThan.js";
import { Cp as i, Dp as a, Op as o, Qs as s, Tp as c, _p as l, cp as u, fp as d, hp as f, mp as p, sp as m } from "../data/maps.js";
import { Hs as h, Ps as g, Rs as _, Vs as v, Ws as y, ic as b, zs as x } from "../data/tinhVuc.js";
import { Bt as S, C, Ct as w, Dt as T, E as ee, Et as E, F as D, Ft as te, Ht as O, It as k, Kt as A, Lt as ne, M as re, N as j, Nt as ie, O as ae, Pt as oe, Qt as se, T as ce, U as M, V as le, Vt as ue, X as de, Xt as fe, Yt as pe, b as me, c as he, dn as ge, k as _e, l as ve, mt as ye, n as be, nn as xe, o as Se, qt as Ce, t as we, tn as Te, tt as Ee, vt as De, w as Oe, x as ke, y as Ae } from "../data/companion.v2.js";
import { C as je, T as Me, i as Ne, p as Pe } from "../data/cosmetic.js";
import { r as Fe, t as Ie } from "../core/petDivine.js";
import { v as Le } from "../network/track.js";
import { n as Re } from "../data/artIndex.js";
import { _ as N, d as P, f as ze, i as Be, p as Ve, r as He, s as Ue, v as F } from "../core/i18nTranslator.js";
import { a as We, c as I, r as L } from "../core/gameSessionStore.js";
import { d as Ge, f as Ke } from "../core/windowManagerStore.js";
import { t as R } from "../data/vietnameseDisplayNames.js";
import { a as qe, l as Je } from "../data/shared.js";
import { a as Ye } from "../core/indexClient.js";
import { Jo as Xe, Z as Ze, a as Qe, ar as $e, ct as et, da as tt, fo as nt, o as z, qo as rt, ti as it, yo as at } from "../network/net.js";
import { n as ot } from "../engine/motion.js";
import { h as st, m as ct, o as lt } from "../hud/PartyAndTargetFramesHud.js";
import { C as ut, _ as dt, g as ft, l as pt, o as mt, v as ht, y as gt } from "../ui/copy.js";
import { B as _t, H as vt, V as yt, z as bt } from "../core/assets.js";
import { t as xt } from "../engine/phaser.js";
import { K as St, M as Ct, Q as B, X as wt, c as Tt, ct as Et, dt as Dt, i as V, lt as Ot, n as H, nt as kt, ot as At, r as U, rt as W, tt as G, z as jt } from "../ui/canvasFlexLayoutNode.js";
import { r as Mt } from "../ui/parts.js";
import { I as Nt } from "../ui/layout.js";
import { M as Pt, N as Ft, P as It, S as Lt, _ as Rt, c as zt, f as Bt, g as Vt, k as Ht, n as Ut, s as Wt } from "../ui/pop.js";
import { a as K, r as Gt } from "../ui/scroll.js";
import { M as Kt, O as qt, T as Jt, _ as Yt, c as Xt, g as Zt, h as Qt, m as $t, n as en, o as tn, r as nn, t as q, u as rn } from "../ui/canvasButtonsAndInputs.js";
import { $ as an, At as on, Bt as sn, Ct as cn, Dt as J, E as ln, J as un, Jt as dn, Mt as fn, O as pn, Q as mn, St as hn, U as gn, V as _n, _t as vn, at as yn, d as bn, it as xn, kt as Y, mt as Sn, o as Cn, ot as wn, rt as Tn, t as En, yt as Dn, zt as On } from "../ui/window.js";
import { J as kn, Ot as An, Y as jn, ii as Mn, li as Nn, ui as Pn, xi as Fn, yi as In } from "../data/itemsAndEquipmentCatalog.js";
import { t as Ln } from "../core/art.js";
import { T as Rn, a as zn, v as Bn } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as Vn } from "../ui/pct.js";
import { i as Hn, t as Un } from "../data/money.js";
import { i as Wn, t as Gn } from "../ui/mauPick.js";
import { t as Kn } from "../ui/bar.js";
import { D as qn, E as X } from "../data/cultivationFormulasCatalog.js";
import { n as Jn, r as Yn } from "../ui/plate.js";
import { o as Xn, s as Zn } from "../engine/char.js";
import { $ as Qn, B as $n, C as er, E as tr, F as nr, G as rr, H as ir, I as ar, J as or, K as sr, L as cr, M as lr, N as ur, P as dr, Q as fr, R as pr, S as mr, T as hr, U as gr, V as _r, W as vr, X as yr, Y as br, Z as xr, _ as Sr, at as Cr, b as wr, c as Tr, et as Er, f as Dr, h as Or, i as kr, it as Ar, j as jr, m as Mr, n as Nr, nt as Pr, o as Fr, p as Ir, q as Lr, rt as Rr, st as zr, t as Br, tt as Vr, w as Hr, x as Ur, y as Wr, z as Gr } from "../data/companion.js";
import { i as Kr } from "../core/nav.js";
import { i as qr } from "../ui/social.js";
import { o as Jr } from "../shared/liveops.js";
import { i as Yr, s as Xr } from "../core/forge.js";
import { a as Zr, c as Qr, d as $r, i as ei, o as ti, r as ni, s as ri, t as ii, u as ai } from "../core/soPage.js";
import { t as oi } from "./AvatarWindow.js";
import { a as si, c as Z, d as ci, f as li, i as ui, l as Q, m as di, n as fi, o as pi, p as mi, r as hi, s as gi, t as _i, u as vi } from "../core/petDivine.v2.js";
import { t as yi } from "../shared/locked.js";
import { d as bi, h as xi, m as Si, n as Ci, u as wi } from "../shared/state.js";
var Ti = e(xt(), 1), Ei = [`partner`, `friend`, `guild`, `peer`], Di = (e2) => F.short ? e2.fs(`xs`) : Z(e2, 16.5, 11);
function Oi(e2) {
  let t2 = new Zn(e2, {}, F.short ? `xs` : `sm`);
  return F.narrow && !F.short && t2.size(Z(e2, 0, 12.5)), t2.plate.bare = pi(), t2;
}
var ki = 0.42, Ai = 5;
function ji(e2) {
  let t2 = e2.allies ?? [], n2 = e2.ui;
  return t2.find((e3) => e3.name === n2.allyPick) ?? t2.find((e3) => e3.name === L.ally?.name) ?? (e2.day.partnerUsed ? void 0 : t2.find((e3) => e3.kind === `partner`)) ?? t2.find((e3) => e3.online) ?? t2[0];
}
function Mi(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = i2.ui, o2 = (t3) => e2.w.crash(t3), s2 = F.short, c2 = F.narrow && !s2, l2 = new st(), u2 = new st();
  t2.c.once(Ti.GameObjects.Events.DESTROY, () => {
    l2.done(), u2.done();
  });
  let d2 = (e3) => {
    l2.run(() => z(`allyCall`, { name: e3 }), { until: () => L.ally?.name === e3 }) && (a2.callName = e3);
  }, f2 = () => ji(i2);
  J(t2, () => i2.allies === null ? `load` : i2.allies.length ? i2.allies.length > Ai ? `many` : `few` : `none`, () => {
    if (n2.clear(), !i2.allies) {
      t2.add(new $t(r2, {}, { rows: 4, avatar: true, retry: () => z(`allyList`, {}) }));
      return;
    }
    if (!i2.allies.length) {
      t2.add(new tn(r2, {}, { glyph: `three-friends`, title: N(`ui.companion.noAlly`), hint: N(`ui.companion.noAllyHint`) })).act.add(new q(r2, {}, { size: F.ctl, variant: `line`, icon: `three-friends`, text: N(`ui.win.friends`) }, () => Ge(`friends`, true)));
      return;
    }
    let p2 = s2 || !c2 && !li() && e2.w.inner() >= 700, m2 = s2 ? ki : 0.47, h2 = p2 && !s2, g2 = En(), _2 = $r(f2()?.sect ?? ``), v2 = t2.add(new ni(r2, { dir: `col`, align: `stretch`, grow: 1 }, { tint: _2, clouds: c2 || li() ? [`tr`] : [`tr`, `bl`], cloudW: s2 ? 60 : c2 ? Q(r2, 0, 70) : { tr: Q(r2, 100), bl: Q(r2, 131) }, edge: () => [g2[3], e2.w.body.offsetOf(v2), g2[1], g2[2]], fill: () => e2.w.roomBelow(v2) }));
    Y(v2, () => {
      v2.setTint($r(f2()?.sect ?? ``));
    }, o2);
    let y2 = s2 ? 12 : Q(r2, 22), b2 = () => p2 ? (e2.w.inner() - y2) * (1 - m2) : e2.w.inner(), x2 = p2 ? v2.add(new Br(r2, { align: `stretch`, grow: 1 }, [m2, 1 - m2], y2, () => e2.w.inner())) : v2, S2 = x2.add(new Ni(r2, e2, p2 ? `pane` : c2 || li() ? `fixed` : `fill`)), C2 = s2 ? 8 : Q(r2, 12, 8), w2 = x2.add(new U(r2, { dir: `col`, align: `stretch`, gap: C2 })), T2 = n2.add(new U(r2, { dir: `col`, align: `stretch`, grow: 1, w: 0, gap: c2 ? 10 * jt() / r2.k : 8 })), ee2 = (e3) => ai(r2, e3, $r(f2()?.sect ?? ``), { px: Z(r2, 17, 13.5, r2.fs(`sm`)), h: Q(r2, 30, 23, 20), curl: c2 }), E2 = w2.add(new U(r2, { dir: `row` }));
    J(E2, () => f2()?.sect ?? ``, () => {
      E2.add(ee2(N(`ui.companion.secPick`)));
    }, o2);
    let D2 = new U(r2, { dir: `col`, align: `stretch`, gap: 4, shrink: 0 }), te2 = p2 ? w2.add(new Gt(r2, { grow: 1, shrink: 1 }, { contain: true, max: () => (D2.measure(), Math.max(0, e2.w.roomBelow(v2) - E2.mh - D2.mh - 2 * C2)), content: { dir: `col`, align: `stretch` } })) : null, O2 = (te2?.content ?? w2).add(new U(r2, { dir: `col`, align: `stretch`, gap: 6 }));
    (p2 ? w2 : T2).add(D2);
    let k2 = T2.add(new Nr(r2));
    J(S2.over, () => {
      let e3 = f2();
      return JSON.stringify([e3?.name, e3?.power, e3?.realm, e3?.layer, e3?.online, e3 && Gr(e3), e3 && lt(e3.name), L.ally?.name, i2.day, !!tt.partner?.partner]);
    }, () => {
      let e3 = f2();
      e3 && S2.show(e3);
    }, o2), J(O2, () => JSON.stringify(i2.allies?.map((e3) => [e3.name, e3.online, e3.power, e3.realm, e3.kind, e3.sect]) ?? []), () => {
      let e3 = i2.allies ?? [], t3 = Oi(r2);
      t3.set(Math.max(...e3.map((e4) => e4.power))), t3.measure();
      let n3 = s2 ? 44 : Q(r2, 65, 50), l3 = c2 ? 6 : Q(r2, 10), u3 = Math.ceil(t3.mw) + 8, d3 = Math.max(n3 + 24, u3, s2 || c2 ? 0 : Q(r2, 96));
      t3.destroy();
      let p3 = b2() - (te2 ? 10 : 0), m3 = h2 ? Math.floor((p3 - Q(r2, 18) - 12) / 4) : c2 ? Math.floor((p3 - 3 * l3) / 4) : 0;
      if (m3 < Math.max(n3 + 8, u3)) {
        let t4 = (e4) => {
          let t5 = new H(r2, {}, { px: Di(r2), weight: 700, color: G.body }, e4);
          t5.measure();
          let n5 = t5.mw;
          return t5.destroy(), n5;
        }, n4 = (e4) => {
          let n5 = e4.split(` `);
          return Math.min(...n5.map((e5, r3) => Math.max(t4(n5.slice(0, r3 + 1).join(` `)), r3 + 1 < n5.length ? t4(n5.slice(r3 + 1).join(` `)) : 0)));
        }, i3 = Math.ceil(Math.max(...e3.map((e4) => t4(e4.name)))) + 8;
        m3 = 4 * i3 + 12 + 10 <= p3 ? Math.max(d3, i3) : Math.min(p3, Math.max(d3, Math.ceil(Math.max(...e3.map((e4) => n4(e4.name)))) + (c2 ? 2 : 8)));
      }
      let g3 = Math.max(1, Math.floor((p3 + 4) / (m3 + 4))), _3 = O2.add(new Pn(r2, {}, { gap: l3, rowGap: 6, align: `start`, size: `fit` }));
      for (let t4 of Ei) {
        let i3 = e3.filter((e4) => e4.kind === t4);
        if (!i3.length) continue;
        let l4 = Math.min(i3.length, g3), u4 = l4 * m3 + (l4 - 1) * 4, d4 = _3.add(new U(r2, { dir: `col`, align: c2 ? `center` : `start`, gap: s2 ? 2 : Q(r2, 8, 4) })), p4 = c2 ? d4.add(new V(r2, { dir: `row`, align: `center`, justify: `center`, minW: u4, h: Q(r2, 0, 16), pad: [0, 4] }, `so-ally-grp`, null)) : d4.add(new U(r2, { dir: `row`, align: `center`, gap: Q(r2, 8, 0), pad: [0, 0, 0, 4] }));
        p4 instanceof V && Y(p4, () => {
          let e4 = $r(f2()?.sect ?? ``).lo;
          p4.setSkin(`so-ally-grp-${e4}`, { r: W.pill, fill: e4 });
        }, o2), !s2 && !c2 && p4.add(an(r2, Q(r2, 13))), p4.add(new H(r2, {}, { px: Z(r2, 18, 12.3, r2.fs(`xs`)), weight: 800, color: s2 ? G.sub : G.title }, `${N(`ui.allyKind.${t4}`)} · ${i3.length}`));
        let h3 = d4.add(new bn(r2, { w: u4 }, { cols: l4, gap: 4, rowGap: 6, width: () => u4 }));
        for (let e4 of i3) h3.add(new Pi(r2, e4, n3, m3, () => e4.name === f2()?.name, () => L.ally?.name === e4.name, () => {
          a2.allyPick = e4.name;
        }));
      }
      if (e3.length < 4) {
        let e4 = O2.add(new U(r2, { dir: `row`, align: `center`, gap: 8, pad: [6, 0, 0, 4] }));
        e4.add(X(r2, N(`ui.companion.moreAlly`), { fs: `xs`, c: G.sub, wrap: true, lay: { grow: 1, shrink: 1, w: 0 } })), e4.add(new q(r2, { shrink: 0 }, { size: F.row, variant: `line`, icon: `three-friends`, text: N(`ui.win.friends`) }, () => Ge(`friends`, true)));
      }
    }, o2), J(D2, () => {
      let e3 = f2();
      return JSON.stringify([e3?.name, e3?.sect, e3?.online, e3?.kind, i2.day, L.ally?.name]);
    }, () => {
      let t3 = f2();
      if (!t3) return;
      let n3 = jr(t3.sect), a3 = N(`ui.companion.secShade`), o3 = D2.add(new U(r2, { dir: `row`, align: `center`, justify: `between`, gap: 8 }));
      o3.add(ee2(a3)), o3.add(new H(r2, {}, { px: r2.fs(`sm`), weight: 700, color: G.sub }, ut(Se)));
      let s3 = D2.add(new vn(r2, { minH: c2 ? 40 * jt() / r2.k : Kt(r2, 40, 30), pad: [2, 4] }, { icon: n3.icon, title: n3.text, chevron: true, wrap: true }, () => qt(e2.w.scene, K(s3), (e3, r3, o4) => {
        e3.add(new Dn(o4, { pad: [0, 30, 0, 0] }, { px: o4.fs(`lg`), weight: 800, color: G.title }, a3));
        let s4 = (t4, n4, r4) => e3.add(new vn(o4, { minH: 0, pad: [3, 0] }, { icon: t4, title: n4, sub: r4, wrap: true })), c3 = be.includes(t3.sect) ? void 0 : N(`ui.companion.allyHitSub`, { s: P(we / 1e3), x: 2 });
        s4(n3.icon, n3.text, c3), s4(`hourglass`, N(`ui.companion.allyLasts`, { min: Se / 6e4 })), L.ally?.name !== t3.name && s4(`sword-clash`, t3.kind === `partner` && !i2.day.partnerUsed ? N(`ui.companion.allyCostFree`) : i2.day.left ? N(`ui.companion.allyCost`, { left: i2.day.left, max: 3 }) : N(`ui.companion.callOut`, { n: 3 })), s4(t3.online ? `meditation` : `moon`, N(t3.online ? `ui.companion.allyOnline` : `ui.companion.allyOffline`, { name: t3.name }));
      }, { width: 340, place: p2 ? `side` : `center` })));
      s3.ti.style({ px: Z(r2, 16, 12.5, r2.fs(`sm`)), weight: 800 });
    }, o2), J(k2, () => JSON.stringify([f2()?.name, L.ally?.name, L.ally?.until, i2.day, i2.allies?.length]), () => {
      let e3 = f2(), t3 = L.ally, n3 = k2;
      if (t3) {
        let e4 = n3.add(new U(r2, { dir: `row`, align: `center`, gap: 6, shrink: 1 }));
        e4.add(new Xn(r2, { shrink: 0 }, { sect: t3.sect, gender: t3.gender === `nu` ? `nu` : `nam`, size: c2 ? 28 : 32, ring: `online` }));
        let i3 = e4.add(new U(r2, { dir: `col`, align: `stretch`, shrink: 1 }));
        i3.add(X(r2, `${N(`ui.companion.following`)}${He()}${t3.name}`, { w: `b`, lay: { shrink: 1 } }));
        let a3 = i3.add(X(r2, ``, { fs: `xs`, c: G.body, lay: { shrink: 1 } }));
        Y(a3, () => {
          a3.text = `${N(`ui.companion.timeLeft`, { left: ut(t3.until - Ye.sec) })}${be.includes(t3.sect) ? N(`ui.companion.allyHeals`) : ``}`;
        }, o2);
        let s3 = n3.add(new q(r2, {}, { size: F.ctl, variant: `line`, icon: `cross-mark`, text: N(`ui.companion.allyDismiss`) }, () => u2.run(() => z(`allyDismiss`, {}), { until: () => !L.ally })));
        Y(s3, () => {
          s3.set({ busy: u2.on });
        }, o2);
      }
      if (n3.add(new U(r2, { grow: 1 })), !e3 || t3?.name === e3.name) return;
      let p3 = e3.kind === `partner` && !i2.day.partnerUsed, m3 = !p3 && i2.day.used >= 3, h3 = n3.add(new q(r2, {}, { size: `lg`, variant: `gold`, icon: `sword-clash`, text: N(p3 ? `ui.companion.callFree` : `ui.companion.call`), disabled: m3, reason: m3 ? N(`ui.companion.callOut`, { n: 3 }) : void 0, ...s2 ? {} : { dims: { h: Q(r2, 50, 29), minW: Q(r2, 165, 97), pad: [0, Q(r2, 22, 14)], gap: Q(r2, 10, 8) }, px: Z(r2, 26, 13), iconSize: Q(r2, 36, 22) } }, () => d2(e3.name)));
      s2 || gi(h3, Q(r2, 50, 29)), Y(h3, () => {
        h3.set({ busy: l2.on && a2.callName === e3.name });
      }, o2);
    }, o2);
  }, o2);
}
var Ni = class extends U {
  over;
  heroBox;
  plate;
  tl = null;
  help = null;
  run = null;
  H;
  a = null;
  built = ``;
  requested = ``;
  fitKey = ``;
  fitted = false;
  cx;
  mode;
  constructor(e2, t2, n2) {
    super(e2, {}), this.cx = t2, this.mode = n2, this.H = n2 === `fixed` ? Math.round(Q(e2, 360, pi() ? 196 : 280)) : F.dev === `tablet` ? 320 : n2 === `pane` ? 220 : 320, this.heroBox = this.add(new cn(e2, { abs: { x: 0, y: 0 } })), this.over = this.add(new U(e2, { abs: { x: 0, y: 0 } })), this.plate = this.over;
  }
  show(e2) {
    let t2 = this.root, n2 = this.cx.v, r2 = F.short, i2 = F.narrow && !r2, a2 = $r(e2.sect);
    this.a = e2, this.tl = this.help = this.run = null;
    let o2 = this.plate = this.over.add(new U(t2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, gap: r2 ? 1 : Q(t2, 4, 2) }));
    ri(t2, o2, e2.name, a2, r2 ? t2.fs(`lg`) : Z(t2, 34, 24), { orn: `sword`, knot: r2 ? 28 : Q(t2, 64, 50), lead: new Sn(t2, {}, e2.online ? `success` : `faint`) });
    let s2 = o2.add(new U(t2, { dir: `row`, align: `center`, gap: r2 ? 5 : Q(t2, 8, 5), pad: [r2 || i2 ? 0 : -Q(t2, 6, 0), 0, 0, 0] })), c2 = (e3, n3) => {
      if (r2) return s2.add(new Yt(t2, { shrink: 0 }, { text: e3, tone: n3, soft: true }));
      let i3 = Qt[n3], o3 = n3 !== `success`, c3 = o3 ? a2.tag : Et(i3, 16, `#ffffff`);
      return s2.add(new V(t2, { dir: `row`, align: `center`, shrink: 0, pad: [0, Q(t2, 14, 10)], h: Q(t2, 28, 20) }, `ally-kind2-${c3}`, { r: W.pill, fill: c3 })).add(new H(t2, {}, { px: Z(t2, 18, 12.5), weight: 800, color: o3 ? B.navy800 : i3 }, e3));
    };
    if (c2(N(`ui.allyKind.${e2.kind}`), er[e2.kind]), L.ally?.name === e2.name && c2(N(`ui.companion.following`), `success`), o2.add(new H(t2, {}, { px: Z(t2, 18, 12.5, t2.fs(`sm`)), weight: 700, color: G.body }, `${Je(e2)}${e2.online ? `` : ` · ${N(`ui.companion.offline`)}`}`)), e2.power) {
      let n3 = (r2 || i2 ? o2 : o2.add(new V(t2, { dir: `row`, align: `center`, justify: `center`, shrink: 0, h: Q(t2, 34), minW: Q(t2, 181), pad: [0, Q(t2, 18)] }, `so-ally-pow`, { r: W.pill, fill: `#fdecb9` }))).add(new Zn(t2, {}, r2 ? `xs` : `xl`));
      r2 || n3.size(Z(t2, 22, 15)), n3.set(e2.power);
    }
    let l2 = this.tl = this.over.add(new ii(t2, { abs: { x: 0, y: 0 }, dir: `col`, align: `center`, justify: `center`, gap: 0, pad: [r2 ? 4 : Q(t2, 10, 8), r2 ? 10 : Q(t2, 20, 16)] }, a2.tag));
    l2.add(new H(t2, {}, { px: Z(t2, 15, 11.5, t2.fs(`xs`)), weight: 800, color: a2.ink }, N(`ui.companion.runsToday`))), l2.add(new H(t2, {}, { px: r2 ? t2.fs(`xl`) : Z(t2, 34, 26), weight: 900, color: n2.day.left ? G.title : G.down }, `${n2.day.left}/3`));
    let u2 = r2 ? 24 : Q(t2, 36, 29), d2 = [[`sword-clash`, N(`ui.companion.allyNote`, { min: Se / 6e4 })]], f2 = this.help = this.over.add(r2 || i2 ? new Xt(t2, { abs: { x: 0, y: 0 }, w: u2, h: u2 }, N(`ui.companion.tab.ally`), d2) : new gn(t2, { abs: { x: 0, y: 0 } }, N(`ui.companion.tab.ally`), d2, u2));
    (r2 || i2) && mi(f2, Z(t2, 17, 14)), tt.partner?.partner && !n2.day.partnerUsed && (this.run = this.over.add(new V(t2, { abs: { x: 0, y: 0 }, dir: `row`, align: `center`, pad: [0, Q(t2, 14, 10, 8)], h: Q(t2, 34, 24, 20) }, `ally-run-chip`, wt(W.pill, St)))).add(new H(t2, {}, { px: Z(t2, 17, 12, t2.fs(`xs`)), weight: 800, color: a2.ink }, N(`ui.companion.partnerRun`)));
  }
  measure() {
    super.measure(), this.mh = this.H;
  }
  arrange(e2, t2, n2, r2) {
    let i2 = this.cx.w.body;
    if (this.mode === `fill`) {
      let e3 = JSON.stringify([n2, this.cx.w.bodyMax(), this.cx.v.allies?.map((e4) => [e4.name, e4.kind])]);
      e3 !== this.fitKey && (this.fitKey = e3, this.fitted = false, this.scene.events.once(Ti.Scenes.Events.POST_UPDATE, () => {
        this.c.active && this.fitKey === e3 && (this.fitted = true);
      }));
    }
    let a2 = this.mode === `fixed` || this.mode === `fill` && this.fitted ? this.H : this.mode === `pane` ? Math.max(180, F.short ? Math.min(420, this.cx.w.roomBelow(this)) : Math.min(this.cx.w.roomBelow(this), Q(this.root, 560))) : Math.max(220, Math.min(F.dev === `tablet` ? 600 : 460, this.H + i2.h - i2.content.mh));
    Math.abs(a2 - this.H) >= 2 && (this.H = a2, In(this));
    for (let e3 of [this.heroBox, this.over]) e3.lay.w = n2, e3.lay.h = r2, e3.measure();
    let o2 = this.root, s2 = F.short, c2 = pi();
    this.plate.lay.w = n2, this.plate.measure(), this.plate.lay.abs = { x: 0, y: 0 };
    let l2 = this.plate.mh + (s2 ? 2 : Q(o2, 8, 4)), u2 = r2 - (s2 ? 8 : Q(o2, 22, 16)), d2 = Math.round(Math.max(60, Math.min((u2 - l2) / 1.08, n2 * 0.82 / 0.95, s2 ? 1 / 0 : Q(o2, 300, 200)))), f2 = Math.min(u2, l2 + d2 * 1.1), p2 = Math.round(Math.min(n2, d2 * 1.16)), m2 = f2 + p2 * 0.07 - p2, h2 = (n2 - p2) / 2;
    if (this.tl && (this.tl.measure(), this.tl.lay.abs = { x: c2 ? 0 : Math.max(0, h2 - this.tl.mw * 0.3), y: Math.max(l2, m2 + p2 * 0.04) }), this.help) {
      let e3 = n2 - (this.help.lay.w ?? 0);
      this.help.lay.abs = { x: c2 ? e3 : Math.min(e3, h2 + p2 * 0.84), y: Math.max(l2, m2 + p2 * 0.08) };
    }
    this.run && (this.run.measure(), this.run.lay.abs = { x: Math.max(0, Math.min(n2 - this.run.mw, h2 + p2 * 0.66)), y: f2 - (this.run.lay.h ?? 0) * 0.6 });
    let g2 = this.a, _2 = g2 && Gr(g2), v2 = g2 && _2 ? ct({ sect: g2.sect, gender: _2, realm: g2.realm, layer: g2.layer, outfit: lt(g2.name) }) : null, y2 = g2 ? JSON.stringify([g2.name, g2.online, g2.sect, g2.realm, v2, Math.round(n2 / 6), Math.round(f2 / 6), Math.round(d2 / 6)]) : ``;
    g2 && y2 !== this.requested && n2 > 0 && (this.requested = y2, this.scene.events.once(Ti.Scenes.Events.POST_UPDATE, () => {
      this.c.active && this.requested === y2 && this.built !== y2 && (this.built = y2, this.heroBox.replace((e3) => {
        let t3 = e3.add(new ei(o2, p2, $r(g2.sect)));
        if (t3.lay.abs = { x: h2, y: m2 }, v2) {
          let t4 = e3.add(new dn(o2, { abs: { x: (n2 - d2 * 0.95) / 2, y: f2 - d2 * 1.02 } }, v2, d2, 0, void 0, { frame: () => [this, 0, l2, n2, r2 - l2] }));
          return g2.online || t4.c.setAlpha(0.6), t4.ready;
        }
        let i3 = Math.round(Math.max(48, Math.min(p2 * 0.6, 132)));
        return e3.add(new Xn(o2, { abs: { x: (n2 - i3) / 2, y: m2 + (p2 - i3) / 2 } }, { sect: g2.sect, realm: g2.realm, size: i3, ring: g2.online ? `online` : `none`, offline: !g2.online })).ready;
      }, (e3) => this.cx.w.crash(e3)));
    })), super.arrange(e2, t2, n2, r2);
  }
}, Pi = class extends U {
  constructor(e2, t2, n2, r2, i2, a2, o2) {
    super(e2, { w: r2, dir: `col`, align: `center`, gap: 2, pad: [4, 0, 2, 0] });
    let s2 = this.add(new U(e2, { w: n2, h: n2 })), c2 = s2.add(new V(e2, { abs: { x: -4, y: -4 }, w: n2 + 8, h: n2 + 8 }, `ally-pick-on`, { r: W.pill, border: [2.5, `#ffffff`], drop: [[0, 10, `rgba(242,177,52,0.45)`]] }));
    s2.add(new Xn(e2, { abs: { x: 0, y: 0 } }, { sect: t2.sect, gender: Gr(t2), realm: t2.realm, size: n2, ring: `none`, offline: !t2.online, outfit: lt(t2.name) })), t2.online && s2.add(new V(e2, { abs: { x: n2 - 11, y: 0 }, w: 11, h: 11 }, `pr-online`, { r: W.pill, border: [1.5, `#ffffff`], fill: B.jade400 }));
    let l2 = s2.add(new V(e2, { abs: { x: n2 - 17, y: n2 - 17 }, w: 20, h: 20, dir: `row`, align: `center`, justify: `center` }, `ally-pick-ck`, { r: W.pill, border: [2, `#ffffff`], fill: B.jade500 }));
    l2.add(new Mt(e2, 12, `check-mark`));
    let u2 = this.add(Object.assign(new Dn(e2, { grow: 1, maxW: r2 - 4 }, { px: Di(e2), weight: 700, color: G.body, align: `center` }, t2.name, 1.25), { fit: 0.75 }));
    Y(this, () => {
      let e3 = i2();
      c2.shown = e3, l2.shown = a2(), u2.style({ color: e3 ? G.title : t2.online ? G.body : G.off });
    }), t2.power && this.add(Oi(e2)).set(t2.power), this.onTap(o2);
  }
}, Fi = () => {
  et(de), F.touch && (Ke.windows.companion = false);
}, Ii = (e2) => e2 === `nu` ? `nu` : `nam`, Li = (e2) => F.short ? 92 : F.narrow ? Q(e2, 190, pi() ? 112 : 150) : F.dev === `laptop` ? 150 : F.dev === `desktop` || li() ? Q(e2, 215) : 150;
function Ri(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = (t3) => e2.w.crash(t3), o2 = new st();
  t2.c.once(Ti.GameObjects.Events.DESTROY, () => o2.done());
  let s2 = ``, c2 = (e3, t3, n3) => {
    o2.run(t3, { until: n3 }) && (s2 = e3);
  }, l2 = (e3, t3) => (Y(t3, () => {
    t3.set({ busy: o2.on && s2 === e3 });
  }), t3);
  F.short || (t2.lay.gap = Q(r2, 4, 6)), J(t2, () => `${!tt.partner}|${!!i2.pv}`, () => {
    if (n2.clear(), !tt.partner) {
      t2.add(new $t(r2, {}, { rows: 4, avatar: true, retry: () => z(`partnerInfo`, {}) }));
      return;
    }
    let a3 = En(), o3 = t2.add(new ni(r2, { dir: `col`, align: `stretch`, grow: 1, gap: t2.lay.gap ?? 10 }, { tint: zi, clouds: di() ? [] : i2.pv ? [`tr`, `bl`] : [`bl`], cloudW: F.short ? 60 : di() ? Q(r2, 0, 70) : { tr: Q(r2, 100), bl: Q(r2, 130) }, edge: () => [a3[3], e2.w.body.offsetOf(o3), a3[1], a3[2]], fill: () => e2.w.roomBelow(o3) }));
    i2.pv ? Gi(e2, o3, n2, c2, l2) : Zi(e2, o3, n2, c2, l2);
  }, a2);
}
var zi = { ...ti(B.rose500), lo: Et(B.rose500, 9, `#ffffff`), mid: Et(B.rose500, 19, `#ffffff`) }, Bi = class extends U {
  tools;
  body;
  disc;
  d;
  lead;
  dockTools;
  constructor(e2, t2, n2 = false) {
    super(e2, { dir: `col`, align: `center`, justify: `end`, minH: t2, shrink: 0, pad: [0, 0, Math.round(t2 * (F.short ? 0.07 : F.narrow ? 0.17 : 0.19)), 0] }), this.d = t2, this.dockTools = n2, this.disc = this.add(new ei(e2, t2, zi)), this.disc.lay.abs = { x: 0, y: 0 }, this.body = this.add(new U(e2, { dir: `col`, align: `stretch`, gap: 6, w: Math.round(t2 * 1.12) })), this.tools = this.add(new U(e2, { abs: { r: 0, y: Q(e2, 10, 10, 4) }, dir: `col`, gap: Q(e2, 8, 6, 4) })), this.lead = this.add(new U(e2, { abs: { x: 0, y: 0 } }));
  }
  toolSpace() {
    return this.dockTools && this.tools.kids.length ? this.tools.mw + 8 : 0;
  }
  bodyWidth(e2) {
    let t2 = Math.round(this.d * (F.short ? 2 : F.narrow || li() ? 1.12 : 1)), n2 = pi() ? Q(this.root, 0, 228) : 0;
    return Math.min(e2 - this.toolSpace(), Math.max(t2, n2));
  }
  arrange(e2, t2, n2, r2) {
    this.disc.lay.abs = { x: Math.round((n2 - this.d) / 2), y: r2 - this.d }, this.disc.measure(), this.lead.lay.abs = { x: Math.round((n2 - this.d) / 2 + this.d * 0.06), y: Math.round(r2 - this.d + this.d * 0.05) }, this.body.lay.w = this.bodyWidth(n2), this.body.lay.dx = -Math.max(0, (this.body.lay.w + 2 * this.toolSpace() - n2) / 2), super.arrange(e2, t2, n2, r2);
  }
};
function Vi(e2, t2, n2, r2, i2 = `end`) {
  let a2 = new U(e2, { dir: `row`, align: i2, gap: 6 }), o2 = a2.add(new U(e2, { dir: `col`, align: `stretch`, grow: 1, w: 0 })), s2 = a2.add(new U(e2, { dir: `col`, align: `center` })), c2 = a2.add(new U(e2, { dir: `col`, align: `stretch`, grow: 1, w: 0 }));
  return o2.add(t2), s2.add(n2), c2.add(r2), a2.c.bringToTop(s2.c), a2;
}
function Hi(e2, t2, n2, r2 = false, i2 = Li(e2)) {
  let a2 = new U(e2, { dir: `col`, align: `stretch` });
  if (t2?.sect && t2.gender) {
    let n3 = a2.add(new U(e2, { dir: `row`, justify: `center` })).add(new U(e2, {})).add(new qr(e2, {}, { sect: t2.sect, gender: t2.gender, realm: t2.realm, layer: 1, outfit: t2.outfit }, i2));
    r2 && (n3.measure(), n3.c.setScale(-1, 1), n3.lay.dx = n3.mw);
  }
  return a2.add(n2), a2;
}
var Ui = (e2, t2) => new H(e2, { shrink: 1 }, { px: Z(e2, 19.5, 11.5, e2.fs(F.narrow ? `md` : `lg`)), weight: 800, color: B.ink900, align: `center` }, t2), Wi = (e2, t2) => {
  let n2 = new U(e2, { dir: `row`, justify: `center` });
  return n2.add(t2), n2;
};
function Gi(e2, t2, n2, r2, i2) {
  let a2 = e2.w.root, o2 = e2.v, c2 = (t3) => e2.w.crash(t3), l2 = o2.pv, u2 = F.short, d2 = F.narrow, f2 = u2 ? 10 : Q(a2, 18), p2 = u2 ? 46 : 49, m2 = u2 || !d2 && !li() ? t2.add(new hn(a2, { grow: 1 }, `row`, [p2, 100 - p2], f2)) : null, h2 = (m2 ?? t2).add(new U(a2, { dir: `col`, align: `stretch`, gap: u2 ? 2 : Q(a2, 8, 4) })), g2 = h2.add(new U(a2, { dir: `col`, align: `center`, gap: u2 ? 2 : Q(a2, 6, 4) })), _2 = h2.add(new Bi(a2, u2 ? 170 : Q(a2, 345, pi() ? 180 : 250), true)), v2 = (m2 ?? t2).add(new U(a2, { dir: `col`, align: `stretch`, gap: u2 ? 6 : Q(a2, 18, 8), pad: m2 && !u2 ? [Q(a2, 8), 0, Q(a2, 30), 0] : 0 })), y2 = (e3) => ai(a2, e3, zi, { px: Z(a2, 17, 13.5, a2.fs(`sm`)), h: Q(a2, 30, 23, 20), curl: d2 && !u2 }), b2 = u2 ? {} : { w: Q(a2, 34, 36), h: Q(a2, 34, 36) };
  l2.online && _2.tools.add(new q(a2, b2, { size: F.row, variant: `soft`, round: true, icon: `chat-bubble` }, () => Ze(l2.name))), _2.tools.add(new q(a2, b2, { size: F.row, variant: `soft`, round: true, icon: `magnifying-glass` }, () => zn(l2.name)));
  let x2 = _2.tools.add(new q(a2, b2, { size: F.row, variant: `soft`, round: true, text: `⋯` }, () => Xi(e2, x2))), S2 = L.ring, C2 = u2 ? 30 : Q(a2, 52, 40);
  _2.tools.measure();
  let w2 = m2 ? (e2.w.inner() - f2) * p2 / 100 : e2.w.inner(), T2 = Math.min(Li(a2), Math.floor((_2.bodyWidth(w2 - 8) - 12) / 1.9)), ee2 = new U(a2, { w: 0 }), E2 = g2.add(new U(a2, { dir: `col`, align: `center`, gap: u2 ? 2 : Q(a2, 6, 4) }));
  if (!u2) {
    let e3 = () => N(`ui.companion.loveLevel`, { n: o2.loveLv }), t3 = () => [..._r(o2.loveLv), N(`ui.companion.partnerSince`, { date: Be(l2.since) })];
    d2 ? mi(g2.add(new Xt(a2, { abs: { r: Q(a2, 0, 10), y: Math.round((Q(a2, 58, 50) - Q(a2, 0, 31)) / 2) }, w: Q(a2, 0, 31), h: Q(a2, 0, 31) }, e3, t3)), Z(a2, 0, 17)) : _2.lead.add(new gn(a2, {}, e3, t3, Q(a2, 38)));
  }
  let D2 = ee2.add(new On(a2, S2 ? Hr[S2.tier] ?? `ring` : `knot`, C2));
  D2.lay.abs = { x: -C2 / 2, y: Math.round(T2 * 0.42) };
  let te2 = g2.add(new V(a2, { dir: `row`, align: `center`, pad: [0, Q(a2, 22, 12, 8)], h: Q(a2, 32, 22, 18) }, `so-days-${zi.tag}`, { r: W.pill, fill: zi.tag })).add(new H(a2, {}, { px: Z(a2, 19, 12.5, a2.fs(`xs`)), weight: 800, color: zi.ink }));
  Y(te2, () => {
    te2.text = N(`ui.companion.dayCount`, { n: o2.days });
  }, c2);
  let O2 = (e3) => e3.replace(` · `, `
`), k2 = (e3) => {
    let t3 = Object.assign(new Dn(a2, { shrink: 1 }, { px: Z(a2, 14, 10.5, a2.fs(`sm`)), weight: 600, color: d2 && !u2 ? B.ink800 : B.ink500, align: `center` }, O2(e3), 1.2), { fit: 0.75 });
    if (d2 && !u2) {
      let e4 = new V(a2, { dir: `row`, align: `center`, shrink: 1, pad: [Q(a2, 0, 3), Q(a2, 0, 7)] }, `so-realm-cream`, { r: W.pill, fill: `#fdeed5` });
      return e4.add(t3), Wi(a2, e4);
    }
    return Wi(a2, t3);
  }, A2 = new U(a2, { dir: `col`, align: `stretch`, gap: 0 });
  A2.add(Wi(a2, Ui(a2, L.name ?? ``))), A2.add(k2(Je({ realm: L.realm ?? 0, layer: L.layer ?? 1 })));
  let ne2 = new U(a2, { dir: `col`, align: `stretch`, gap: 0 }), re2 = ne2.add(new U(a2, { dir: `row`, align: `center`, justify: `center`, gap: 4 }));
  re2.add(new Sn(a2, {}, l2.online ? `success` : `faint`)), re2.add(Ui(a2, l2.name));
  let j2 = ne2.add(k2(``)), ie2 = j2.kids[0] instanceof Dn ? j2.kids[0] : j2.kids[0].kids[0];
  ne2.onTap(() => Rt(e2.w.scene, K(ne2), l2.name, `${Je(l2)} · ${l2.online ? l2.map ? R.map(l2.map) : `…` : N(`ui.companion.offline`)}`)), _2.body.add(Vi(a2, Hi(a2, { sect: L.sect, gender: L.appearance?.gender, realm: L.realm ?? 0 }, A2, false, T2), ee2, Hi(a2, { sect: l2.sect, gender: Ii(l2.gender), realm: l2.realm, outfit: l2.outfit }, ne2, true, T2), `start`)), J(E2, () => JSON.stringify([o2.love, l2.realm, l2.online, l2.map]), () => {
    let e3 = o2.loveLv, t3 = o2.loveNext, n3 = Ae[e3 - 1] ?? 0;
    ie2.text = O2(Je(l2)), ri(a2, E2, `${N(`ui.rank.love`)} · ${N(`ui.companion.level`, { n: e3 })}`, zi, u2 ? a2.fs(`lg`) : Z(a2, 30, 24), { orn: `knot`, knot: u2 ? 26 : Q(a2, 58, 50), tail: u2 ? [new gn(a2, {}, N(`ui.companion.loveLevel`, { n: e3 }), [..._r(e3), N(`ui.companion.partnerSince`, { date: Be(l2.since) })], 22)] : [] });
    let r3 = t3 ? (o2.love - n3) / (t3 - n3) : 1, i3 = t3 ? `${P(o2.love)} / ${P(t3)}` : N(`ui.companion.max`), s2 = E2.add(new U(a2, { dir: u2 ? `col` : `row`, align: `center`, gap: Q(a2, 12, 8, 2) }));
    s2.add(new Kn(a2, { w: Q(a2, 160, 120, 64) }, Q(a2, 12, 10, 8), [B.rose200, B.rose500])).value = r3, s2.add(new H(a2, {}, { px: Z(a2, 15, 12, a2.fs(`sm`)), weight: 800, color: G.title }, i3));
  }, c2);
  let ae2 = u2 ? 40 : Q(a2, 62, 48);
  v2.add(new U(a2, { dir: `row` })).add(y2(N(`ui.companion.coupleSkills`)));
  let oe2 = v2.add(new Pn(a2, {}, { gap: 8, justify: `between` })), se2 = (e3) => {
    let t3 = Math.max(0, (e3 ?? 0) - Ye.sec);
    return t3 > 0 ? ut(t3) : ``;
  };
  J(oe2, () => JSON.stringify([L.ring, I(`duyenThach`), o2.loveLv, l2.online, tt.partner?.wedding, se2(tt.partner?.tpAt), se2(L.songKiemAt), se2(L.dongSinhAt)]), () => {
    let e3 = L.ring, t3 = I(`duyenThach`), n3 = Ye.sec;
    if (e3) {
      let n4 = e3.lv < 10 ? xe(e3.lv) : 0, o3 = !!n4 && t3 >= n4, s3 = R.item(hr[e3.tier] ?? `nhanDongTam`), c4 = Hr[e3.tier] ?? `ring`, l3 = e3.with ? Object.entries(Te({ ...e3, with: e3.with ?? 1 })).map(([e4, t4]) => pt(e4, t4)).join(Ue()) : N(`ui.companion.ringOff`), u4 = n4 ? `${N(`ui.companion.ringLv`, { n: e3.lv, max: 10 })}
${l3}` : l3, d3 = oe2.add(new Ki(a2, c4, ae2));
      d3.onTap(() => qi(d3, c4, s3, u4, ``, (a3, s4) => {
        if (!n4) {
          a3.add(new Yt(s4, {}, { text: N(`ui.companion.max`), tone: `success` }));
          return;
        }
        a3.add(new sn(s4, { shrink: 1 }, { item: `duyenThach`, have: t3, need: n4, compact: true })), a3.add(new U(s4, { grow: 1 })), a3.add(i2(`ring`, new q(s4, {}, { size: F.ctl, variant: `gold`, icon: `upgrade`, text: N(`ui.companion.ringUp`), disabled: !o3, reason: o3 ? void 0 : mr(gt(R.item(`duyenThach`), t3, n4)) }, () => {
          let t4 = e3.lv;
          r2(`ring`, () => z(`ringUp`, {}), () => (L.ring?.lv ?? 0) !== t4), zt();
        })));
      }));
    }
    for (let e4 of he) {
      let t4 = nr(e4.id), s3 = dr(e4.id);
      if (o2.loveLv < e4.love) {
        let n4 = N(`ui.companion.csLocked`, { n: e4.love }), r3 = oe2.add(new Ki(a2, e4.icon, ae2, `lock`));
        r3.onTap(() => qi(r3, e4.icon, t4, s3, n4));
        continue;
      }
      let c4 = e4.id === `songKiem` ? L.songKiemAt : e4.id === `dongSinh` ? L.dongSinhAt : tt.partner?.tpAt, u4 = Math.max(0, (c4 ?? 0) - n3), d3 = e4.id === `tamY` && !l2.online, f3 = oe2.add(new Ki(a2, e4.icon, ae2, u4 > 0 || d3 ? `dim` : `normal`)), p3 = u4 > 0 ? N(`ui.companion.cooldown`, { time: ut(u4) }) : d3 ? N(`ui.companion.tpOffline`) : ``;
      f3.onTap(() => qi(f3, e4.icon, t4, s3, p3, e4.id === `dongSinh` ? void 0 : (t5, n4) => {
        t5.add(new U(n4, { grow: 1 })), e4.id === `songKiem` ? t5.add(i2(`song`, new q(n4, {}, { size: F.ctl, variant: `gold`, icon: e4.icon, text: N(`ui.companion.csUse`), disabled: u4 > 0, reason: p3 || void 0 }, () => {
          r2(`song`, () => z(`partnerSkill`, {}), () => (L.songKiemAt ?? 0) > Ye.sec), zt();
        }))) : t5.add(i2(`tp`, new q(n4, {}, { size: F.ctl, variant: `gold`, icon: `portal`, text: N(`ui.companion.tp`), disabled: u4 > 0 || d3, reason: p3 || void 0 }, () => {
          r2(`tp`, () => z(`partnerTp`, {})), zt();
        })));
      }, p3 ? void 0 : N(`ui.companion.csReady`)));
    }
    let s2 = tt.partner?.wedding ?? 0, c3 = N(`ui.companion.wedding`), u3 = oe2.add(new Ki(a2, `knot`, ae2));
    u3.onTap(() => qi(u3, `knot`, c3, s2 ? N(`ui.companion.weddingHeld`, { tier: N(`ui.wedding.tier.${s2}`) }) : N(`ui.companion.weddingNone`, { npc: R.npc(de) }), ``, s2 >= 3 ? void 0 : (e4, t4) => {
      e4.add(new U(t4, { grow: 1 })), e4.add(new q(t4, {}, { size: F.ctl, variant: `line`, icon: `compass`, text: N(`ui.bosses.go`) }, () => {
        zt(), Fi();
      }));
    }));
  }, c2);
  let ce2 = d2 && !u2;
  !u2 && !ce2 && v2.add(new U(a2, { dir: `row` })).add(y2(N(`ui.companion.secGuard`)));
  let M2 = v2.add(new U(a2, { dir: `row`, align: `center`, gap: u2 ? 5 : 8 }));
  J(M2, () => JSON.stringify([o2.pday.kills, o2.pday.done]), () => {
    let e3 = o2.pday, t3 = me.kills, n3 = Z(a2, 15, 10.5, a2.fs(`sm`));
    if (ce2) {
      M2.add(ai(a2, N(`ui.companion.secGuard`), zi, { px: Z(a2, 17, 13.5, a2.fs(`sm`)), h: Q(a2, 30, 23, 20) }));
      let n4 = Math.min(e3.kills, t3), r3 = M2.add(new U(a2, { dir: `row`, align: `center` }));
      r3.add(new H(a2, {}, { px: Z(a2, 15, 13.5), weight: 800, color: At(n4, t3, false) }, `${n4}`)), r3.add(new H(a2, {}, { px: Z(a2, 15, 13.5), weight: 800, color: G.sub }, `/${t3}`));
    } else M2.add(new On(a2, `crossed-swords`, u2 ? 20 : Q(a2, 30, 22))), M2.add(new H(a2, {}, { px: n3, weight: 700, color: G.title }, N(`ui.companion.dailyKills`, { n: Math.min(e3.kills, t3), need: t3 })));
    M2.add(new Yi(a2, { grow: 1, shrink: 1, w: 0 }, Math.floor(Math.min(e3.kills, t3) * Ji / t3))), M2.add(new On(a2, s.duyenThach?.icon ?? `gems`, u2 ? 18 : Q(a2, 22, 20))), M2.add(new H(a2, {}, { px: n3, weight: 700, color: G.value }, `×${me.stones}`)), M2.add(new On(a2, `hearts`, u2 ? 16 : Q(a2, 20, 18))), M2.add(new H(a2, {}, { px: n3, weight: 700, color: B.rose700 }, `+${me.love}`)), e3.done && M2.add(new Yt(a2, {}, { text: N(`ui.welfare.got`), tone: `success` })), M2.add(new Xt(a2, {}, N(`ui.companion.today`), [[`crossed-swords`, N(`ui.companion.dailyReward`, { qty: me.stones, item: R.item(`duyenThach`), love: me.love })]]));
  }, c2), v2.add(new U(a2, { dir: `row` })).add(y2(N(`ui.companion.milestones`)));
  let le2 = { body: v2.add(new U(a2, { dir: `col`, align: `stretch` })) };
  J(le2.body, () => JSON.stringify([o2.days, L.partnerMs?.got]), () => {
    let e3 = L.partnerMs ? L.partnerMs.got : 0;
    le2.body.add(new Jr(a2, {}, { value: o2.days, unit: (e4) => String(e4), compact: true, here: N(`ui.companion.days`, { n: o2.days }), hereIcon: `knot`, rail: `thick`, fill: [B.rose200, B.rose500], glow: true, ...u2 ? {} : { chest: Q(a2, 50, 44), px: { label: Z(a2, 17, 11), count: Z(a2, 15, 11) } }, onclaim: (e4) => {
      it(), z(`partnerMilestone`, { i: e4 });
    }, items: ke.map((t3, n3) => ({ at: t3.days, label: N(`ui.companion.days`, { n: t3.days }), reward: { items: [...t3.items], linhThach: t3.linhThach }, ready: o2.days >= t3.days && !(e3 & 1 << n3), got: !!(e3 & 1 << n3) })) }));
  }, c2);
  let ue2 = n2.add(new Pn(a2, { grow: 1, w: 0 }, { gap: 8, rowGap: 8, justify: `end` }));
  J(ue2, () => JSON.stringify([o2.pday.gift, o2.pday.done, o2.pday.kills]), () => {
    let e3 = o2.pday, t3 = ue2.add(new U(a2, { dir: `row`, align: `center`, gap: 6, grow: 1 }));
    t3.add(new On(a2, `present`, F.short ? 22 : Q(a2, 28, 20))), t3.add(new Dn(a2, { shrink: 1 }, { px: Z(a2, 15, 11, a2.fs(`xs`)), weight: 700, color: e3.gift ? G.up : G.title }, e3.gift ? N(`ui.companion.giftDone`) : N(`ui.companion.giftTodo`), 1.3));
    let n3 = !e3.done && e3.kills >= me.kills;
    if (e3.gift && !n3) return;
    let r3 = ue2.add(new Pn(a2, {}, { gap: 8, justify: `end`, size: `shrink` })), i3;
    e3.gift || (i3 = r3.add(new nn(a2, {}, { size: `lg`, variant: `gold`, icon: `present`, text: N(`ui.companion.giftDaily`, { n: 10 }), ...F.short ? {} : { dims: { h: Q(a2, 42, 29), minW: Q(a2, 195, 144), pad: [0, Q(a2, 18, 12)] }, px: Z(a2, 19.5, 12.3), iconSize: Q(a2, 28, 20) } }, () => z(`partnerGift`, {}))).btn), !e3.gift && !F.short && gi(i3, Q(a2, 42, 29)), n3 && r3.add(new nn(a2, {}, { size: F.ctl, text: N(`ui.companion.dailyClaim`) }, () => {
      it(), z(`partnerDaily`, {});
    }));
  }, c2);
}
var Ki = class extends U {
  constructor(e2, t2, n2, r2 = `normal`) {
    super(e2, { w: n2, h: n2, dir: `row`, justify: `center`, align: `center` });
    let i2 = r2 === `lock`, a2 = this.add(new V(e2, { w: n2, h: n2, dir: `row`, align: `center`, justify: `center` }, i2 ? `pt-seal-lock` : `pt-seal`, wt(W.pill, i2 ? { face: [B.sky100, B.sky200], lip: B.sky300 } : St)));
    a2.add(new On(e2, t2, Math.round(n2 * 0.72))), r2 !== `normal` && a2.c.setAlpha(0.6), i2 && (this.add(new Mt(e2, Math.round(n2 * 0.34), `padlock`)).lay.abs = { r: -2, b: 0 });
  }
};
function qi(e2, t2, n2, r2, i2, a2, o2) {
  qt(e2.scene, K(e2), (e3, s2, c2) => {
    let l2 = e3.add(new U(c2, { dir: `row`, align: `center`, gap: 8, pad: [0, 24, 0, 0] }));
    l2.add(new On(c2, t2, 32)), l2.add(new Dn(c2, {}, { px: c2.fs(`lg`), weight: 700, color: G.title }, n2, 1.2)), e3.add(new Dn(c2, {}, { px: c2.fs(`sm`), weight: 500, color: G.body }, r2, 1.4)), i2 && e3.add(new Dn(c2, {}, { px: c2.fs(`xs`), weight: 700, color: G.down }, i2, 1.3)), o2 && e3.add(new Dn(c2, {}, { px: c2.fs(`xs`), weight: 700, color: G.up }, o2, 1.3)), a2?.(s2, c2);
  }, { width: 280, place: F.dev === `phone` ? `down` : `side` });
}
var Ji = 6, Yi = class extends Lt {
  constructor(e2, t2, n2) {
    super(e2, { h: 16, ...t2 }, (e3, t3, r2, i2) => {
      let a2 = 6 * t3, o2 = i2 / 2, s2 = (r2 - a2 * 2) / 5, c2 = (e4) => a2 + e4 * s2;
      e3.fillStyle = B.sky200, e3.fillRect(a2, o2 - 2 * t3, r2 - a2 * 2, 4 * t3), n2 > 0 && (e3.fillStyle = B.gold400, e3.fillRect(a2, o2 - 2 * t3, c2(Math.min(n2, 5)) - a2, 4 * t3));
      for (let r3 = 0; r3 < Ji; r3++) {
        let i3 = r3 < n2, a3 = r3 === n2;
        e3.beginPath(), e3.arc(c2(r3), o2, (a3 ? 6 : 5) * t3, 0, Math.PI * 2), e3.fillStyle = i3 ? B.jade400 : a3 ? `#ffffff` : B.sky100, e3.fill(), e3.lineWidth = (a3 ? 2.5 : 1.5) * t3, e3.strokeStyle = i3 ? B.jade700 : a3 ? B.gold500 : B.sky300, e3.stroke();
      }
    }), this.update(String(n2));
  }
};
function Xi(e2, t2) {
  let n2 = e2.v.pv;
  if (!n2) return;
  qt(e2.w.scene, K(t2), (e3, i2, a2) => {
    e3.add(X(a2, n2.name, { fs: `lg`, w: 700, lay: { pad: [0, 24, 0, 0] } })), e3.add(new q(a2, {}, { size: F.ctl, variant: `line`, icon: `cross-mark`, text: N(`ui.companion.leave`) }, () => r2(t2)));
  }, { width: 240, place: `side` });
  let r2 = (t3) => Ir(e2.w.scene, K(t3), { title: N(`ui.companion.leave`), icon: `cross-mark`, danger: true, label: N(`ui.companion.leave`) }, (e3, t4) => {
    e3.add(X(t4, N(`ui.companion.leaveConfirm`, { name: n2.name }), { fs: `xs`, c: G.body, wrap: true })), e3.add(X(t4, N(`ui.companion.divorceFee`, { fee: P(ve) }), { fs: `xs`, c: G.body, wrap: true }));
  }, () => {
    z(`partnerLeave`, { name: n2.name }), zt();
  });
}
function Zi(e2, t2, n2, r2, i2) {
  let a2 = e2.w.root, o2 = e2.v, c2 = (t3) => e2.w.crash(t3), l2 = F.narrow, u2 = F.short, d2 = ci(), f2 = l2 && !u2, p2 = pi(), m2 = u2 ? Li(a2) : Q(a2, 255, p2 ? 110 : 150), [h2, g2] = ((e3) => {
    let t3 = e3.indexOf(` — `);
    return t3 < 0 ? [e3, ``] : [e3.slice(0, t3), e3.slice(t3 + 3)];
  })(N(`ui.companion.partnerTitle`)), _2 = d2 ? null : t2.add(new hn(a2, { grow: 1 }, `row`, u2 ? [44, 56] : [47, 53], u2 ? 10 : Q(a2, 18))), v2 = (_2 ?? t2).add(new U(a2, { dir: `col`, align: `stretch`, gap: u2 ? 2 : Q(a2, 8, 4) })), y2 = _2 ? _2.add(new U(a2, { dir: `col`, align: `stretch` })) : t2, b2 = v2.add(new U(a2, { dir: `col`, align: `stretch`, gap: Q(a2, 2, 0) }));
  ri(a2, b2, h2, zi, u2 ? Xr(a2) : Z(a2, 42, 24), { orn: `knot`, knot: u2 ? 26 : Q(a2, 80, 50) }), g2 && b2.add(new Dn(a2, {}, { px: Z(a2, 20, 12.5, a2.fs(l2 ? `sm` : `md`)), weight: 700, color: G.sub, align: `center` }, g2, 1.2));
  let x2 = v2.add(new Bi(a2, u2 ? 160 : Q(a2, 345, p2 ? 164 : 228))), S2 = u2 ? 24 : Q(a2, 34, 28);
  f2 ? mi(b2.add(new Xt(a2, { abs: { r: Q(a2, 0, 10), y: Math.round((Q(a2, 62, 50) - Q(a2, 0, 31)) / 2) }, w: Q(a2, 0, 31), h: Q(a2, 0, 31) }, h2, br())), Z(a2, 0, 17)) : x2.tools.add(u2 ? new Xt(a2, { w: S2, h: S2 }, h2, br()) : new gn(a2, {}, h2, br(), Q(a2, 38)));
  let C2 = new U(a2, { dir: `col`, align: `center`, pad: [0, 0, u2 ? 20 : Q(a2, 40, 30), 0] });
  C2.add(new On(a2, `knot`, u2 ? 30 : Q(a2, 52, 40)));
  let w2 = new U(a2, { dir: `col`, align: `center`, gap: 2 }), T2 = L.appearance?.gender === `nu` ? `nam` : `nu`;
  if (L.sect) {
    let e3 = w2.add(new qr(a2, {}, { sect: L.sect, gender: T2, realm: L.realm ?? 0, layer: 1 }, m2));
    e3.kids[0].filter = `saturate(0) brightness(1.55)`, e3.c.setAlpha(0.8);
  }
  let ee2 = Wi(a2, new H(a2, { shrink: 1 }, { px: Z(a2, 18, 13, a2.fs(l2 ? `md` : `lg`)), weight: 800, color: G.title }, L.name ?? ``)), E2 = x2.body.add(new U(a2, { dir: `col`, align: `stretch` }));
  E2.add(Vi(a2, Hi(a2, { sect: L.sect, gender: L.appearance?.gender, realm: L.realm ?? 0 }, ee2, false, m2), C2, w2)).lay.align = `end`;
  let D2 = y2.add(new U(a2, { dir: `col`, align: `stretch`, gap: u2 ? 6 : Q(a2, 6, 8), pad: [u2 ? 6 : Q(a2, 4, 0), 0, 0, u2 ? 4 : Q(a2, 26, 12)] }));
  J(D2, () => {
    let e3 = zr();
    return JSON.stringify([e3.list.map((t3) => [t3.intimacy, e3.mates.has(t3.name)]), o2.rings.length, o2.lvl >= 9]);
  }, () => {
    let e3 = zr(), t3 = [e3.list.some((e4) => (e4.intimacy ?? 0) >= 520), o2.rings.length > 0, o2.lvl >= 9 && e3.list.some((t4) => e3.mates.has(t4.name))];
    br().forEach(([e4, n3], r3) => {
      let i3 = D2.add(new U(a2, { dir: `row`, align: `center`, gap: u2 ? 10 : Q(a2, 16, 14) })), o3 = new H(a2, {}, { px: Z(a2, 25.5, 15, a2.fs(`x2`)), weight: 900, color: t3[r3] ? G.up : G.title }, t3[r3] ? `✓` : String(r3 + 1));
      f2 ? (i3.add(new V(a2, { w: Q(a2, 0, 27), h: Q(a2, 0, 23), shrink: 0, dir: `row`, align: `center`, justify: `center` }, `so-step-n`, { r: W.md, fill: `#fde9aa` })).add(o3), i3.add(new V(a2, { w: Q(a2, 0, 52), h: Q(a2, 0, 39), shrink: 0, dir: `row`, align: `center`, justify: `center` }, `so-step-i`, { r: W.md, fill: `#efeef5` })).add(new On(a2, e4, Q(a2, 0, 34)))) : (i3.add(new U(a2, { w: u2 ? Math.round(a2.fs(`x2`) * 1.4) : Q(a2, 34, 30), shrink: 0, dir: `row`, justify: `center` })).add(o3), i3.add(new On(a2, e4, u2 ? 44 : Q(a2, 45, 40)))), i3.add(new Dn(a2, { grow: 1, shrink: 1, w: 0 }, { px: Z(a2, 16.5, 11, a2.fs(l2 ? `sm` : `md`)), weight: 700, color: t3[r3] ? G.off : G.title }, n3, 1.3));
    });
  }, c2);
  let te2 = y2.add(new U(a2, { dir: `col`, align: `stretch`, gap: Q(a2, 12, 5), pad: [u2 ? 6 : Q(a2, 16, 5), 0, 0, 0] })), O2 = (e3, t3) => {
    e3.add(new U(a2, { dir: `row` })).add(ai(a2, t3, zi, { px: Z(a2, 21, 13.5, a2.fs(`sm`)), h: Q(a2, 33, 23, 20), ...f2 ? { curl: true, pip: an(a2, Q(a2, 0, 11)) } : {} }));
  }, k2 = (e3, t3, n3, r3) => {
    let i3 = f2 ? e3.add(new U(a2, { dir: `row`, align: `center`, gap: Q(a2, 0, 10), pad: [Q(a2, 0, 2), Q(a2, 0, 4)] })) : e3.add(new U(a2, { dir: `row`, align: `center`, gap: u2 ? 10 : Q(a2, 14) })), [o3, s2] = u2 ? [xn(72, a2), xn(72, a2)] : f2 ? [Q(a2, 0, 56), Q(a2, 0, 40)] : [Q(a2, 86), Q(a2, 84)];
    i3.add(new V(a2, { w: o3, h: s2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, `ring-sock`, { r: W.lg, fill: B.sky100 })).add(new On(a2, t3, Math.round(Math.min(o3, s2) * 0.7))).c.setAlpha(0.35);
    let c3 = { px: Z(a2, 15, 11.5, wn(a2, l2 ? 12.5 : 17)), weight: 600, color: G.body };
    if (f2) {
      i3.add(new Dn(a2, { grow: 1, shrink: 1, w: 0 }, c3, n3, 1.35)), i3.add(r3());
      return;
    }
    let d3 = i3.add(new U(a2, { dir: `col`, align: `stretch`, gap: Q(a2, 10), grow: 1, shrink: 1, w: 0 }));
    d3.add(new Dn(a2, {}, c3, n3, 1.35)), d3.add(new U(a2, { dir: `row` })).add(r3());
  }, A2 = (e3, t3, n3) => new q(a2, { shrink: 0 }, { size: F.ctl, variant: `line`, icon: e3, text: t3, ...u2 ? {} : { dims: { h: Q(a2, 34, 27), minW: Q(a2, 127, 94), pad: [0, Q(a2, 16, 10)] }, px: Z(a2, 19.5, 12), iconSize: Q(a2, 28, 20) } }, n3), ne2 = te2.add(new U(a2, { dir: `col`, align: `stretch`, gap: Q(a2, 10, 6) }));
  O2(ne2, N(`ui.companion.pickRing`));
  let re2 = ne2.add(new U(a2, { dir: `col`, align: `stretch` }));
  J(re2, () => JSON.stringify([o2.rings.map((e3) => e3.uid), o2.ringUid]), () => {
    if (o2.rings.length) {
      let e3 = re2.add(new Nn(a2, {}, 6, 6));
      for (let t3 of o2.rings) e3.add(new en(a2, {}, { text: R.item(t3.id), icon: s[t3.id]?.icon, on: o2.ringUid === t3.uid }, () => {
        o2.ui.ringPick = t3.uid;
      }));
    } else k2(re2, Hr[1], N(`ui.companion.noRing`, { npc: R.npc(de) }), () => A2(`compass`, N(`ui.bosses.go`), Fi));
  }, c2);
  let j2 = te2.add(new U(a2, { dir: `col`, align: `stretch`, gap: Q(a2, 10, 6) }));
  O2(j2, N(`ui.companion.ask`));
  let ie2 = j2.add(new U(a2, { dir: `col`, align: `stretch`, gap: l2 ? 8 : 10 }));
  J(ie2, () => {
    let e3 = zr();
    return JSON.stringify([e3.list.map((e4) => [e4.name, e4.intimacy, e4.realm]), [...e3.mates], o2.ringUid, o2.lvl >= 9]);
  }, () => {
    let e3 = zr();
    if (!e3.list.length) {
      k2(ie2, `three-friends`, N(`ui.companion.noSuitor2`), () => A2(`three-friends`, N(`ui.win.friends`), () => Ge(`friends`, true)));
      return;
    }
    for (let t3 of e3.list) {
      let n3 = t3.intimacy ?? 0, s2 = e3.mates.has(t3.name), c3 = !!o2.ringUid && s2 && n3 >= 520 && o2.lvl >= 9, u3 = ie2.add(new U(a2, { dir: `row`, align: `center`, gap: l2 ? 8 : 12 })), d3 = u3.add(new rn(a2, { grow: 1, shrink: 1, w: 0 })).set({ name: t3.name, sect: t3.sect, gender: t3.gender === `nu` ? `nu` : `nam`, realm: t3.realm, online: true, sub: Je(t3) }).name.parent;
      s2 && d3.add(new Yt(a2, {}, { text: N(`ui.companion.mate`), color: B.jade600, solid: true })), d3.add(X(a2, N(`ui.companion.intimacy`, { n: n3, need: 520 }), { c: B.rose600, wrap: true, lay: { maxW: xn(l2 ? 159 : 180, a2) } })).style({ px: wn(a2, l2 ? 12.5 : 16), weight: 800 }), d3.add(new Kn(a2, { w: xn(l2 ? 159 : 180, a2) }, xn(l2 ? 9 : 12, a2), [B.rose200, B.rose500])).value = Math.min(n3, 520) / 520;
      let f3 = u3.add(new U(a2, { dir: `col`, align: `center`, gap: 3, shrink: 0 }));
      f3.add(i2(`ask-${t3.name}`, new q(a2, {}, { size: F.ctl, variant: `gold`, icon: `yin-yang`, text: N(`ui.companion.ask`), disabled: !c3, reason: lr(s2, n3, !!o2.ringUid), ...F.short ? { dims: { h: xn(28, a2), minW: xn(99, a2) }, px: wn(a2, 13.5) } : {} }, () => r2(`ask-${t3.name}`, () => z(`partnerAsk`, { name: t3.name, ring: o2.ringUid ?? `` }))))), c3 || f3.add(X(a2, lr(s2, n3, !!o2.ringUid), { c: G.sub, wrap: true, lay: { maxW: xn(l2 ? 110 : 170, a2) } })).style({ px: wn(a2, l2 ? 11 : 14), weight: 600, align: `center` });
    }
  }, c2);
  let ae2 = !!_2 && !u2;
  ae2 && y2.add(new U(a2, { grow: 1 }));
  let oe2 = (ae2 ? y2 : n2).add(new U(a2, { dir: `row`, align: `center`, gap: 8, ...ae2 ? { pad: [0, 0, Q(a2, 30), 0] } : { grow: 1 } }));
  J(oe2, () => {
    let e3 = zr();
    return JSON.stringify([o2.ringUid, e3.list.map((e4) => [e4.name, e4.intimacy]), [...e3.mates], o2.lvl >= 9]);
  }, () => {
    oe2.add(new U(a2, { grow: 1 }));
    let e3 = u2 ? {} : { dims: { h: Q(a2, 48, 29), minW: Q(a2, 318, 227), pad: [0, Q(a2, 22, 12)], gap: Q(a2, 10, 8) }, px: Z(a2, 26, 13.7), iconSize: Q(a2, 38, 22) }, t3 = (e4) => u2 ? e4 : gi(e4, Q(a2, 48, 29));
    if (!o2.ringUid) {
      oe2.add(t3(new q(a2, {}, { size: `lg`, variant: `gold`, icon: s[hr[1]]?.icon ?? Hr[1], text: Hn([R.item(hr[1]), 0, 1]), ...e3 }, Fi)));
      return;
    }
    let n3 = zr(), c3 = n3.list.find((e4) => n3.mates.has(e4.name) && (e4.intimacy ?? 0) >= 520 && o2.lvl >= 9), l3 = n3.list[0], d3 = c3 ? void 0 : l3 ? lr(n3.mates.has(l3.name), l3.intimacy ?? 0, true) : N(`ui.companion.noSuitor2`);
    oe2.add(i2(`ask-${c3?.name ?? ``}`, t3(new q(a2, {}, { size: `lg`, variant: `gold`, text: N(`ui.companion.ask`), disabled: !c3, reason: d3, ...e3 }, () => {
      c3 && r2(`ask-${c3.name}`, () => z(`partnerAsk`, { name: c3.name, ring: o2.ringUid ?? `` }));
    }))));
  }, c2);
}
var Qi = (e2) => ({ px: e2, weight: 800, color: `#ffffff`, halo: B.navy900 });
function $i(e2, t2, n2) {
  let r2 = Ot(u[t2]?.color || B.ink500, 100, B.ink900, `#ffffff`, 3), i2 = new V(e2, { dir: `row`, align: `center`, pad: [1, Math.round(n2 * 0.65)], shrink: 0 }, `apt-pill${r2}`, { r: W.pill, fill: [[0, Et(r2, 78, `#ffffff`)], [1, r2]], drop: [[1, 2, Dt(0.16)]] });
  return i2.add(new H(e2, {}, { px: n2, weight: 800, color: `#ffffff` }, Ve({ $: `petApt`, id: t2 }))), i2;
}
var ea = class extends U {
  constructor(e2, t2, n2, r2) {
    super(e2, { dir: `col`, align: `center`, gap: 3, ...t2 });
    let i2 = n2.size, a2 = n2.pet, o2 = this.add(new U(e2, { w: i2, h: i2, shrink: 0 })), [s2, c2] = Wn(n2.on);
    o2.add(new V(e2, { abs: { x: 0, y: 0 }, w: i2, h: i2 }, s2, c2));
    let l2 = Math.max(3, Math.round(i2 * 0.045)), d2 = i2 - l2 * 2, f2 = Rn(a2.apt - 1);
    f2 ? o2.add(new Ln(e2, { abs: { x: l2, y: l2 }, w: d2, h: d2 }, f2)) : o2.add(new V(e2, { abs: { x: l2, y: l2 }, w: d2, h: d2 }, `pp-tint${a2.apt}`, { r: W.md, fill: Et(u[a2.apt]?.color || B.sky300, 30, `#ffffff`) }));
    let p2 = Math.round(d2 * 0.9);
    o2.add(new Ln(e2, { abs: { x: (i2 - p2) / 2, y: i2 - l2 - p2 }, w: p2, h: p2 }, i2 > 90 ? _t(a2, true) : Re(bt(a2)), { shadows: [[2, 3, Dt(0.25)]], pos: [0.5, 1] }));
    let m2 = a2.star ?? 0, h2 = Math.round(i2 * 0.17), g2 = m2 ? o2.add(new H(e2, { abs: { x: l2 + 3, y: l2 + 1 } }, { ...Qi(h2), color: `#ffd84d` }, `★${m2}`)) : null, _2 = Math.round(i2 * (n2.pill === `in` ? 0.12 : 0.15)), v2 = o2.add(new H(e2, { abs: { r: l2 + 4, b: l2 + 2 } }, Qi(_2), N(`ui.companion.level`, { n: a2.lv })));
    if (n2.pill === `in`) {
      let t3 = o2.add($i(e2, a2.apt, Math.round(i2 * 0.1)));
      t3.lay.abs = { x: l2 + 3, b: l2 + 4 }, t3.measure(), v2.measure(), t3.mw + v2.mw + 10 > d2 && (v2.lay.abs = { r: l2 + 4, y: l2 + 1 }, g2 && (g2.measure(), Ft(v2, _2, d2 - g2.mw - 10, 0.75)));
    } else v2.measure(), v2.mw > d2 - 6 && Ft(v2, _2, d2 - 6, 0.7);
    if (n2.check) {
      let t3 = Math.round(i2 * 0.26);
      o2.add(new V(e2, { abs: { r: -3, y: -3 }, w: t3, h: t3, dir: `row`, align: `center`, justify: `center` }, `pp-check`, { r: W.pill, border: [2, `#ffffff`], fill: [[0, B.jade400], [1, B.jade600]], drop: [[1, 3, Dt(0.25)]] })).add(new Mt(e2, Math.round(t3 * 0.62), `check-mark`, `#ffffff`));
    }
    let y2 = this.add(new Pt(e2, { maxW: i2 + 14, shrink: 1 }, { px: n2.namePx, weight: 800, color: G.title, align: `center` }, 1.2, 3, R.petName(a2)));
    It(y2, n2.namePx, i2 + 14, 0.8), y2.setWrap(i2 + 14), y2.clipped && y2.style({ px: n2.namePx * 0.8 }), n2.pill === `under` && this.add($i(e2, a2.apt, Math.max(11, Math.round(n2.namePx * 0.85)))), r2 && this.onTap(r2);
  }
}, ta = class extends Lt {
  constructor(e2, t2) {
    super(e2, { w: t2, h: Math.round(t2 * 0.8), shrink: 0 }, (e3, t3, n2, r2) => {
      let i2 = r2 / 2, a2 = r2 * 0.2, o2 = n2 * 0.5;
      e3.beginPath(), e3.moveTo(2, i2 - a2), e3.lineTo(o2, i2 - a2), e3.lineTo(o2, 3), e3.lineTo(n2 - 2, i2), e3.lineTo(o2, r2 - 3), e3.lineTo(o2, i2 + a2), e3.lineTo(2, i2 + a2), e3.closePath();
      let s2 = e3.createLinearGradient(0, 0, 0, r2);
      s2.addColorStop(0, `#fff3a6`), s2.addColorStop(0.5, `#ffd24a`), s2.addColorStop(1, `#f2a21c`), e3.shadowColor = Dt(0.22), e3.shadowOffsetY = 2, e3.shadowBlur = 3, e3.fillStyle = s2, e3.fill();
    }), this.update(`1`);
  }
}, na = class extends Lt {
  constructor(e2, t2) {
    super(e2, t2, (e3, t3, n2, r2) => {
      let i2 = e3.createRadialGradient(n2 / 2, r2 / 2, 0, n2 / 2, r2 / 2, n2 / 2);
      i2.addColorStop(0, `rgba(255,236,150,0.95)`), i2.addColorStop(0.55, `rgba(255,214,90,0.45)`), i2.addColorStop(1, `rgba(255,214,90,0)`), e3.fillStyle = i2, e3.fillRect(0, 0, n2, r2);
    }), this.update(`1`);
  }
}, ra = class extends U {
  constructor(e2, t2, n2) {
    let r2 = n2.size;
    super(e2, { dir: `row`, align: `center`, gap: Math.round(r2 * 0.06), ...t2 });
    let i2 = this.add(new U(e2, { w: r2, h: r2 + Math.round(n2.pillPx * 0.6), shrink: 0 }));
    i2.add(new Ln(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, _t(n2.from, true), { filter: `grayscale(0.85) brightness(1.06)`, shadows: [[3, 4, Dt(0.18)]], pos: [0.5, 1] })).c.setAlpha(0.88);
    let a2 = Math.round(n2.pillPx * 2.1);
    i2.add(new V(e2, { abs: { x: Math.round((r2 - a2) / 2), b: 0 }, w: a2, h: a2, dir: `row`, align: `center`, justify: `center` }, `pp-lose`, { r: W.pill, border: [2, `#ffffff`], fill: [[0, `#ff7a6b`], [1, `#d93b33`]], drop: [[1, 3, Dt(0.22)]] })).add(new Mt(e2, Math.round(a2 * 0.6), `trash-can`, `#ffffff`)), this.add(new ta(e2, Math.round(r2 * 0.36)));
    let o2 = this.add(new U(e2, { w: r2, h: r2, shrink: 0 }));
    o2.add(new na(e2, { abs: { x: -r2 * 0.12, y: -r2 * 0.12 }, w: r2 * 1.24, h: r2 * 1.24 })), o2.add(new Ln(e2, { abs: { x: 0, y: 0 }, w: r2, h: r2 }, _t(n2.to, true), { shadows: [[3, 4, Dt(0.2)]], pos: [0.5, 1] }));
  }
}, ia = class extends U {
  constructor(e2, t2, n2) {
    let r2 = n2.size, i2 = n2.pet;
    super(e2, { dir: `row`, align: `start`, gap: Math.round(r2 * 0.08), ...t2 });
    let a2 = (t3, i3, a3) => {
      let o2 = this.add(new U(e2, { dir: `col`, align: `center`, gap: Math.round(r2 * 0.02) })), s2 = o2.add(new U(e2, { w: Math.round(r2 * 1.25), h: r2, shrink: 0 }));
      s2.add(new na(e2, { abs: { x: 0, y: 0 }, w: r2 * 1.25, h: r2 })), s2.add(new Ln(e2, { abs: { x: r2 * 0.125, y: 0 }, w: r2, h: r2 }, t3, a3 ? { filter: `grayscale(1) brightness(1.5) sepia(1) saturate(5) hue-rotate(-8deg)`, pos: [0.5, 1] } : { shadows: [[3, 4, Dt(0.2)]], pos: [0.5, 1] })), a3 && s2.add(new H(e2, { abs: { x: r2 * 0.5, y: r2 * 0.22 } }, Qi(Math.round(r2 * 0.34)), `?`));
      let c2 = o2.add(Jn(e2, { shrink: 0 }, `ribbon`)).add(new Pt(e2, {}, { px: n2.namePx, weight: 800, color: G.title, align: `center` }, 1.15, 2, i3));
      It(c2, n2.namePx, r2 * 1.25, 0.75), c2.setWrap(Math.round(r2 * 1.25));
    };
    a2(_t({ ...i2, look: `` }, true), R.petName(i2), false), this.add(new U(e2, { pad: [Math.round(r2 * 0.4), 0, 0, 0] })).add(new ta(e2, Math.round(r2 * 0.3))), a2(Re(yt(`${i2.sp}-evo`, i2.sp)), R.petEvo(i2.sp), true);
  }
}, aa = class extends ta {
}, oa = `#c97a3e`, sa = [...l].sort((e2, t2) => t2.tier - e2.tier), ca = () => {
  Xe(`pet`);
}, la = (e2) => L.inventory?.find((t2) => t2.id === e2)?.uid, ua = typeof location < `u` ? new URLSearchParams(location.search) : null, da = (e2, t2) => {
  let n2 = la(e2);
  n2 && t2 > 0 && z(`useItem`, { uid: n2, n: Math.min(t2, 999) });
};
function fa(e2, t2) {
  let n2 = m[e2.sp], r2 = n2?.role ?? `cong`, i2 = L.root?.elements?.[0], a2 = [[tr[r2], `${N(`ui.companion.role.${r2}`)}${He()}${N(`ui.companion.roleTip.${r2}`)}`], [`paw-heart`, R.companionDesc(e2.sp)], [`lotus`, e2.lv >= t2 ? N(`ui.companion.levelCap`) : N(`ui.companion.levelNote`)], [`thien-phu`, `${R.petInnate(e2.sp)}${He()}${R.petInnateDesc(e2.sp)}`], ...mt(R.petInnateDesc(e2.sp))];
  if (n2) {
    let t3 = ne(e2, L.root), r3 = cr(n2.element);
    if (a2.push([Bn[n2.element], t3 ? N(t3 === `same` ? `ui.companion.resSame` : `ui.companion.resSinh`, { el: R.element(n2.element), own: i2 ? R.element(i2) : ``, pct: Math.round(D[t3] * 100) }) : N(`ui.companion.resNone`, { el: R.element(n2.element), a: R.element(r3[0]), b: R.element(r3[1]), same: Math.round(D.same * 100), sinh: Math.round(D.sinh * 100) })]), i2) {
      let t4 = k(e2, L.root), n3 = Math.round(D.skill * 100);
      a2.push([`open-book`, t4.length ? N(`ui.companion.resSkill`, { skills: t4.map(R.petSkill).join(` · `), own: R.element(i2), pct: n3 * t4.length }) : N(`ui.companion.resSkillHint`, { own: R.element(i2), skills: f.filter((e3) => e3.element === i2).map((e3) => R.petSkill(e3.id)).join(Ue()), pct: n3 })]);
    }
  }
  return a2.push([wi(`linhHoan`), N(`ui.tc.rowTip`)]), a2;
}
function pa(e2, r2, c2, d2 = {}) {
  let f2 = d2.stage, h2 = e2.w.root, g2 = e2.v, _2 = (t2) => e2.w.crash(t2), v2 = g2.pets.find((e3) => e3.uid === c2), y2 = () => v2 = g2.pets.find((e3) => e3.uid === c2) ?? v2, x2 = new st();
  r2.c.once(Ti.GameObjects.Events.DESTROY, () => x2.done());
  let ee2 = ``, A2 = (e3, t2, n2) => {
    x2.run(t2, { until: n2 }) && (ee2 = e3);
  }, ie2 = (e3, t2) => (Y(t2, () => {
    t2.set({ busy: x2.on && ee2 === e3 });
  }), t2), de2 = (e3) => {
    let t2 = I(`duongThuDan`);
    A2(`feed`, () => da(`duongThuDan`, e3), () => I(`duongThuDan`) !== t2);
  }, me2 = () => A2(`out`, () => z(`petOut`, { uid: c2 }), () => L.pets?.out === c2), he2 = F.narrow, ve2 = F.short, ye2 = he2 && !ve2, be2 = `#ffd23f`, xe2 = Qr(v2), Se2 = f2 ?? r2, we2 = Se2.add(new U(h2, { dir: `col`, align: `center`, gap: Q(h2, 4, 2, 2), shrink: 0, pad: [Q(h2, 2, 0, 0), 0, Q(h2, 8, 4, 2), 0] })), Te2 = !he2, ke2 = Te2 ? Q(h2, 6) : 0, Ae2 = pi(), ze2 = Q(h2, 252, Ae2 ? 144 : 230, 170), Be2 = Q(h2, 250, Ae2 ? 124 : 198, 130), He2 = (Te2 ? Se2.add(new U(h2, { dir: `row`, justify: `center`, shrink: 0 })) : Se2).add(new U(h2, { dir: `col`, align: `center`, h: ze2, shrink: 0, ...Te2 ? { w: ze2 + 2 * ke2 } : {} })), Ue2 = He2.add(new ei(h2, ze2, xe2, Math.round(ze2 * 0.1), Zr(v2.apt))).body, Ke2 = He2.add(new V(h2, { abs: { x: Te2 ? ke2 + Q(h2, 9) : Q(h2, 4, 16, 2), y: Q(h2, 21, 10, 4) }, dir: `row`, align: `center`, gap: Q(h2, 6, 5, 4), minH: Q(h2, 34, 35, 30), pad: [0, Q(h2, 12, 10, 8), 0, Q(h2, 8, 7, 6)] }, Te2 ? `so-pow-w` : `so-pow-${xe2.tag}`, Te2 ? { r: W.pill, fill: [[0, `#ffffff`], [1, `#eef3fa`]], drop: [[1, 3, Dt(0.2)]] } : { r: W.pill, fill: xe2.tag }));
  Ke2.add(new Mt(h2, Q(h2, 26, 22, 20), `paw`));
  let Je2 = Ke2.add(new U(h2, { dir: `col`, align: `start` }));
  Je2.add(new H(h2, {}, { px: Z(h2, 12.5, 11, h2.fs(`xs`)), weight: 800, color: G.body }, N(`ui.rank.petPower`)));
  let Ye2 = Je2.add(new H(h2, {}, { px: Z(h2, 16, 13.5, h2.fs(`sm`)), weight: 900, color: G.title }, ``));
  Y(Ye2, () => {
    Ye2.text = P(S(y2()));
  }, _2);
  let Xe2 = Q(h2, 34, 28, 28), Ze2 = He2.add(new U(h2, { abs: { r: Te2 ? ke2 - Q(h2, 4) : Q(h2, 2, 18, 2), y: Q(h2, 21, 14, 4) }, dir: `row`, align: `center`, gap: Q(h2, 10, 8, 6) }));
  mi(Ze2.add(new Xt(h2, { shrink: 0, w: Xe2, h: Xe2 }, () => R.petName(y2()), () => fa(y2(), g2.lvl))), Z(h2, 17, 13));
  let Qe2 = Ze2.add(new q(h2, { shrink: 0, w: Xe2, h: Xe2 }, { size: F.row, variant: `soft`, round: true, text: `⋯`, px: Z(h2, 17, 13) }, () => Tn2(Qe2))), et2 = Se2.add(new Pn(h2, {}, { gap: 8, rowGap: 4, justify: `center` })), tt2 = et2.add(new U(h2, { dir: `col`, align: `stretch` }));
  J(tt2, () => JSON.stringify([g2.outUid === c2, g2.guards.includes(c2), y2().sp]), () => {
    let e3 = y2(), t2 = g2.outUid === c2, n2 = g2.guards.includes(c2), r3 = [t2 ? N(`ui.companion.serving`) : n2 ? N(`ui.companion.guardTag`) : ``, Er(e3.sp)].filter(Boolean).join(` · `);
    if (tt2.shown = !!r3, !r3) return;
    let i2 = t2 ? B.jade700 : n2 ? B.gold900 : B.ink700, a2 = t2 ? `#c9f0dc` : n2 ? B.gold100 : B.sky100;
    tt2.add(new V(h2, { dir: `row`, align: `center`, pad: [4, Q(h2, 12, 10, 8)], minH: Q(h2, 30, 24, 24) }, `pet-state2-${a2}`, { r: W.pill, fill: a2 })).add(new Dn(h2, {}, { px: Z(h2, 16, 11.5, h2.fs(`xs`)), weight: 800, color: i2, align: `center` }, r3, 1.25));
  }, _2);
  let nt2 = et2.add(new q(h2, {}, { size: F.row, variant: `line`, icon: `huyen-hinh-phu`, text: N(`ui.companion.skin`) }, () => Un2(nt2)));
  J(Ue2, () => {
    let e3 = y2();
    return JSON.stringify([e3.sp, e3.evo, e3.look]);
  }, () => {
    let e3 = y2();
    Ue2.add(new Yr(h2, 1.5)).add(new Ln(h2, { w: Math.round(Be2 * 0.95), h: Be2 }, _t(e3, true), { pos: [0.5, 1] }));
  }, _2);
  let rt2 = null;
  Y(He2, () => {
    let t2 = y2(), n2 = [t2.star ?? 0, t2.apt, !!t2.evo];
    if (rt2 && (n2[0] > rt2[0] || n2[1] > rt2[1] || n2[2] && !rt2[2])) {
      let r3 = n2[2] && !rt2[2];
      Le.sfx(`forge-ok`), e2.w.scene.events.once(`postupdate`, () => {
        Ue2.c.active && Dr(Ue2, Ue2.w, Ue2.h, { color: u[t2.apt]?.color ?? B.gold400, flash: { box: [0.18, 0.1, 0.18, 0.1], mixW: 30, ms: r3 ? 1100 : 600 }, wave: { x: 0.4, y: 0.36, w: 0.2, border: r3 ? 4 : 3, ms: r3 ? 1200 : 900, delay: 80 } });
      });
    }
    rt2 = n2;
  }, _2), g2.ui.naming = false, J(we2, () => {
    let e3 = y2();
    return JSON.stringify([g2.ui.naming, e3.name, e3.evo, e3.lock, e3.apt, e3.star]);
  }, () => {
    let t2 = y2(), n2 = R.petName(t2), r3 = (e3) => we2.add(new U(h2, { dir: `row`, align: `center`, justify: `center`, ...e3 }));
    if (g2.ui.naming) {
      let n3 = r3({ gap: 4 }), i3 = t2.name ?? ``, a3 = () => Ee(i3) !== null, o3 = () => {
        a3() && z(`petName`, { uid: c2, name: i3 }), g2.ui.naming = false;
      }, s3 = n3.add(new Fn(h2, { w: Math.max(110, we2.w - 120), shrink: 1 }, { size: F.narrow ? `md` : `sm`, value: i3, placeholder: R.companion(t2.sp), maxlength: 24, count: { max: 12, px: yn(h2, F.short ? 12 : 14) }, onInput: (e3) => {
        i3 = e3, l3.set({ disabled: !a3() });
      }, onEnter: o3 })), l3 = n3.add(new q(h2, {}, { size: `lg`, variant: `gold`, text: N(`ui.companion.renameSave`), disabled: !a3(), reason: mr(() => ({ text: N(`ui.why.petName`, { max: 12 }) })) }, o3));
      n3.add(new Ut(h2, {}, () => {
        g2.ui.naming = false;
      }, F.narrow ? 30 : 34)), e2.w.scene.events.once(`postupdate`, () => s3.focus());
    } else ri(h2, we2, n2, xe2, Z(h2, 30, 24, h2.fs(`xl`)), { orn: `bell`, knot: Q(h2, 46, 50, 30), tail: t2.lock ? [new Mt(h2, Q(h2, 20, 16, 16), `padlock`)] : [] }), (t2.name || t2.evo) && r3({ pad: [-Q(h2, 4, 0, 0), 0, 0, 0] }).add(new H(h2, {}, { px: Z(h2, 14, 12.5, h2.fs(`sm`)), weight: 700, color: G.body }, t2.evo ? R.petEvo(t2.sp) : R.companion(t2.sp)));
    let i2 = r3({ gap: Q(h2, 10, 9, 6), pad: [Q(h2, 4, 3, 2), 0, 0, 0] }), a2 = ye2 ? Et(B.gold200, 50, B.gold300) : xe2.tag, o2 = i2.add(new V(h2, { dir: `row`, align: `center`, justify: `center`, shrink: 0, pad: [0, Q(h2, 15, 12, 8)], h: Q(h2, 30, 20, 18) }, `pet-apt-so-${a2}`, { r: W.pill, fill: a2 }));
    o2.add(new H(h2, {}, { px: Z(h2, 16.5, 12.5, h2.fs(`sm`)), weight: 800, color: ye2 ? B.gold900 : xe2.ink }, Ve({ $: `petApt`, id: t2.apt })));
    let s2 = i2.add(new U(h2, { dir: `row`, gap: Q(h2, 1, 1, 1) })), l2 = Z(h2, 19.5, 15, h2.fs(`lg`));
    for (let e3 = 0; e3 < 5; e3++) s2.add(new H(h2, {}, hi(l2, e3 < (t2.star ?? 0) ? be2 : B.sky200), `★`));
    let u2 = () => {
      if (!s2.c.active) return;
      if (we2.w <= 0) {
        h2.scene.events.once(`postupdate`, u2);
        return;
      }
      let e3 = we2.w - o2.mw - (i2.lay.gap ?? 0);
      if (s2.mw > e3 + 0.5) {
        let t3 = Math.max(0.7, e3 / s2.mw);
        for (let e4 of s2.kids) e4.style({ px: l2 * t3 });
      }
    };
    h2.scene.events.once(`postupdate`, u2);
  }, _2);
  let it2 = !f2, ot2 = r2.add(new U(h2, { dir: `col`, align: `stretch`, grow: 1, gap: Q(h2, it2 ? 10 : 16, 8, 6), pad: ye2 ? [Q(h2, 0, 2), Q(h2, 0, 6), 0, Q(h2, 0, 6)] : [Q(h2, 6, 0, 6), 0, 0, Q(h2, 2, 0, 0)] })), ct2 = (e3, t2 = !ye2) => ai(h2, e3, xe2, { px: Z(h2, 19, 13, h2.fs(`xs`)), h: Q(h2, 32, 25, 20), rule: t2 }), lt2 = ot2.add(new U(h2, { dir: `col`, align: `stretch`, gap: Q(h2, 10, 6, 6) })), ut2 = lt2.add(ye2 ? new Pn(h2, {}, { gap: Q(h2, 0, 8), rowGap: 2, justify: `between`, align: `center` }) : new U(h2, { dir: `row`, align: `center` })), pt2 = ut2.add(new U(h2, { dir: `row`, align: `center`, gap: Q(h2, 10, 12, 6), shrink: 0 })), vt2 = pt2.add(ct2(N(`ui.companion.secLevel`))), xt2 = pt2.add(new U(h2, { dir: `row`, align: `center`, shrink: 0 }));
  J(xt2, () => {
    let e3 = y2();
    return JSON.stringify([e3.lv, g2.lvl, g2.outUid === c2]);
  }, () => {
    let e3 = y2(), t2 = g2.outUid === c2, n2 = e3.lv >= g2.lvl, r3 = xt2, i2 = ve2 ? Xr(h2) : Z(h2, 26, 17.5), a2 = r3.add(new U(h2, { dir: `row`, align: `center`, gap: Q(h2, 12, 8, 6), shrink: 0 }));
    a2.add(new H(h2, {}, { px: i2, weight: 900, color: G.title }, N(`ui.companion.level`, { n: P(e3.lv) }))), !n2 && t2 && (a2.add(new H(h2, {}, { px: i2 * 0.8, weight: 900, color: G.sub }, `→`)), a2.add(new H(h2, {}, { px: i2, weight: 900, color: G.up }, N(`ui.companion.level`, { n: P(e3.lv + 1) }))));
    let o2 = () => {
      if (!a2.c.active || ye2) return;
      if (lt2.w <= 0) {
        h2.scene.events.once(`postupdate`, o2);
        return;
      }
      let e4 = lt2.w - vt2.mw - (pt2.lay.gap ?? 0);
      if (a2.mw > e4 + 0.5) {
        let t3 = Math.max(0.75, e4 / a2.mw);
        for (let e5 of a2.kids) e5 instanceof H && e5.style({ px: e5.fontPx * t3 });
      }
    };
    h2.scene.events.once(`postupdate`, o2);
  }, _2);
  let Ct2 = lt2.add(new class extends U {
    measure() {
      ye2 && (this.lay.pad = [0, 0, 0, Math.round(vt2.mw + (pt2.lay.gap ?? 0))]), super.measure();
    }
  }(h2, { dir: `col`, align: `stretch`, gap: Q(h2, 6, 4, 3) })), Tt2 = { px: Z(h2, 15, 12, h2.fs(`xs`)), weight: 800, color: G.title }, Ot2 = ye2 ? null : Ct2.add(new Pn(h2, {}, { gap: 8, rowGap: 2, endLast: true }));
  Ot2?.add(new H(h2, {}, { ...Tt2, color: G.sub }, N(`ui.companion.exp`)));
  let jt2 = (Ot2 ?? ut2).add(new U(h2, { dir: `row`, align: `center`, gap: Q(h2, 4, 3), shrink: 0 })), It2 = jt2.add(new H(h2, {}, Tt2, ``)), Lt2 = jt2.add(new H(h2, {}, { ...Tt2, color: G.sub }, ``)), Kt2 = Ct2.add(new Kn(h2, {}, Q(h2, 15, 8, 6), [B.gold200, B.gold400], [`#e9eef6`, `#dde5f0`]));
  Y(Ct2, () => {
    let e3 = y2(), t2 = De(e3.lv);
    It2.text = P(e3.exp), It2.style({ color: At(e3.exp, t2, false) }), Lt2.text = `/ ${P(t2)}`, Kt2.value = e3.exp / t2;
  }, _2);
  let Zt2 = ot2.add(new U(h2, { dir: it2 ? `row` : `col`, align: it2 ? `center` : `stretch`, gap: Q(h2, 10, 8, 6) }));
  Zt2.add(ct2(N(`ui.companion.masterBuff`), !it2));
  let Qt2 = Zt2.add(new U(h2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, ...it2 ? { w: 0 } : {} }));
  J(Qt2, () => {
    let e3 = y2();
    return JSON.stringify([e3.sp, e3.evo, e3.lv, e3.apt, e3.star, g2.outUid === c2, g2.guards.includes(c2)]);
  }, () => {
    let e3 = y2(), t2 = g2.guards.includes(c2), n2 = Q(h2, 56, 40, 36), r3 = new V(h2, { dir: `row`, align: `center`, justify: `center`, w: n2, h: n2, shrink: 0 }, `pet-hc-disc`, wt(W.pill, St));
    r3.add(new Mt(h2, Math.round(n2 * 0.8), `thien-phu`));
    let i2 = Qt2.add(new vn(h2, it2 ? { minH: 0, pad: [0, 6] } : {}, { lead: r3, title: R.petInnate(e3.sp), sub: on2(e3, t2), chevron: true, wrap: true }, () => sn2(i2)));
    ve2 || (i2.ti.style({ px: Z(h2, 17, 13.5), weight: 800 }), i2.sb?.style({ px: Z(h2, 11.5, 10.5), weight: 600, color: G.body }));
  }, _2), ot2.add(ct2(N(`ui.companion.secRaise`)));
  let $t2 = ve2 ? ot2.add(new bn(h2, {}, { min: 112, even: true, gap: 4, rowGap: 8, width: e2.detailW })) : ot2.add(new ga(h2, { dir: `row`, align: `start`, gap: 2 })), en2 = ve2 ? void 0 : Q(h2, 47, 48), tn2 = ve2 ? void 0 : Z(h2, 11.5, 11.5);
  J($t2, () => {
    let e3 = y2();
    return JSON.stringify([e3.apt, e3.star, e3.evo, e3.aptTry, e3.lv, e3.divineOn, L.pets?.divine, g2.outUid === c2, g2.guards, I(`thuHonThach`), I(`thuNoan`), I(j), g2.pets.map((e4) => [e4.uid, e4.sp, e4.lock])]);
  }, () => {
    let t2 = y2(), n2 = g2.outUid === c2, r3 = I(`thuHonThach`), i2 = t2.star ?? 0, a2 = I(j), s2 = (t3, n3) => Rt(e2.w.scene, K(t3), n3), l2 = t2.apt >= 5, u2 = !l2 && !n2 ? N(`ui.companion.feedTipOff`) : void 0, d3 = (e3, t3) => ({}), f3 = $t2.add(new Fr(h2, {}, { d: en2, px: tn2, ...d3(Math.min(1, t2.apt / 5), l2 ? N(`ui.companion.max`) : Ve({ $: `petApt`, id: t2.apt })), icon: `upgrade`, label: N(`ui.companion.aptSeal`), corner: l2 ? void 0 : P(r3), dot: !l2 && !u2 && r3 > 0, disabled: !!u2, reason: u2, tip: l2 || u2 ? void 0 : N(`ui.companion.aptTip`, { item: R.item(`thuHonThach`), pct: Math.round((Oe[t2.apt] ?? 0) * 100), left: (C[t2.apt] ?? 1) - (t2.aptTry ?? 0), next: Ve({ $: `petApt`, id: t2.apt + 1 }), n: r3 }) }, () => {
      if (l2) return s2(f3.btn, N(`ui.companion.aptMax`));
      if (!r3) {
        ln(e2.w.scene, f3.btn, `thuHonThach`);
        return;
      }
      let t3 = r3;
      A2(`apt`, () => da(`thuHonThach`, r3), () => I(`thuHonThach`) !== t3);
    }));
    ie2(`apt`, f3.btn);
    let p2 = g2.pets.filter((e3) => e3.uid !== c2 && e3.sp === t2.sp && !pe(L.pets, e3, `donor`)), m2 = i2 >= 5, _3 = $t2.add(new Fr(h2, {}, { d: en2, px: tn2, ...d3(i2 / 5, m2 ? N(`ui.companion.starMaxed`) : N(`ui.companion.stars`, { n: i2 })), icon: `stars-stack`, label: N(`ui.companion.star`), corner: `★${i2}`, cornerTone: `gold`, dot: !m2 && p2.length > 0 && a2 >= fe(i2) }, () => m2 ? s2(_3.btn, N(`ui.companion.starMaxed`)) : Hn2(_3.btn))), v3 = ar(t2, I(`thuNoan`), a2), b2 = $t2.add(new Fr(h2, {}, { d: en2, px: tn2, ...d3(t2.evo ? 1 : v3.reqs.filter((e3) => e3[0]).length / v3.reqs.length, t2.evo ? N(`ui.companion.evoDone`) : v3.ready ? N(`ui.companion.csReady`) : N(`ui.companion.evoLocked`)), icon: `hoa-hinh`, label: N(`ui.companion.evo`), lock: !t2.evo && !v3.ready, dot: !t2.evo && v3.ready }, () => t2.evo ? s2(b2.btn, N(`ui.companion.evoDone`)) : zn2(b2.btn))), x3 = g2.pets.filter((e3) => e3.uid !== c2 && !pe(L.pets, e3, `donor`)), S2 = $t2.add(new Fr(h2, {}, { d: en2, px: tn2, ...d3(+!!x3.length, N(`ui.companion.donorN`, { n: x3.length })), icon: `truyen-thua`, label: N(`ui.companion.inherit`), disabled: !x3.length, reason: N(`ui.companion.inheritNone`) }, () => Vn2(S2.btn))), w2 = t2.divineOn, T2 = w2 ? Fe(L.pets, w2) : 0, ee3 = $t2.add(new Fr(h2, {}, { d: en2, px: tn2, ...d3(T2 / 5, T2 ? N(`ui.companion.god.rank`, { rank: T2, max: 5 }) : N(`ui.companion.god.none`)), icon: w2 ? o[w2].icon : `book-aura`, label: N(`ui.companion.god.title`), corner: w2 ? T2 ? P(T2) : void 0 : `+`, cornerTone: `gold`, tip: w2 ? `${R.petSkill(w2)} · ${N(Ie(L.pets, t2) ? `ui.companion.god.active` : `ui.companion.god.idle`)}` : void 0 }, () => _i(e2, ee3.btn, c2, w2)));
    if (Te2 && tn2) for (let e3 of $t2.kids) e3 instanceof Fr && e3.nameL.style({ ls: -tn2 * 0.06 });
    tn2 && $t2 instanceof ga && $t2.again(tn2, void 0);
  }, _2);
  let nn2 = (e3, t2) => N(`ui.companion.masterBuff`) + (e3 ? `` : t2 ? N(`ui.companion.guardShare`, { pct: Math.round(re * 100) }) : N(`ui.companion.masterBuffHint`)), rn2 = (t2, n2) => {
    let r3 = y2(), i2 = g2.outUid === c2, a2 = g2.guards.includes(c2), o2 = m[r3.sp];
    t2.lay.gap = 8;
    let s2 = t2.add(new U(n2, { dir: `row`, align: `center`, gap: 10, pad: [0, 24, 0, 0] })), l2 = s2.add(new Ht(n2, {}, F.narrow ? 40 : 48));
    l2.setIcon(`thien-phu`), l2.tint = r3.evo ? B.gold500 : B.jade500;
    let u2 = s2.add(new U(n2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
    u2.add(new Dn(n2, {}, { px: yn(n2, F.short ? 16.5 : 24), weight: 800, color: G.title }, nn2(i2, a2), 1.2)), u2.add(new Pt(n2, {}, { px: yn(n2, F.short ? 11 : 16), weight: 600, color: G.sub }, 1.2, 1, R.petInnate(r3.sp)));
    let d3 = (e3) => a2 ? fr(e3) : yr(e3), f3 = d3(r3), p2 = r3.lv < g2.lvl ? d3({ ...r3, lv: r3.lv + 1 }) : null, h3 = Object.entries(f3).filter(([, e3]) => e3).map(([e3, t3]) => {
      let n3 = ht(e3, t3), r4 = p2 ? ht(e3, p2[e3] ?? 0) : n3;
      return { label: dt(e3), value: n3 === r4 ? n3 : `${n3} → ${r4}`, color: G.up };
    });
    t2.add(new Tr(n2, {}, h3, 1, () => t2.w || 300));
    let _3 = xr(r3, g2.outPet);
    if (_3.length && g2.outPet) {
      let e3 = t2.add(new Nn(n2, {}, 8, 2));
      e3.add(X(n2, `${N(`ui.companion.vsOut`, { name: R.petName(g2.outPet) })}:`, { fs: `xs`, c: G.sub, lay: { shrink: 0 } }));
      for (let t3 of _3) e3.add(X(n2, `${dt(t3.k)} ${t3.d > 0 ? `▲` : `▼`}${ht(t3.k, Math.abs(t3.d)).replace(/^[+\-−]/, ``)}`, { fs: `xs`, c: t3.d > 0 ? G.up : G.down, lay: { shrink: 0 } }));
    }
    a2 && t2.add(X(n2, N(`ui.companion.guardNote`, { pct: Math.round(re * 100) }), { fs: `xs`, c: G.sub, wrap: true })), t2.add(X(n2, N(`ui.companion.petPower`, { pct: Math.round(se(r3, g2.lvl, L) * 100), sec: ce / 1e3, el: o2?.element ? R.element(o2.element) : `` }), { fs: `xs`, c: G.up, wrap: true }));
    let v3 = t2.add(new U(n2, { dir: `row`, align: `start`, gap: 8, pad: [4, 0, 0, 0] })), b2 = v3.add(new Ht(n2, {}, 40));
    b2.setIcon(`thien-phu`), b2.tint = r3.evo ? B.gold500 : B.jade500;
    let x3 = v3.add(new U(n2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 })), S2 = x3.add(new Nn(n2, {}, 6, 2));
    if (S2.add(X(n2, R.petInnate(r3.sp), { w: `b`, lay: { shrink: 0 } })), S2.add(X(n2, N(`ui.companion.innate`) + N(`ui.companion.outOnly`), { fs: `xs`, c: G.sub, lay: { shrink: 0 } })), r3.evo && S2.add(new Yt(n2, {}, { text: N(`ui.companion.evoTag`), color: B.gold700 })), x3.add(X(n2, R.petInnateDesc(r3.sp), { fs: `xs`, c: G.body, wrap: true })), o2?.ult) {
      let i3 = t2.add(new U(n2, { dir: `row`, align: `start`, gap: 8, pad: [4, 0, 0, 0] })), a3 = i3.add(new Ht(n2, {}, 40));
      a3.tint = B.gold500, Wr(a3, Re(bt(r3)), 0.86), a3.onTap(() => Vt(e2.w.scene, K(a3), { head: { icon: `sparkles`, tint: B.gold500, title: R.petUlt(r3.sp), sub: N(`ui.companion.ultTag`) }, lines: [{ text: R.petUltDesc(r3.sp) }, ...mt(R.petUltDesc(r3.sp)).map((e3) => ({ text: e3, tone: `muted` }))] }));
      let s3 = i3.add(new U(n2, { dir: `col`, align: `stretch`, gap: 1, grow: 1, shrink: 1 })), c3 = s3.add(new Nn(n2, {}, 4, 1));
      if (c3.add(X(n2, R.petUlt(r3.sp), { w: `b`, lay: { shrink: 0 } })), c3.add(X(n2, N(`ui.companion.ultTag`) + N(`ui.companion.outOnly`), { fs: `xs`, c: B.gold700, lay: { shrink: 0 } })), s3.add(X(n2, R.petUltDesc(r3.sp), { fs: `xs`, c: G.body, wrap: true })), le.has(o2.ult.id)) {
        let e3 = 6 * se(r3, g2.lvl, L), t3 = (e4) => P(Math.round(e4 * 10) / 10);
        s3.add(X(n2, N(`ui.companion.ultHit`, { n: t3(e3), pvp: t3(e3 * M) }), { fs: `xs`, w: 700, c: G.value, wrap: true }));
      }
    }
    let C2 = o2 && ne(r3, L.root);
    o2 && C2 && S2.add(new Yt(n2, {}, { text: N(`ui.companion.resChip`, { pct: Math.round(D[C2] * 100) }), color: B.success, icon: Bn[o2.element] }));
  }, an2 = (t2, n2, r3) => Cn(e2.w.scene, K(t2), { width: 344, title: N(`ui.win.thuCu`), icon: wi(n2) }, (e3, t3, i2) => {
    let a2 = (e4) => {
      zt(), Ci.slot = n2, Ci.tab = e4, Ge(`thuCu`);
    }, o2 = r3 && Si(r3), s2 = !!r3 && L.thuCu?.pend?.uid === r3.uid, l2 = F.narrow, u2 = yn(i2, F.short ? 11 : 16);
    e3.lay.gap = 8;
    let d3 = e3.add(new U(i2, { dir: `row`, align: `center`, gap: 10 })), f3 = d3.add(new Ht(i2, {}, l2 ? 40 : 48));
    r3 ? (f3.plate = Rn(r3.q), Wr(f3, Re(`icon/${wi(n2)}`), 0.86)) : f3.ghost = wi(n2), d3.add(new Dn(i2, { grow: 1, shrink: 1, w: 0 }, { px: yn(i2, F.short ? 15 : 22), weight: 800, color: G.title }, o2?.title ?? `${bi(n2)} · ${N(`ui.tc.empty`)}`, 1.2));
    let p2 = (t4, n3 = {}) => {
      let r4 = e3.add(new U(i2, { dir: `row`, align: `start`, gap: 6 }));
      r4.add(new H(i2, {}, { px: Math.round(u2 * 0.8), weight: 900, color: B.gold500 }, `◆`)), r4.add(X(i2, t4, { c: n3.c ?? B.ink900, wrap: true, lay: { grow: 1, shrink: 1, w: 0 } })).style({ px: u2, weight: n3.w ?? 600 });
    };
    if (o2) {
      p2(o2.main, { w: 800 });
      for (let e4 of o2.lines) p2(e4.text, { c: e4.red ? G.down : G.body, w: e4.red ? 800 : 600 });
    } else p2(N(`ui.tc.noneHint`), { c: G.body });
    g2.outUid !== c2 && p2(N(`ui.companion.tcOutHint`, { name: R.petName(y2()) }), { c: G.sub, w: 500 }), r3 && t3.add(new q(i2, { grow: 1 }, { size: F.ctl, variant: s2 ? `gold` : `line`, icon: `linh-thu-tinh`, text: N(s2 ? `ui.tc.pendGo` : `ui.tc.tab.wash`) }, () => a2(`wash`))), t3.add(new q(i2, { grow: 1 }, { size: F.ctl, variant: s2 ? `line` : `gold`, icon: `anvil-impact`, text: N(`ui.tc.tab.forge`) }, () => a2(`forge`)));
  });
  function on2(e3, t2) {
    return Object.entries(t2 ? fr(e3) : yr(e3)).filter(([, e4]) => e4).slice(0, 2).map(([e4, t3]) => `${dt(e4)} ${ht(e4, t3)}`).join(` · `);
  }
  function sn2(t2) {
    qt(e2.w.scene, K(t2), (e3, t3, n2) => rn2(e3, n2), { width: 340, tail: true });
  }
  function cn2() {
    let t2 = { ...xe2, ink: Et(xe2.base, 25, G.title), tag: Et(xe2.base, 37, `#ffffff`) }, { scene: n2 } = e2.w;
    Cn(n2, { x: n2.scale.width / 2, y: n2.scale.height / 2, w: 0, h: 0 }, { width: 454, title: N(`ui.companion.tab.pet`), icon: `fox-tail` }, (n3, r3, i2, a2) => {
      n3.lay.gap = Q(i2, 9, 7);
      let o2 = y2(), s2 = Q(i2, 116, 112, 60), l2 = n3.add(new U(i2, { dir: `row`, align: `center`, gap: Q(i2, 13, 7, 9) }));
      l2.add(new ei(i2, s2, xe2, Math.round(s2 * 0.08))).body.add(new Ln(i2, { w: Math.round(s2 * 0.88), h: Math.round(s2 * 0.91) }, _t(o2, true), { pos: [0.5, 1] }));
      let u2 = l2.add(new U(i2, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1, w: 0 }));
      u2.add(new Dn(i2, {}, { px: i2.fs(ve2 ? `xl` : `x3`), weight: 900, color: t2.ink }, R.petName(o2), 1.12)), (o2.name || o2.evo) && u2.add(new Dn(i2, {}, { px: i2.fs(`xs`), weight: 700, color: G.body }, o2.evo ? R.petEvo(o2.sp) : R.companion(o2.sp), 1.15));
      let d3 = u2.add(new Pn(i2, {}, { gap: Q(i2, 7, 6, 5), rowGap: 2 })), f3 = ye2 ? B.gold300 : t2.tag;
      d3.add(new V(i2, { dir: `row`, align: `center`, pad: [0, Q(i2, 11, 9, 7)], h: Q(i2, 23, 18, 18) }, `pet-detail-apt-${f3}`, { r: W.pill, fill: f3 })).add(new H(i2, {}, { px: i2.fs(`xs`), weight: 800, color: ye2 ? B.gold900 : t2.ink }, Ve({ $: `petApt`, id: o2.apt })));
      let m2 = d3.add(new U(i2, { dir: `row`, gap: 1, align: `center` }));
      for (let e3 = 0; e3 < 5; e3++) m2.add(new H(i2, {}, { px: i2.fs(ve2 ? `sm` : `lg`), weight: 800, color: e3 < (o2.star ?? 0) ? be2 : B.sky200, halo: B.gold900, stroke: 1.2 }, `★`));
      let h3 = Q(i2, 8, 6, 5), v3 = (a2 - 6 - 3 * h3) / 4, b2 = Math.min(Math.floor(v3), Q(i2, 70, 60, 42)), x3 = () => n3.add(new U(i2, { dir: `col`, align: `stretch`, gap: Q(i2, 5, 4, 4) })), S2 = (e3, n4) => e3.add(new U(i2, { dir: `row` })).add(ai(i2, n4, t2, { px: i2.fs(ve2 ? `xs` : `sm`), h: Q(i2, 27, 22, 20), rule: false })), C2 = x3();
      J(C2, () => {
        let e3 = y2(), t3 = g2.guards.includes(c2);
        return JSON.stringify([e3.sp, e3.evo, t3, on2(e3, t3)]);
      }, () => {
        let e3 = y2();
        S2(C2, N(`ui.companion.masterBuff`));
        let t3 = new Ht(i2, {}, Q(i2, 55, 43, 37), false, `plain`, 1);
        t3.setIcon(`thien-phu`), t3.tint = e3.evo ? B.gold500 : B.jade500;
        let n4 = C2.add(new vn(i2, { pad: [0, Q(i2, 15, 19, 8)], gap: Q(i2, 9, 9, 6) }, { lead: t3, title: R.petInnate(e3.sp), sub: on2(e3, g2.guards.includes(c2)), chevron: true, wrap: true }, () => sn2(n4)));
        n4.ti.style({ weight: 800 }), n4.sb?.style({ weight: 600, color: G.body });
      }, _2);
      let w2 = (e3) => e3.add(new U(i2, { dir: `col`, align: `center`, gap: 4, grow: 1, w: 0 })), T2 = x3();
      J(T2, () => {
        let e3 = y2();
        return JSON.stringify([e3.skills, e3.skillLv, Ce(e3), L.root?.elements]);
      }, () => {
        let t3 = y2(), n4 = t3.skills ?? [], r4 = Ce(t3);
        S2(T2, N(`ui.companion.skills`, { n: n4.length, max: r4 }));
        let a3 = T2.add(new U(i2, { dir: `row`, align: `start`, gap: h3, pad: [0, 6, 6, 0] }));
        for (let o3 = 0; o3 < 4; o3++) {
          let s3 = n4[o3], c3 = w2(a3);
          if (o3 >= r4) {
            let t4 = c3.add(new Ht(i2, {}, b2, false, `plain`, 1));
            t4.ghost = `padlock`, t4.dim = true, t4.onTap(() => Rt(e2.w.scene, K(t4), Cr(o3)));
          } else if (s3) {
            let n5 = O(t3, s3), r5 = c3.add(new Ht(i2, {}, b2, false, `plain`, 1));
            r5.setIcon(p[s3]?.icon ?? ``), r5.tint = p[s3]?.kind === `passive` ? B.jade500 : oa, n5 > 1 && (r5.star = n5);
            let a4 = k(t3, L.root).includes(s3) ? L.root.elements[0] : void 0;
            a4 && (r5.mark = Bn[a4]), r5.onTap(() => Sn2(r5, o3), () => {
              let [t4, i3] = Pr(s3, n5, a4), [o4, ...c4] = t4.split(` · `);
              Vt(e2.w.scene, K(r5), { head: { icon: p[s3]?.icon, tint: p[s3]?.kind === `passive` ? B.jade500 : oa, title: o4, sub: c4.join(` · `) }, lines: i3.split(`
`).map((e3) => ({ text: e3 })) });
            }), c3.add(new Dn(i2, { maxW: v3 }, { px: i2.fs(ye2 || ve2 ? `xs` : `sm`), weight: 800, color: G.title, align: `center` }, R.petSkill(s3), 1.15));
          } else c3.add(new ha(i2, () => Sn2(c3, o3), b2));
        }
      }, _2);
      let ee3 = x3();
      J(ee3, () => JSON.stringify([g2.outUid === c2, L.thuCu?.on, L.thuCu?.list.map((e3) => [e3.uid, e3.q, e3.lines]), L.thuCu?.pend?.uid, qe(L) >= 15]), () => {
        let t3 = qe(L) >= 15, n4 = t3 ? ge.filter((e3) => xi(L.thuCu, e3)).length : 0;
        S2(ee3, `${N(`ui.tc.row`)} (${n4}/${ge.length})`);
        let r4 = ee3.add(new U(i2, { dir: `row`, align: `start`, gap: h3, pad: [0, 6, 6, 0] }));
        t3 && g2.outUid !== c2 && r4.c.setAlpha(0.55);
        for (let n5 of ge) {
          let a3 = w2(r4).add(new Ht(i2, {}, b2, false, `plain`, 1));
          if (!t3) {
            a3.ghost = `padlock`, a3.dim = true, a3.onTap(() => Rt(e2.w.scene, K(a3), N(`ui.tc.locked`, { level: R.level(15) }), N(`ui.tc.lockedSub`)));
            continue;
          }
          let o3 = xi(L.thuCu, n5);
          o3 ? (a3.plate = Rn(o3.q), Wr(a3, Re(`icon/${wi(n5)}`), 0.86)) : a3.ghost = wi(n5), a3.onTap(() => an2(a3, n5, o3));
        }
      }, _2);
    });
  }
  d2.foot || ot2.add(new U(h2, { grow: 1 }));
  let dn2 = (d2.foot ?? ot2).add(new U(h2, { dir: `row`, align: `center`, ...d2.foot ? { grow: 1 } : {}, gap: Q(h2, 8, 8, 6), pad: [Q(h2, 6, 8, 4), 0, Q(h2, 0, 4, 0), 0] }));
  d2.foot && e2.w.syncFoot();
  let fn2 = (e3) => ve2 ? e3 : gi(e3, Q(h2, 55.5, 43)), hn2 = () => ve2 ? {} : { dims: { h: Q(h2, 55.5, 43), minW: Q(h2, 236, 164), pad: [0, Q(h2, 16, 12)], gap: Q(h2, 8, 7) }, px: Z(h2, 21, 15.2), iconSize: Q(h2, 32, 31) };
  J(dn2, () => {
    let e3 = y2();
    return JSON.stringify([g2.outUid === c2, g2.guards, I(`duongThuDan`), e3.lv, pr(e3), g2.lvl]);
  }, () => {
    let e3 = y2(), t2 = I(`duongThuDan`), n2 = pr(e3), r3 = e3.lv >= g2.lvl, i2 = g2.outUid === c2;
    if (dn2.add(new q(h2, { shrink: 1 }, { size: F.ctl, variant: `line`, icon: ye2 && !i2 ? void 0 : `open-book`, text: N(`ui.companion.detail`) }, cn2)), dn2.add(new U(h2, { grow: 1 })), i2) {
      if (r3) {
        dn2.add(X(h2, N(`ui.companion.levelCap`), { wrap: true, lay: { shrink: 1, maxW: Q(h2, 330, 230, 300) } })).style({ px: Z(h2, 14, 11, h2.fs(`xs`)), weight: 600, color: G.body, align: `right` });
        return;
      }
      let e4 = dn2.add(ie2(`feed`, fn2(new q(h2, { shrink: 0 }, { size: `lg`, variant: `gold`, icon: s.duongThuDan?.icon ?? `lotus`, text: N(`ui.companion.feedVerb`), ...hn2(), tip: N(`ui.companion.feedTip`, { item: R.item(`duongThuDan`), n: t2 }) }, () => t2 ? de2(Math.min(t2, n2)) : $e(`duongThuDan`, ca))))), i3 = ve2 ? h2.fs(`md`) : Z(h2, 21, 15.2), a2 = e4.add(new U(h2, { dir: `row`, align: `center`, gap: Q(h2, 6, 4, 4), shrink: 0 }));
      a2.add(new H(h2, {}, { px: i3, weight: 800, color: t2 < n2 ? G.down : G.title }, P(t2))), a2.add(new H(h2, {}, { px: i3, weight: 800, color: G.title }, `/ ${P(n2)}`)), Y(a2, () => {
        a2.c.setAlpha(x2.on && ee2 === `feed` ? 0 : 1);
      }, _2);
    } else {
      let e4 = g2.guards.includes(c2), t3 = e4 ? null : w(L.pets, c2), n3 = N(`ui.companion.guardTip`, { pct: Math.round(re * 100), max: 2 }), r4 = Q(h2, 47, 36);
      dn2.add(ie2(`guard`, new q(h2, { shrink: 1 }, { size: F.ctl, variant: `line`, icon: `shield`, text: N(e4 ? `ui.companion.guardOff` : `ui.companion.guardOn`), disabled: !!t3, ...he2 ? {} : { dims: { h: r4, pad: [0, Q(h2, 14, 10)], gap: Q(h2, 8, 6) }, px: Z(h2, 18, 13), iconSize: Q(h2, 26, 20) }, ...t3 ? { reason: t3 === `sameSp` ? N(`ui.companion.guardSameSp`) : n3 } : { tip: n3 } }, () => {
        let t4 = !e4;
        A2(`guard`, () => z(`petGuard`, { uid: c2, on: t4 }), () => (L.pets?.guard ?? []).includes(c2) === t4);
      }))), dn2.add(ie2(`out`, new q(h2, { shrink: 1 }, { size: `lg`, variant: `gold`, icon: `footprint`, text: N(`ui.companion.petServe`) }, me2)));
    }
  }, _2);
  let _n2 = F.short ? `side` : F.narrow ? `down` : `side`;
  function Sn2(t2, r3) {
    let a2 = qt(e2.w.scene, K(t2), (t3, o2, l2) => {
      let u2 = y2(), d3 = u2.skills ?? [], f3 = d3[r3], m2 = L.inventory ?? [], h3 = [...new Map(m2.filter((e3) => i(e3.id)).map((e3) => [e3.id, e3])).values()].sort((e3, t4) => Number(i(t4.id) === f3) - Number(i(e3.id) === f3)), v3 = () => {
        let e3 = L.pets?.list.find((e4) => e4.uid === c2);
        return JSON.stringify([e3?.skills, e3?.skillLv]);
      }, S2 = v3();
      Y(t3, () => {
        v3() !== S2 && Wt(a2);
      }, _2);
      let C2 = (e3, t4) => A2(`learn:${e3.id}`, () => z(`petLearn`, { uid: c2, book: e3.uid, slot: t4 }), () => v3() !== S2), w2 = (a3, o3, l3) => {
        if (!f3) return;
        let d4 = { uid: o3.uid, id: o3.id }, m3 = `learn:${d4.id}`, h4 = O(u2, f3), v4 = () => {
          let e3 = g2.sel, t4 = L.inventory?.find((e4) => e4.uid === d4.uid);
          return e3?.uid === c2 && e3.skills?.[r3] === f3 && O(e3, f3) === h4 && !e3.skills.includes(l3) && t4?.id === d4.id && i(t4.id) === l3 && t4.qty > 0;
        }, y3 = () => at(`petLearn`) || (v4() ? x2.on && ee2 !== m3 ? N(`ui.companion.waitAction`) : `` : N(`ui.companion.learnReplaceChanged`)), b2 = () => ({ glyph: s[d4.id]?.icon, label: R.item(d4.id), amount: 1, have: I(d4.id) }), S3 = Ir(e2.w.scene, K(a3), { title: N(`ui.companion.learnReplaceTitle`), icon: p[l3]?.icon, danger: true, label: N(`ui.companion.learnReplace`), price: b2() }, (e3, t4) => {
          e3.add(X(t4, N(`ui.companion.forgetLoss`, { pet: R.petName(u2), skill: R.petSkill(f3), lv: h4 }), { fs: `sm`, w: 700, c: G.down, wrap: true })), e3.add(X(t4, N(`ui.companion.learnReplaceGain`, { skill: R.petSkill(l3), lv: 1 }), { fs: `sm`, w: 700, wrap: true })), e3.add(X(t4, R.item(d4.id), { fs: `sm`, w: 700, wrap: true })), e3.add(X(t4, N(`ui.companion.learnReplaceNote`), { fs: `xs`, c: G.body, wrap: true }));
        }, () => {
          if (!S3.root.top.c.active || !t3.c.active || x2.on) return;
          let e3 = y3();
          if (e3) return n(e3, `error`);
          C2(d4, r3);
        });
        Y(S3.root.top, () => {
          let e3 = y3();
          S3.set({ busy: x2.on && ee2 === m3, blocked: !!e3, why: e3, price: b2() });
        }, _2);
      }, T2 = F.narrow, E2 = F.short, D2 = Jt(e2.w.scene, E2 ? 360 : 560) - 28, te2 = t3.add(new U(l2, { dir: `row`, align: `center`, gap: 12, pad: [0, 26, 2, 0] })), k2 = te2.add(new U(l2, { shrink: 0 })), ne2 = E2 ? 56 : xn(T2 ? 60 : 82), re2 = (e3) => {
        k2.clear(), k2.add(new un(l2, {}, { size: ne2, icon: e3 }));
      };
      re2(f3 && p[f3]?.icon || `open-book`);
      let j2 = T2 ? 26 : 30;
      te2.add(new Pt(l2, { shrink: 1 }, { px: yn(l2, F.short ? 23 : 34), weight: 800, color: G.title }, 1.2, 2, N(`ui.companion.learnTitle`, { n: r3 + 1 }))).setWrap(D2 - 26 - ne2 - j2 - 24), te2.add(new gn(l2, {}, N(`ui.companion.learnTitle`, { n: r3 + 1 }), [[`open-book`, N(`ui.companion.slotEmpty`)], [`cross-mark`, N(`ui.companion.learnReplaceNote`)], [`trash-can`, N(`ui.companion.forgetNote`)]], j2));
      let ae2 = o2.add(new U(l2, { dir: `row`, align: `center`, gap: 12, grow: 1 })), oe2 = E2 ? void 0 : { minW: xn(T2 ? 140 : 200) }, se2 = () => {
        if (f3) {
          let e3 = ae2.add(new q(l2, { grow: +!!T2 }, { size: `lg`, variant: `line`, ink: B.danger, icon: `trash-can`, dims: oe2, text: N(`ui.companion.forget`) }, () => wn2(e3, f3)));
        }
      }, ce2 = E2 ? 64 : xn(T2 ? 86 : 126), M2 = (e3, t4) => {
        let n2 = e3.add(new U(l2, { dir: `col`, align: `center`, gap: 4, grow: 1, shrink: 1, w: 0 })), r4 = n2.add(new U(l2, { w: ce2, h: ce2 + 10, shrink: 0 }));
        if (t4.empty ? r4.add(new V(l2, { abs: { x: 0, y: 0 }, w: ce2, h: ce2 }, `pet-sock-big`, { r: W.lg, dash: [1.5, kt, 5, 4], fill: [[0, `#ffffff`], [1, B.sky200]] })) : r4.add(new V(l2, { abs: { x: 0, y: 0 }, w: ce2, h: ce2 }, ...Wn(t4.on))), t4.icon && (r4.add(new On(l2, t4.icon, Math.round(ce2 * 0.68))).lay.abs = { x: Math.round(ce2 * 0.16), y: Math.round(ce2 * 0.12) }), t4.empty && r4.kids[r4.kids.length - 1]?.c.setAlpha(0.35), t4.pill) {
          let e4 = r4.add(new V(l2, { dir: `row`, align: `center`, gap: 3, pad: [2, 10] }, t4.pillGo ? `skill-pill-go` : `skill-pill`, t4.pillGo ? { r: W.pill, fill: `#ffffff`, drop: [[1, 3, Dt(0.18)]] } : { r: W.pill, fill: [[0, `#a98cf0`], [1, `#7c5ad9`]], drop: [[1, 3, Dt(0.18)]] }));
          e4.add(new H(l2, {}, { px: yn(l2, F.short ? 11.5 : 17), weight: 800, color: t4.pillGo ? B.ink900 : `#ffffff` }, t4.pill)), e4.measure(), e4.lay.abs = { x: Math.round(ce2 - e4.mw * 0.8), b: 0 };
        }
        n2.add(new Pt(l2, { maxW: D2 / 2 - 20 }, { px: yn(l2, F.short ? 15.5 : 23), weight: 800, color: G.title }, 1.2, 1, t4.name)), n2.add(new U(l2, { dir: `row`, justify: `center` })).add(X(l2, t4.line, { c: t4.good ? G.up : G.body, wrap: true, lay: { maxW: D2 / 2 - 16 } })).style({ px: yn(l2, F.short ? 13 : 19), weight: 700, align: `center` });
      }, le2 = t3.add(new U(l2, { dir: `col`, align: `stretch`, gap: 8 }));
      if (!h3.length) {
        let e3 = le2.add(new U(l2, { dir: `row`, align: `center`, gap: 8 }));
        f3 ? M2(e3, { icon: p[f3]?.icon, on: false, pill: N(`ui.companion.level`, { n: O(u2, f3) }), name: R.petSkill(f3), line: Vr(f3, O(u2, f3)), good: false }) : M2(e3, { icon: `open-book`, empty: true, on: false, pill: ``, name: N(`ui.companion.slotEmpty`), line: ``, good: false }), e3.add(new aa(l2, E2 ? 28 : 52)), M2(e3, { icon: `open-book`, empty: true, on: false, pill: ``, name: R.item(Object.keys(s).find((e4) => e4.startsWith(`thuThu_`)) ?? ``), line: ``, good: false }), t3.add(X(l2, N(`ui.companion.noBook`), { c: G.body, wrap: true })).style({ px: yn(l2, F.short ? 11.5 : 17), weight: 600 });
        let n2 = Object.keys(s).find((e4) => e4.startsWith(`thuThu_`));
        n2 && t3.add(pn(l2, jn(n2))), se2();
        return;
      }
      let de3 = h3[0].uid, fe2 = t3.add(new U(l2, { dir: `col`, align: `stretch`, pad: [6, 0, 0, 0] }));
      mn(fe2, N(`ui.petFair.group.skills`));
      let pe2 = E2 ? 56 : xn(T2 ? 64 : 94), me3 = t3.add(new Nn(l2, { pad: [4, 0, 2, 0] }, 12, 10)), he3 = /* @__PURE__ */ new Map(), ge2 = () => {
        for (let [e4, t5] of he3) t5.setSkin(...Wn(e4 === de3));
        le2.clear(), ae2.clear(), se2(), ae2.add(new U(l2, { grow: +!T2 }));
        let e3 = h3.find((e4) => e4.uid === de3), t4 = i(e3.id), n2 = d3.includes(t4), a3 = n2 ? O(u2, t4) : 0, o3 = ue(a3), s2 = b(m2, e3.id), c3 = p[t4]?.element, g3 = !!c3 && c3 === L.root?.elements?.[0], _3 = n2 && a3 >= 3;
        re2(p[t4]?.icon ?? `open-book`);
        let v4 = le2.add(new U(l2, { dir: `row`, align: `center`, gap: 8 }));
        n2 ? M2(v4, { icon: p[t4]?.icon, on: false, pill: N(`ui.companion.level`, { n: a3 }), name: R.petSkill(t4), line: Vr(t4, a3), good: false }) : f3 ? M2(v4, { icon: p[f3]?.icon, on: false, pill: N(`ui.companion.level`, { n: O(u2, f3) }), name: R.petSkill(f3), line: Vr(f3, O(u2, f3)), good: false }) : M2(v4, { icon: `open-book`, empty: true, on: false, pill: ``, name: N(`ui.companion.slotEmpty`), line: ``, good: false }), v4.add(new aa(l2, E2 ? 28 : 52)), M2(v4, { icon: p[t4]?.icon, on: true, pillGo: true, pill: n2 ? _3 ? N(`ui.companion.skillMaxed`) : `${N(`ui.companion.level`, { n: a3 })} → ${a3 + 1}` : N(`ui.companion.level`, { n: 1 }), name: R.petSkill(t4), line: Vr(t4, n2 ? Math.min(a3 + 1, 3) : 1), good: !_3 }), le2.add(new U(l2, { dir: `row`, justify: `center` })).add(X(l2, n2 ? _3 ? N(`ui.companion.skillMaxed`) : N(`ui.companion.skillUpNeed`, { n: o3, have: s2 }) : `${p[t4]?.kind === `passive` ? N(`ui.companion.skillPassive`) : N(`ui.companion.skillActive`)} · ${R.element(c3 ?? ``)}${g3 ? ` · ${N(`ui.companion.skillResTag`)}` : ``}`, { c: g3 && !n2 ? G.up : G.sub, wrap: true })).style({ px: yn(l2, F.short ? 11 : 16), weight: 600 });
        let y3 = { size: `lg`, variant: `gold`, icon: p[t4]?.icon, dims: oe2 };
        if (n2) ae2.add(ie2(`learn:${e3.id}`, new q(l2, { grow: +!!T2 }, { ...y3, text: _3 ? N(`ui.companion.skillMaxed`) : N(`ui.companion.skillUp`, { lv: a3 + 1 }), disabled: _3 || s2 < o3, reason: _3 ? N(`ui.companion.skillMaxed`) : s2 < o3 ? mr(gt(R.item(e3.id), s2, o3)) : void 0 }, () => C2(e3, d3.indexOf(t4)))));
        else {
          let n3 = ae2.add(ie2(`learn:${e3.id}`, new q(l2, { grow: +!!T2 }, { ...y3, text: N(f3 ? `ui.companion.learnReplace` : `ui.companion.learn`) }, () => f3 ? w2(n3, e3, t4) : C2(e3, r3))));
        }
        l2.dirty();
      };
      for (let e3 of h3) {
        let t4 = i(e3.id), n2 = me3.add(new U(l2, { w: pe2, h: pe2 })), r4 = n2.add(new V(l2, { abs: { x: 0, y: 0 }, w: pe2, h: pe2 }, ...Wn(e3.uid === de3)));
        if (he3.set(e3.uid, r4), n2.add(new On(l2, p[t4]?.icon ?? ``, Math.round(pe2 * 0.7))).lay.abs = { x: Math.round(pe2 * 0.15), y: Math.round(pe2 * 0.1) }, n2.add(new H(l2, { abs: { r: 6, b: 3 } }, { px: Math.round(pe2 * 0.26), weight: 900, color: `#ffffff`, halo: B.navy900 }, String(b(m2, e3.id)))), d3.includes(t4)) {
          let e4 = Math.round(pe2 * 0.3);
          n2.add(new V(l2, { abs: { r: -4, y: -4 }, w: e4, h: e4, dir: `row`, align: `center`, justify: `center` }, `bk-has`, { r: W.pill, border: [2, `#ffffff`], fill: [[0, B.jade400], [1, B.jade600]], drop: [[1, 2, Dt(0.2)]] })).add(new Mt(l2, Math.round(e4 * 0.6), `check-mark`, `#ffffff`));
        }
        n2.onTap(() => {
          de3 = e3.uid, ge2();
        });
      }
      ge2();
    }, { width: F.short ? 360 : 560, place: _n2, maxH: F.short ? 420 : void 0, over: Bt(e2.w.scene, K(t2)) });
  }
  function wn2(t2, r3) {
    let i2 = y2(), a2 = () => !!L.pets?.list.find((e3) => e3.uid === c2)?.skills?.includes(r3), o2 = Ir(e2.w.scene, K(t2), { title: N(`ui.companion.forgetTitle`), icon: `trash-can`, danger: true, label: N(`ui.companion.forget`) }, (e3, t3) => {
      e3.add(X(t3, N(`ui.companion.forgetLoss`, { pet: R.petName(i2), skill: R.petSkill(r3), lv: O(i2, r3) }), { fs: `sm`, w: 700, c: G.down, wrap: true })), e3.add(X(t3, N(`ui.companion.forgetNote`), { fs: `xs`, c: G.body, wrap: true }));
    }, () => {
      let e3 = at(`petForget`);
      if (e3) return n(e3, `error`);
      A2(`forget`, () => z(`petForget`, { uid: c2, skill: r3 }), () => !a2());
    });
    Y(o2.root.top, () => {
      if (!a2()) return Wt(o2.root);
      let e3 = at(`petForget`);
      o2.set({ busy: x2.on, blocked: !!e3, why: e3 });
    }, _2);
  }
  function Tn2(t2) {
    let r3 = y2(), i2 = g2.outUid === c2, a2 = I(`duongThuDan`), o2 = Math.min(a2, pr(r3)), s2 = r3.lv >= g2.lvl, l2 = pe(L.pets, r3, `release`) === `lock`, u2 = [{ icon: `scroll-quill`, label: N(`ui.companion.rename`), onTap: () => {
      g2.ui.naming = true;
    } }, { icon: r3.lock ? `padlock-open` : `padlock`, label: r3.lock ? N(`ui.companion.unlock`) : N(`ui.companion.lock`), onTap: () => {
      z(`petLock`, { uid: c2, on: !r3.lock }), r3.lock || n(N(`ui.companion.lockTip`), `info`);
    } }];
    i2 && a2 > o2 && u2.push({ icon: `potion-ball`, label: `${N(`ui.companion.feedAll`)} (${a2})`, sub: s2 ? N(`ui.companion.levelCap`) : void 0, onTap: () => s2 ? n(N(`ui.companion.levelCap`), `error`) : de2(a2) }), i2 && u2.push({ icon: `exit-door`, label: N(`ui.companion.petStore`), onTap: () => z(`petOut`, { uid: `` }) }), u2.push({ icon: `trash-can`, label: N(`ui.companion.release`), danger: true, sub: l2 ? N(`ui.companion.lockedNoRelease`) : void 0, onTap: () => l2 ? n(N(`ui.companion.lockedNoRelease`), `error`) : In2(t2) }), Kr(e2.w.scene, K(t2), u2, 220, { title: R.petName(r3) });
  }
  let En2 = () => g2.pets.filter((e3) => e3.uid !== c2 && !pe(L.pets, e3, `donor`)), kn2 = (e3) => ({ w: e3, gap: [10, 7], pad: [[16, 9], [28, 12], [6, 4], [28, 12]], x: [[45, 29], [-2, 2.5], [-4, -2]], foot: [[8, 8], [14, 8]] }), An2 = (e3, t2, n2, r3, i2) => {
    let a2 = e3.add(new U(t2, { dir: `row`, justify: `center` })).add(new Pt(t2, {}, { px: Z(t2, i2[0], i2[1]), weight: 800, color: G.down, align: `center` }, 1.25, 3, r3));
    return Ft(a2, Z(t2, i2[0], i2[1]), n2, 0.85), a2.measure(), a2.mw > n2 + 0.5 && a2.setWrap(n2), a2;
  }, Mn2 = (t2) => ln(e2.w.scene, t2, j);
  function In2(t2) {
    let n2 = y2();
    ui(e2.w.scene, { ...kn2([492, 341]), gap: [12, 8] }, (t3, r3, i2, a2) => {
      si(t3, r3, i2, { title: N(`ui.companion.releaseConfirm`), px: [27, 19] });
      let o2 = t3.add(new U(r3, { dir: `row`, align: `center`, justify: `center`, gap: Q(r3, 30, 16, 12) })), l2 = Q(r3, 160, 112, 84), u2 = o2.add(new Ht(r3, {}, l2, false, `plain`, 1));
      u2.slotFont(Z(r3, 28, 19)), u2.plate = Rn(n2.apt - 1), Wr(u2, Re(bt(n2)), 0.9, [[2, 3, Dt(0.25)]]), u2.corner = n2.star ? `★${n2.star}` : ``, u2.count = String(n2.lv), u2.seal = tr[m[n2.sp]?.role ?? `cong`];
      let d3 = o2.add(new U(r3, { dir: `col`, align: `center`, gap: Q(r3, 12, 8) }));
      d3.add(new H(r3, {}, { px: Z(r3, 19.5, 14.5), weight: 800, color: G.title }, N(`ui.companion.refundHead`)));
      let f3 = d3.add(new U(r3, { dir: `row`, gap: Q(r3, 18, 8) })), p2 = Q(r3, 103, 69, 56);
      for (let [t4, i3] of [[`duongThuDan`, oe(n2)], [`boiLinhDan`, te(n2)]]) {
        let n3 = f3.add(new U(r3, { w: p2, h: p2, shrink: 0 }));
        n3.add(new V(r3, { abs: { x: 0, y: 0 }, w: p2, h: p2 }, ...Wn(false)));
        let a3 = Math.round(p2 * 0.74);
        n3.add(new On(r3, s[t4]?.icon ?? t4, a3)).lay.abs = { x: Math.round((p2 - a3) / 2), y: Math.round(p2 * 0.08) }, n3.add(new H(r3, { abs: { r: Q(r3, 6, 4), b: Q(r3, 2, 1) } }, hi(Z(r3, 22, 14)), `×${P(i3)}`)), n3.onTap(() => Rt(e2.w.scene, K(n3), R.item(t4), `×${P(i3)}`));
      }
      An2(t3, r3, i2, N(`ui.companion.inheritDie`, { pet: R.petName(n2), lv: P(n2.lv), star: P(n2.star ?? 0) }), [15, 11]), a2.add(vi(r3, { variant: `danger`, text: N(`ui.companion.releaseGo`, { name: R.petName(n2) }), h: [46, 33], minW: [352, 245], padX: [24, 14], px: [19.5, 15], ic: [30, 22] }, () => {
        z(`petRelease`, { uids: [c2] }), zt();
      }));
    });
  }
  function zn2(t2) {
    let n2 = y2(), r3 = ar(n2, I(`thuNoan`), I(j)), i2 = I(j);
    ui(e2.w.scene, kn2([590, 348]), (t3, a2, o2, l2) => {
      si(t3, a2, o2, { title: `${N(`ui.companion.evo`)} · ${R.petEvo(n2.sp)}`, px: [24, 16], medal: { icon: `hoa-hinh`, d: [64, 40] }, left: true, gap: [12, 8], padR: [36, 26] }), An2(t3, a2, o2, N(`ui.companion.evoNote`, { force: Math.round((_e - 1) * 100) }), [13, 11]).style({ weight: 600, color: G.body }), F.short || t3.add(new U(a2, { dir: `row`, justify: `center` })).add(new ia(a2, {}, { pet: n2, size: Q(a2, 150, 96), namePx: Z(a2, 16.5, 12.5) })), ma(t3, a2, r3.reqs, Z(a2, 17, 13), [(e3) => {
        zt(), Hn2(e3);
      }, (t4) => ln(e2.w.scene, t4, `duongThuDan`), (t4) => ln(e2.w.scene, t4, `thuHonThach`), (t4) => ln(e2.w.scene, t4, `thuNoan`)]);
      let u2 = i2 < ae.pearls, d3 = !r3.ready && !r3.why && u2, f3 = l2.add(ie2(`evo`, vi(a2, { variant: `gold`, icon: s[j]?.icon, have: i2, need: ae.pearls, text: N(`ui.companion.evo`), h: [54, 34], minW: [345, 230], padX: [28, 16], px: [22.5, 15], ic: [43, 26], disabled: !r3.ready && !d3, offLive: true, reason: r3.why }, () => {
        if (d3) {
          Mn2(f3);
          return;
        }
        A2(`evo`, () => z(`petEvolve`, { uid: c2 }), () => !!L.pets?.list.find((e3) => e3.uid === c2)?.evo), zt();
      })));
    });
  }
  function Vn2(t2, n2 = ``) {
    let r3 = y2(), i2 = En2(), a2 = g2.pets.length, o2 = F.narrow, l2 = F.short, u2 = i2.some((e3) => e3.uid === n2) ? n2 : ``;
    ui(e2.w.scene, kn2([590, 348]), (e3, t3, n3, d3) => {
      let f3 = () => {
        e3.clear(), d3.clear();
        let p2 = i2.find((e4) => e4.uid === u2), m2 = p2 ? E(p2, r3) : null;
        si(e3, t3, n3, { title: `${N(`ui.companion.inherit`)} · ${R.petName(r3)}`, px: [25.5, 14.5], ...o2 ? {} : { medal: { icon: `truyen-thua`, d: [56, 40] }, left: true }, gap: [14, 8], padR: [36, 26] });
        let h3 = e3.add(new U(t3, { dir: `row`, align: `center`, gap: Q(t3, 12, 10) }));
        if (h3.add(new H(t3, { shrink: 1 }, { px: Z(t3, 19.5, 11.5), weight: 800, color: G.title }, N(`ui.companion.inheritPick`))), h3.add(new gn(t3, {}, N(`ui.companion.inheritTitle`, { name: R.petName(r3) }), [`Lose`, `Lv`, `Star`, `Skill`, `Keep`].map((e4) => N(`ui.companion.inheritRule${e4}`)), Q(t3, 30, 19))), !i2.length) {
          e3.add(X(t3, N(`ui.companion.inheritNone`), { fs: `sm`, c: G.sub, wrap: true }));
          return;
        }
        let _3 = Q(t3, 12, 8), v3 = Math.floor(Math.min(Q(t3, 114, 74), (n3 - _3 * 3) / 4)), y3 = e3.add(new Pn(t3, { w: n3 }, { gap: _3, rowGap: 8, size: `fit`, align: `start`, justify: `center` }));
        for (let e4 of i2) y3.add(new ea(t3, {}, { pet: e4, size: v3, on: e4.uid === u2, pill: o2 ? `under` : `in`, namePx: Z(t3, 16, 11) }, () => {
          u2 = e4.uid, f3();
        }));
        if (m2 && p2) {
          let i3 = e3.add(new U(t3, { dir: `row`, align: `center`, gap: Q(t3, 16, 8), pad: [Q(t3, 4, 2), 0, 0, 0] }));
          i3.add(new ra(t3, {}, { from: p2, to: r3, size: l2 ? 64 : Q(t3, 112, 80), pillPx: Z(t3, 16, 11) }));
          let a3 = i3.add(new U(t3, { dir: `col`, align: `stretch`, gap: Q(t3, 6, 4), grow: 1, shrink: 1, w: 0 })), s2 = Math.min(m2.lv, Math.max(r3.lv, g2.lvl)), c3 = (e4) => {
            let t4 = e4.lastIndexOf(` → `);
            return t4 < 0 ? [e4, void 0] : [e4.slice(0, t4), e4.slice(t4 + 3)];
          }, u3 = Z(t3, 16.5, 13), d4 = Q(t3, 22, 16);
          [[`upgrade`, N(`ui.companion.inheritLv`, { a: r3.lv, b: s2 })], [`stars-stack`, N(`ui.companion.inheritStar`, { a: r3.star ?? 0, b: m2.star })]].forEach(([e4, n4]) => {
            let [r4, i4] = c3(n4), o3 = a3.add(new U(t3, { dir: `row`, align: `center`, gap: 6 }));
            o3.add(new On(t3, e4, d4)), o3.add(qn(t3, r4, i4, { w: `b`, c: G.title }, { grow: 1, shrink: 1, w: 0 })).kids.forEach((e5) => e5.style?.({ px: u3 }));
          });
          let f4 = (o2 && !l2 ? e3 : a3).add(new U(t3, { dir: `row`, align: `start`, gap: 6 }));
          f4.add(new On(t3, `open-book`, d4)), f4.add(X(t3, N(`ui.companion.inheritSkills`, { list: m2.skills.length ? m2.skills.map((e4) => (m2.skillLv[e4] ?? 1) > 1 ? `${R.petSkill(e4)} ${N(`ui.companion.skillLv`, { lv: m2.skillLv[e4] ?? 1 })}` : R.petSkill(e4)).join(` · `) : `—` }), { c: G.title, wrap: true, lay: { grow: 1, shrink: 1, w: 0 } })).style({ px: Z(t3, 14, 12), weight: 600 }), An2(e3, t3, n3, l2 ? N(`ui.companion.inheritDieShort`, { pet: R.petName(p2) }) : N(`ui.companion.inheritDie`, { pet: R.petName(p2), lv: P(p2.lv), star: P(p2.star ?? 0) }), [17, 11.5]), T(p2, r3) || e3.add(X(t3, N(`ui.companion.inheritTierStar`), { fs: `xs`, c: G.down, wrap: true })), m2.lost.length && e3.add(X(t3, N(`ui.companion.inheritLost`, { list: m2.lost.map((e4) => R.petSkill(e4)).join(` · `) }), { fs: `xs`, c: G.down, wrap: true }));
        }
        let b2 = I(j), x3 = b2 < 10, S2 = d3.add(ie2(`inherit`, vi(t3, { variant: `danger`, icon: s[j]?.icon, have: b2, need: 10, sep: true, text: N(u2 ? `ui.companion.inheritGo` : `ui.companion.inheritPick`), h: [54, 31], minW: [412, 242], padX: [28, 14], px: [22.5, 14.5], ic: [40, 22], disabled: !u2, offLive: true, reason: N(`ui.companion.inheritPickWhy`) }, () => {
          let e4 = u2;
          if (e4) {
            if (x3) {
              Mn2(S2);
              return;
            }
            A2(`inherit`, () => z(`petInherit`, { src: e4, dst: c2 }), () => g2.pets.length < a2), zt();
          }
        })));
        t3.dirty();
      };
      f3();
    });
  }
  function Hn2(t2) {
    let n2 = y2(), r3 = n2.star ?? 0, i2 = g2.pets.filter((e3) => e3.uid !== c2 && e3.sp === n2.sp && !pe(L.pets, e3, `donor`)), a2 = ``, o2 = !i2.length && g2.pets.some((e3) => e3.uid !== c2 && e3.sp === n2.sp && pe(L.pets, e3, `donor`) === `lock`), l2 = N(o2 ? `ui.companion.starLockedFood` : `ui.companion.starNoFood`, { pet: R.companion(n2.sp) }), u2 = F.narrow, d3 = F.short, f3 = !i2.length && !o2 ? g2.eggs ? { label: N(`ui.companion.hatchN`, { n: g2.eggs }), go: va, icon: `egg-clutch` } : { label: N(`ui.companion.buyEgg`), go: _a, icon: `treasure-pavilion` } : null;
    ui(e2.w.scene, kn2([585, 348]), (e3, t3, o3, p2) => {
      let m2 = () => {
        e3.clear(), p2.clear();
        let h3 = Z(t3, 42, 20);
        si(e3, t3, o3, { title: N(`ui.companion.star`), px: [27, 16.5], medal: { icon: `sparkles`, d: [97, 54] }, left: u2, gap: [16, 12], padR: [24, 26], under: (e4) => {
          let n3 = e4.add(new U(t3, { dir: `row`, align: `center`, gap: Q(t3, 14, 6) }));
          n3.add(new H(t3, {}, hi(h3, `#ffd23f`), `★${r3}`)), n3.add(new H(t3, {}, { px: h3, weight: 900, color: G.sub }, `→`)), n3.add(new H(t3, {}, hi(h3, `#ffd23f`), `★${r3 + 1}`));
        } }), e3.add(new Pt(t3, {}, { px: Z(t3, 15, 11), weight: u2 ? 700 : 600, color: G.title }, 1.35, 4, N(`ui.companion.starNote`))).setWrap(o3);
        let g3 = Q(t3, 12, 8), _3 = Math.floor(Math.min(Q(t3, 114, 74), (o3 - g3 * 3) / 4));
        if (!i2.length) {
          let n3 = e3.add(new U(t3, { dir: `row`, align: `center`, gap: Q(t3, 22, 12) })), r4 = Q(t3, 116, 78);
          n3.add(new V(t3, { w: r4, h: r4, shrink: 0, dir: `row`, align: `center`, justify: `center` }, ...Wn(false))).add(new On(t3, `egg-clutch`, Math.round(r4 * 0.74))), n3.add(new Dn(t3, { grow: 1, shrink: 1, w: 0 }, { px: Z(t3, 16.5, 11.5), weight: 800, color: G.down }, l2, 1.3)), f3 && p2.add(vi(t3, { variant: `gold`, icon: f3.icon, text: f3.label, h: [46, 29], minW: [270, 177], padX: [24, 14], px: [21, 13.5], ic: [37, 22] }, () => {
            zt(), f3.go();
          })), t3.dirty();
          return;
        }
        let v3 = e3.add(new Pn(t3, { w: o3 }, { gap: g3, rowGap: 8, size: `fit`, align: `start`, justify: `center` }));
        for (let e4 of i2) v3.add(new ea(t3, {}, { pet: e4, size: _3, on: e4.uid === a2, pill: u2 ? `under` : `in`, namePx: Z(t3, 16, 11) }, () => {
          a2 = e4.uid, m2();
        }));
        let y3 = i2.find((e4) => e4.uid === a2);
        y3 && (e3.add(new U(t3, { dir: `row`, justify: `center` })).add(new ra(t3, {}, { from: y3, to: n2, size: d3 ? 64 : Q(t3, 112, 80), pillPx: Z(t3, 16, 11) })), (y3.skills ?? []).length && e3.add(X(t3, N(`ui.companion.loseSkills`), { fs: `xs`, c: G.down, wrap: true })), An2(e3, t3, o3, N(`ui.companion.inheritDie`, { pet: R.petName(y3), lv: P(y3.lv), star: P(y3.star ?? 0) }), [17, 11.5]));
        let b2 = I(j), x3 = fe(r3), S2 = b2 < x3, C2 = p2.add(ie2(`star`, vi(t3, { variant: `danger`, icon: s[j]?.icon, have: b2, need: x3, sep: true, text: N(a2 ? `ui.companion.inheritGo` : `ui.companion.inheritPick`), h: [46, 31], minW: [352, 242], padX: [24, 14], px: [21, 14.5], ic: [37, 22], disabled: !a2, offLive: true, reason: N(`ui.companion.inheritPickWhy`) }, () => {
          let e4 = a2, t4 = r3;
          if (e4) {
            if (S2) {
              Mn2(C2);
              return;
            }
            A2(`star`, () => z(`petStar`, { uid: c2, food: e4 }), () => (L.pets?.list.find((e5) => e5.uid === c2)?.star ?? 0) !== t4), zt();
          }
        })));
        t3.dirty();
      };
      m2();
    });
  }
  function Un2(n2) {
    let r3 = e2.w.scene, i2 = F.narrow, o2 = ua?.get(`petskin`) ?? y2().look ?? ``, s2 = null, u2 = null, d3 = null, f3 = ``, p2 = null, m2 = () => d3 ? Q(d3, 99, 48, 52) : 52, h3 = () => d3 ? Q(d3, 11.5, 5, 6) : 6, g3 = -1, v3 = () => {
      if (!s2 || !u2 || !d3) return;
      let t2 = d3, n3 = y2(), f4 = L.pets?.skins ?? [], _3 = We();
      g3 < 0 ? g3 = Math.max(0, sa.findIndex((e3) => e3.id === o2)) * (m2() + h3()) : p2 && (g3 = p2.pos), s2.clear(), u2.clear();
      let b3 = i2 && !ve2, S3 = Math.min(Q(t2, 610, 342), Jt(r3, 610)), C2 = Q(t2, 20, 11), w2 = S3 - 2 * C2, T2 = Q(t2, 232, 172, Math.round(S3 * 0.34)), ee3 = Q(t2, 48, 36), E2 = Q(t2, 37, 26);
      s2.add(new U(t2, { dir: `row`, align: `center`, justify: `center`, h: ee3, pad: [0, Q(t2, 120, 40), 0, Q(t2, 120, 40)] })).add(new Pt(t2, { shrink: 1 }, { px: Z(t2, 28, 23), weight: 900, color: G.title }, 1.2, 1, N(`ui.companion.skin`)));
      let D2 = new Xt(t2, { w: E2, h: E2 }, N(`ui.companion.skin`), [[`huyen-hinh-phu`, N(`ui.companion.skinNote`)]]);
      mi(D2, Z(t2, 31, 18)), i2 || (s2.add(D2), D2.lay.abs = { r: Q(t2, 67.5, 0), y: Math.round((ee3 - E2) / 2) });
      let te2 = Qr(n3), O2 = ve2 ? Math.round(Math.min(Q(t2, 250, 190), T2 * 1.1)) : Q(t2, 234, 135), k2 = l.find((e3) => e3.id === o2), A3 = !k2 || f4.includes(k2.id), ne2 = k2 ? Pe(L, k2.id) : 0, re2 = (n3.look ?? ``) === o2, j2 = k2 ? A3 ? ft(je(k2.id, ne2)).join(` · `) : Ar(k2) : ``, ie3 = new Pt(t2, {}, { px: Z(t2, 30.5, 24, t2.fs(`lg`)), weight: 900, color: te2.ink }, 1.2, 1, k2 ? R.petSkin(k2.id) : N(`ui.companion.skinBase`)), ae2 = () => new Pt(t2, {}, { px: Z(t2, 15, 11.5, t2.fs(`sm`)), weight: 600, color: A3 ? G.title : G.sub, align: b3 ? void 0 : `center` }, 1.3, 3, j2), oe2 = () => {
        let e3 = new U(t2, { dir: `row`, align: `center`, gap: Q(t2, 8, 5) });
        return e3.add(new H(t2, {}, { px: Z(t2, 28, 15), weight: 900, color: G.up }, `✓`)), e3.add(new H(t2, {}, { px: Z(t2, 24, 13.5), weight: 800, color: G.up }, N(`ui.companion.skinOn`))), e3;
      }, se2;
      if (b3) {
        let e3 = s2.add(new U(t2, { dir: `row`, align: `center`, gap: Q(t2, 0, 10), pad: [Q(t2, 0, 3), C2, 0, Q(t2, 0, 18)] }));
        se2 = e3.add(new ei(t2, O2, te2, Math.round(O2 * 0.14), Zr(n3.apt)));
        let r4 = e3.add(new U(t2, { dir: `col`, align: `start`, gap: Q(t2, 0, 2), grow: 1, shrink: 1, w: 0 }));
        r4.add(ie3), j2 && r4.add(ae2()).setWrap(w2 - O2 - Q(t2, 0, 28)), e3.add(D2), D2.lay.abs = { r: Q(t2, 0, 4), y: Q(t2, 0, 4) };
      } else {
        se2 = s2.add(new U(t2, { dir: `row`, justify: `center`, align: `start`, h: O2 - Q(t2, 26, 0), pad: [Q(t2, 2, 4), 0, 0, 0] })).add(new ei(t2, O2, te2, Math.round(O2 * (ve2 ? 0.09 : 0.14)), Zr(n3.apt))), i2 && (se2.add(D2), D2.lay.abs = { r: -Q(t2, 0, 34), y: Q(t2, 0, 2) });
        let e3 = s2.add(new U(t2, { dir: `col`, align: `center`, gap: Q(t2, 4, 1), pad: [0, C2, 0, C2] }));
        e3.add(ie3), re2 && e3.add(oe2()), j2 && e3.add(ae2()).setWrap(w2);
      }
      let ce2 = Math.round(O2 * (ve2 ? 0.8 : 0.75));
      se2.body.add(new Yr(t2, 1.5)).add(new Ln(t2, { w: Math.round(ce2 * 1.1), h: ce2 }, _t({ ...n3, look: o2 }, true), { pos: [0.5, 1] }));
      let M2 = s2.add(new U(t2, { dir: `col`, align: `stretch`, gap: Q(t2, 6, 4), pad: [Q(t2, 4, 12), C2, 0, C2] })), le2 = m2(), ue2 = h3();
      p2 = M2.add(new Gt(t2, { w: w2 }, { axis: `x`, bar: false, content: { dir: `row`, gap: ue2, pad: [6, b3 ? 2 : 4], align: `center` } })), p2.restore(g3);
      let de3 = p2.content, fe2 = (e3, r4, i3) => {
        let a2 = o2 === e3, s3 = de3.add(new U(t2, { w: le2, h: le2, shrink: 0 })), [c3, l2] = Wn(a2);
        s3.add(new V(t2, { abs: { x: 0, y: 0 }, w: le2, h: le2 }, c3, l2));
        let u3 = Math.round(le2 * 0.9);
        s3.add(new Ln(t2, { abs: { x: (le2 - u3) / 2, y: (le2 - u3) / 2 }, w: u3, h: u3 }, Re(r4), { shadows: [[3, 3, Dt(0.3)]], ...i3 ? {} : { filter: `saturate(0.35) brightness(0.92)` } }));
        let d4 = Math.round(le2 * (le2 > 60 ? 0.3 : 0.36));
        (n3.look ?? ``) === e3 ? s3.add(new V(t2, { abs: { r: 3, y: 3 }, w: d4, h: d4, dir: `row`, align: `center`, justify: `center` }, `pk-on`, { r: W.pill, border: [2, `#ffffff`], fill: B.jade500 })).add(new Mt(t2, Math.round(d4 * 0.6), `check-mark`, `#ffffff`)) : i3 || s3.add(new V(t2, { abs: { r: 4, b: 4 }, w: d4, h: d4, dir: `row`, align: `center`, justify: `center` }, `pk-lk`, { r: W.pill, fill: B.navy800, border: [1.5, `#ffffff`] })).add(new Mt(t2, Math.round(d4 * 0.62), `padlock`, `#ffffff`, true)), s3.onTap(() => {
          o2 = e3, v3();
        });
      };
      fe2(``, yt(n3.evo ? `${n3.sp}-evo` : n3.sp, n3.sp), true);
      for (let e3 of sa) fe2(e3.id, yt(`skin-${e3.id}`, n3.sp), f4.includes(e3.id));
      M2.add(new U(t2, { dir: `row`, pad: [Q(t2, 6, 8), 0, 0, 0] })).add(ai(t2, N(`ui.rank.cos`), te2, { px: Z(t2, 18, 13.5, t2.fs(`sm`)), h: Q(t2, 28, 22) })), b3 && re2 && M2.add(new U(t2, { dir: `row`, justify: `center`, pad: [Q(t2, 0, 2), 0, 0, 0] })).add(oe2()), (b3 ? M2 : M2.add(new U(t2, { dir: `col`, align: `stretch`, pad: [0, 0, 0, Q(t2, 14, 0)] }))).add(new Pt(t2, {}, { px: Z(t2, 14, 12.5, t2.fs(`xs`)), weight: 600, color: G.body, ...b3 ? { align: `center` } : {} }, 1.3, 3, Rr(f4, (e3) => Pe(L, e3)))).setWrap(w2 - (b3 ? 0 : Q(t2, 14, 0)));
      let pe2 = { dims: { h: Q(t2, 44, 32, 30), minW: Q(t2, 195, 120, 110) }, px: Z(t2, 18, 13.5, t2.fs(`sm`)) }, me3 = u2.add(new U(t2, { dir: `col`, align: `center`, gap: Q(t2, 10, 6), grow: 1 })).add(new U(t2, { dir: `row`, align: `center`, justify: `center`, gap: Q(t2, 30, 10) }));
      if (k2 && A3 && _3 && Ne(_3, k2.id)) {
        let n4 = me3.add(new q(t2, {}, { size: `lg`, variant: `line`, ...pe2, text: `${N(`ui.cos.starN`, { n: ne2 })} ${N(`ui.cos.starTitle`)}` }, () => oi(e2.w, n4, Me(k2.id), x2)));
      }
      if (!re2 && A3) me3.add(new q(t2, {}, { size: `lg`, variant: `gold`, skin: Gn, ink: B.ink900, ...pe2, text: N(`ui.companion.skinWear`) }, () => {
        z(`petLook`, { uid: c2, look: o2 });
      }));
      else if (k2 && la(a(k2.id))) me3.add(new q(t2, {}, { size: `lg`, variant: `gold`, skin: Gn, ink: B.ink900, ...pe2, text: N(`ui.item.use`) }, () => {
        da(a(k2.id), 1), z(`petLook`, { uid: c2, look: k2.id });
      }));
      else if (k2) {
        let e3 = me3.add(new q(t2, {}, { size: `lg`, variant: `line`, ...pe2, icon: `compass`, text: N(`ui.kit.goFind`) }, () => ln(r3, e3, a(k2.id))));
      }
      t2.dirty();
    }, b2 = ui(r3, { w: [610, 342], gap: [0, 0], pad: [[0, 0], [0, 0], [0, 0], [0, 0]], x: [[45, 28], [4, 5], [5, 3]], foot: [[10, 6], [18, 10]], bleed: true }, (e3, t2, n3, r4) => {
      s2 = e3, u2 = r4, d3 = t2, v3();
    }), S2 = Nt(() => {
      let e3 = L.pets?.list.find((e4) => e4.uid === c2), n3 = `${e3?.look}|${(L.pets?.skins ?? []).join()}|${l.map((e4) => `${I(a(e4.id))}:${Pe(L, e4.id)}`).join()}`;
      n3 !== f3 && e3 && (f3 = n3, t(() => {
        try {
          v3();
        } catch (e4) {
          _2(e4);
        }
      }));
    });
    b2.top.c.once(Ti.GameObjects.Events.DESTROY, S2);
  }
  let Jn2 = ua?.get(`petin`) ?? ``, Yn2 = ua?.get(`petsrc`) ?? ``, Xn2 = ua?.get(`petpop`) ?? ``;
  if (Jn2 || Xn2) {
    let t2 = setInterval(() => {
      r2.c.active && Ue2.w && (clearInterval(t2), Jn2 ? Vn2(Ue2, Yn2) : Xn2 === `release` ? In2(Ue2) : Xn2 === `evo` ? zn2(Ue2) : Xn2 === `skin` ? Un2(Ue2) : Xn2 === `more` || Xn2 === `pen` ? Tn2(Ue2) : Xn2 === `skinstar` ? oi(e2.w, Ue2, Me(`ngocKyLan`), x2) : Xn2 === `god` ? _i(e2, Ue2, c2, y2().divineOn) : Xn2 === `detail` ? cn2() : Xn2 === `learn` ? Sn2(Ue2, 0) : Xn2 === `forget` && y2().skills?.[0] ? wn2(Ue2, y2().skills[0]) : Xn2 === `rename` ? g2.ui.naming = true : Hn2(Ue2));
    }, 100);
    r2.c.once(Ti.GameObjects.Events.DESTROY, () => clearInterval(t2));
  }
}
function ma(e2, t2, n2, r2, i2) {
  let a2 = e2.add(new U(t2, { dir: `col`, align: `stretch`, gap: Math.round(r2 * 0.45), pad: [0, Math.round(r2 * 0.4), 0, Math.round(r2 * 0.9)] })), o2 = Math.round(r2 * 1.3);
  n2.forEach(([e3, n3], s2) => {
    let c2 = a2.add(new U(t2, { dir: `row`, align: `center`, gap: Math.round(r2 * 0.6) }));
    c2.add(new V(t2, { w: o2, h: o2, shrink: 0, dir: `row`, align: `center`, justify: `center` }, e3 ? `evo-ok` : `evo-no`, { r: W.pill, border: [2, `#ffffff`], fill: e3 ? [[0, B.jade400], [1, B.jade600]] : [[0, `#ff7a6b`], [1, `#d93b33`]], drop: [[1, 2, Dt(0.2)]] })).add(new Mt(t2, Math.round(o2 * 0.58), e3 ? `check-mark` : `cross-mark`, `#ffffff`));
    let l2 = n3.match(/^(.*?)\s*([(（][^()（）]*[)）])\s*$/);
    c2.add(X(t2, l2 ? l2[1] : n3, { w: `b`, c: G.title, wrap: true, lay: { grow: 1, shrink: 1, w: 0 } })).style({ px: r2, weight: 800 }), l2 && c2.add(X(t2, l2[2], { c: e3 ? G.sub : G.body, lay: { shrink: 0 } })).style({ px: r2, weight: 600 });
    let u2 = i2?.[s2];
    u2 && !e3 ? (c2.add(new H(t2, { shrink: 0, w: Math.round(r2 * 0.9) }, { px: r2 * 1.15, weight: 800, color: G.link, align: `right` }, `›`)), c2.onTap(() => u2(c2))) : i2 && c2.add(new U(t2, { w: Math.round(r2 * 0.9), shrink: 0 }));
  });
}
var ha = class extends V {
  constructor(e2, t2, n2) {
    let r2 = n2 ?? 46 * (F.narrow || F.touch ? 1.15 : 1);
    super(e2, { w: r2, h: r2, dir: `row`, align: `center`, justify: `center` }, `pet-sock`, { r: W.md, dash: [1.5, kt, 4, 3], fill: [[0, `#ffffff`], [1, B.sky200]], inset: [[2, Dt(0.06)]] }), this.add(new On(e2, `open-book`, 26)).c.setAlpha(0.35), this.add(new V(e2, { abs: { x: r2 - 16, y: r2 - 16 }, w: 22, h: 22, dir: `row`, align: `center`, justify: `center` }, `pet-sock-plus`, { r: W.pill, inset: [[1.5, `#ffffff`]], fill: [[0, B.gold300], [1, B.gold500]] })).add(new H(e2, {}, { px: e2.fs(`md`), weight: 800, color: `#ffffff` }, `+`)), this.onTap(t2);
  }
}, ga = class extends U {
  px = 0;
  sub = 0;
  fw = -1;
  again(e2, t2 = 0) {
    this.px = e2, this.sub = t2, this.fw = -1, this.root.dirty();
  }
  get width() {
    return this.fw;
  }
  arrange(e2, t2, n2, r2) {
    if (super.arrange(e2, t2, n2, r2), !this.px || this.fw >= 0 && n2 >= this.fw - 0.5 && n2 < this.fw + 4) return;
    this.fw = n2;
    let i2 = this.kids.filter((e3) => e3 instanceof Fr), a2 = false, o2 = (e3, t3, n3 = false) => {
      if (!e3.length) return;
      let r3 = (e4) => e4.fontCtx().measureText(e4.text).width / e4.k * t3 / e4.fontPx + Math.max(0, e4.text.length - 1) * (e4.textStyle.ls ?? 0), i3 = Math.max(t3 * 0.6, Math.min(t3, ...e3.map(([e4, n4]) => t3 * (e4.w - 1) / Math.max(1, r3(n4)))));
      for (let [o3, s2] of e3) {
        Math.abs(s2.fontPx - Tt(i3)) > 0.15 && (s2.style({ px: i3 }), a2 = true);
        let e4 = n3 && r3(s2) * s2.fontPx / t3 > o3.w - 1 ? Math.floor(o3.w - 1) : 0;
        n3 && (s2.textStyle.wrap ?? 0) !== e4 && (s2.style(e4 ? { wrap: e4, maxLines: 2 } : { wrap: void 0, maxLines: 0 }), a2 = true);
      }
    };
    o2(i2.map((e3) => [e3, e3.nameL]), this.px, true), this.sub && o2(i2.filter((e3) => e3.subL).map((e3) => [e3, e3.subL]), this.sub, true), a2 && this.root.dirty();
  }
}, _a = () => {
  Xe(`pet`);
};
function va() {
  let e2 = L.inventory ?? [], t2 = e2.filter((e3) => c(e3.id)).sort((e3, t3) => +(m[c(t3.id)]?.tier === `than`) - (m[c(e3.id)]?.tier === `than`))[0];
  if (t2) {
    it(N(`ui.companion.hatch`), `hatch`), z(`useItem`, { uid: t2.uid, n: 1 });
    return;
  }
  let n2 = e2.find((e3) => e3.id === `thuNoan`)?.uid;
  if (!n2) return;
  let r2 = e2.filter((e3) => e3.id === `thuNoan`).reduce((e3, t3) => e3 + t3.qty, 0);
  it(N(`ui.companion.hatch`), `hatch`), z(`useItem`, { uid: n2, n: $n(r2, L.pets?.list.length ?? 0, ye(L)) });
}
function ya(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v;
  J(t2, () => JSON.stringify([i2.pets.length === 0, i2.pets.length === 0 && [i2.canGift, i2.eggs, i2.lvl >= 9]]), () => {
    if (n2.clear(), !i2.pets.length) {
      ba(e2, t2, n2);
      return;
    }
    let a2 = ci(), o2 = F.short, s2 = En(), c2 = t2.add(new ni(r2, { dir: `col`, align: `stretch`, grow: 1, gap: a2 ? 4 : 10 }, { tint: Qr(i2.sel ?? i2.pets[0]), clouds: [a2 ? `tr` : `bl`], cloudW: Q(r2, 180, 70, 60), cloudY: Q(r2, 72, 62, 0), edge: () => [s2[3], e2.w.body.offsetOf(c2), s2[1], s2[2]], fill: () => e2.w.roomBelow(c2) }));
    Y(c2, () => {
      let e3 = i2.sel ?? i2.pets[0];
      e3 && c2.setTint(Qr(e3));
    }, (t3) => e2.w.crash(t3));
    let l2 = (t3, n3) => J(t3, () => i2.sel?.uid ?? ``, () => {
      zt(), n3.stage?.clear(), n3.foot?.clear(), i2.sel && pa(e2, t3, i2.sel.uid, n3), e2.w.body.keyed(i2.sel?.uid);
    }, (t4) => e2.w.crash(t4));
    if (a2) {
      Sa(e2, c2.add(new U(r2, { dir: `col`, align: `stretch`, shrink: 0, pad: [Q(r2, 0, 4), 0, 0, 0] }))), l2(c2.add(new U(r2, { dir: `col`, align: `stretch`, grow: 1 })), { foot: n2 });
      return;
    }
    let u2 = o2 ? 0 : Math.max(0, s2[3] - Q(r2, 5)), d2 = o2 ? 0 : Math.max(0, s2[1] - Q(r2, 8)), f2 = o2 ? 10 : Q(r2, 4), p2 = 2 * Q(r2, 62, 52, 44) + Q(r2, 4, 3.6, 6) + 4, m2 = c2.add(new U(r2, { dir: `row`, align: `stretch`, grow: 1, gap: f2, pad: [0, -d2, 0, -u2] })), h2 = (e3) => e3.add(new V(r2, { w: 1.5, shrink: 0 }, `so-vline2`, { r: 0, fill: `#e9e8e0` }));
    Sa(e2, m2.add(new U(r2, { dir: `col`, align: `center`, shrink: 0, w: p2, pad: [Q(r2, 16, 0, 4), 0, 0, 0] }))), h2(m2);
    let g2 = m2.add(new U(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0, gap: Q(r2, 6, 0, 4) })), _2 = o2 ? 10 : Q(r2, 8), v2 = g2.add(new U(r2, { dir: `row`, align: `stretch`, grow: 1, gap: _2 })), y2 = v2.add(new U(r2, { dir: `col`, align: `stretch`, shrink: 0, w: Math.round((e2.w.inner() + u2 + d2 - p2 - f2 * 2 - 1.5) * 0.523), pad: [Q(r2, 10, 0, 4), 0, 0, 0] }));
    h2(v2), l2(v2.add(new U(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, w: 0, pad: [Q(r2, 10, 0, 4), 0, 0, o2 ? 0 : Q(r2, 10)] })), { stage: y2, foot: n2 });
  }, (t3) => e2.w.crash(t3));
}
function ba(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v, a2 = ci(), o2 = F.short, s2 = En(), c2 = (e3) => Math.round(ie({ apt: e3, lv: 1 }, 1) * 100), [l2, d2] = Object.entries(ee[0].mods)[0], f2 = [...!i2.canGift && i2.lvl < 9 ? [{ icon: `present`, text: N(`ui.companion.giftEgg`), sub: N(`ui.companion.giftAt`, { realm: R.level(9) }) }] : [], ...(Mn(`thuNoan`)?.src ?? []).slice(0, 2).map((e3) => ({ icon: e3.icon, text: e3.text, go: kn(`thuNoan`, _a)(e3.icon) })), { icon: `paw-heart`, text: N(`ui.companion.summon`), go: () => {
    rt.kdTab = `thu`, nt(`kyDuyen`);
  } }], p2 = { art: kr(), fy: 0.6, icon: `egg-clutch`, kicker: ``, name: ``, sub: ``, fade: a2 ? `b` : `r`, ...a2 ? { mk: 0.94, my: 0.5 } : {} }, m2 = () => e2.w.body.offsetOf(g2), h2 = a2 ? t2 : t2.add(new U(r2, { dir: `row`, align: `stretch`, gap: o2 ? 12 : Q(r2, 22), grow: 1 })), g2 = h2.add(new xa(r2, a2 ? { h: Q(r2, 260, 110, 120), shrink: 0 } : { w: Math.round((e2.w.inner() - (o2 ? 12 : Q(r2, 22))) * 0.48), shrink: 0 }, p2, () => a2 ? [s2[3], m2(), s2[1], 0] : [s2[3], m2(), 0, s2[2]], a2 ? void 0 : () => e2.w.roomBelow(g2))), _2 = h2.add(new U(r2, { dir: `col`, align: `stretch`, gap: Q(r2, 14, 8, 8), grow: 1, shrink: 1, ...a2 ? { pad: [Q(r2, 18, 8, 6), Q(r2, 8, 6), Q(r2, 6, 4), Q(r2, 8, 6)] } : { w: 0, pad: [Q(r2, 22, 0, 6), 0, Q(r2, 12, 0, 6), 0] } })), v2 = _2.add(new U(r2, { dir: `row`, align: `center`, gap: Q(r2, 14, 0, 10) }));
  a2 || v2.add(new un(r2, { shrink: 0 }, { size: Q(r2, 90, 0, 64), icon: `egg-clutch`, glyph: true, ring: `silver` }));
  let y2 = v2.add(new U(r2, { dir: `col`, align: `stretch`, gap: Q(r2, 2, 1), grow: 1, shrink: 1, w: 0 }));
  y2.add(new H(r2, {}, { px: Z(r2, 15, 9.4, r2.fs(`xs`)), weight: 800, color: G.sub }, N(`ui.tc.lock.kicker`))), y2.add(new H(r2, {}, { px: Z(r2, 25.5, 17, r2.fs(`xl`)), weight: 900, color: G.title }, N(`ui.companion.tab.pet`))), y2.add(new Dn(r2, {}, { px: Z(r2, 14, 11, r2.fs(`sm`)), weight: 600, color: G.body }, N(`ui.companion.petNote`), 1.35));
  let b2 = (e3) => {
    let t3 = _2.add(new U(r2, { dir: `row`, align: `center`, gap: Q(r2, 10, 0, 6), pad: [Q(r2, 4, 2), 0, 0, 0] }));
    a2 || t3.add(an(r2, Q(r2, 13, 0, 10))), t3.add(new H(r2, { shrink: 1 }, { px: Z(r2, 19.5, 13, r2.fs(`md`)), weight: 800, color: a2 ? `#4f5f80` : `#1f4a8a` }, e3));
  };
  b2(N(`ui.companion.empty.gain`));
  let x2 = [[N(`ui.companion.empty.hit`, { sec: ce / 1e3 }), N(`ui.companion.empty.hitV`, { lo: c2(1), hi: c2(u.length - 1) }), `claw-slashes`], [N(`ui.companion.empty.book`, { n: ee[0].n, stat: dt(l2) }), ht(l2, d2), An(l2)]], S2 = _2.add(new U(r2, { dir: `col`, align: `stretch`, gap: Q(r2, 8, 4), pad: [0, 0, 0, Q(r2, 14, 4, 6)] }));
  for (let [e3, t3, n3] of x2) {
    let i3 = S2.add(new U(r2, { dir: `row`, align: `center`, gap: Q(r2, 12, 8, 8) }));
    a2 && n3 ? i3.add(new On(r2, n3, Q(r2, 24, 18, 18))) : i3.add(new V(r2, { w: Q(r2, 9, 0, 7), h: Q(r2, 9, 0, 7), shrink: 0 }, `pe-dot`, { r: W.pill, fill: `#8a96ad` })), i3.add(new Dn(r2, { grow: 1, shrink: 1, w: 0 }, { px: Z(r2, 15.75, 13, r2.fs(`sm`)), weight: a2 ? 800 : 600, color: G.title }, e3, 1.25)), i3.add(new H(r2, { shrink: 0 }, { px: Z(r2, 15.75, 12.3, r2.fs(`sm`)), weight: 800, color: G.up }, t3));
  }
  b2(N(`ui.companion.empty.ways`));
  let C2 = _2.add(new U(r2, { dir: `col`, align: `stretch`, gap: Q(r2, 4, 0) }));
  for (let e3 of f2) {
    let t3 = C2.add(new vn(r2, { minH: 0, pad: [Q(r2, 8, 3, 4), 0] }, { icon: e3.icon, iconSize: Q(r2, 43, 25, 28), title: e3.text, sub: e3.sub, wrap: true, chevron: !!e3.go }, e3.go));
    o2 || (t3.ti.style({ px: Z(r2, 18, 12.3), weight: 800 }), t3.sb?.style({ px: Z(r2, 13, 10) }));
  }
  let w2 = o2 ? {} : { dims: { h: Q(r2, 37, 27), minW: Q(r2, 146, 108), pad: [0, Q(r2, 16, 10)] }, px: Z(r2, 18, 11.5), iconSize: Q(r2, 28, 20) }, T2 = (a2 ? n2 : g2.add(new U(r2, { abs: { x: Q(r2, 0, 0, 0), b: Q(r2, 6, 0, 4) }, dir: `row` }))).add(new q(r2, {}, { size: F.ctl, variant: `line`, icon: `book-aura`, text: N(`ui.companion.god.title`), ...w2 }, () => _i(e2, T2)));
  o2 || gi(T2, Q(r2, 37, 27));
  let E2 = a2 ? (n2.add(new U(r2, { grow: 1 })), n2) : _2.add(new U(r2, { dir: `row`, justify: `end`, grow: 1, align: `end` }));
  i2.canGift ? E2.add(new q(r2, {}, { size: `lg`, variant: `gold`, icon: `present`, text: N(`ui.companion.giftEgg`) }, () => z(`petGift`, {}))) : i2.eggs && E2.add(new q(r2, {}, { size: `lg`, variant: `gold`, icon: `sparkles`, text: N(`ui.companion.hatchN`, { n: i2.eggs }) }, va));
}
var xa = class extends U {
  sc;
  edge;
  fill;
  constructor(e2, t2, n2, r2, i2) {
    super(e2, t2), this.edge = r2, this.fill = i2, this.sc = this.add(new yi(e2, {}, n2)), this.sc.lay.abs = { x: 0, y: 0 };
  }
  measure() {
    super.measure(), this.fill && (this.mh = Math.max(this.mh, this.fill()));
  }
  arrange(e2, t2, n2, r2) {
    let [i2, a2, o2, s2] = this.edge();
    this.sc.lay.abs = { x: -i2, y: -a2 }, this.sc.lay.w = n2 + i2 + o2, this.sc.lay.h = r2 + a2 + s2, this.sc.measure(), super.arrange(e2, t2, n2, r2);
  }
};
function Sa(e2, t2) {
  let n2 = e2.w.root, r2 = e2.v, i2 = F.short, a2 = ci(), o2 = (t3) => e2.w.crash(t3), s2 = Q(n2, 62, 52, 44), c2 = i2 ? void 0 : 1, l2 = Q(n2, 4, 3.6, 6), u2 = 2 * s2 + l2 + 4, d2 = t2.add(new U(n2, a2 ? { dir: `row`, align: `center`, gap: Q(n2, 8, 4, 6) } : { dir: `col`, align: `center`, gap: Q(n2, 12, 0, 8) })), f2 = a2 ? d2.add(new Gt(n2, { w: 0, grow: 1, shrink: 1 }, { axis: `x`, bar: false, content: { dir: `row`, align: `center`, gap: l2, pad: 2 } })) : null, p2 = f2 ? f2.content : d2.add(new Pn(n2, { w: u2 }, { width: () => u2, gap: l2, rowGap: Q(n2, 13, 4, l2) })), h2 = Q(n2, 34, 28, 28), g2 = d2.add(new q(n2, { shrink: 0, w: h2, h: h2 }, { size: F.row, variant: `soft`, round: true, text: `⋯`, px: Z(n2, 17, 13) }, () => Kr(e2.w.scene, K(g2), Ca(e2, g2), 220))), _2 = Z(n2, 13.5, 10.8, n2.fs(`xs`)), v2 = t2.add(new U(n2, { dir: `row`, justify: `center`, pad: [Q(n2, 12, 4, 4), 0, 0, 0] })).add(new H(n2, { shrink: 1 }, { px: _2, weight: 700, color: a2 ? G.body : G.sub, ...a2 ? {} : { wrap: u2 + 8, align: `center`, maxLines: 3 } }, ``));
  Y(v2, () => {
    v2.text = `${N(`ui.companion.petCount`, { n: r2.pets.length, max: ye(L) })}${r2.eggs ? ` · ${N(`ui.companion.eggCount`, { n: r2.eggs })}` : ``}`;
  }, o2), typeof location < `u` && new URLSearchParams(location.search).get(`petpop`) === `dex` && setTimeout(() => {
    d2.c.active && Ta(e2, d2);
  }, 300);
  let y2 = /* @__PURE__ */ new Map(), b2 = ``;
  Y(p2, () => {
    let t3 = ye(L), a3 = A(L), o3 = [], l3 = /* @__PURE__ */ new Set(), u3 = (e3, t4) => {
      l3.add(e3);
      let r3 = y2.get(e3);
      if (!r3) {
        let a4 = p2.add(new Ht(n2, {}, s2, false, `plain`, c2));
        i2 || a4.slotFont(Z(n2, 16, 15)), r3 = { slot: a4, art: t4?.(a4) || void 0 }, y2.set(e3, r3);
      }
      return o3.push(r3.slot), r3;
    };
    for (let e3 of r2.pets) {
      let t4 = u3(`pet:${e3.uid}`, (t5) => (t5.onTap(() => {
        r2.ui.pick = e3.uid;
      }, () => {
        let n4 = r2.pets.find((t6) => t6.uid === e3.uid);
        if (!n4) return;
        let i3 = `${Er(n4.sp)} · ${N(`ui.companion.petLevel`, { n: n4.lv })}${n4.uid === r2.outUid ? ` · ${N(`ui.companion.serving`)}` : r2.guards.includes(n4.uid) ? ` · ${N(`ui.companion.guardTag`)}` : ``}${n4.lock ? ` · ${N(`ui.companion.lockedTag`)}` : ``}`;
        wa(t5, R.petName(n4), i3);
      }), Wr(t5, Re(bt(e3)), 0.86, [[2, 2, Dt(0.25)]]))), n3 = t4.slot;
      n3.plate = Rn(e3.apt - 1), n3.selected = r2.sel?.uid === e3.uid, n3.glow = !!m[e3.sp]?.tier, n3.corner = e3.star ? `★${e3.star}` : ``, n3.count = String(e3.lv), n3.mark = e3.uid === r2.outUid ? `footprint` : r2.guards.includes(e3.uid) ? `shield` : e3.lock ? `padlock` : ``, t4.art?.src(Re(bt(e3))), n3.seal = tr[m[e3.sp]?.role ?? `cong`];
    }
    let d3 = Math.max(0, t3 - r2.pets.length);
    for (let e3 = 0; e3 < Math.min(1, d3); e3++) {
      let t4 = u3(`empty:${e3}`, (t5) => {
        e3 === 0 && (t5.onTap(() => r2.eggs ? va() : _a()), t5.add(new H(n2, { abs: { r: Q(n2, 5, 3), b: Q(n2, 0, -1) } }, { px: Z(n2, 28, 22, n2.fs(`lg`)), weight: 900, color: G.sub }, `+`)));
      }).slot;
      e3 === 0 ? t4.ghost = `egg-clutch` : t4.dim = true;
    }
    if (a3 !== void 0) {
      let t4 = u3(`buy`, (t5) => {
        t5.onTap(() => ka(e2, t5), () => wa(t5, N(`ui.companion.slotBuy`), N(`ui.companion.slotBuyTip`, { cost: P(A(L) ?? 0) })));
      }).slot;
      t4.ghost = `padlock`;
    }
    for (let [e3, t4] of y2) l3.has(e3) || (p2.remove(t4.slot), y2.delete(e3));
    let h3 = o3.some((e3, t4) => p2.kids[t4] !== e3);
    h3 && (p2.kids.splice(0, p2.kids.length, ...o3), n2.dirty());
    let g3 = r2.sel?.uid ?? ``;
    if (g3 !== b2 || h3) {
      b2 = g3;
      let e3 = y2.get(`pet:${g3}`)?.slot;
      f2 && n2.scene.events.once(`postupdate`, () => {
        f2.c.active && e3?.c.active && f2.reveal(e3);
      });
    }
  }, o2);
}
function Ca(e2, t2) {
  let n2 = e2.v.pets.filter((e3) => !pe(L.pets, e3, `donor`)), r2 = [{ icon: `paw-heart`, label: N(`ui.companion.summon`), onTap: () => {
    rt.kdTab = `thu`, nt(`kyDuyen`);
  } }, { icon: `open-book`, label: N(`ui.companion.bookSeal`), onTap: () => Ta(e2, t2) }];
  return n2.length > 1 && r2.push({ icon: `trash-can`, label: N(`ui.companion.quickRelease`), onTap: () => Aa(e2, t2, n2) }), r2;
}
var wa = (e2, t2, n2) => Rt(e2.scene, K(e2), t2, n2.split(` · `).join(`
`));
function Ta(e2, t2) {
  let n2 = e2.v, r2 = e2.w.scene, i2 = F.narrow, a2 = F.short, o2 = i2 && !a2, s2 = n2.sel?.sp ?? d.find((e3) => n2.book.has(e3.id))?.id ?? d[0].id;
  Cn(r2, K(t2), { title: N(`ui.companion.bookSeal`), icon: `open-book`, width: 890, pad: [0, 0, 8, 0], maxH: o2 ? r2.scale.height / Ct() * 0.9 : void 0 }, (e3, t3, r3, c2) => {
    let l2 = (e4, t4) => Q(r3, e4, t4), u2 = a2 ? 14 : l2(25, 14), f2 = c2 - 2 * u2 - (i2 ? 10 : 0), p2 = n2.book.size, m2 = ee;
    e3.lay.gap = 0;
    let h2 = e3.add(new U(r3, { dir: `row`, align: `center`, justify: i2 ? `center` : `start`, gap: l2(10, 6), pad: [l2(12, 8), u2, 0, u2] })), g2 = h2.add(Yn(r3, a2 ? {} : i2 ? { gap: l2(0, 6), pad: [l2(0, 1), l2(0, 3), l2(0, 1), l2(0, 14)] } : { pad: [l2(7, 0), l2(15, 0)] }));
    g2.add(new H(r3, {}, { px: a2 ? yn(r3, 15) : Z(r3, 17, 12), weight: 800, color: G.title }, N(`ui.companion.speciesN`, { n: `${p2}/${d.length}` }))), (i2 ? g2 : h2).add(new gn(r3, o2 ? { minH: 0 } : {}, N(`ui.companion.bookSeal`), [...m2.map((e4) => [`lotus`, `${N(`ui.companion.bookTier`, { n: e4.n })}${He()}${Object.entries(e4.mods).map(([e5, t4]) => pt(e5, t4)).join(Ue())}`]), [`open-book`, N(`ui.companion.bookHint`)]], a2 ? 26 : l2(34, 20)));
    let _2 = Math.round(c2 * (i2 ? 0.845 : 0.77)), v2 = a2 ? 34 : l2(56, 34), y2 = a2 ? 9 : l2(22, 11), b2 = 0.135, x2 = 0.2, S2 = e3.add(new U(r3, { dir: `row`, justify: `center`, pad: [l2(13, 5), 0, 0, 0] })).add(new U(r3, { w: _2, h: v2 + l2(22, 16) })), C2 = S2.add(new Kn(r3, { abs: { x: 0, y: Math.round(v2 / 2 - y2 / 2) }, w: _2 }, y2)), w2 = m2.findIndex((e4) => p2 < e4.n);
    C2.value = w2 < 0 ? 1 : w2 === 0 ? b2 * p2 / m2[0].n : b2 + x2 * (w2 - 1 + (p2 - m2[w2 - 1].n) / (m2[w2].n - m2[w2 - 1].n)), m2.forEach((e4, t4) => {
      let n3 = _2 * (b2 + x2 * t4), o3 = p2 >= e4.n;
      S2.add(new un(r3, { abs: { x: Math.round(n3 - v2 / 2), y: 0 } }, { size: v2, icon: `lotus`, ...o3 ? { done: true } : t4 === w2 ? { sel: true } : { lock: true } }));
      let s3 = new H(r3, {}, { px: a2 ? yn(r3, 11.5) : Z(r3, 16, 12), weight: 800, color: G.title }, i2 ? P(e4.n) : N(`ui.companion.speciesN`, { n: e4.n })), c3 = S2.add(i2 ? s3 : new V(r3, { dir: `row`, align: `center`, justify: `center`, h: l2(22, 0), pad: [0, l2(9, 0)] }, `dex-tier-pill`, { r: W.pill, fill: `#ffffff`, drop: [[1, 3, Dt(0.16)]] }));
      c3 !== s3 && c3.add(s3), c3.measure(), c3.lay.abs = { x: Math.round(n3 - c3.mw / 2), y: v2 - l2(5, 2) };
    });
    let T2 = e3.add(new U(r3, { dir: i2 ? `col` : `row`, align: i2 ? `stretch` : `start`, gap: l2(32, 10), pad: [l2(18, 6), u2, l2(14, 10), u2] })), E2 = a2 ? 3 : 4, D2 = a2 ? 8 : l2(7, 10), te2 = a2 ? 8 : l2(4, 5), O2 = a2 ? Math.floor((f2 - D2 * (E2 - 1)) / E2) : i2 ? Math.min(l2(0, 69), Math.floor((f2 - D2 * (E2 - 1)) / E2)) : l2(86, 0), k2 = i2 && !a2 ? Math.round(O2 * 52 / 69) : O2, A2 = E2 * O2 + (E2 - 1) * D2, ne2 = (i2 ? T2.add(new U(r3, { dir: `row`, justify: `center` })) : T2).add(new bn(r3, { w: A2, shrink: 0 }, { cols: E2, gap: D2, rowGap: te2, stretch: false, width: () => A2 })), re2 = T2.add(new U(r3, { dir: `col`, align: `stretch`, gap: l2(4, 4), grow: 1, shrink: 1, ...i2 ? {} : { w: 0 } })), j2 = /* @__PURE__ */ new Map(), ie2 = () => {
      for (let [e4, t4] of j2) t4.setSkin(...Wn(e4 === s2));
      re2.clear(), Da(r3, re2, s2, n2.book.has(s2), i2 ? f2 : f2 - A2 - l2(32, 0)), r3.dirty();
    };
    for (let e4 of d) {
      let t4 = n2.book.has(e4.id), o3 = ne2.add(new U(r3, { w: O2, h: k2 })), c3 = o3.add(new V(r3, { abs: { x: 0, y: 0 }, w: O2, h: k2 }, ...Wn(e4.id === s2)));
      j2.set(e4.id, c3);
      let l3 = Math.round(k2 * (i2 && !a2 ? 0.68 : 0.7)), u3 = o3.add(new Ln(r3, { abs: { x: Math.round((O2 - l3) / 2), y: Math.round(k2 * 0.04) }, w: l3, h: l3 }, Re(vt(e4.id)), t4 ? { shadows: [[2, 2, Dt(0.25)]] } : { filter: `brightness(0)` }));
      t4 || u3.c.setAlpha(0.34);
      let d2 = o3.add(new Mt(r3, Math.round(k2 * (i2 && !a2 ? 0.3 : 0.24)), tr[e4.role]));
      d2.lay.abs = { x: Math.round(O2 * 0.06), y: Math.round(k2 * (i2 && !a2 ? 0.42 : 0.5)) };
      let f3 = o3.add(new Pt(r3, { maxW: O2 - 6 }, { px: a2 ? yn(r3, 11) : Z(r3, 15, 10), weight: 800, color: t4 ? G.title : G.off }, 1.2, 1, t4 ? R.companion(e4.id) : `???`));
      Ft(f3, f3.fontPx, O2 - 6, 0.75), f3.measure(), f3.lay.abs = { x: Math.round((O2 - Math.min(f3.mw, O2 - 6)) / 2), b: Math.round(k2 * 0.04) }, o3.onTap(() => {
        s2 = e4.id, ie2();
      });
    }
    ie2();
  });
}
function Ea(e2, t2, n2, i2) {
  let a2 = ti(Or(r[t2]?.color)).lo, o2 = new V(e2, { dir: `row`, align: `center`, gap: i2.gap, pad: i2.pad, h: i2.h, shrink: 0 }, `dex-el-${a2}`, { ..._n, fill: [[0, Et(a2, 45, `#ffffff`)], [1, a2]] });
  return o2.add(new Mt(e2, i2.icon, Bn[t2])), o2.add(new H(e2, {}, { px: i2.px, weight: 700, color: G.title }, n2)), o2;
}
function Da(e2, t2, n2, r2, i2) {
  let a2 = m[n2], o2 = L.root?.elements?.[0], s2 = F.narrow, c2 = F.short, l2 = s2 && !c2, u2 = r2 ? Qr({ sp: n2, apt: 1 }) : ti(B.navy300), d2 = (t3, n3) => Q(e2, t3, n3), f2 = (t3, n3, r3) => c2 ? yn(e2, r3) : l2 ? Math.max(Z(e2, t3, n3), e2.fs(`xs`)) : Z(e2, t3, n3), p2 = { px: f2(17, 10, 12.5), icon: c2 ? 18 : d2(24, 15), h: c2 ? 26 : d2(31.5, 19), pad: [0, d2(14, 9), 0, d2(8, 5)], gap: d2(6, 4) }, h2 = (n3, r3 = t2) => r3.add(new U(e2, { dir: `row`, pad: [d2(2, 2), 0, 0, 0], shrink: 0 })).add(ai(e2, s2 ? n3 : `◆ ${n3}`, u2, { px: f2(16, 11, 12), h: c2 ? 22 : d2(26, 18) })), g2 = t2.add(new U(e2, { dir: `row`, align: l2 ? `center` : `start`, gap: d2(11, 8) })), _2 = c2 ? 90 : d2(151, 89);
  g2.add(new ei(e2, _2, u2, Math.round(_2 * 0.08))).body.add(new Ln(e2, { w: Math.round(_2 * 0.86), h: Math.round(_2 * 0.86) }, Re(vt(n2)), r2 ? { shadows: [[3, 4, Dt(0.22)]], pos: [0.5, 1] } : { filter: `grayscale(1) brightness(0.6)`, pos: [0.5, 1] })).c.setAlpha(r2 ? 1 : 0.6);
  let v2 = g2.add(new U(e2, { dir: `col`, align: `stretch`, gap: d2(8, 4), grow: 1, shrink: 1, w: 0, pad: [l2 || c2 ? 0 : d2(4, 0), 0, 0, 0] }));
  v2.add(new Pt(e2, {}, { px: f2(33, 18.5, 23), weight: 900, color: u2.ink }, 1.15, 1, R.companion(n2)));
  let y2 = v2.add(new Nn(e2, { w: i2 - _2 - d2(11, 8) }, d2(10, 8), d2(8, 6)));
  if (y2.add(Ea(e2, a2.element, N(`ui.companion.dexEl`, { el: R.element(a2.element) }), p2)), y2.add(Tn(e2, tr[a2.role], N(`ui.companion.role.${a2.role}`), {}, `md`, p2)), r2) {
    let t3 = new V(e2, { dir: `row`, align: `center`, gap: d2(12, 4), h: p2.h, pad: [0, d2(24, 9), 0, d2(6, 4)], shrink: 0 }, `dex-owned`, { r: W.pill, fill: [[0, B.jade500], [1, B.jade600]], drop: [[1, 2, Dt(0.18)]] }), n3 = Math.round(p2.h * 0.68);
    t3.add(new V(e2, { w: n3, h: n3, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `dex-owned-ck`, { r: W.pill, fill: `#ffffff` })).add(new Mt(e2, Math.round(n3 * 0.7), `check-mark`, B.jade600)), t3.add(new H(e2, {}, { px: p2.px, weight: 800, color: `#ffffff` }, N(`ui.companion.dexOwned`))), (s2 ? y2 : v2.add(new U(e2, { dir: `row` }))).add(t3);
  } else (s2 ? y2 : v2).add(X(e2, N(`ui.companion.dexNone`), { fs: `sm`, c: G.sub }));
  let b2 = (t3, n3, r3 = B.ink900, i3 = f2(17, 10, 12), a3 = 600) => t3.add(X(e2, n3, { c: r3, wrap: true })).style({ px: i3, weight: a3 });
  b2(l2 ? v2 : t2, N(`ui.companion.roleTip.${a2.role}`), B.navy800);
  let x2 = (n3, r3, i3, a3) => {
    let o3 = t2.add(new U(e2, { dir: `row`, align: l2 ? `center` : `start`, gap: d2(18, 10), pad: [0, 0, 0, d2(13, 8)] })), s3 = o3.add(new Ht(e2, {}, c2 ? 44 : d2(58, 34)));
    s3.setIcon(n3), s3.tint = r3;
    let u3 = o3.add(new U(e2, { dir: `col`, align: `stretch`, gap: 0, grow: 1, shrink: 1, w: 0 }));
    u3.add(X(e2, i3, { w: `b` })).style({ px: f2(21, 12, 14.5), weight: 800 }), u3.add(X(e2, a3, { c: G.body, wrap: true })).style({ px: f2(16, 10, 11.5), weight: 500 }), l2 && (o3.add(new H(e2, { shrink: 0 }, { px: e2.fs(`lg`), weight: 800, color: G.sub }, `›`)), o3.onTap(() => Rt(t2.scene, K(o3), i3, [a3, ...mt(a3)].join(`
`))));
  };
  if (h2(N(`ui.companion.innate`)), x2(`thien-phu`, B.jade500, R.petInnate(n2), R.petInnateDesc(n2)), a2.ult && x2(`sparkles`, B.gold500, R.petUlt(n2), R.petUltDesc(n2)), !l2) for (let e3 of mt(`${R.petInnateDesc(n2)} ${a2.ult ? R.petUltDesc(n2) : ``}`)) b2(t2, e3, B.ink500, f2(15, 10, 11), 500);
  let S2 = s2 ? t2 : t2.add(new U(e2, { dir: `row`, align: `center`, gap: d2(12, 0) }));
  h2(N(`ui.companion.dexFitHead`), S2);
  let C2 = cr(a2.element), w2 = (s2 ? S2.add(new U(e2, { dir: `row`, pad: [0, 0, 0, d2(0, 12)] })) : S2).add(new Nn(e2, s2 ? { w: i2 - d2(0, 12) } : { grow: 1, shrink: 1, w: 0 }, d2(10, 10), d2(6, 6), `start`));
  C2.forEach((t3, n3) => w2.add(Ea(e2, t3, `${R.element(t3)} +${Math.round((n3 ? D.sinh : D.same) * 100)}%`, p2)));
  let T2 = o2 ? ne({ uid: ``, sp: n2, apt: 1, lv: 1, exp: 0 }, L.root) : null, ee2 = T2 && o2 ? N(T2 === `same` ? `ui.companion.resSame` : `ui.companion.resSinh`, { el: R.element(a2.element), own: R.element(o2), pct: Math.round(D[T2] * 100) }) : ``;
  w2.onTap(() => Rt(t2.scene, K(w2), N(`ui.companion.dexFitHead`), [ee2, N(`ui.companion.dexFit`, { a: R.element(C2[0]), b: R.element(C2[1]), same: Math.round(D.same * 100), sinh: Math.round(D.sinh * 100), skill: Math.round(D.skill * 100) })].filter(Boolean).join(`
`))), h2(N(`ui.itemInfo.from`));
  let E2 = t2.add(new U(e2, { dir: `row`, align: `center`, gap: d2(16, 8), pad: [0, 0, 0, d2(8, 8)] }));
  l2 && E2.add(an(e2, d2(0, 9))), E2.add(X(e2, a2.tier ? N(`ui.companion.dexGacha`) : N(`ui.companion.eggWhere`), { c: G.body, wrap: true, lay: { grow: 1, shrink: 1, w: 0 } })).style({ px: f2(16, 10, 11.5), weight: 500 });
  let te2 = a2.tier ? () => {
    zt(), rt.kdTab = `thu`, nt(`kyDuyen`);
  } : () => {
    zt(), _a();
  };
  E2.add(new q(e2, { shrink: 0 }, { size: F.ctl, variant: `line`, ...s2 ? { icon: a2.tier ? `paw-heart` : `treasure-pavilion` } : {}, text: a2.tier ? N(`ui.companion.summon`) : N(`ui.win.treasure`), ...c2 ? {} : { dims: { h: d2(36, 26), pad: [0, d2(16, 9)], gap: d2(6, 4) }, px: f2(16, 10, 12) } }, te2));
}
var Oa = new st();
function ka(e2, t2) {
  let n2 = L.pets?.extra ?? 0, r2 = A(L), i2 = ye(L), a2 = rt.wallet.ngoc;
  r2 === void 0 || Oa.on || (z(`walletGet`, {}), Ir(e2.w.scene, K(t2), { title: N(`ui.companion.slotBuy`), icon: `padlock`, label: N(`ui.companion.slotBuy`), price: { amount: r2, glyph: Un.ngoc, label: N(`ui.money.ngoc`), have: a2 }, blocked: a2 < r2, why: N(`ui.companion.slotNeed`, { cost: P(r2), have: P(a2) }) }, (e3, t3) => {
    e3.add(X(t3, N(`ui.companion.slotBuyBody`, { cap: i2, next: i2 + 1, max: 20 }), { fs: `xs`, c: G.body, wrap: true }));
  }, () => {
    Oa.run(() => z(`petSlotBuy`, { at: n2 }), { until: () => (L.pets?.extra ?? 0) > n2 }), zt();
  }));
}
function Aa(e2, t2, n2) {
  let r2 = Qn(n2), i2 = () => n2.filter((e3) => r2.includes(e3.uid)), a2 = F.narrow, o2 = F.short, c2 = Ir(e2.w.scene, K(t2), { title: N(`ui.companion.quickRelease`), icon: `trash-can`, medal: true, danger: true, width: o2 ? 360 : 590, label: N(`ui.companion.releaseN`, { n: r2.length }), blocked: !r2.length, why: N(`ui.companion.releasePickNone`) }, (e3, t3, l2) => {
    e3.lay.gap = a2 ? 8 : 12;
    let u2 = () => {
      e3.clear();
      let d2 = i2().reduce((e4, t4) => e4 + oe(t4), 0), f2 = i2().reduce((e4, t4) => e4 + te(t4), 0), p2 = e3.add(new Nn(t3, { w: l2 }, 8, 6));
      p2.add(new U(t3, { dir: `row`, align: `center`, gap: 6, pad: [0, 6, 0, 0] })).add(new gn(t3, {}, N(`ui.companion.quickRelease`), [[`trash-can`, N(`ui.companion.quickReleaseNote`, { n: d2, item: R.item(`duongThuDan`), m: f2, item2: R.item(`boiLinhDan`) })]], a2 ? 24 : 26));
      for (let [e4, n3] of [[`duongThuDan`, d2], [`boiLinhDan`, f2]]) {
        let r3 = p2.add(new V(t3, { dir: `row`, align: `center`, gap: 8, pad: a2 ? [3, 10, 3, 4] : [4, 14, 4, 6] }, `mau-chip`, _n));
        r3.add(new On(t3, s[e4]?.icon ?? e4, a2 ? 30 : 40));
        let i3 = r3.add(new U(t3, { dir: `col`, align: `start` }));
        i3.add(new H(t3, {}, { px: yn(t3, F.short ? 11 : 15), weight: 700, color: G.body }, R.item(e4))), i3.add(new H(t3, {}, { px: yn(t3, F.short ? 13 : 19), weight: 900, color: G.value }, `×${P(n3)}`));
      }
      let m2 = a2 ? 8 : 12, h2 = Math.floor(Math.min(o2 ? 72 : 112, (l2 - m2 * 3) / 4)), g2 = e3.add(new Pn(t3, { w: l2 }, { gap: m2, rowGap: 8, size: `fit`, align: `start` }));
      for (let e4 of n2) g2.add(new ea(t3, {}, { pet: e4, size: h2, on: r2.includes(e4.uid), check: r2.includes(e4.uid), pill: `under`, namePx: yn(t3, F.short ? 11.5 : 17) }, () => {
        r2 = r2.includes(e4.uid) ? r2.filter((t4) => t4 !== e4.uid) : [...r2, e4.uid], c2.set({ label: N(`ui.companion.releaseN`, { n: r2.length }), blocked: !r2.length }), u2();
      }));
    };
    u2();
  }, () => {
    z(`petRelease`, { uids: r2 }), zt();
  });
}
var $ = `pet`, ja = () => v(L, $), Ma = (e2, t2, n2) => xn(F.narrow ? n2 : t2, e2);
function Na(e2, t2, n2) {
  let r2 = e2.w.root, i2 = e2.v;
  J(t2, () => JSON.stringify([!!L.pets, (i2.outPet ?? i2.pets[0])?.uid ?? ``]), () => {
    if (n2.clear(), !L.pets) {
      t2.add(new tn(r2, {}, { glyph: `boi-linh`, title: N(`ui.companion.noPet`), hint: N(`ui.nurture.petLocked`) }));
      return;
    }
    let a2 = i2.outPet ?? i2.pets[0];
    if (!a2) {
      Sr(e2.w, t2, n2, $, true);
      return;
    }
    let o2 = ci() || F.dev === `tablet` && e2.w.inner() < 700, s2 = Qr(a2), c2 = En(), l2 = t2.add(new ni(r2, { dir: o2 ? `col` : `row`, align: `stretch`, grow: 1, gap: o2 ? Q(r2, 0, 6) : Q(r2, 18, 0, 12) }, { tint: s2, clouds: [o2 ? `tl` : `tr`], cloudW: Q(r2, 150, 70, 60), edge: () => [c2[3], e2.w.body.offsetOf(l2), c2[1], c2[2]], fill: () => e2.w.roomBelow(l2) })), u2 = l2.add(new U(r2, o2 ? { dir: `col`, align: `stretch`, shrink: 0, gap: Q(r2, 6, 0) } : { dir: `col`, align: `stretch`, w: Math.round(e2.w.inner() * 0.5), shrink: 0, gap: Q(r2, 4, 0, 4), pad: [0, 0, 0, 0] })), d2 = l2.add(new U(r2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, gap: Q(r2, 14, 10, 6), ...o2 ? {} : { w: 0 }, pad: o2 ? [0, Q(r2, 0, 4), 0, Q(r2, 0, 4)] : [Q(r2, 80, 0, 8), 0, Q(r2, 30, 0, 4), 0] }));
    Pa(e2, u2, o2, s2), Fa(e2, d2, o2, s2), Ia(e2, n2), e2.w.syncFoot();
  }, (t3) => e2.w.crash(t3));
}
function Pa(e2, t2, n2, r2) {
  let i2 = e2.w.root, a2 = e2.v, o2 = ir($), c2 = s[g[$].item]?.icon ?? o2, l2 = F.short, d2 = (t3) => e2.w.crash(t3), f2 = (e3, t3, n3 = {}) => {
    let r3 = new Xt(i2, { w: e3, h: e3, shrink: 0, ...n3 }, N(`ui.nurture.${$}`), [[o2, N(`ui.nurture.${$}Note`)], [c2, N(`ui.nurture.${$}Src`)]]);
    for (let e4 of r3.kids[0]?.kids ?? []) e4 instanceof H && e4.style({ px: t3 });
    return r3;
  }, p2 = t2.add(new U(i2, { dir: `col`, align: `stretch` }));
  ri(i2, p2, N(`ui.nurture.${$}`), r2, Z(i2, 38, 24, i2.fs(`x2`)), { orn: `bell`, knot: Q(i2, 68, 50, 30), lead: new Ln(i2, { w: Q(i2, 62, 40, 30), h: Q(i2, 62, 40, 30), shrink: 0 }, Re(`icon/lotus`)) }), n2 && p2.add(f2(Q(i2, 29, 29), Z(i2, 16, 14), { abs: { r: Q(i2, 0, 2), y: Q(i2, 0, 6) } }));
  let m2 = !n2 && !l2, h2 = pi(), _2 = Q(i2, n2 ? 300 : 334, h2 ? 174 : 250, 170), v2 = Q(i2, n2 ? 46 : 12, h2 ? 26 : 38, 6), b2 = Q(i2, n2 ? 16 : 12, 13, 6), x2 = Q(i2, 79, 62), S2 = Q(i2, 4, -10, 4), C2 = Math.round(x2 * 0.36), w2 = m2 ? Q(i2, 19) : C2, T2 = w2 + _2 + C2, ee2 = w2 + _2 / 2, E2 = S2 + _2 / 2, D2 = _2 / 2 + v2, te2 = _2 / 2 + b2, O2 = Math.max(S2 + _2, E2 + te2) + Q(i2, 12, 14, 8), k2 = m2 ? [150, 45, 9] : n2 ? [155, 46, h2 ? 25 : 16] : [172, 28, 16], A2 = t2.add(new U(i2, { dir: `row`, justify: m2 ? `start` : `center` })).add(new U(i2, { w: m2 ? w2 + _2 : T2, h: O2, shrink: 0 })), ne2 = A2.add(new ei(i2, _2, r2, Math.round(_2 * (n2 ? 0.27 : 0.1))));
  ne2.lay.abs = { x: w2, y: S2 };
  let re2 = A2.add(new Ra(i2, { abs: { x: 0, y: 0 }, w: T2, h: O2 }, ee2, E2, D2, l2 ? 1 : Q(i2, 1.3, 1.3), k2, te2)), j2 = A2.add(new U(i2, { abs: { x: 0, y: 0 } })), ie2 = A2.add(new ii(i2, { abs: { x: m2 ? w2 - Q(i2, 7) : n2 ? -Q(i2, 0, h2 ? 52 : 28) : 0, y: S2 + Q(i2, -6, 9, 4) }, dir: `row`, align: `center`, gap: Q(i2, 8, h2 ? 3 : 5, 4), h: Q(i2, 52, h2 ? 30 : 50, 30), pad: [0, Q(i2, 22, h2 ? 6 : 16, 8)] }, r2.tag)), ae2 = Z(i2, 26, h2 ? 13.5 : 17.5, i2.fs(`lg`)), oe2 = ie2.add(new H(i2, { shrink: 0 }, { px: ae2, weight: 900, color: G.title }, ``));
  ie2.add(new H(i2, { shrink: 0 }, { px: ae2 * 0.9, weight: 900, color: G.sub }, `→`));
  let se2 = ie2.add(new U(i2, { dir: `row`, align: `center`, shrink: 0 })), ce2 = se2.add(new H(i2, {}, { px: ae2, weight: 900, color: G.up }, ``));
  n2 || A2.add(f2(Q(i2, 41, 38, 26), Z(i2, 18, 14), { abs: { r: m2 || l2 ? 0 : C2, y: S2 } }));
  let M2 = -1;
  Y(A2, () => {
    let e3 = ja(), t3 = y(e3), r3 = gr($, e3);
    oe2.text = N(`ui.nurture.level`, { lv: e3 }), ce2.text = N(`ui.nurture.level`, { lv: e3 + 1 }), M2 >= 0 && e3 > M2 && !ot() && (se2.c.setScale(0.8), i2.scene.tweens.add({ targets: se2.c, scale: 1, duration: 600, ease: `Back.easeOut` })), M2 = e3, re2.set(e3 % 10), j2.clear();
    let a3 = new U(i2, { dir: `col`, align: `center` }), o3 = Z(i2, 18, 12.5, i2.fs(`micro`)), s2 = [`${N(`ui.nurture.stage`, { n: t3 })}${n2 ? ` ·` : ``}`, l2 ? P(r3.goalLv) : N(`ui.nurture.level`, { lv: r3.goalLv })].map((e4) => a3.add(new H(i2, {}, { px: o3, weight: 800, color: B.gold900 }, e4))), c3 = Math.min(...s2.map((e4) => Ft(e4, o3, x2 * 0.84, 0.5)));
    for (let e4 of s2) e4.style({ px: c3 });
    let u2 = n2 ? Q(i2, 58, 46) : x2, [d3, f3] = re2.end();
    n2 ? j2.add(new V(i2, { dir: `col`, align: `center`, justify: `center`, w: x2, h: u2 }, `nur-seal-pill`, { r: W.pill, fill: [[0, B.gold100], [1, B.gold300]], drop: [[2, 0, `rgba(160,110,20,0.35)`]] })).add(a3) : j2.add(new un(i2, {}, { size: x2, face: `gold`, node: a3 })), j2.lay.abs = { x: Math.min(T2 - x2, d3 - x2 * 0.5), y: f3 - u2 * (m2 ? 0.5 : 0.85) };
  }, d2);
  let le2 = n2 && !li(), ue2 = le2 ? A2.add(new U(i2, { abs: { x: w2, y: S2 + Math.round(_2 * 0.74) }, w: _2, dir: `col`, align: `center`, gap: Q(i2, 0, 3) })) : t2.add(new U(i2, { dir: `col`, align: `center`, gap: Q(i2, 8, 0, 4) })), de2 = Q(i2, 262, h2 ? 124 : 178, 120), fe2 = Q(i2, 250, h2 ? 117 : 168, 114);
  J(ne2.body, () => {
    let e3 = a2.outPet ?? a2.pets[0];
    return JSON.stringify([e3?.uid, e3?.apt, e3?.star, e3?.evo, e3?.look, e3?.name, a2.outUid]);
  }, () => {
    let e3 = a2.outPet ?? a2.pets[0];
    if (ue2.clear(), !e3) return;
    ne2.body.add(new Yr(i2, 1.5)).add(new Ln(i2, { w: fe2, h: de2 }, _t(e3, true), { pos: [0.5, 1] }));
    let n3 = Z(i2, 26, 15.5, i2.fs(`md`)), o3 = ue2.add(new H(i2, { shrink: 1 }, { px: n3, weight: 900, color: le2 ? B.navy900 : r2.ink }, R.petName(e3))), s2 = ue2.add(new U(i2, { dir: `row`, align: `center`, gap: Q(i2, 14, 8, 6) })), c3 = Q(i2, 30, 19, 18), l3 = Z(i2, 17, 12, i2.fs(`xs`)), d3 = (e4, t3, n4) => s2.add(new V(i2, { dir: `row`, align: `center`, justify: `center`, shrink: 0, pad: [0, Q(i2, 20, 11, 8)], h: c3 }, `so-nur-pill-${t3}`, { r: W.pill, fill: t3 })).add(new H(i2, {}, { px: l3, weight: 800, color: n4 }, e4));
    a2.outUid === e3.uid && d3(N(`ui.companion.serving`), `#c9f0dc`, B.jade700);
    let f3 = Or(u[e3.apt]?.color);
    le2 ? d3(Ve({ $: `petApt`, id: e3.apt }), Et(f3, 45, `#ffffff`), Et(f3, 28, B.ink900)) : d3(Ve({ $: `petApt`, id: e3.apt }), r2.tag, r2.ink);
    let p3 = () => {
      if (o3.c.active) {
        if (ue2.w <= 0) {
          i2.scene.events.once(`postupdate`, p3);
          return;
        }
        Ft(o3, n3, (le2 ? _2 * 0.8 : t2.w) - 8, 0.6);
      }
    };
    i2.scene.events.once(`postupdate`, p3);
  }, d2);
}
function Fa(e2, t2, n2, r2) {
  let i2 = e2.w.root, a2 = rr($), o2 = (e3) => ai(i2, e3, r2, { px: Z(i2, 19, 14.5, i2.fs(`sm`)), h: Q(i2, 34, 24, 22), ruleCloud: n2 }), c2 = t2.add(new U(i2, { dir: `col`, align: `stretch` })), l2 = t2.add(new U(i2, { dir: `col`, align: `stretch`, pad: [0, Q(i2, 4.5, 2, 0), 0, Q(i2, 6, 8, 4)] })), u2 = t2.add(new U(i2, { dir: `col`, align: `stretch`, gap: Q(i2, 12, 8, 4), pad: [Q(i2, 22, 6, 4), 0, 0, 0] }));
  Y(t2, () => {
    let t3 = ja(), r3 = y(t3), d2 = gr($, t3);
    c2.clear(), c2.add(o2(N(`ui.companion.secNext`, { n: t3 + 1 })));
    let f2 = h($, t3), p2 = h($, t3 + 1), m2 = Z(i2, 19.5, 14, i2.fs(`sm`)), _2 = Q(i2, 31.5, 22.6, 22);
    l2.clear();
    for (let e3 of a2) {
      let t4 = l2.add(new U(i2, { dir: `row`, align: `center`, minH: _2, gap: Q(i2, 12, 10, 8) }));
      n2 || t4.add(new V(i2, { w: Q(i2, 9, 0, 6), h: Q(i2, 9, 0, 6), shrink: 0 }, `so-nur-dot`, { r: W.pill, fill: `#9aa8c7` })), t4.add(new Dn(i2, { grow: 1, w: 0 }, { px: m2, weight: 800, color: G.title }, vr($, e3), 1.3)).fit = 0.75, t4.add(new H(i2, { shrink: 0, minW: Q(i2, 32, 30, 30) }, { px: m2, weight: 800, color: G.sub, align: `right` }, f2[e3] ? Vn(f2[e3]) : ze(0))), t4.add(new H(i2, { shrink: 0 }, { px: m2, weight: 900, color: G.sub }, `→`)), t4.add(new H(i2, { shrink: 0, minW: Q(i2, 73.5, 58, 50) }, { px: m2, weight: 800, color: G.up, align: `right` }, Vn(p2[e3] ?? 0)));
    }
    u2.clear();
    let v2 = N(`ui.nurture.stageGoal`, { n: r3, lv: d2.goalLv }), b2 = N(`ui.nurture.stageLeft`, { n: d2.goalLv - t3, qty: P(d2.qty) }), x2 = u2.add(new vn(i2, { minH: 30, pad: [2, 6] }, { icon: s[g[$].item]?.icon, title: v2, sub: b2, chevron: true, wrap: true }, () => {
      qt(e2.w.scene, K(x2), (e3, t4, n3) => {
        e3.add(new Dn(n3, { pad: [0, 28, 0, 0] }, { px: n3.fs(`lg`), weight: 800, color: G.title }, v2));
        for (let t5 of a2) e3.add(new vn(n3, { minH: 0, pad: [2, 0] }, { title: vr($, t5), value: Vn(d2.mods[t5] ?? 0), valueColor: G.up, wrap: true }));
      }, { width: 320, place: n2 ? `center` : `side` });
    }));
  }, (t3) => e2.w.crash(t3));
}
function Ia(e2, t2) {
  let r2 = e2.w.root, i2 = g[$].item, a2 = s[i2]?.icon ?? `upgrade`, o2 = F.short, c2 = (t3) => e2.w.crash(t3), l2 = new st(), u2 = `nurture:${$}:one`, d2 = (e3) => `nurture:${$}:${e3}`, f2 = (e3) => {
    if (l2.on) return;
    if (Ke.connection !== `ok` || !Qe.room) {
      n(N(`ui.api.offline`), `error`);
      return;
    }
    let t3 = ja();
    l2.run(() => z(`nurture`, e3 ? { kind: $, n: e3 } : { kind: $ }), { key: e3 ? d2(e3) : u2, until: () => ja() !== t3 });
  }, p2 = Ur(i2, (t3) => La(e2, t3)), m2 = (t3) => {
    if (!Mr(i2)) {
      p2(t3);
      return;
    }
    let n2 = e2.w.scene;
    qt(n2, { x: n2.scale.width / 2, y: n2.scale.height / 2, w: 0, h: 0 }, (t4, n3, r3) => {
      t4.lay.gap = Ma(r3, 10, 8), t4.add(new U(r3, { dir: `row`, justify: `center`, pad: [0, 30, 0, 30] })).add(new Pt(r3, { shrink: 1 }, { px: Z(r3, 22, 16.5, r3.fs(`lg`)), weight: 800, color: G.title }, 1.2, 1, N(`ui.nurture.srcHead`, { item: R.item(i2) })));
      let o3 = t4.add(new U(r3, { dir: `row`, align: `center`, gap: Ma(r3, 20, 14), pad: [0, 0, 0, Ma(r3, 4, 4)] }));
      o3.add(new Ht(r3, {}, Ma(r3, 68, 44), false, `plain`, 1)).setIcon(a2);
      let s2 = I(i2), c3 = x(ja()), l3 = Z(r3, 22, 16.5, r3.fs(`lg`)), u3 = o3.add(new U(r3, { dir: `row`, align: `center`, gap: Ma(r3, 6, 5) }));
      u3.add(new H(r3, {}, { px: l3, weight: 800, color: At(s2, c3) }, P(s2))), u3.add(new H(r3, {}, { px: l3, weight: 800, color: G.sub }, `/ ${P(c3)}`));
      let d3 = wr(r3, i2, (t5) => La(e2, t5), { head: false, wrap: (e3) => () => {
        zt(), e3();
      }, rowPx: { title: Z(r3, 20, 13.5), icon: Ma(r3, 41, 28) }, rule: false });
      d3 && t4.add(d3);
    }, { width: 420, place: `center`, maxH: n2.scale.height / Ct() * (F.short ? 0.9 : 0.92) });
  }, h2 = Q(r2, 43, 41.5), v2 = Q(r2, 58, 42.5), y2 = t2.add(new q(r2, { shrink: 0 }, { size: F.ctl, variant: `line`, icon: a2, text: N(`ui.itemInfo.from`), ...o2 ? {} : { dims: { h: h2, minW: Q(r2, 108, 114.5), pad: [0, Q(r2, 10, 12)], gap: Q(r2, 8, 8) }, px: Z(r2, 18, 17), iconSize: Q(r2, 30, 27) } }, () => m2(y2)));
  o2 || gi(y2, h2), t2.add(new U(r2, { grow: 1 }));
  let b2 = t2.add(new q(r2, { shrink: 0 }, { size: F.ctl, variant: `line`, icon: `upgrade`, text: ``, ...o2 ? {} : { dims: { h: h2, pad: [0, Q(r2, 12, 10)] }, px: Z(r2, 16, 14) } }, () => f2(_(ja(), I(i2), 1e3).n)));
  o2 || gi(b2, h2);
  let S2 = t2.add(new q(r2, { shrink: 0 }, { size: `lg`, variant: `gold`, icon: a2, text: Lr($), ...o2 ? {} : { dims: { h: v2, pad: [0, Q(r2, 14, 14)], gap: Q(r2, 10, 8) }, px: Z(r2, 21, 19), iconSize: Q(r2, 32, 30.7) } }, () => {
    I(i2) < x(ja()) ? m2(S2) : f2();
  }));
  S2.c.once(Ti.GameObjects.Events.DESTROY, () => l2.done()), o2 || gi(S2, v2);
  let C2 = o2 ? r2.fs(`md`) : Z(r2, 21, 19), w2 = new U(r2, { dir: `row`, align: `center`, gap: Q(r2, 6, 5, 4), shrink: 0 }), T2 = w2.add(new H(r2, {}, { px: C2, weight: 800, color: G.down }, ``)), ee2 = w2.add(new H(r2, {}, { px: C2, weight: 800, color: G.down }, ``));
  S2.add(w2), S2.kids.splice(S2.kids.indexOf(w2), 1), S2.kids.splice(S2.kids.indexOf(S2.label), 0, w2), Y(S2, () => {
    let e3 = ja(), t3 = I(i2), n2 = x(e3), r3 = _(e3, t3, 1e3).n, a3 = Ke.connection !== `ok`;
    T2.text = P(t3), T2.style({ color: t3 < n2 ? G.down : G.title }), ee2.text = `/ ${P(n2)}`, ee2.style({ color: t3 < n2 ? G.down : G.title });
    let o3 = l2.on && !l2.at(d2(r3)), s2 = l2.on && !l2.at(u2);
    b2.shown = r3 >= 2, b2.set({ text: or($, r3), busy: l2.at(d2(r3)), disabled: a3 || o3, reason: a3 ? N(`ui.api.offline`) : o3 ? N(`ui.kit.loadLate`) : void 0 }), S2.set({ busy: l2.at(u2), disabled: a3 || s2, reason: a3 ? N(`ui.api.offline`) : s2 ? N(`ui.kit.loadLate`) : void 0 }), w2.c.setAlpha(+!l2.at(u2));
  }, c2), typeof location < `u` && new URLSearchParams(location.search).get(`nurpop`) === `src` && setTimeout(() => {
    y2.c.active && m2(y2);
  }, 1200);
}
function La(e2, t2) {
  return t2 === `paw-heart` ? () => {
    e2.v.ui.tab = `pet`;
  } : kn(g[$].item, () => {
    Xe(sr($));
  })(t2);
}
var Ra = class extends Lt {
  v = 0;
  A0;
  A1;
  TAIL;
  cx;
  cy;
  ra;
  ry;
  constructor(e2, t2, n2, r2, i2, a2 = 1, o2 = [172, 28, 16], s2 = i2) {
    super(e2, t2, (e3, t3) => {
      let o3 = (e4) => e4 * Math.PI / 180, c2 = (e4) => o3(this.A0 - (this.A0 - this.A1) * e4 / 9), l2 = n2 * t3, u2 = r2 * t3, d2 = i2 * t3, f2 = s2 * t3;
      e3.lineWidth = 3 * t3 * a2, e3.lineCap = `round`, e3.strokeStyle = B.sky200, e3.beginPath(), e3.ellipse(l2, u2, d2, f2, 0, o3(this.A1 - this.TAIL), o3(this.A0)), e3.stroke(), this.v > 0 && (e3.strokeStyle = B.gold400, e3.beginPath(), e3.ellipse(l2, u2, d2, f2, 0, c2(this.v), o3(this.A0)), e3.stroke());
      for (let n3 = 0; n3 < 10; n3++) {
        let r3 = n3 < this.v, i3 = n3 === this.v, o4 = l2 + d2 * Math.cos(c2(n3)), s3 = u2 + f2 * Math.sin(c2(n3));
        e3.beginPath(), e3.arc(o4, s3, (i3 ? 7.5 : 6) * t3 * a2, 0, Math.PI * 2), e3.fillStyle = r3 ? B.jade400 : `#ffffff`, e3.fill(), e3.lineWidth = (i3 ? 3 : 1.6) * t3 * a2, e3.strokeStyle = r3 ? B.jade700 : i3 ? B.gold500 : B.sky300, e3.stroke();
      }
    }, 24), this.cx = n2, this.cy = r2, this.ra = i2, this.ry = s2, [this.A0, this.A1, this.TAIL] = o2;
  }
  end() {
    let e2 = (this.A1 - this.TAIL) * Math.PI / 180;
    return [this.cx + this.ra * Math.cos(e2), this.cy + this.ry * Math.sin(e2)];
  }
  set(e2) {
    this.v = e2, this.update(String(e2));
  }
}, za = { id: `companion`, title: () => N(`ui.win.companion`), icon: `fox-tail`, width: 760, phoneH: 0.9, fixedNav: true, layoutAfterWatch: true, make: Ba, get tall() {
  return F.dev === `tablet`;
} };
function Ba(e2) {
  let n2 = e2.root, r2 = new fi(), i2 = r2.ui, a2 = (t2) => e2.crash(t2);
  e2.watch(() => {
    let e3 = tt.view;
    e3 && t(() => {
      i2.tab = e3, tt.view = ``;
    });
  }), e2.watch(() => {
    let e3 = i2.tab;
    t(() => {
      e3 === `ally` && (z(`allyList`, {}), z(`friendList`, {})), e3 === `partner` && (z(`partnerInfo`, {}), z(`friendList`, {}));
    });
  }), e2.onOpen(() => {
    i2.tab !== `partner` && z(`partnerInfo`, {});
  });
  let o2 = En(), s2 = e2.nav.add(new ni(n2, { dir: `col`, align: `stretch` }, { tint: ti(B.jade500), edge: () => [o2[3], o2[0], o2[1], 0], clouds: [`tr`], cloudW: F.short ? 60 : di() ? Q(n2, 0, 66) : Q(n2, 100), cloudY: Q(n2, 0, 10) })), c2 = (t2) => e2.foot.setSkin(`win-foot-so-${t2.paper}`, { r: W.xl - 5, flat: `top`, fill: t2.paper }), l2 = () => {
    let e3 = i2.tab === `pet` ? r2.sel ?? r2.pets[0] : i2.tab === `nurture` ? r2.outPet ?? r2.pets[0] : void 0;
    return e3 ? Qr(e3) : i2.tab === `ally` ? $r(ji(r2)?.sect ?? ``) : i2.tab === `partner` ? zi : ti(B.jade500);
  }, u2 = s2.add(new Zt(n2, {}, { items: ur(t(() => r2.dots)), value: i2.tab, rule: false, ...F.narrow && !F.short ? { size: `lg` } : {} }, (e3) => {
    i2.tab = e3;
  })), d2 = s2.add(new V(n2, { h: 1.5 }, `tabs-rule-so`, { r: 0, fill: `#e8e9ed` }));
  Y(u2, () => {
    u2.items = ur(r2.dots), u2.value = i2.tab, d2.shown = i2.tab !== `pet`, s2.cloudsOn = i2.tab === `partner` && !!tt.partner && !r2.pv;
    let e3 = l2();
    s2.setTint(e3), c2(e3);
  }, a2);
  let f2 = e2.body.content.add(new U(n2, { dir: `col`, align: `stretch`, gap: 10, grow: 1 })), p2 = { w: e2, v: r2, detailW: () => {
    let t2 = di(), n3 = 156 * (F.narrow || F.touch ? 1.15 : 1) + 16;
    return t2 ? e2.inner() : e2.inner() - n3 - 16;
  } }, m2;
  Y(f2, () => {
    let e3 = i2.tab;
    m2 !== e3 && t(zt), m2 = e3;
  }, a2), fn(f2, () => i2.tab, (t2, r3) => {
    let i3 = on(e2, t2, new Nr(n2));
    r3 === `pet` ? ya(p2, t2, i3) : r3 === `nurture` ? Na(p2, t2, i3) : r3 === `ally` ? Mi(p2, t2, i3) : Ri(p2, t2, i3);
  }, { sc: e2.body, fail: a2, keep: 4 });
}
export { za as win };
