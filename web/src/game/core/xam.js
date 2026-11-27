// Thiên Kiếp Lục — src/game/core/xam.js
import { tn as e, xt as t } from "../data/nguyenThan.js";
import { Au as n, Cp as r, Cu as i, Du as a, El as o, Ep as s, Gf as c, Ia as l, Ml as u, Qs as d, _u as f, ju as p, mp as m, ql as h, sp as g, su as _, wp as v, xp as y } from "../data/maps.js";
import { au as b } from "../data/tinhVuc.js";
import { mt as ee } from "../data/companion.v2.js";
import { Ct as te, f as x } from "../data/liveops.js";
import { B as S, D as C, F as w, G as T, I as ne, M as re, N as E, O as D, U as O, V as k, W as A, b as j, c as ie, d as M, h as ae, j as N, k as P, m as oe, n as F, s as se, t as ce, y as le, z as I } from "../data/kyDuyen.js";
import { v as ue } from "../network/track.js";
import { a as de, c as fe, i as L, n as R, o as pe } from "../data/artIndex.js";
import { S as me, _ as z, d as B, r as he, v as V } from "./i18nTranslator.js";
import { c as ge, r as H } from "./gameSessionStore.js";
import { d as _e, f as ve } from "./windowManagerStore.js";
import { t as U } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as W } from "./indexClient.js";
import { o as ye, qo as be, ti as xe } from "../network/net.js";
import { n as Se } from "../engine/motion.js";
import { l as Ce, p as we } from "../hud/PartyAndTargetFramesHud.js";
import { C as Te, g as Ee } from "../ui/copy.js";
import { H as De } from "./assets.js";
import { Q as G, dt as Oe, i as ke, n as K, ot as Ae, r as q, rt as je, tt as J, ut as Me } from "../ui/canvasFlexLayoutNode.js";
import { r as Ne } from "../ui/parts.js";
import { I as Pe } from "../ui/layout.js";
import { F as Fe, M as Y, S as Ie, c as Le, y as Re } from "../ui/pop.js";
import { a as ze } from "../ui/scroll.js";
import { O as Be, T as Ve, _ as He, n as Ue, t as We, y as Ge } from "../ui/canvasButtonsAndInputs.js";
import { Ct as Ke, Ht as qe, Jt as Je, Q as Ye, ct as Xe, it as Ze, lt as Qe, yt as $e, zt as et } from "../ui/window.js";
import { ci as tt, i as nt, li as rt, yi as it } from "../data/itemsAndEquipmentCatalog.js";
import { n as at, t as X } from "./art.js";
import { t as ot } from "../data/money.js";
import { a as st, t as ct } from "../data/reward.js";
import { n as lt, r as ut } from "../ui/plate.js";
import { o as dt } from "../engine/char.js";
import { ct as ft } from "../data/companion.js";
import { _ as pt, c as mt, d as ht, f as gt, g as _t, h as vt, i as yt, l as bt, m as xt, o as St, s as Ct, u as Z, v as wt } from "../ui/parts.v3.js";
import { C as Tt, E as Et, S as Q, _ as Dt, a as Ot, g as kt, i as At, n as jt, v as Mt, w as Nt, x as Pt, y as Ft } from "./kd.js";
import { a as It, c as Lt, i as Rt, l as zt, n as Bt, o as Vt, s as Ht, t as Ut } from "../shared/act.js";
import { a as Wt, c as Gt, i as Kt, l as qt, n as Jt, o as Yt, r as $, t as Xt, u as Zt } from "./pops.js";
import { n as Qt, t as $t } from "./reveal.js";
var en = d.vanThuHuong?.icon ?? `paw-heart`, tn = () => R(pe(`bg/kd-vanThu`) ? `bg/kd-vanThu` : `bg/${_[0].bg}`), nn = tn;
function rn(e2, t2) {
  let n2 = an();
  xt(e2, ze(t2), z(`ui.vt.oddsTitle`), n2.rows, n2.note, 300, 700, n2.extra);
}
function an() {
  let e2 = ne(), t2 = A(H), n2 = JSON.stringify(e2.paid) === JSON.stringify(e2.free), r2 = (e3) => {
    let t3 = e3.reward.items?.[0];
    return { name: t3 ? `${U.item(t3.id)} ×${B(t3.qty)}` : `${z(`ui.kd.lt`)} ${B(e3.reward.linhThach ?? 0)}`, pct: Q(e3.pct), icon: t3 ? d[t3.id]?.icon ?? `present` : `gems` };
  }, i2 = [{ name: U.companion(t2), gold: true, pct: Q(e2.than), icon: `paw-heart` }, ...e2.di.map((e3) => ({ name: U.companion(e3.sp), gold: true, pct: Q(e3.pct), icon: `paw-heart` })), ...e2.paid.map((e3) => n2 ? r2(e3) : { ...r2(e3), name: `${r2(e3).name} · ${z(`ui.vt.paidPool`)}` })];
  n2 || i2.push(...e2.free.map((e3) => ({ ...r2(e3), name: `${r2(e3).name} · ${z(`ui.vt.freePool`)}` })));
  let a2 = O(H);
  return { rows: i2, note: sn(), extra: { groups: [`${z(`ui.companion.tier.than`)} · ${z(`ui.companion.tier.di`)}`, z(`ui.kd.grpNormal`)], pity: { text: z(`ui.vt.pity`, { n: Math.max(1, 200 - a2.pity), name: U.companion(t2) }), done: a2.pity, max: 200 }, facts: [[`kd-diem`, z(`ui.vt.factPts`, { n: B(50) })], [ot.ngoc, z(`ui.kd.factPrice`, { p: B(f.thu), p10: B(f.thu10) })]] } };
}
var on = () => [[`paw-heart`, sn()]], sn = () => z(`ui.vt.rules`, { pity: 200, pityDi: 20, spark: 50, price: f.thu, price10: f.thu10, free: 80, dupDi: a.di, dupThan: a.than, sparkThan: p, thanWeek: 3 }), cn = (t2) => e[g[t2]?.element ?? `kim`]?.color ?? G.gold300, ln = (e2) => `${ft(e2)} · ${z(`ui.companion.role.${g[e2].role}`)} · ${z(`ui.vt.element`, { el: U.element(g[e2].element) })}`, un = (e2) => [`${U.petInnate(e2)}${he()}${U.petInnateDesc(e2)}`, ...g[e2]?.ult ? [`${U.petUlt(e2)}${he()}${U.petUltDesc(e2)}`] : []], dn = class extends q {
  halo;
  art;
  tw = [];
  mode = `idle`;
  hue = G.gold300;
  constructor(e2) {
    super(e2, {}), this.halo = this.add(new Ie(e2, { abs: { x: 0, y: 0 } }, (e3, t2, n2, r2) => {
      let i2 = e3.createRadialGradient(n2 / 2, r2 * 0.62, 0, n2 / 2, r2 * 0.62, Math.min(n2, r2) / 2);
      i2.addColorStop(0, Me(`#ffffff`, 0.75)), i2.addColorStop(0.45, Me(this.hue, 0.45)), i2.addColorStop(1, Me(this.hue, 0)), e3.fillStyle = i2, e3.fillRect(0, 0, n2, r2);
    })), this.art = this.add(new X(e2, { abs: { x: 0, y: 0 } }, ``, { shadows: [[4, 6, `rgba(18, 38, 74, 0.3)`]] })), this.c.once(`destroy`, () => this.stop());
  }
  show(e2) {
    this.art.src(At(e2)), this.hue = cn(e2), this.halo.update(e2);
  }
  showArt(e2) {
    this.art.src(R(fe(e2) ? `${e2}.big` : e2)), this.hue = G.gold300, this.halo.update(e2);
  }
  fit(e2, t2) {
    this.halo.lay = { abs: { x: 0, y: 0 }, w: e2, h: t2 };
    let n2 = Math.min(e2, t2) * 0.96;
    this.art.lay = { abs: { x: (e2 - n2) / 2, y: t2 - n2 }, w: n2, h: n2 };
  }
  stop() {
    for (let e2 of this.tw) e2.remove();
    this.tw = [];
  }
  set phase(e2) {
    if (e2 === this.mode || (this.mode = e2, this.stop(), wt(this.art), wt(this.halo), Se() || e2 !== `shake`)) return;
    let t2 = { f: 0 }, n2 = { f: 0 };
    this.tw.push(this.scene.tweens.add({ targets: t2, f: 1, duration: 140, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => wt(this.art, { tx: -2 + 4 * t2.f, ox: 0.5, oy: 1 }) })), this.tw.push(this.scene.tweens.add({ targets: n2, f: 1, duration: 480, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => wt(this.halo, { sx: 1 + 0.08 * n2.f, sy: 1 + 0.08 * n2.f, a: 0.75 + 0.25 * n2.f }) }));
  }
}, fn = (e2) => !!H.pets?.list.some((t2) => t2.sp === e2), pn = class {
  root;
  ctx;
  run = new jt(`thu`, (e2) => Nt(e2));
  reveal = new Qt(() => this.run, () => this.root.c.active, (e2) => this.openReveal(e2));
  oddChip = null;
  constructor(e2, t2) {
    this.ctx = e2;
    let n2 = e2.w, r2 = n2.root, i2 = V.short, a2 = V.narrow;
    e2.onDrop(() => {
      this.run.done(), this.reveal.close();
    }), this.root = t2.add(new q(r2, { dir: `col`, align: `stretch`, gap: 6 }));
    let o2 = a2 && !i2, s2 = !a2 && !i2, c2 = (e3, t3, n3) => i2 ? n3 : ht(r2, o2 ? t3 : e3), u2 = (e3, t3, n3) => i2 ? n3 : Z(r2, o2 ? t3 : e3), d2 = i2 ? 252 : o2 ? mt(r2) : 500, f2 = (e3, t3 = 800) => ({ px: e3, weight: t3, color: `#ffffff`, halo: G.navy900 }), p2 = i2 ? `` : `art/kd-vanthu-tam-${o2 ? `m` : `d`}`, m2 = !!p2 && pe(p2), h2 = m2 && o2, g2 = vt(r2, m2 ? R(p2) : tn(), h2 || m2 ? [0, 0.5] : [o2 ? 0.62 : 0, 0.62], i2 ? [] : o2 ? [[0, 0.45], [0.08, 0.35], [0.3, 0], [0.69, 0], [0.75, 0.5], [0.82, 0.66], [0.86, 0.8], [1, 0.86]] : [[0, 0.5], [0.2, 0.25], [0.36, 0], [0.64, 0], [0.7, 0.3], [0.775, 0.6], [0.86, 0.8], [1, 0.86]], true, h2 ? 1.05 : 1), _2 = new q(r2, { dir: `col`, align: `start`, gap: u2(3, 6, 2) }), v2 = _2.add(new q(r2, { dir: `row`, align: `center`, gap: u2(10, 6, 6) })), b2 = v2.add(new Y(r2, { shrink: 1 }, f2(c2(36, 21.5, r2.fs(`xl`))), 1.2)), ee2 = v2.add(new K(r2, { shrink: 0 }, f2(c2(26, 15, r2.fs(`md`))), `▼`));
    v2.onTap(() => {
      ue.sfx(`click`, { gain: 0.5 }), this.aimPop();
    });
    let S2 = _2.add(new Y(r2, {}, f2(c2(16.5, 11.2, r2.fs(`xs`)), 700), 1.35)), C2 = new Bt(r2, en, `kd-diem`, (e3) => this.buyPop(e3), { px: c2(20, 11.6, r2.fs(`sm`)), ic: u2(31, 20, 16), plusW: u2(44, 20, 22), plusH: u2(32, 18, 18), pad: o2 ? [u2(0, 3, 3), u2(0, 16, 8)] : [u2(9, 0, 3), u2(15, 0, 8)], rad: u2(26, 14, 8), gap: u2(16, 3, 6) }, o2), T2 = C2.n, ne2 = C2.pts, re2 = C2.buy;
    o2 && ne2.style({ color: `#ffffff` });
    let E2 = new dn(r2);
    E2.onTap(() => this.infoPop(E2, A(H)));
    let D2 = new X(r2, { abs: { x: 0, y: 0 } }, R(`icon/festival-censer`), { shadows: [[4, 6, Oe(0.3)]] });
    D2.shown = o2 && !m2;
    let k2 = new Y(r2, {}, { ...f2(c2(17, 12.2, r2.fs(`xs`))), color: G.gold300, align: `right` }, 1.3);
    k2.onTap(() => {
      w(H, W.sec) || (ve.activityTab = `daily`, _e(`activity`, true));
    });
    let j2 = new Y(r2, {}, { ...f2(c2(17, 12, r2.fs(`xs`)), 700), align: `right` }, 1.3), ie2 = i2 ? void 0 : { px: c2(22, 15.4, 0), cpx: c2(22, 15, 0), pic: u2(26, 18, 0) }, M2 = new Ut(r2, false, en, U.item(y), ie2), ae2 = new Ut(r2, true, en, U.item(y), ie2);
    M2.btn.press(() => w(H, W.sec) ? this.run.draw(1, true) : this.run.draw(1)), ae2.btn.press(() => this.run.draw(10));
    let N2 = new q(r2, { dir: o2 ? `col` : `row`, align: o2 ? `start` : `center`, gap: u2(13, 6, 8) }), P2 = { px: c2(15, 12.2, r2.fs(`sm`)), ic: u2(30, 18, 16), under: s2 }, oe2 = (e3, t3, n3 = true) => {
      n3 && !o2 && N2.add(new K(r2, {}, { ...f2(P2.px, 500), color: `rgba(255,255,255,0.75)` }, `│`));
      let [i3, a3] = It(r2, e3, P2, (e4) => {
        ue.sfx(`click`, { gain: 0.5 }), t3(e4);
      }, o2);
      return [N2.add(i3), a3];
    }, [F2, se2] = oe2(`scroll-unfurled`, (e3) => this.more(e3), false), [, ce2] = oe2(`cycle`, () => this.sparkPop()), [, le2] = oe2(`calendar`, (e3) => this.logPop(e3)), [I2, de2] = o2 ? oe2(`knapsack`, () => _e(`inventory`, true), false) : It(r2, `knapsack`, P2, () => {
      ue.sfx(`click`, { gain: 0.5 }), _e(`inventory`, true);
    });
    this.oddChip = F2;
    let fe2 = 0, L2 = this.root.add(new St(r2, { h: d2 }, () => n2.inner(), (t3, n3) => {
      e2.fit(g2, t3, n3);
      let a3 = i2 ? 0 : e2.edge()[0], c3 = i2 ? 10 : u2(23, 14, 0) - a3, l2 = u2(14, 16, 6);
      C2.measure(), ee2.measure(), C2.lay.abs = { r: i2 ? 10 : u2(9, 5, 0) - a3, y: u2(11, 13, 6) }, _2.lay.abs = { x: c3, y: l2 };
      let d3 = Math.max(80, t3 - c3 - C2.mw - u2(24, 12, 22)), f3 = Math.max(60, d3 - ee2.mw - u2(10, 6, 6));
      pt(b2, gt(b2) <= f3 + 0.5 ? 0 : f3), gt(S2) <= d3 ? pt(S2, 0) : Ge(S2, d3), _2.measure(), N2.measure();
      let p3 = u2(73.5, 52, bt(r2)), m3 = u2(14, 8, 8), h3 = u2(22, 6, 6), v3 = i2 ? 10 : u2(13, 5, 0) - a3, y2 = o2 ? Math.min(u2(0, 122, 0), (t3 - v3 - (c3 + N2.mw + u2(0, 10, 0)) - m3) / 2) : i2 ? Math.min(150, (t3 * 0.6 - m3) / 2) : u2(218, 0, 0);
      M2.size(y2, p3), ae2.size(y2, p3), ae2.lay.abs = { r: v3, b: h3 }, M2.lay.abs = { r: v3 + y2 + m3, b: h3 };
      let te2 = y2 * 2 + m3, x2 = i2 ? v3 : u2(55, 13, 0) - a3;
      if (j2.setWrap(te2), j2.measure(), j2.lay.w = te2, k2.setWrap(te2), k2.measure(), k2.lay.w = te2, j2.lay.abs = { r: x2, b: h3 + p3 + u2(10.5, 11, 4) }, k2.lay.abs = { r: x2, b: h3 + p3 + u2(10.5, 11, 4) + j2.mh + u2(10, 5, 2) }, s2) {
        N2.lay.dir !== `col` && (fe2 = N2.mw);
        let e3 = u2(28, 0, 0) - a3 + fe2 + u2(10, 0, 0) > t3 - v3 - y2 * 2 - m3;
        if (e3 !== (N2.lay.dir === `col`)) {
          N2.lay.dir = e3 ? `col` : `row`, N2.lay.align = e3 ? `start` : `center`, N2.lay.gap = e3 ? u2(4, 0, 0) : u2(13, 6, 8);
          for (let t4 of N2.kids) t4 instanceof K && (t4.shown = !e3);
          N2.measure();
        }
      }
      N2.lay.abs = o2 ? { x: u2(0, 12.5, 0) - a3, b: u2(0, 0, 0) } : { x: i2 ? 8 : u2(28, 0, 0) - a3, b: Math.max(2, h3 + (p3 - N2.mh) / 2 - u2(16, 0, 0)) }, o2 || (I2.measure(), I2.lay.abs = { x: N2.lay.abs.x, b: N2.lay.abs.b + N2.mh + u2(6, 0, 4) });
      let w2 = l2 + _2.mh + 4;
      if (i2) {
        let e3 = t3 * 0.36;
        E2.lay = { abs: { x: t3 * 0.5 - e3 / 2, y: w2 }, w: e3, h: Math.max(60, n3 - 4 - w2) }, E2.fit(e3, Math.max(60, n3 - 4 - w2));
      } else {
        let e3 = Math.min(u2(345, 250, 0) / 0.96, n3 - (o2 ? w2 : u2(8, 0, 0)) - u2(173, 159, 0)), r3 = t3 * (o2 ? 0.586 : 0.5125);
        E2.lay = { abs: { x: r3 - e3 / 2, y: n3 - u2(173, 159, 0) - e3 }, w: e3, h: e3 }, E2.fit(e3, e3);
      }
      if (o2) {
        let e3 = u2(0, 98, 0), t4 = e3 / 0.711;
        D2.lay = { abs: { x: u2(0, 48.6, 0) - a3 - e3 / 2, y: n3 - u2(0, 227, 0) - t4 }, w: e3, h: t4 };
      }
    }));
    L2.add(g2), L2.add(D2), L2.add(E2), L2.add(_2), L2.add(C2), L2.add(k2), L2.add(j2), L2.add(M2), L2.add(ae2), L2.add(N2), o2 || L2.add(I2), L2.fill = _t(e2, new q(r2, {}), 6, true);
    let he2 = ``, ge2 = ``;
    this.sync = () => {
      let e3 = W.sec, t3 = H, n3 = O(t3), r3 = A(t3), i3 = w(t3, e3), a3 = be.wallet.ngoc, o3 = this.run;
      b2.text = U.companion(r3), S2.text = ln(r3).split(` · `).map((e4) => e4.replace(/ /g, ` `)).join(` · `), ge2 !== r3 && (ge2 = r3, E2.show(r3)), T2.text = B(o3.held), ne2.text = `${B(n3.pts)} ${z(`ui.vt.ptsShort`)}`, se2.text = z(`ui.kd.detail`), ce2.text = z(`ui.kd.sparkLink`), le2.text = z(`ui.vt.log`), de2.text = z(`ui.win.inventory`), j2.text = z(`ui.vt.pity`, { n: Math.max(1, 200 - n3.pity), name: U.companion(r3) });
      let s3 = x(t3, e3);
      k2.text = !i3 && n3.day !== l(e3) && s3 < 80 ? z(`ui.vt.freeNeed`, { n: s3, at: 80 }) : ``, k2.shown = !!k2.text;
      let c3 = o3.phase !== `idle`, u3 = o3.lack(1), d3 = o3.lack(10), f3 = U.item(y);
      M2.set(z(`ui.vt.draw1`), i3 || u3 ? null : o3.cost(1), a3, u3 ? z(`ui.vt.bagRoom`, { lack: u3 }) : i3 ? z(`ui.kd.freeToday`) : ``, c3 && o3.lastN === 1, !!i3, f3), ae2.set(z(`ui.vt.draw10`), d3 ? null : o3.cost(10), a3, d3 ? z(`ui.vt.bagRoom`, { lack: d3 }) : ``, c3 && o3.lastN === 10, !i3, f3), M2.btn.set({ disabled: !!u3, reason: u3 ? z(`ui.vt.bagRoomTip`, { n: 1, lack: u3 }) : `` }), ae2.btn.set({ disabled: !!d3, reason: d3 ? z(`ui.vt.bagRoomTip`, { n: 10, lack: d3 }) : `` }), I2.shown = !!(u3 || d3);
      let p3 = o3.khoa, m3 = be.shop.loaded;
      re2.set({ text: ``, tip: m3 && p3.left ? `${z(`ui.kd.buyFor`, { n: p3.KE.price })} · ${z(`ui.kd.khoaRow`, { left: p3.left, max: p3.limit })}` : ``, disabled: !m3 || !p3.left, busy: o3.buyP.on, reason: m3 ? p3.left ? z(`ui.kd.khoaRow`, { left: p3.left, max: p3.limit }) : z(`ui.kd.khoaOut`, { time: Te(te(p3.KE.limit.per, e3) - e3) }) : z(`ui.kit.loadLate`) }), E2.phase = o3.phase;
      let h3 = [b2.text, S2.text, ne2.text, T2.text, j2.text, k2.text, I2.shown, me.locale].join(`|`);
      h3 !== he2 && (he2 = h3, L2.replace()), o3.sync(), this.reveal.sync();
    }, e2.watch(() => this.sync());
  }
  sync = () => {
  };
  tapReveal() {
    this.reveal.tap();
  }
  openOdds() {
    this.oddChip && this.oddsPop(this.oddChip);
  }
  openMore() {
    this.oddChip && this.more(this.oddChip);
  }
  openSpark() {
    this.sparkPop();
  }
  openBuy() {
    this.oddChip && this.buyPop(this.oddChip);
  }
  openReveal(e2) {
    return hn(this.ctx.w.scene, this.run, e2);
  }
  more(e2) {
    Vt(this.ctx.w.scene, e2, { title: z(`ui.kd.tab.thu`), rules: on(), feed: true, oddsTab: an(), build: (e3, t2, n2) => {
      let r2 = O(H);
      e3.add(new Y(t2, {}, { px: t2.fs(`sm`), weight: 700, color: J.title }, 1.4, 0, z(`ui.vt.pityDi`, { n: Math.max(1, 20 - r2.pityDi) }))).setWrap(n2);
      let i2 = Ht(t2, e3, z(`ui.vt.v2.each`)).add(new rt(t2, { w: n2 }, 6, 6, `start`)), a2 = /* @__PURE__ */ new Set();
      for (let e4 of ne().paid) {
        let n3 = e4.reward.items?.[0], r3 = e4.reward.linhThach, o2 = n3 ? n3.id : r3 ? `lt` : ``;
        o2 && !a2.has(o2) && (a2.add(o2), n3 ? Lt(t2, i2, n3, 34, `vt-pool-${n3.id}`) : zt(t2, i2, new ct(t2, {}, { glyph: ot.linhThach, amount: r3, name: z(`ui.money.linhThach`) }, 34), z(`ui.money.linhThach`)));
      }
    } });
  }
  aimPop() {
    let e2 = this.ctx.w.scene;
    Wt(e2, { title: z(`ui.companion.tier.than`), w: [694, 357], rad: [18, 14], tpx: [30, 16], gap: [10, 8], x: [[42, 26], [1, 13], [-2, 6]], pad: [[13, 10], [19, 6], [13, 9], [21, 6]], left: [false, true] }, (e3, t2, n2) => {
      let r2 = V.narrow, i2 = Z(t2, $([0, 10]));
      i2 && (e3.kids[0].lay.pad = [0, 0, 0, i2]);
      let a2 = Zt(t2, e3, n2, [16, 10.5], ``), o2 = r2 ? 4 : 5, s2 = Z(t2, $([9, 4])), c2 = Math.min(Z(t2, 157), Math.floor((n2 - (o2 - 1) * s2) / o2)), l2 = Math.round(c2 * 1.19), u2 = e3.add(new q(t2, { dir: `col`, align: `center`, gap: Z(t2, $([14, 9])), pad: [Z(t2, 4), 0, 0, 0] })), d2 = A(H), f2 = F.map((e4) => [e4, new Jt(t2, c2, l2, { bg: L(`bg/kd-vanThu`), img: R(De(e4)), focus: [0.62, 0.7] }, U.companion(e4), () => {
        d2 = e4, this.run.aim(e4), g2();
      })]);
      for (let e4 = 0; e4 < f2.length; e4 += o2) {
        let n3 = u2.add(new q(t2, { dir: `row`, gap: s2 }));
        for (let [, t3] of f2.slice(e4, e4 + o2)) n3.add(t3);
      }
      e3.add(Gt(t2));
      let p2 = e3.add(new q(t2, { dir: r2 ? `col` : `row`, align: r2 ? `start` : `center`, gap: Z(t2, $([16, 2])), pad: [Z(t2, 4), 0, 0, i2] })), m2 = p2.add(new K(t2, {}, { px: ht(t2, $([21, 14])), weight: 800, color: J.title }));
      r2 || p2.add(new K(t2, {}, { px: ht(t2, 21), weight: 500, color: `#c3cad8` }, `│`));
      let h2 = p2.add(new K(t2, {}, { px: ht(t2, $([16, 11])), weight: 700, color: J.sub })), g2 = () => {
        let e4 = H, n3 = A(e4);
        a2.text = z(`ui.vt.pity`, { n: Math.max(1, 200 - O(e4).pity), name: U.companion(n3) });
        for (let [e5, t3] of f2) t3.set(e5 === d2, e5 === n3, e5 === n3 ? z(`ui.vt.aim`) : ``, fn(e5));
        m2.text = U.companion(d2), h2.text = ln(d2), t2.dirty();
      };
      g2(), e3.c.once(`destroy`, Pe(g2));
    });
  }
  sparkPop() {
    let e2 = [], t2 = null;
    qt(this.ctx.w.scene, { title: `${z(`ui.kd.sparkLink`)} · ${z(`ui.companion.tier.di`)}`, sub: z(`ui.vt.sparkTitle`, { n: 50 }), n: ce.length, pts: () => `${B(O(H).pts)} ${z(`ui.vt.ptsShort`)}`, cards: (t3, n2) => (e2 = ce.map((e3) => {
      let r2 = new Xt(t3, n2, () => this.infoPop(r2, e3), () => this.run.sparkThu(e3, S(e3))), i2 = Math.min(r2.aw, r2.ah);
      return r2.art.add(new X(t3, { abs: { x: (r2.aw - i2) / 2, y: r2.ah - i2 }, w: i2, h: i2 }, R(De(e3)))), [e3, r2];
    })).map(([, e3]) => e3), foot: (e3, n2, r2) => {
      let i2 = e3.add(new q(n2, { dir: `row`, align: `center`, justify: `center`, gap: 10 }));
      t2 = i2.add(new Y(n2, { shrink: 1 }, { px: ht(n2, $([15, 11])), weight: 700, color: J.sub }, 1.3, 1, ``)), i2.add(new We(n2, {}, { size: V.row, variant: `line`, icon: `kd-diem`, text: z(`ui.vt.shopTitle`) }, () => {
        Le(), this.shopPop();
      }));
    }, paint: () => {
      let n2 = H, r2 = O(n2), i2 = W.sec;
      t2 && (t2.text = z(`ui.kd.wishOwned`, { n: ce.filter(fn).length, max: ce.length }));
      for (let [t3, a2] of e2) {
        let e3 = k(n2, t3, i2), o2 = S(t3);
        a2.fill({ name: U.companion(t3), cost: o2, pts: r2.pts, have: e3 === `maxed`, on: false, why: e3 && e3 !== `maxed` && r2.pts >= o2 ? z(`ui.vt.why.${e3}`, { n: o2, have: r2.pts }) : ``, busy: this.run.sparkP.on });
      }
    } });
  }
  infoPop(e2, t2) {
    let n2 = this.ctx.w.scene, r2 = V.narrow, i2 = Ve(n2, r2 ? 380 : 560), a2 = !r2 && !V.short, o2 = r2 && !V.short;
    Be(n2, ze(e2), (e3, n3, r3) => {
      let s2 = i2 - 28, c2 = Math.round(i2 * (a2 ? 0.4 : o2 ? 0.36 : 0.5)), l2 = Xe(r3, e3, i2, c2, nn()), u2 = Math.round(c2 * 0.98), d2 = Math.round(i2 * 0.52), f2 = a2 ? { r: 14 } : { x: 14 };
      l2.add(new X(r3, { abs: a2 ? { x: 2, y: c2 - u2 } : { x: i2 - u2 - 2, y: c2 - u2 } }, R(De(t2)))).lay = { abs: a2 ? { x: 2, y: c2 - u2 } : { x: i2 - u2 - 2, y: c2 - u2 }, w: u2, h: u2 }, l2.add(new $e(r3, { abs: { ...f2, y: Math.round(c2 * 0.2) }, w: d2 }, { ...Fe(r3.fs(`x2`), `#ffffff`, a2 ? 6 : 5), weight: 900, align: a2 ? `right` : `left` }, U.companion(t2), 1.15));
      let p2 = l2.add(new rt(r3, { abs: { ...f2, y: Math.round(c2 * 0.56) }, w: d2 }, 4, 4, a2 ? `end` : `start`));
      [...new Set(ln(t2).split(` · `))].forEach((e4, t3) => {
        p2.add(new ke(r3, { dir: `row`, align: `center`, pad: a2 ? [4, 14] : [1, 8] }, t3 === 0 ? `vt-tag-gold` : `vt-tag`, t3 === 0 ? { r: je.pill, fill: [[0, `#fff6d8`], [1, `#ffe39a`]], drop: [[1, 0, `rgba(20,30,60,0.18)`]] } : { r: je.pill, fill: [[0, `#ffffff`], [1, G.sky100]], drop: [[1, 0, `rgba(20,30,60,0.18)`]] })).add(new K(r3, {}, { px: r3.fs(`sm`), weight: 800, color: t3 === 0 ? G.gold800 : G.ink900 }, e4));
      }), e3.add(new q(r3, { dir: `col`, align: `stretch`, pad: a2 ? [6, 24, 0, 24] : [4, 14, 0, 14] })), Ye(e3.kids[e3.kids.length - 1], z(`ui.companion.innate`), o2 ? 13.5 : void 0);
      for (let n4 of un(t2)) {
        let t3 = n4.indexOf(he()), i3 = t3 > 0 ? n4.slice(0, t3) : ``, c3 = t3 > 0 ? n4.slice(t3 + he().length) : n4, l3 = e3.add(new q(r3, { dir: `row`, align: `center`, gap: a2 ? 16 : 10, pad: a2 ? [4, 24] : [0, 14] })), u3 = a2 ? Ze(84, r3) : o2 ? Ze(44, r3) : 40, d3 = l3.add(new ke(r3, { w: u3, h: u3, dir: `row`, align: `center`, justify: `center`, shrink: 0 }, `vt-innate`, { r: je.lg, fill: [[0, `#ffffff`], [1, G.sky100]], drop: [[1, 0, `rgba(20,30,60,0.18)`]] }));
        d3.add(new Ne(r3, Math.round(u3 * 0.8), `thien-phu`)), st([d3], 1.5);
        let f3 = l3.add(new q(r3, { dir: `col`, align: `stretch`, gap: 2, grow: 1, shrink: 1 }));
        i3 && f3.add(new K(r3, {}, { px: r3.fs(`md`), weight: 800, color: J.title }, i3)), f3.add(new Y(r3, {}, { px: r3.fs(`sm`), weight: 500, color: J.body }, 1.45, 0, c3)).setWrap(s2 - (a2 ? 20 : 0) - u3 - (a2 ? 16 : 10));
      }
      if (fn(t2) && e3.add(new q(r3, { pad: [0, 14] })).add(new He(r3, {}, { text: z(`ui.kd.owned`), tone: `success`, icon: `check-mark` })), !ce.includes(t2)) return;
      let m2 = H, h2 = S(t2), g2 = k(m2, t2, W.sec), _2 = O(m2).pts, v2 = g2 ? z(`ui.vt.why.${g2}`, { n: h2, have: _2 }) : ``;
      v2 && e3.add(new q(r3, { pad: a2 ? [4, 24] : [0, 14] })).add(new Y(r3, {}, { px: r3.fs(`sm`), weight: 800, color: J.down, align: `center` }, 1.4, 0, v2)).setWrap(s2 - (a2 ? 20 : 0));
      let y2 = n3.add(new ke(r3, { dir: `row`, align: `center`, gap: a2 ? 8 : 5, pad: a2 ? [6, 22] : [3, 12], shrink: 0 }, `vt-cost`, { r: je.pill, fill: [[0, `#ffffff`], [1, G.sky100]], border: [1.5, G.sky400], drop: [[2, 0, `rgba(20,30,60,0.14)`]] })), b2 = r3.fs(`lg`);
      y2.add(new et(r3, `kd-diem`, a2 ? 30 : 22)), y2.add(new K(r3, {}, { px: b2, weight: 800, color: Ae(_2, h2) }, B(_2))), y2.add(new K(r3, {}, { px: b2, weight: 700, color: J.sub }, `/ ${B(h2)}`)), n3.add(new q(r3, { grow: 1 })), n3.add(new We(r3, {}, { size: V.ctl, variant: g2 ? `grey` : `gold`, icon: `kd-diem`, text: z(`ui.vt.sparkBtn`), disabled: !!g2, busy: this.run.sparkP.on, reason: v2 }, () => {
        Le(), this.run.sparkThu(t2, h2);
      }));
    }, { width: i2, bleed: true, place: `side` });
  }
  oddsPop(e2) {
    rn(this.ctx.w.scene, e2);
  }
  buyPop(e2) {
    let t2 = this.run.khoa;
    be.shop.loaded && t2.left && Yt(this.ctx.w.scene, { title: U.item(y), icon: en, price: t2.KE.price, left: t2.left, limit: t2.limit, unit: z(`ui.kd.unit.huong`), onBuy: (e3) => {
      Le(), this.run.buy(e3);
    } });
  }
  logPop(e2) {
    let t2 = (O(H).log ?? []).map(([e3, t3, n2]) => ({ name: `${g[t3] ? U.companion(t3) : t3 === `lt` ? z(`ui.kd.lt`) : U.item(t3)}${n2 ? `` : ` · ${z(`ui.vt.freePool`)}`}`, gold: !!g[t3], pct: Te(Math.max(6e4, W.sec - e3)) }));
    xt(this.ctx.w.scene, ze(e2), z(`ui.vt.log`), t2.length ? t2 : [{ name: z(`ui.vt.logEmpty`), pct: `` }], z(`ui.vt.logNote`, { n: 30 }), V.narrow ? 300 : 380, 700, void 0, { medal: `hourglass` });
  }
  shopPop() {
    let e2 = H, t2 = W.sec, i2 = n.filter((e3) => r(e3.id)), a2 = (e3) => i2.find((t3) => m[r(t3.id)].kind === e3)?.pts ?? 0, o2 = n.filter((e3) => s(e3.give.items?.[0]?.id ?? ``)), c2 = n.filter((e3) => !r(e3.id) && !o2.includes(e3)).map((e3) => this.shopWare(e3));
    c2.push({ key: `books`, item: { id: i2[0].id, qty: 1 }, name: z(`ui.vt.books`), sub: `${z(`ui.vt.booksSub`, { a: a2(`passive`), b: a2(`active`) })} · ${z(`ui.vt.shopPaid`)}`, btn: z(`ui.vt.bookPick`), go: () => {
      Le(), this.bookPop();
    } });
    let l2 = A(e2), u2 = o2.find((t3) => I(e2, t3.id) !== `owned`);
    this.warePop(z(`ui.vt.shopTitle`), `${B(O(e2).pts)} ${z(`ui.vt.ptsShort`)}`, [...o2.length ? [{ head: `${z(`ui.companion.skin`)} · ${B(o2[0].pts)} ${z(`ui.vt.ptsShort`)}`, wares: o2.map((e3) => this.shopWare(e3)) }] : [], { head: z(`ui.vt.sparkThanTitle`, { n: p, left: Math.max(0, 3 - T(e2, t2)), max: 3 }), wares: F.map((e3) => this.petWare(e3)) }, { head: z(`ui.vt.sparkTitle`, { n: 50 }), wares: ce.map((e3) => this.petWare(e3)) }, { head: z(`ui.vt.shopHint`, { paid: O(e2).paid ?? 0 }), wares: c2 }], u2 ? u2.id : F.includes(l2) ? l2 : F[0]);
  }
  bookPop() {
    let e2 = n.filter((e3) => r(e3.id));
    this.warePop(z(`ui.vt.books`), `${B(O(H).paid ?? 0)} ${z(`ui.vt.ptsShort`)} · ${z(`ui.vt.shopPaid`)}`, [{ head: ``, wares: e2.map((e3) => ({ ...this.shopWare(e3, z(m[r(e3.id)].kind === `passive` ? `ui.companion.skillPassive` : `ui.companion.skillActive`)), cell: U.petSkill(r(e3.id)) })) }], e2[0].id);
  }
  petWare(e2) {
    let t2 = H, n2 = S(e2), r2 = k(t2, e2, W.sec), i2 = O(t2).pts;
    return { key: e2, pet: e2, name: U.companion(e2), sub: `${z(`ui.companion.role.${g[e2].role}`)} · ${U.petInnate(e2)} · ${z(`ui.vt.eggs`, { n: ge(v(e2)) })}`, cost: n2, have: i2, why: r2 ? z(`ui.vt.why.${r2}`, { n: n2, have: i2 }) : ``, go: () => {
      Le(), this.run.sparkThu(e2, n2);
    } };
  }
  shopWare(e2, t2 = ``) {
    let n2 = H, r2 = e2.give.items[0], i2 = I(n2, e2.id), a2 = e2.paid ? O(n2).paid ?? 0 : O(n2).pts, o2 = s(r2.id), c2 = i2 === `owned` ? z(`ui.kd.owned`) : void 0;
    return { key: e2.id, item: { id: r2.id, qty: r2.qty }, art: o2 && pe(`pet/skin-${o2}`) ? `pet/skin-${o2}` : void 0, name: U.item(r2.id), sub: [t2, e2.paid ? z(`ui.vt.shopPaid`) : ``].filter(Boolean).join(` · `), cost: c2 ? void 0 : e2.pts, have: a2, done: c2, btn: c2, why: i2 ? z(`ui.vt.why.${i2}`, { n: e2.pts, have: a2 }) : ``, go: () => {
      Le(), this.run.vtShop(e2.id);
    } };
  }
  warePop(e2, t2, n2, r2) {
    let i2 = this.ctx.w.scene, a2 = V.narrow;
    Be(i2, { x: i2.scale.width / 2, y: i2.scale.height / 2, w: 0, h: 0 }, (o2, s2, c2) => {
      let l2 = Ve(i2, 720), u2 = l2 - 28, d2 = Math.round(l2 * (a2 ? 0.6 : 0.36)), f2 = Xe(c2, o2, l2, d2, nn()), p2 = Math.round(d2 * 0.86), m2 = Math.round(p2 * 1.1), h2 = f2.add(new dn(c2));
      h2.lay = { abs: { x: Math.round((l2 - m2) / 2), y: d2 - p2 }, w: m2, h: p2 }, h2.fit(m2, p2);
      let g2 = Math.round(d2 * 0.5), _2 = f2.add(new q(c2, { abs: { x: Math.round((l2 - g2) / 2), y: Math.round(d2 * 0.52 - g2 / 2) }, w: g2, h: g2 })), v2 = { uid: ``, id: ``, qty: 1, bound: true };
      _2.onTap(() => nt(i2, _2, { item: v2 })), h2.onTap(() => {
        v2.id && nt(i2, h2, { item: v2 });
      }), Qe(c2, f2, l2, e2);
      let y2 = f2.add(ut(c2, { abs: { r: a2 ? 44 : 56, y: a2 ? 10 : 14 }, gap: 4 }));
      y2.add(new et(c2, `kd-diem`, a2 ? 18 : 22)), y2.add(new K(c2, {}, { px: c2.fs(a2 ? `sm` : `md`), weight: 800, color: G.navy900 }, t2));
      let b2 = f2.add(new q(c2, { abs: { x: 0, b: a2 ? 6 : 10 }, w: l2, dir: `row`, justify: `center`, align: `center`, gap: a2 ? 6 : 10, pad: [0, 10] })), ee2 = b2.add(lt(c2, { shrink: 1 }, `ribbon`)), te2 = ee2.add(new Y(c2, {}, { px: c2.fs(a2 ? `lg` : `xl`), weight: 800, color: J.title, align: `center` }, 1.2, 1, ``)), x2 = ee2.add(new Y(c2, {}, { px: c2.fs(`xs`), weight: 600, color: J.sub, align: `center` }, 1.3, 1, ``)), S2 = b2.add(ut(c2, { shrink: 0, gap: a2 ? 6 : 10, pad: a2 ? [3, 4, 3, 10] : [4, 5, 4, 14] })), C2 = o2.add(new q(c2, { dir: `col`, align: `stretch`, gap: 6, pad: [0, 14] })), w2 = [];
      for (let e3 of n2) {
        e3.head && (C2.add(new Y(c2, { pad: [4, 0, 0, 0] }, { px: c2.fs(`lg`), weight: 800, color: J.title }, 1.3, 0, e3.head)).setWrap(u2), C2.add(new ke(c2, { h: 1.5 }, `vt-head-rule`, { r: 0, fill: G.sky300 })));
        let t3 = Math.min(e3.wares.length, a2 ? 6 : 7), n3 = Math.min(112, Math.floor((u2 - 6 * (t3 - 1)) / t3)), r3 = Math.round(Math.min(n3 - 10, 72) * 0.86), i3 = C2.add(new rt(c2, { w: u2 }, 6, 6, `center`));
        for (let t4 of e3.wares) {
          let e4 = i3.add(new yt(c2, { w: n3, pad: [6, 3, 5, 3] }, () => T2(t4), true));
          t4.pet ? e4.add(new X(c2, { w: r3, h: r3 }, R(De(t4.pet)))) : t4.art ? e4.add(new X(c2, { w: r3, h: r3 }, R(t4.art))) : e4.add(mn(c2, t4.item, r3)), t4.cell && e4.add(new Y(c2, {}, { px: c2.fs(`xs`), weight: 700, color: J.title, align: `center` }, 1.15, 2, t4.cell)).setWrap(n3 - 6), e4.add(new q(c2, { grow: 1 })), t4.cost == null ? t4.done && e4.add(new K(c2, {}, { px: c2.fs(`sm`), weight: 800, color: J.up }, t4.done)) : e4.add(new qe(c2, {}, { glyph: `kd-diem`, amount: t4.cost, have: t4.have, size: `md` })), w2.push([t4.key, e4]);
        }
        let o3 = i3.kids;
        for (let e4 of o3) e4.measure();
        let s3 = Math.max(...o3.map((e4) => e4.mh));
        for (let e4 of o3) e4.lay.h = s3;
      }
      let T2 = (e3) => {
        for (let [t4, n3] of w2) n3.on = t4 === e3.key;
        h2.shown = !!(e3.pet || e3.art), _2.shown = !h2.shown, v2 = { uid: `vt-ware-big-${e3.key}`, id: e3.item?.id ?? ``, qty: e3.item?.qty ?? 1, bound: true }, e3.pet ? (h2.show(e3.pet), h2.hue = cn(e3.pet)) : e3.art ? h2.showArt(e3.art) : (_2.clear(), _2.add(mn(c2, v2, g2)));
        let t3 = Math.max(110, l2 - (a2 ? 190 : 260));
        te2.text = e3.name, te2.setWrap(t3), x2.text = e3.sub, x2.setWrap(t3), S2.clear(), e3.cost != null && S2.add(new qe(c2, {}, { glyph: `kd-diem`, amount: e3.cost, have: e3.have, size: `lg` })), S2.add(new We(c2, {}, { size: V.ctl, variant: e3.why ? `grey` : `gold`, text: e3.btn ?? z(`ui.vt.sparkBtn`), disabled: !!e3.why, busy: this.run.sparkP.on || this.run.shopP.on, reason: e3.why ?? `` }, e3.go)), c2.dirty();
      };
      T2(n2.flatMap((e3) => e3.wares).find((e3) => e3.key === r2) ?? n2[0].wares[0]);
    }, { width: 720, place: `center`, bleed: true });
  }
};
function mn(e2, t2, n2) {
  let r2 = new q(e2, { w: n2, h: n2 });
  return r2.add(new Ne(e2, n2, tt(t2).icon ?? t2.id)).lay.abs = { x: 0, y: 0 }, t2.qty > 1 && r2.add(new Y(e2, { abs: { r: -2, b: -2 } }, Fe(V.short ? Math.max(10, Math.round(n2 * 0.3)) : e2.fs(`sm`), `#ffffff`, 3), 1, 1, B(t2.qty))), r2;
}
function hn(e2, t2, n2) {
  let r2 = !!t2.sparkCards, i2 = t2.lastN, a2 = () => {
    r2 ? t2.sparkCards = null : t2.cards = null;
  };
  return new $t(e2, { cards: n2, title: z(r2 ? `ui.vt.sparkGot` : i2 === 100 ? `ui.vt.got100` : i2 === 1 ? `ui.vt.got1` : `ui.vt.got10`), splash: z(r2 ? `ui.kd.splashSpark` : `ui.vt.splash`), onclose: a2, strip: { bg: nn(), art: (e3, t3, n3, r3) => {
    let i3 = r3 * 0.86, a3 = i3 * 0.711;
    e3.add(new X(t3, { abs: { x: (n3 - a3) / 2, y: r3 - i3 }, w: a3, h: i3 }, R(`icon/festival-censer`), { shadows: [[3, 5, Oe(0.3)]] }));
  } }, tag: (e3) => e3.rank === `major` ? z(`ui.companion.tier.than`) : ``, extra: () => {
    let e3 = H.inventory ?? [], t3 = [...n2].sort((e4, t4) => +(t4.rank === `major`) - (e4.rank === `major`)).map((t4) => t4.egg && e3.find((e4) => e4.id === t4.egg)).find((e4) => !!e4);
    if (!t3) return null;
    let r3 = H.pets?.list.length ?? 0, i3 = d[t3.id]?.icon ?? `sparkles`, o2 = ee(H);
    return r3 >= o2 ? { text: z(`ui.vt.penFull`, { n: r3, max: o2 }), icon: i3, disabled: true, reason: z(`ui.vt.penFullTip`, { max: o2 }), go: () => {
    } } : { text: z(`ui.vt.hatchNow`), icon: i3, go: () => {
      xe(z(`ui.companion.hatch`), `hatch`), ye(`useItem`, { uid: t3.uid, n: 1 }), a2(), _e(`companion`, true);
    } };
  }, again: r2 ? void 0 : { text: z(i2 === 100 ? `ui.vt.again100` : i2 === 1 ? `ui.vt.again1` : `ui.vt.again10`), glyph: en, label: U.item(y), cost: () => t2.cost(i2), go: () => Rt(e2, null, t2, i2, () => {
    t2.cards = null;
  }) } });
}
var gn = { cols: 6, rows: 5, fps: 12, still: 20, w: 400, h: 225 }, _n = () => !be.geoOff.includes(`kdSetReward`), vn = (e2) => {
  if (!e2.prem) return z(`ui.kd.oddsNote`, { pity: 100, outfit: P(e2.outfit), price: f.xam, price10: f.xam10 });
  let t2 = { pity: 100, outfit: P(e2.outfit), title: U.title(e2.prem.title), price: f.xam, price10: f.xam10, cap: B(P(e2.outfit) * f.xam10 / 10) };
  return _n() ? z(`ui.kd.oddsNotePrem`, t2) : z(`ui.kd.oddsNotePremNoTitle`, t2);
};
function yn() {
  let e2 = E(H, W.sec), t2 = b[ie(W.sec)].token, n2 = N(H);
  return { b: e2, rows: oe(e2).xam.map((n3) => {
    if (`excl` in n3) {
      let t3 = C(e2, n3.excl);
      return { name: `${Mt(t3)} · ${Tt(n3.excl, t3)}`, gold: true, pct: Q(n3.pct), icon: n3.excl === `frame` ? `frame/${t3}` : n3.excl === `bg` ? `mountains` : n3.excl === `outfit` ? `robe` : `sparkles` };
    }
    if (`hon` in n3) return { name: `${U.item(t2)} ×${n3.hon}`, gold: true, pct: Q(n3.pct), icon: d[t2]?.icon ?? `present` };
    let r2 = n3.reward.items?.[0];
    return { name: r2 ? `${U.item(r2.id)} ×${B(r2.qty)}` : `${z(`ui.kd.lt`)} ${B(n3.reward.linhThach ?? 0)}`, pct: Q(n3.pct), icon: r2 ? d[r2.id]?.icon ?? `present` : `gems` };
  }), note: `${vn(e2)} ${z(`ui.kd.oddsReal`, { pct: Q(j(e2).pct), n: j(e2).every })}`, extra: { groups: [z(`ui.kd.grpExcl`), z(`ui.kd.grpNormal`)], pity: { text: z(`ui.kd.pityTiny`, { n: Math.max(1, 100 - n2.pity) }), done: n2.pity, max: 100 }, facts: [[`kd-diem`, z(`ui.kd.factPts`, { n: B(P(e2.outfit)) })], [ot.ngoc, z(`ui.kd.factPrice`, { p: B(f.xam), p10: B(f.xam10) })], [`linked-rings`, z(`ui.kd.factBound`)], [`dice-six-faces-five`, z(`ui.kd.factReal`, { pct: Q(j(e2).pct) })]] } };
}
function bn() {
  let e2 = yn(), t2 = e2.b, n2 = b[ie(W.sec)].token, r2 = j(t2);
  return { rows: oe(t2).xam.map((e3) => {
    if (`excl` in e3) {
      let n3 = C(t2, e3.excl);
      return { name: e3.excl === `outfit` ? `${Tt(e3.excl, n3)} · ${U.cos(n3)}` : Tt(e3.excl, n3), gold: true, pct: Q(e3.pct), icon: e3.excl === `frame` ? `frame/${n3}` : e3.excl === `bg` ? `mountains` : e3.excl === `outfit` ? `robe` : `sparkles` };
    }
    if (`hon` in e3) return { name: `${z(`ui.kd.tab.hon`)} ×${B(e3.hon)}`, gold: true, pct: Q(e3.pct), icon: d[n2]?.icon ?? `present` };
    let r3 = e3.reward.items?.[0];
    return { name: r3 ? r3.qty > 1 ? `${U.item(r3.id)} ×${B(r3.qty)}` : U.item(r3.id) : `${B(e3.reward.linhThach ?? 0)} ${z(`ui.money.linhThach`).toLocaleLowerCase(me.locale)}`, pct: Q(e3.pct), icon: r3 ? d[r3.id]?.icon ?? `present` : `gems` };
  }), note: z(`ui.kd.oddsRealShort`, { pct: Q(r2.pct), n: r2.every }), extra: { pity: e2.extra.pity, groups: [z(`ui.kd.grpExclLong`), z(`ui.vt.v2.each`)] } };
}
function xn(e2, t2) {
  let n2 = yn();
  xt(e2, ze(t2), z(`ui.kd.oddsTitle`, { name: U.kyDuyen(n2.b.id) }), n2.rows, n2.note, 300, 700, n2.extra);
}
var Sn = () => [[`ky-duyen`, z(`ui.kd.wishNote`)], [`ky-duyen-thiem`, vn(E(H, W.sec))]], Cn = () => ({ sect: H.sect, gender: H.appearance?.gender, realm: H.realm ?? 0, layer: H.layer ?? 1 }), wn = () => `${H.sect}|${H.appearance?.gender}|${H.realm ?? 0}`, Tn = 171 / 260, En = class extends q {
  halo;
  cyl;
  stick;
  table;
  ar = { cyl: 0.5, stick: 0.2, table: 2 };
  tw = [];
  mode = `idle`;
  tint = G.gold300;
  tray;
  constructor(e2, t2 = false) {
    super(e2, {}), this.tray = t2, this.halo = this.add(new Ie(e2, { abs: { x: 0, y: 0 } }, (e3, t3, n2, r2) => {
      let i2 = e3.createRadialGradient(n2 / 2, r2 / 2, 0, n2 / 2, r2 / 2, Math.min(n2, r2) / 2);
      i2.addColorStop(0, Me(G.gold200, 0.7)), i2.addColorStop(0.55, Me(this.tint, 0.25)), i2.addColorStop(1, Me(this.tint, 0)), e3.fillStyle = i2, e3.fillRect(0, 0, n2, r2);
    })), this.halo.c.setAlpha(0.55), this.table = this.add(new X(e2, { abs: { x: 0, y: 0 } }, R(`art/kd-altar`), { shadows: [[4, 6, Oe(0.35)]], ...t2 ? { top: Tn } : {} })), this.cyl = this.add(new X(e2, { abs: { x: 0, y: 0 } }, R(`art/kd-tube`), { shadows: [[4, 5, Oe(0.3)]] })), this.stick = this.add(new X(e2, { abs: { x: 0, y: 0 } }, R(`art/kd-stick`), { shadows: [[3, 4, Oe(0.35)]] })), this.stick.shown = false, this.c.once(`destroy`, () => this.stop());
  }
  fit(e2, t2, n2 = 1, r2) {
    let i2 = V.short, a2 = V.narrow, o2 = i2 ? 104 : a2 ? 130 : 168, s2 = i2 ? Math.min(176, e2) : Math.min(270, e2 * 0.92), c2 = Math.max(s2 / this.ar.table, o2 + s2 / this.ar.table - 0.22 * e2), l2 = Math.min(n2, Math.max(1, t2 - 10) / Math.max(1, c2)), u2 = r2 ? r2.ch : o2 * l2, d2 = r2 ? r2.tw : s2 * l2, f2 = d2 / this.ar.table * (this.tray ? Tn : 1), p2 = u2 * this.ar.cyl, m2 = t2 - f2, h2 = m2 + (r2 ? 0.239 * d2 : 0.22 * e2 * l2);
    this.table.lay = { abs: { x: (e2 - d2) / 2, y: m2 }, w: d2, h: f2 }, this.cyl.lay = { abs: { x: (e2 - p2) / 2, y: h2 - u2 }, w: p2, h: u2 };
    let g2 = Math.min(e2 * 0.92, t2 * 0.9);
    this.halo.lay = { abs: { x: (e2 - g2) / 2, y: Math.max(0, t2 * 0.82 - g2) }, w: g2, h: g2 };
    let _2 = t2 * 0.32, v2 = _2 * this.ar.stick, y2 = Math.max(t2 * 0.48 - _2, 8 + Math.hypot(_2, v2) / 2 - _2 * 0.1);
    this.stick.lay = { abs: { x: (e2 - v2) / 2, y: y2 }, w: v2, h: _2 };
  }
  stop() {
    for (let e2 of this.tw) e2.remove();
    this.tw = [];
  }
  set phase(e2) {
    if (e2 === this.mode) return;
    this.mode = e2, this.stop();
    let t2 = this.scene, n2 = Se();
    if (this.stick.shown = e2 === `pop`, wt(this.cyl), this.halo.c.setAlpha(0.55), wt(this.halo, { a: 0.55 }), !n2) {
      if (e2 === `shake`) {
        let e3 = { f: 0 }, n3 = { f: 0 };
        this.tw.push(t2.tweens.add({ targets: e3, f: 1, duration: 160, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => wt(this.cyl, { rot: -9 + 18 * e3.f, tx: -3 + 6 * e3.f, ty: -3 * e3.f, ox: 0.5, oy: 0.92 }) })), this.tw.push(t2.tweens.add({ targets: n3, f: 1, duration: 500, yoyo: true, repeat: -1, ease: `Sine.easeInOut`, onUpdate: () => wt(this.halo, { sx: 1 + 0.1 * n3.f, sy: 1 + 0.1 * n3.f, a: 0.55 + 0.45 * n3.f }) }));
      } else if (e2 === `pop`) {
        let e3 = { f: 0 };
        this.tw.push(t2.tweens.add({ targets: e3, f: 1, duration: 420, ease: `Back.easeOut`, onUpdate: () => wt(this.cyl, { rot: 6 * (1 - e3.f), ox: 0.5, oy: 0.92 }) }));
        let n3 = { f: 0 }, r2 = this.stick;
        this.tw.push(t2.tweens.add({ targets: n3, f: 1, duration: 420, ease: `Cubic.easeOut`, onUpdate: () => wt(r2, { tx: r2.w * 0.1 * n3.f, ty: r2.h * (0.5 - 0.9 * n3.f), rot: 26 * n3.f, ox: 0.5, oy: 0.5, a: Math.min(1, n3.f / 0.3) }) }));
      }
    }
  }
};
function Dn(e2, t2, n2, r2, i2, a2) {
  t2.clear(), (n2 === `outfit` || n2 === `layer` && kt(r2)) && H.sect ? t2.add(new Je(e2, { abs: { x: (i2 - a2 * 0.95) / 2, y: (a2 - a2 * 1.18) / 2 } }, { ...Cn(), outfit: r2 }, a2)) : n2 === `bg` ? t2.add(new Re(e2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, L(`bg/${r2}`), { r: Z(e2, 10) })) : t2.add(new X(e2, { abs: { x: 0, y: 0 }, w: i2, h: a2 }, n2 === `frame` ? R(`frame/${r2}`) : n2 === `mount` ? Ot(r2) : Pt(r2)));
}
var On = class {
  root;
  ctx;
  run = new jt(`xam`, (e2) => Et(e2));
  wishBtn = null;
  pick = `outfit`;
  pickFor = ``;
  reveal = new Qt(() => this.run, () => this.root.c.active, (e2) => this.openReveal(e2));
  constructor(e2, t2) {
    this.ctx = e2;
    let n2 = e2.w, r2 = n2.root, a2 = V.short, s2 = V.narrow;
    e2.onDrop(() => {
      this.sync = () => {
      }, this.run.done(), this.reveal.close();
    }), this.root = t2.add(new q(r2, { dir: `col`, align: `stretch`, gap: 6 }));
    let c2 = s2 && !a2, l2 = !s2 && !a2, u2 = (e3, t3, n3) => a2 ? n3 : ht(r2, c2 ? t3 : e3), d2 = (e3, t3, n3) => a2 ? n3 : Z(r2, c2 ? t3 : e3), f2 = a2 ? 252 : c2 ? mt(r2) : 500, p2 = (e3, t3 = 800) => ({ px: e3, weight: t3, color: `#ffffff`, halo: G.navy900 }), m2 = vt(r2, ``, [0.5, 0.62], a2 ? [] : c2 ? [[0.67, 0], [0.74, 0.45], [0.8, 0.82], [1, 0.86]] : [[0.66, 0], [0.78, 0.5], [0.87, 0.82], [1, 0.86]]), h2 = new q(r2, { dir: `row`, align: `center`, gap: d2(14, 6, 6) }), g2 = h2.add(new Ct(r2, { h: d2(31, 18, 18), minW: d2(94, 50, 40), justify: `center` }, `gold`, z(`ui.kd.wish`), [0, d2(14, 8, 8)], u2(19.5, 11, r2.fs(`xs`)), d2(15.5, 9, 6))), _2 = h2.add(new q(r2, { dir: `row`, align: `center`, gap: d2(8, 4, 4), shrink: 1 })), v2 = u2(27, 16, r2.fs(`xl`)), y2 = _2.add(new Y(r2, { shrink: 1 }, p2(v2), 1.2)), b2 = _2.add(new K(r2, { shrink: 0 }, p2(u2(18, 11, r2.fs(`md`))), `▼`));
    _2.onTap(() => {
      ue.sfx(`click`, { gain: 0.5 }), this.wishPop(_2);
    }), this.wishBtn = _2;
    let ee2 = h2.add(new Ct(r2, {}, `gold`, z(`ui.avatar.new`))), x2 = new Bt(r2, `ky-duyen-thiem`, `kd-diem`, (e3) => this.buyPop(e3), { px: u2(19, 11.5, r2.fs(`sm`)), ic: d2(31, 14, 16), plusW: d2(44, 16, 22), plusH: d2(32, 16, 18), pad: c2 ? [d2(0, 4, 3), d2(0, 8, 8)] : [d2(9, 0, 3), d2(15, 0, 8)], rad: d2(26, 8, 8), gap: d2(16, 3, 6) }, c2), S2 = x2.n, w2 = x2.pts, T2 = x2.buy;
    c2 && w2.style({ color: `#ffffff` });
    let ne2 = new We(r2, {}, { size: V.row, variant: `line`, icon: `sparkles`, text: z(`ui.kd.fxSkinBtn`) }, () => this.skinPop(ne2, E(H, W.sec))), re2 = new Ke(r2, { dir: `col`, align: `center`, justify: `end` }), O2 = new En(r2, l2), k2 = new Y(r2, {}, { ...p2(u2(19.5, 13.5, r2.fs(`sm`)), 800), align: `center` }, 1.3), A2 = a2 ? void 0 : { px: u2(27, 19, 0), cpx: u2(23, 17, 0), pic: d2(30, 22, 0) }, j2 = new Ut(r2, false, `ky-duyen-thiem`, U.item(i), A2), ie2 = new Ut(r2, true, `ky-duyen-thiem`, U.item(i), A2);
    j2.btn.press(() => se(H, W.sec) ? this.run.draw(1, true) : this.run.draw(1)), ie2.btn.press(() => this.run.draw(10));
    let ae2 = { px: u2(19.5, 13.5, r2.fs(`sm`)), ic: d2(30, 19, 16), under: l2 }, [P2, oe2] = It(r2, `scroll-unfurled`, ae2, (e3) => {
      ue.sfx(`click`, { gain: 0.5 }), this.more(e3);
    }), [F2, ce2] = It(r2, `cycle`, ae2, (e3) => {
      ue.sfx(`click`, { gain: 0.5 }), this.sparkPop(e3);
    }), le2 = new K(r2, {}, { ...p2(u2(19.5, 13.5, r2.fs(`sm`)), 500), color: `rgba(255,255,255,0.75)` }, `│`);
    le2.shown = !c2, this.oddChip = P2;
    let I2 = this.root.add(new St(r2, { h: f2 }, () => n2.inner(), (t3, n3) => {
      e2.fit(m2, t3, n3);
      let i2 = l2 ? e2.edge()[0] : 0, o2 = d2(17, 13, 10) - (l2 ? d2(12, 0, 0) : 0), s3 = d2(15, 8, 6), u3 = t3 - o2 * 2;
      g2.measure(), ee2.measure(), b2.measure(), x2.measure(), ne2.measure();
      let p3 = l2 ? d2(21, 0, 0) - i2 : c2 ? d2(0, 7, 0) : o2;
      x2.lay.abs = { r: p3, y: s3 - d2(4, 4, 0) }, ne2.lay.abs = { r: p3, y: s3 + x2.mh + 6 }, h2.lay.abs = { x: c2 ? d2(0, 2, 0) : o2, y: s3 };
      let te2 = h2.lay.gap, S3 = _2.lay.gap, C2 = Math.max(60, u3 - x2.mw - d2(16, 6, 8) - g2.mw - te2 - b2.mw - S3 - (ee2.shown ? ee2.mw + te2 : 0) - 2);
      y2.style({ px: v2 });
      let w3 = gt(y2);
      w3 > C2 + 0.5 && (y2.style({ px: Math.max(v2 * 0.75, v2 * C2 / w3) }), w3 = gt(y2)), pt(y2, w3 <= C2 + 0.5 ? 0 : C2);
      let T3 = d2(71, 47, bt(r2)), D2 = d2(15, 12, 8), A3 = c2 ? (u3 - D2) / 2 : Math.min(a2 ? 150 : d2(211, 0, 0), (t3 * 0.62 - D2) / 2);
      j2.size(A3, T3), ie2.size(A3, T3), P2.measure(), F2.measure(), le2.measure(), k2.setWrap(c2 ? u3 : A3 * 2 + D2), k2.measure();
      let M2;
      if (c2) P2.lay.abs = { x: o2 - 2, b: d2(0, 12, 0) }, F2.lay.abs = { r: o2 - 2, b: d2(0, 12, 0) }, M2 = d2(0, 12, 0) + Math.max(P2.mh, F2.mh) + d2(0, 10, 0), j2.lay.abs = { x: o2, b: M2 }, ie2.lay.abs = { r: o2, b: M2 }, k2.lay.abs = { x: o2, b: M2 + T3 + d2(0, 10, 0) }, k2.lay.w = u3;
      else {
        M2 = d2(23, 0, 6);
        let e3 = a2 ? 10 : d2(19.5, 0, 0) - i2;
        ie2.lay.abs = { r: e3, b: M2 }, j2.lay.abs = { r: e3 + A3 + D2, b: M2 }, k2.lay.abs = { r: e3, b: M2 + T3 + d2(12, 0, 6) }, k2.lay.w = A3 * 2 + D2;
        let n4 = Math.max(2, M2 + (T3 - P2.mh) / 2 - (a2 ? 0 : d2(16, 0, 0))), r3 = d2(16, 0, 8), s4 = l2 && o2 + P2.mw + r3 * 2 + le2.mw + F2.mw + d2(8, 0, 0) > t3 - e3 - A3 * 2 - D2;
        if (le2.shown = !s4, s4) {
          let e4 = d2(4, 0, 0), t4 = Math.max(2, M2 + (T3 - P2.mh - F2.mh - e4) / 2);
          F2.lay.abs = { x: o2, b: t4 }, P2.lay.abs = { x: o2, b: t4 + F2.mh + e4 };
        } else P2.lay.abs = { x: o2, b: n4 }, le2.lay.abs = { x: o2 + P2.mw + r3, b: n4 + (P2.mh - le2.mh) / 2 }, F2.lay.abs = { x: o2 + P2.mw + r3 * 2 + le2.mw, b: n4 };
      }
      let ae3 = M2 + T3 + d2(12, 10, 6) + k2.mh;
      h2.measure();
      let N2 = s3 + Math.max(h2.mh, x2.mh) + 6, oe3 = Math.max(a2 ? 4 : 10, ae3 - d2(91, 11, 0)), se2 = a2 ? 0.24 : c2 ? 0.352 : 0.3575, ce3 = t3 * (a2 ? 0.4 : c2 ? 0.72 : 0.62), I3 = t3 * se2 - ce3 / 2, ue2 = this.pick === `layer` || this.pick === `spirit` || this.pick === `all`, de2 = ue2 ? 1.62 : E(H, W.sec).prem ? 1.3 : 1.1, fe3 = Math.min(1.5, Math.max(1, n3 / f2)), L3 = Math.round(a2 || ue2 ? Math.max(40, Math.min((a2 ? 150 : d2(400, 262, 0)) * fe3, (n3 - N2 - oe3 - 8) / de2, ce3 / (ue2 ? 1.65 : 0.95))) : Math.max(40, Math.min(d2(406, 254, 0), (n3 - oe3 - d2(20, 10, 0)) / 1.18))), pe2 = a2 ? n3 - N2 - oe3 : Math.max(n3 - N2 - oe3, L3 * 1.18);
      if (re2.lay = { dir: `col`, align: `center`, justify: `end`, abs: { x: I3, y: n3 - oe3 - pe2 }, w: ce3, h: pe2 }, L3 !== R2 && (R2 = L3, queueMicrotask(() => this.sync())), a2) {
        let e3 = Math.max(N2, n3 * 0.3), r3 = Math.max(4, ae3 + 2), i3 = t3 * 0.24;
        O2.lay = { abs: { x: t3 * 0.42, y: e3 }, w: i3, h: Math.max(40, n3 - e3 - r3) }, O2.fit(i3, Math.max(40, n3 - e3 - r3), fe3);
      } else {
        let e3 = { tw: d2(315, 144, 0), ch: d2(191, 91, 0) }, r3 = e3.tw + d2(16, 8, 0), i3 = ae3 + d2(29, 38, 0), a3 = (l2 ? 0.09 : 0.261) * e3.tw + e3.ch + d2(30, 20, 0), o3 = Math.max(N2, n3 - i3 - a3), s4 = Math.max(40, n3 - o3 - i3);
        O2.lay = { abs: { x: t3 * (c2 ? 0.757 : 0.721) - r3 / 2, y: o3 }, w: r3, h: s4 }, O2.fit(r3, s4, fe3, e3);
      }
    }));
    I2.add(m2), I2.add(re2), I2.add(O2), I2.add(h2), I2.add(x2), I2.add(ne2), I2.add(k2), I2.add(j2), I2.add(ie2), I2.add(P2), I2.add(le2), I2.add(F2), I2.fill = _t(e2, new q(r2, {}), 6, true);
    let fe2 = ``, L2 = ``, R2 = a2 ? 118 : c2 ? 280 : 300;
    this.sync = () => {
      let e3 = W.sec, t3 = H, i2 = E(t3, e3), s3 = N(t3), c3 = se(t3, e3), l3 = be.wallet.ngoc, u3 = this.run;
      m2.src(de(`bg/${i2.bg}`)), O2.tint = i2.tint ?? G.gold300, y2.text = U.kyDuyen(i2.id), ee2.shown = M(i2, e3), g2.tx.text = z(`ui.kd.wish`), ee2.tx.text = z(`ui.avatar.new`), oe2.text = z(`ui.kd.detail`), ce2.text = z(`ui.kd.sparkLink`), ne2.set({ text: z(`ui.kd.fxSkinBtn`) }), ne2.shown = !!o[i2.outfit]?.fxSkin && _n();
      let d3 = D(i2), f3 = i2.prem ? [`all`, ...d3] : d3;
      i2.id !== this.pickFor && (this.pickFor = i2.id, this.pick = i2.prem ? `all` : `outfit`), f3.includes(this.pick) || (this.pick = `outfit`), S2.text = B(u3.held), w2.text = `${B(s3.pts)} ${z(`ui.kd.ptsShort`)}`;
      let p3 = `${this.pick}|${i2.id}|${wn()}|${R2}`;
      p3 !== fe2 && (fe2 = p3, re2.replace((e4) => {
        if (e4.lay.align = `center`, e4.lay.justify = `end`, this.pick === `all` && i2.prem && H.sect) {
          let t5 = i2.prem, n3 = R2, o2 = Math.round(re2.lay.w ?? n3 * 1.65), s4 = Math.round(n3 * 1.35), c4 = Math.round(s4 / 1.73), l4 = e4.add(new q(r2, { w: o2, h: Math.round(n3 * 1.62) }));
          l4.add(new X(r2, { abs: { x: 0, b: Math.round(n3 * 0.08) }, w: s4, h: c4 }, Ot(t5.mount)));
          let u4 = we(i2, `all`, Cn()), d4 = Math.round((o2 - n3 * 0.95) / 2 + n3 * 0.08);
          l4.add(new Je(r2, { abs: { x: d4, b: 0 } }, u4, n3, 0, void 0, { cosmeticsOnly: true, frame: () => [I2, 0, 0, I2.w, I2.h], ceil: () => h2 })).breathe(400);
          let f4 = Math.round(n3 * (a2 ? 0.4 : 0.35));
          l4.add(new q(r2, { abs: { x: Math.max(0, d4 - f4), b: Math.round(n3 * 0.18) }, w: f4, h: f4 })).add(new dt(r2, { abs: { x: 0, y: 0 } }, { ...Cn(), size: f4, avatar: Ce(), frame: i2.frame, outfit: i2.outfit, motion: true }));
        } else if (this.pick === `frame`) {
          let t5 = a2 ? 86 : 150;
          e4.add(new q(r2, { w: t5, h: t5 })).add(new dt(r2, { abs: { x: 0, y: 0 } }, { ...Cn(), size: t5, avatar: Ce(), frame: i2.frame, outfit: i2.outfit, motion: true }));
        } else if (this.pick === `mount`) {
          let t5 = Math.round(Math.min(re2.lay.w ?? R2 * 1.15, R2 * 1.8) * 0.9);
          e4.add(new q(r2, { pad: [0, 0, 22, 0] })).add(new X(r2, { w: t5, h: Math.round(t5 / 1.2) }, Ot(C(i2, `mount`))));
        } else if (H.sect) {
          let t5 = this.pick === `layer` || this.pick === `spirit` ? C(i2, this.pick) : void 0, n3 = t5 ? o[t5]?.slot : void 0, a3 = we(i2, this.pick, Cn());
          n3 === `spirit` ? e4.add(new q(r2, { w: Math.round(R2 * 1.35), h: Math.round(R2 * 1.18) })).add(new Je(r2, { abs: { x: 0, y: 0 } }, a3, R2, 0, void 0, { cosmeticsOnly: true, frame: () => [I2, 0, 0, I2.w, I2.h], ceil: () => h2 })).breathe(400) : e4.add(new Je(r2, {}, a3, R2, 0, void 0, { cosmeticsOnly: true, frame: () => [I2, 0, 0, I2.w, I2.h], ceil: () => h2 })).breathe(400);
        }
        let t4 = (e5) => [...e5 instanceof Je || e5 instanceof dt ? [e5.ready] : e5 instanceof X ? [e5.loaded] : [], ...e5.kids.flatMap(t4)];
        return Promise.all(t4(e4));
      }, (e4) => n2.crash(e4))), k2.text = z(a2 ? `ui.kd.pityTiny` : `ui.kd.pityShort`, { n: Math.max(1, 100 - s3.pity) });
      let _3 = u3.phase !== `idle`;
      j2.set(z(`ui.kd.draw1`), c3 ? null : u3.cost(1), l3, c3 ? z(`ui.kd.freeToday`) : ``, _3 && u3.lastN === 1, !!c3), ie2.set(z(`ui.kd.draw10`), u3.cost(10), l3, ``, _3 && u3.lastN === 10, !c3);
      let v3 = u3.khoa, b3 = be.shop.loaded;
      T2.set({ text: ``, tip: b3 && v3.left ? `${z(`ui.kd.buyFor`, { n: v3.KE.price })} · ${z(`ui.kd.khoaRow`, { left: v3.left, max: v3.limit })}` : ``, disabled: !b3 || !v3.left, busy: u3.buyP.on, reason: b3 ? v3.left ? z(`ui.kd.khoaRow`, { left: v3.left, max: v3.limit }) : z(`ui.kd.khoaOut`, { time: Te(te(v3.KE.limit.per, e3) - e3) }) : z(`ui.kit.loadLate`) }), O2.phase = u3.phase;
      let x3 = [U.kyDuyen(i2.id), w2.text, S2.text, ee2.shown, ne2.shown, this.pick, !!i2.prem, g2.tx.text, me.locale, !!c3].join(`|`);
      x3 !== L2 && (L2 = x3, I2.replace()), u3.sync(), this.reveal.sync();
    }, e2.watch(() => this.sync());
  }
  sync = () => {
  };
  sparkPop(e2) {
    let t2 = E(H, W.sec), n2 = D(t2), r2 = [], i2 = null, a2 = ``, o2 = () => {
      let e3 = N(H), o3 = n2.filter((e4) => Dt(C(t2, e4))).length;
      i2 && (i2.text = z(`ui.kd.wishOwned`, { n: o3, max: n2.length }) + (t2.prem && _n() ? ` · ${z(`ui.kd.setHint`)}` : ``));
      let s2 = wn();
      for (let [n3, i3] of r2) {
        let r3 = C(t2, n3);
        s2 !== a2 && Dn(i3.root, i3.art, n3, r3, i3.aw, i3.ah), i3.fill({ name: Tt(n3, r3), cost: P(r3) ?? 0, pts: e3.pts, have: Dt(r3), on: n3 === this.pick, why: c[r3] && !H.sword ? z(`ui.kd.needSwordRide`) : `` });
      }
      a2 = s2;
    };
    qt(this.ctx.w.scene, { title: `${z(`ui.kd.sparkLink`)} · ${U.kyDuyen(t2.id)}`, sub: z(`ui.kd.sparkSub`), n: n2.length, pts: () => `${B(N(H).pts)} ${z(`ui.kd.ptsShort`)}`, cards: (e3, t3) => (r2 = n2.map((n3) => [n3, new Xt(e3, t3, () => {
      this.pick = n3, this.sync(), o2(), e3.dirty();
    }, () => this.spark(n3))])).map(([, e4]) => e4), foot: (e3, t3, n3) => {
      i2 = Zt(t3, e3, n3, [15, 11], ``);
    }, paint: o2 });
  }
  spark(e2) {
    if (e2 === `all`) return;
    let t2 = E(H, W.sec), n2 = C(t2, e2);
    this.run.spark(n2, P(n2), () => Dt(n2), () => Et({ id: n2, slot: e2, dup: 0 }));
  }
  more(e2) {
    let n2 = W.sec, r2 = E(H, n2), i2 = b[ie(n2)].token, a2 = D(r2), s2 = this.pick;
    Vt(this.ctx.w.scene, e2, { title: U.kyDuyen(r2.id), lore: U.kyDuyenDesc(r2.id), feed: true, oddsTab: bn(), rules: [[`ky-duyen`, z(`ui.kd.wishNote`)], [`ky-duyen-thiem`, vn(r2)]], build: (e3, l2, d2) => {
      let f2, p2, m2;
      if (s2 === `all`) {
        let e4 = a2.map((e5) => C(r2, e5)), n3 = e4.filter(Dt).length;
        f2 = `${U.kyDuyen(r2.id)} · ${z(`ui.kd.wishOwned`, { n: n3, max: e4.length })}`, p2 = [...Ee(t(e4.map((e5) => c[e5]?.mods ?? (o[e5] ? h(o[e5]) : {})))), ...r2.prem && _n() ? [z(`ui.kd.fullSetTitle`, { title: U.title(r2.prem.title) })] : []].join(` · `), m2 = n3 === e4.length;
      } else {
        let e4 = C(r2, s2), t2 = o[e4], n3 = c[e4];
        f2 = `${Mt(e4)} · ${Tt(s2, e4)}`, p2 = n3 ? Ee(n3.mods ?? {}).join(` · `) : [...Ee(h(t2)), z(`ui.kd.points`, { n: u[t2.tier] ?? 0 })].join(` · `), m2 = Dt(e4);
      }
      let g2 = Ht(l2, e3, f2);
      if (g2.add(new Y(l2, {}, { px: l2.fs(`xs`), weight: 500, color: J.up }, 1.45, 0, p2)).setWrap(d2), m2 && g2.add(new q(l2, { dir: `row` })).add(new He(l2, {}, { text: z(`ui.kd.owned`), tone: `success`, icon: `check-mark` })), o[r2.outfit]?.fxSkin && _n() && (s2 === `all` || s2 === `outfit`)) {
        g2.add(new Y(l2, {}, { px: l2.fs(`xs`), weight: 700, color: G.purple600 }, 1.45, 0, z(`ui.kd.fxSkin`))).setWrap(d2);
        let e4 = g2.add(new q(l2, { dir: `row` })).add(new We(l2, {}, { size: V.row, variant: `line`, icon: `sparkles`, text: z(`ui.kd.fxSkinBtn`) }, () => {
          Le(), this.skinPop(e4, r2);
        }));
      }
      let _2 = Ht(l2, e3, z(`ui.vt.v2.each`)), v2 = _2.add(new rt(l2, { w: d2 }, 6, 6, `start`));
      for (let e4 of le(r2)) {
        if (`excl` in e4) continue;
        let t2 = `hon` in e4 ? { id: i2, qty: e4.hon } : e4.reward.items?.[0], n3 = `reward` in e4 ? e4.reward.linhThach ?? 0 : 0;
        t2 ? Lt(l2, v2, t2, 34, `kd-xam-${t2.id}`) : n3 && zt(l2, v2, new ct(l2, {}, { glyph: ot.linhThach, amount: n3, name: z(`ui.money.linhThach`) }, 34), z(`ui.money.linhThach`));
      }
      _2.add(new Y(l2, {}, { px: l2.fs(`xs`), weight: 600, color: J.body }, 1.45, 0, `${z(`ui.kd.honWeek`, { name: U.item(i2) })} · ${Te(re(n2) - n2)}`)).setWrap(d2);
    } });
  }
  skinPop(e2, t2) {
    let n2 = H.appearance?.gender === `nam` ? `nam` : `nu`, r2 = this.ctx.w.scene;
    Be(r2, { x: r2.scale.width / 2, y: r2.scale.height / 2, w: 0, h: 0 }, (e3, i2, a2) => {
      let o2 = Ve(r2, 640), s2 = o2 - 28, [c2, l2] = Ft(t2), u2 = e3.add(new q(a2, { w: o2, h: Math.round(o2 * gn.h / gn.w), shrink: 0 })), d2 = u2.add(new at(a2, { abs: { x: 0, y: 0 }, w: o2, h: u2.lay.h }, gn));
      Qe(a2, u2, o2, z(`ui.kd.fxSkinTitle`, { name: U.kyDuyen(t2.id) }));
      let f2 = e3.add(new q(a2, { dir: `col`, align: `stretch`, gap: 6, pad: [2, 14] })), p2 = f2.add(new q(a2, { dir: `row`, gap: 6 })), m2 = f2.add(new Y(a2, {}, { px: a2.fs(`sm`), weight: 500, color: J.body }, 1.45, 0, ``));
      m2.setWrap(s2), f2.add(new Y(a2, {}, { px: a2.fs(`sm`), weight: 700, color: c2 >= l2 ? J.up : J.title }, 1.45, 0, c2 >= l2 ? z(`ui.kd.fxSkinDone`) : z(`ui.kd.fxSkinHave`, { n: c2, max: l2 }))).setWrap(s2);
      let h2 = (e4) => {
        n2 = e4, g2.forEach((t3, n3) => t3.set({ on: (n3 ? `nam` : `nu`) === e4 })), d2.src(R(`art/skin-${t2.outfit}-${e4}`)), m2.text = z(e4 === `nu` ? `ui.kd.fxSkinNu` : `ui.kd.fxSkinNam`), it(m2);
      }, g2 = [`nu`, `nam`].map((e4) => p2.add(new Ue(a2, {}, { text: z(`ui.kd.fxSkinGen.${e4}`), on: e4 === n2 }, () => h2(e4))));
      h2(n2);
    }, { width: 640, place: `center`, bleed: true });
  }
  openWish() {
    this.wishBtn && this.wishPop(this.wishBtn);
  }
  tapReveal() {
    this.reveal.tap();
  }
  openOdds() {
    this.oddChip && this.oddsPop(this.oddChip);
  }
  openMore() {
    this.oddChip && this.more(this.oddChip);
  }
  openSpark() {
    this.oddChip && this.sparkPop(this.oddChip);
  }
  openBuy() {
    this.oddChip && this.buyPop(this.oddChip);
  }
  oddChip = null;
  openReveal(e2) {
    return kn(this.ctx.w.scene, this.run, e2);
  }
  oddsPop(e2) {
    xn(this.ctx.w.scene, e2);
  }
  wishPop(e2) {
    let t2 = E(H, W.sec), n2 = this.ctx.w.scene, r2 = W.sec, i2 = _.filter((e3) => ae(e3, r2));
    Wt(n2, { title: z(`ui.kd.wishTitle`), w: [694, 357], rad: [18, 14], tpx: [30, 16], gap: [10, 8], x: [[42, 26], [1, 13], [-2, 6]], pad: [[13, 10], [19, 6], [13, 9], [21, 6]], left: [false, true] }, (e3, n3, r3) => {
      let a2 = V.narrow, o2 = Z(n3, $([0, 10]));
      o2 && (e3.kids[0].lay.pad = [0, 0, 0, o2]), Zt(n3, e3, r3, [16, 10.5], z(`ui.kd.wishSub`));
      let s2 = Z(n3, $([9, 4])), c2 = a2 ? Math.floor((r3 - 3 * s2) / 4) : Z(n3, 157), l2 = Z(n3, $([187, 119])), u2 = e3.add(new q(n3, { dir: `col`, align: `center`, gap: Z(n3, $([14, 9])), pad: [Z(n3, $([4, 4])), 0, 0, 0] })), d2 = i2.map((e4) => [e4, new Jt(n3, c2, l2, { bg: L(`bg/${e4.bg}`), look: H.sect ? { ...Cn(), outfit: e4.outfit } : null }, U.kyDuyen(e4.id), () => b2(e4))]);
      for (let e4 = 0; e4 < d2.length; e4 += 4) {
        let t3 = u2.add(new q(n3, { dir: `row`, gap: s2 }));
        for (let [, n4] of d2.slice(e4, e4 + 4)) t3.add(n4);
      }
      e3.add(Gt(n3));
      let f2 = e3.add(new q(n3, { dir: `row`, align: `center`, justify: `between`, gap: Z(n3, 12), pad: [Z(n3, $([4, 4])), 0, 0, o2] })), p2 = f2.add(new q(n3, { dir: a2 ? `col` : `row`, align: a2 ? `start` : `center`, gap: Z(n3, $([16, 2])), shrink: 1 })), m2 = ht(n3, $([21, 14])), h2 = p2.add(new Y(n3, {}, { px: m2, weight: 800, color: J.title }, 1.2, 0));
      a2 || p2.add(new K(n3, {}, { px: ht(n3, 21), weight: 500, color: `#c3cad8` }, `│`));
      let g2 = p2.add(new K(n3, {}, { px: ht(n3, $([16, 11])), weight: 700, color: J.sub })), _2 = Z(n3, $([196, 134])), v2 = f2.add(new We(n3, { h: Z(n3, $([46, 37])) }, { variant: `gold`, text: z(`ui.kd.wishThis`), dims: { w: _2 }, px: ht(n3, $([21, 15.5])) }, () => {
        Le(), this.run.wish(y2.id);
      })), y2 = t2, b2 = (e4) => {
        y2 = e4;
        for (let [n4, r4] of d2) r4.set(n4.id === e4.id, n4.id === t2.id, n4.id === t2.id ? z(`ui.vt.aim`) : n4.prem ? z(`ui.kd.premTag`) : ``);
        h2.text = U.kyDuyen(e4.id), g2.text = z(`ui.kd.wishOwned`, { n: D(e4).filter((t3) => Dt(C(e4, t3))).length, max: D(e4).length });
        let i3 = a2 ? 0 : (p2.kids[1].measure(), g2.measure(), p2.kids[1].mw + g2.mw + 2 * Z(n3, 16));
        Kt(h2, m2, r3 - o2 - _2 - Z(n3, 12) - i3), v2.set({ variant: e4.id === t2.id ? `line` : `gold`, text: e4.id === t2.id ? z(`ui.vt.aim`) : z(`ui.kd.wishThis`), disabled: e4.id === t2.id }), n3.dirty();
      };
      b2(t2);
    });
  }
  buyPop(e2) {
    let t2 = this.run.khoa;
    be.shop.loaded && t2.left && Yt(this.ctx.w.scene, { title: U.item(i), icon: `ky-duyen-thiem`, price: t2.KE.price, left: t2.left, limit: t2.limit, unit: z(`ui.kd.unit.thiem`), onBuy: (e3) => {
      Le(), this.run.buy(e3);
    } });
  }
};
function kn(e2, t2, n2) {
  let r2 = !!t2.sparkCards, a2 = t2.lastN, o2 = E(H, W.sec), s2 = n2.length + n2.reduce((e3, t3) => e3 + (t3.dup ?? 0), 0);
  return new $t(e2, { cards: n2, title: r2 ? z(`ui.kd.sparkGot`) : z(`ui.kd.gotN`, { n: n2.length }), splash: z(r2 ? `ui.kd.splashSpark` : `ui.kd.splashXam`), onclose: () => {
    r2 ? t2.sparkCards = null : t2.cards = null;
  }, strip: { bg: de(`bg/${o2.bg}`), art: (e3, t3, n3, r3) => {
    let i2 = e3.add(new En(t3)), a3 = Math.min(n3 * 0.46, r3 * 1.7);
    i2.lay = { abs: { x: (n3 - a3) / 2, y: 0 }, w: a3, h: r3 }, i2.fit(a3, r3), i2.tint = o2.tint ?? G.gold300, i2.phase = `pop`;
  } }, line: r2 ? void 0 : () => `${z(`ui.kd.dupShort`, { n: B(s2) })} · ${z(`ui.kd.pityTiny`, { n: Math.max(1, 100 - N(H).pity) })}`, tag: (e3) => e3.rank !== `small` && !e3.icon ? z(`ui.kd.exclusive`) : ``, again: r2 ? void 0 : { text: z(a2 === 100 ? `ui.kd.again100` : a2 === 1 ? `ui.kd.again1` : `ui.kd.again10`), glyph: `ky-duyen-thiem`, label: U.item(i), cost: () => t2.cost(a2), go: () => Rt(e2, null, t2, a2, () => {
    t2.cards = null;
  }) } });
}
export { Cn as a, pn as c, on as d, rn as f, xn as i, tn as l, On as n, kn as o, Sn as r, dn as s, En as t, hn as u };
