// Thiên Kiếp Lục — src/game/core/petDivine.v2.js
import { r as e } from "./rolldownRuntime.js";
import { $ as t, U as n, V as r, at as i, rt as a, tt as o } from "./client.js";
import { Ia as s, Ip as c, Mp as l, Np as u, Op as d, Pp as f, Rp as p, Sp as m, Tp as h, jp as ee, vp as g } from "../data/maps.js";
import { oo as _ } from "../data/tongVan.js";
import { $r as v, ic as y } from "../data/tinhVuc.js";
import { ct as b, lt as x, pt as S, st as C } from "../data/companion.v2.js";
import { I as te } from "../data/liveops.js";
import { a as ne, n as re, r as w } from "./petDivine.js";
import { n as T } from "../data/artIndex.js";
import { _ as E, d as D, i as ie, r as ae, v as O, y as k } from "./i18nTranslator.js";
import { c as A, r as j } from "./gameSessionStore.js";
import { d as M, u as N } from "./responsiveUiScaler.js";
import { tt as oe } from "../hud/BossDamageRankingHud.js";
import { t as P } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as F } from "./indexClient.js";
import { Jo as I, ca as L, da as R, o as z, ya as B } from "../network/net.js";
import { h as V } from "../hud/PartyAndTargetFramesHud.js";
import { C as se } from "../ui/copy.js";
import "./assets.js";
import { t as ce } from "../engine/phaser.js";
import { L as le, M as H, P as U, Q as W, R as ue, U as G, dt as de, i as fe, n as K, r as q, tt as pe, ut as me } from "../ui/canvasFlexLayoutNode.js";
import { r as he } from "../ui/parts.js";
import { I as ge } from "../ui/layout.js";
import { F as _e, M as J, N as ve, S as ye, c as be, f as xe } from "../ui/pop.js";
import { a as Se } from "../ui/scroll.js";
import { O as Ce, T as we, c as Te, t as Y } from "../ui/canvasButtonsAndInputs.js";
import { Bt as Ee, J as De, X as Oe, ct as ke, it as Ae, l as je, o as Me } from "../ui/window.js";
import { t as Ne } from "./art.js";
import { t as Pe } from "../ui/mauPick.js";
import { A as Fe, ot as Ie, u as Le } from "../data/companion.js";
import "./soPage.js";
import { t as Re } from "./divine.js";
var ze = e(ce(), 1), Be = () => O.dev === `phone`, Ve = () => Be() && k.w <= 360, He = () => O.dev === `tablet` && k.max > k.w, Ue = () => Be() || He(), X = (e2, t2, n2 = t2, r2) => ue(O.narrow ? n2 : t2, e2) ?? (O.short && r2 !== void 0 ? r2 : (O.narrow ? n2 : t2) * G() / M()) * U(t2), Z = (e2, t2, n2 = t2, r2) => le(e2, O.narrow ? n2 : t2) ?? (O.short && r2 !== void 0 ? r2 : Ae((O.narrow ? n2 : t2) / N(), e2)), We = (e2, t2 = `#ffffff`) => ({ ..._e(e2, t2, Math.max(3, e2 * 0.2)), weight: 800, ls: -0.05 * e2 / G() }), Ge = (e2, t2) => {
  let n2 = e2.set.bind(e2);
  return e2.set = (r2) => (n2(r2), e2.lay.h = t2, e2), e2.lay.h = t2, e2;
}, Ke = (e2, t2) => {
  for (let n2 of e2.kids) n2 instanceof K ? n2.style({ px: t2 }) : Ke(n2, t2);
}, Q = (e2) => Z({ k: H() }, e2[0], e2[1]);
function qe(e2, t2, n2) {
  let r2 = t2.pad.map(Q);
  return Ce(e2, { x: e2.scale.width / 2, y: e2.scale.height / 2, w: 0, h: 0 }, (i2, a2, o2) => {
    let s2 = (O.short ? we(e2, t2.w[0]) : Math.min(Z(o2, t2.w[0], t2.w[1]), we(e2, t2.w[0]))) - (t2.bleed ? 0 : r2[1] + r2[3]), c2 = i2.add(new q(o2, { dir: `col`, align: `stretch`, gap: Z(o2, t2.gap[0], t2.gap[1]), w: s2 }));
    a2.lay.justify = `center`, t2.foot && (a2.lay.pad = [Z(o2, t2.foot[0][0], t2.foot[0][1]), r2[1], Z(o2, t2.foot[1][0], t2.foot[1][1]), r2[3]]), n2(c2, o2, s2, a2);
  }, { width: Math.max(Q(t2.w), t2.w[0]) + 4, fit: true, place: `center`, cloud: false, closeDisc: Q(t2.x[0]), closeAt: { r: Q(t2.x[1]), y: Q(t2.x[2]) }, pad: t2.bleed ? [0, 0, 0, 0] : r2, bleed: t2.bleed });
}
function Je(e2, t2, n2, r2) {
  let i2 = r2.medal ? Z(t2, r2.medal.d[0], r2.medal.d[1]) : 0, a2 = r2.gap ? Z(t2, r2.gap[0], r2.gap[1]) : Z(t2, 16, 10), o2 = r2.padR ? Z(t2, r2.padR[0], r2.padR[1]) : 0, s2 = e2.add(new q(t2, { dir: `row`, align: `center`, gap: a2, pad: [0, o2, 0, 0] }));
  r2.medal && s2.add(new De(t2, { shrink: 0 }, { size: i2, icon: r2.medal.icon, glyph: true }));
  let c2 = s2.add(new q(t2, { dir: `col`, align: r2.left ? `start` : `center`, grow: 1, shrink: 1, w: 0 })), l2 = X(t2, r2.px[0], r2.px[1]), u2 = c2.add(new J(t2, {}, { px: l2, weight: 800, color: pe.title }, 1.2, 0, r2.title)), d2 = n2 - o2 - (i2 ? i2 + a2 : 0);
  return ve(u2, l2, d2, 0.7), u2.measure(), u2.mw > d2 + 0.5 && u2.setWrap(d2), r2.under?.(c2), { row: s2, col: c2, title: u2 };
}
function Ye(e2, t2, n2) {
  let r2 = Z(e2, t2.h[0], t2.h[1]), i2 = X(e2, t2.px[0], t2.px[1]), a2 = Ge(new Y(e2, { shrink: 0 }, { size: `lg`, variant: t2.variant, icon: t2.icon, text: t2.text, disabled: t2.disabled, offLive: t2.offLive, reason: t2.reason, busy: t2.busy, dims: { h: r2, minW: Z(e2, t2.minW[0], t2.minW[1]), pad: [0, Z(e2, t2.padX[0], t2.padX[1])], gap: Z(e2, 12, 8) }, px: i2, iconSize: Z(e2, t2.ic[0], t2.ic[1]) }, n2), r2);
  if (t2.need !== void 0 && t2.have !== void 0) {
    let n3 = t2.variant === `danger` ? `#ffffff` : W.ink900, o2 = new q(e2, { dir: `row`, align: `center`, gap: Z(e2, 6, 4), shrink: 0, pad: [0, t2.sep ? Z(e2, 14, 8) : 0, 0, 0] });
    o2.add(new K(e2, {}, { px: i2, weight: 900, color: t2.have < t2.need ? t2.variant === `danger` ? `#ffffff` : W.danger : n3 }, D(t2.have))), o2.add(new K(e2, {}, { px: i2, weight: 900, color: n3 }, `/ ${D(t2.need)}`)), a2.add(o2);
    let s2 = a2.kids.indexOf(a2.label);
    if (a2.kids.splice(a2.kids.indexOf(o2), 1), a2.kids.splice(s2, 0, o2), t2.sep) {
      let n4 = new fe(e2, { w: Math.max(1, Z(e2, 1.5, 1)), h: Math.round(r2 * 0.55), shrink: 0 }, `cmp-sep-${t2.variant}`, { r: 0, fill: t2.variant === `danger` ? `rgba(255,255,255,0.45)` : `rgba(120,80,10,0.3)` });
      a2.add(n4), a2.kids.splice(a2.kids.indexOf(n4), 1), a2.kids.splice(s2 + 1, 0, n4);
    }
  }
  return a2;
}
var Xe = class {
  #e = a(t({ tab: `pet`, pick: ``, callName: ``, allyPick: ``, ringPick: ``, naming: false }));
  get ui() {
    return r(this.#e);
  }
  set ui(e2) {
    o(this.#e, e2, true);
  }
  #t = i(() => v(j));
  get lvl() {
    return r(this.#t);
  }
  set lvl(e2) {
    o(this.#t, e2);
  }
  #n = i(() => j.inventory ?? []);
  get inv() {
    return r(this.#n);
  }
  set inv(e2) {
    o(this.#n, e2);
  }
  #r = i(() => j.pets?.list ?? []);
  get pets() {
    return r(this.#r);
  }
  set pets(e2) {
    o(this.#r, e2);
  }
  #i = i(() => j.pets?.out);
  get outUid() {
    return r(this.#i);
  }
  set outUid(e2) {
    o(this.#i, e2);
  }
  #a = i(() => this.pets.find((e2) => e2.uid === this.outUid));
  get outPet() {
    return r(this.#a);
  }
  set outPet(e2) {
    o(this.#a, e2);
  }
  #o = i(() => j.pets?.guard ?? []);
  get guards() {
    return r(this.#o);
  }
  set guards(e2) {
    o(this.#o, e2);
  }
  #s = i(() => this.pets.find((e2) => e2.uid === this.ui.pick) ?? this.outPet ?? this.pets[0]);
  get sel() {
    return r(this.#s);
  }
  set sel(e2) {
    o(this.#s, e2);
  }
  #c = i(() => y(this.inv, `thuNoan`) + this.inv.reduce((e2, t2) => e2 + (h(t2.id) ? t2.qty : 0), 0));
  get eggs() {
    return r(this.#c);
  }
  set eggs(e2) {
    o(this.#c, e2);
  }
  #l = i(() => !j.pets?.gift && this.lvl >= 9);
  get canGift() {
    return r(this.#l);
  }
  set canGift(e2) {
    o(this.#l, e2);
  }
  #u = i(() => new Set(S(j)));
  get book() {
    return r(this.#u);
  }
  set book(e2) {
    o(this.#u, e2);
  }
  #d = i(() => L(F.sec));
  get dots() {
    return r(this.#d);
  }
  set dots(e2) {
    o(this.#d, e2);
  }
  #f = i(() => Fe(j.allyDay, F.sec));
  get day() {
    return r(this.#f);
  }
  set day(e2) {
    o(this.#f, e2);
  }
  #p = i(() => R.allies ? Ie(R.allies.list) : null);
  get allies() {
    return r(this.#p);
  }
  set allies(e2) {
    o(this.#p, e2);
  }
  #m = i(() => R.partner?.partner ?? null);
  get pv() {
    return r(this.#m);
  }
  set pv(e2) {
    o(this.#m, e2);
  }
  #h = i(() => this.pv?.love ?? 0);
  get love() {
    return r(this.#h);
  }
  set love(e2) {
    o(this.#h, e2);
  }
  #g = i(() => C(this.love));
  get loveLv() {
    return r(this.#g);
  }
  set loveLv(e2) {
    o(this.#g, e2);
  }
  #_ = i(() => b(this.love));
  get loveNext() {
    return r(this.#_);
  }
  set loveNext(e2) {
    o(this.#_, e2);
  }
  #v = i(() => x({ partnerDay: j.partnerDay ?? R.partner?.day }, s(F.sec)));
  get pday() {
    return r(this.#v);
  }
  set pday(e2) {
    o(this.#v, e2);
  }
  #y = i(() => this.pv ? Math.floor((F.sec - this.pv.since) / 864e5) : 0);
  get days() {
    return r(this.#y);
  }
  set days(e2) {
    o(this.#y, e2);
  }
  #b = i(() => this.inv.filter((e2) => e2.id in g));
  get rings() {
    return r(this.#b);
  }
  set rings(e2) {
    o(this.#b, e2);
  }
  #x = i(() => this.rings.find((e2) => e2.uid === this.ui.ringPick)?.uid ?? this.rings[0]?.uid);
  get ringUid() {
    return r(this.#x);
  }
  set ringUid(e2) {
    o(this.#x, e2);
  }
}, Ze = { lietDiem: W.rose500, hanBang: W.navy500, hoChu: W.gold500, hapHuyet: W.jade500 }, Qe = (e2, t2) => {
  let n2 = Re(e2, t2), r2 = P.petSkill(e2);
  return n2.startsWith(r2) ? n2.slice(r2.length).replace(/^\s*[:：]\s*/, ``) : n2;
}, $;
function $e(e2, i2, s2, h2) {
  let g2 = e2.w.scene, v2 = O.narrow, y2 = O.short, b2 = f.reduce((e3, t2) => w(j.pets, t2) > w(j.pets, e3) ? t2 : e3, f[0]), x2 = h2 ?? ($ && $.uid === s2 ? $.id : b2), S2 = a(t(x2));
  $ = { uid: s2, id: x2 };
  let C2 = new V(), D2 = () => j.pets?.list.find((e3) => e3.uid === s2), k2 = null, M2 = null, N2 = null, L2 = ``, R2 = 0, ce2 = (t2) => e2.w.crash(t2);
  function le2(e3) {
    let t2 = Se(e3);
    Ce(g2, t2, (e4, t3, n2) => {
      e4.add(new Y(n2, {}, { text: E(`ui.companion.god.sources`), icon: `calendar`, variant: `line`, size: O.ctl }, () => {
        be(), B(l);
      }));
      let r2 = te(_[l], F.sec);
      e4.add(new Y(n2, {}, { text: E(`ui.nurture.buy`), icon: `treasure-pavilion`, variant: `line`, size: O.ctl, disabled: !r2.live, reason: `${E(`ui.activity.startsIn`, { left: se(r2.from - F.sec) })} · ${ie(r2.from, true)}` }, () => {
        be(), I(`pet`);
      }));
    }, { width: 220, place: `side`, over: xe(g2, t2) });
  }
  function H2() {
    if (!k2 || !M2 || !N2) return;
    let e3 = N2, t2 = D2(), n2 = w(j.pets, r(S2)), i3 = re(n2), a2 = t2 ? ne(j.pets, t2, r(S2)) : `pet`;
    k2.clear(), M2.clear();
    let l2 = R2, h3 = l2 - 2 * Z(e3, 22, 12), g3 = Z(e3, 270, 184, Math.round(l2 * 0.36)), _2 = ke(e3, k2, l2, g3, T(`art/pet-god-court`), [0.5, 0.62]);
    _2.add(new Te(e3, { abs: { x: Z(e3, 18, 12), y: Z(e3, 12, 9) }, w: Z(e3, 30, 22), h: Z(e3, 30, 22) }, E(`ui.companion.god.title`), [[`book-aura`, E(`ui.companion.god.hint`)], [`hourglass`, E(`ui.companion.god.calm`, { s: ee / 1e3, skill: P.petSkill(`hoChu`) })], [`calendar`, E(`ui.companion.god.event`, { n: u.reduce((e4, t3) => e4 + t3.pages, 0), pages: 100 })]]));
    let b3 = y2 ? Math.round(Math.min(g3 * 0.24, l2 * 0.12)) : Z(e3, 75, 41), x3 = Math.round(g3 * (y2 ? 0.8 : v2 ? 0.84 : 0.72)), te2 = (t3, n3, r2, i4) => _2.add(new ye(e3, { abs: { x: Math.round(t3 - r2 / 2), y: Math.round(n3 - r2 / 2) }, w: r2, h: r2 }, (e4, t4, n4, r3) => {
      let a3 = e4.createRadialGradient(n4 / 2, r3 / 2, 0, n4 / 2, r3 / 2, n4 / 2);
      a3.addColorStop(0, `rgba(255,250,225,0.95)`), a3.addColorStop(0.35, me(Ze[i4], 0.45)), a3.addColorStop(1, me(Ze[i4], 0)), e4.fillStyle = a3, e4.fillRect(0, 0, n4, r3);
    })).update(i4);
    if (v2) {
      let t3 = Math.round(b3 * (y2 ? 1.75 : 2.3)), n3 = Math.round(g3 * 0.33);
      te2(l2 / 2, n3, Math.round(t3 * 1.9), r(S2)), _2.add(new Ne(e3, { abs: { x: Math.round(l2 / 2 - t3 / 2), y: n3 - Math.round(t3 / 2) }, w: t3, h: t3 }, T(`icon/${d[r(S2)].icon}`), { shadows: [[3, 4, de(0.3)]] }));
    }
    let ie2 = v2 ? [0.2, 0.4, 0.6, 0.8] : [0.21, 0.43, 0.64, 0.83];
    (v2 ? [...f] : [f.find((e4) => e4 !== r(S2)), r(S2), ...f.filter((e4) => e4 !== r(S2)).slice(1)]).forEach((n3, i4) => {
      let a3 = n3 === r(S2), c2 = a3 && !v2, u2 = Math.round(b3 * (c2 ? 1.7 : 1)), f2 = l2 * ie2[i4], p2 = x3 - u2 - (c2 ? Math.round(b3 * 0.45) : 0), m2 = Math.round(f2 - u2 / 2), h4 = We(y2 ? e3.fs(c2 ? `xl` : `md`) : c2 ? X(e3, 25) : X(e3, 18, 13), a3 && v2 ? W.gold200 : `#ffffff`);
      a3 && te2(f2, p2 + u2 / 2, Math.round(u2 * (v2 ? 1.6 : 1.9)), n3);
      let ee2 = _2.add(new Ne(e3, { abs: { x: m2, y: p2 }, w: u2, h: u2 }, T(`icon/${d[n3].icon}`), { shadows: [[3, 4, de(0.3)]] }));
      t2?.divineOn === n3 && _2.add(new q(e3, { abs: { x: m2 + u2 - 18, y: p2 + u2 - 20 } })).add(new he(e3, 20, `check-mark`));
      let g4 = Math.round(l2 * (c2 ? 0.24 : v2 ? 0.2 : 0.19));
      _2.add(new J(e3, { abs: { x: Math.round(f2 - g4 / 2), y: p2 + u2 + 2 }, w: g4 }, { ...h4, align: `center` }, 1.15, 1, P.petSkill(n3))), ee2.onTap(() => {
        C2.on || (o(S2, n3, true), $ = { uid: s2, id: n3 });
      });
    });
    let F2 = k2.add(new q(e3, { dir: `col`, align: `stretch`, gap: Z(e3, 8, 6), pad: [0, Z(e3, 22, 12), 4, Z(e3, 22, 12)] }));
    F2.add(new J(e3, {}, { px: X(e3, 22.5, 16, e3.fs(`lg`)), weight: 800, color: pe.title, align: `center` }, 1.25, 2, `${P.petSkill(r(S2))} · ${n2 ? E(`ui.companion.god.rank`, { rank: n2, max: 5 }) : E(`ui.companion.god.none`)}`)).setWrap(h3), F2.add(new J(e3, {}, { px: X(e3, 14, 12.5, e3.fs(`sm`)), weight: 700, color: n2 < 5 ? W.jade700 : W.ink700, align: `center` }, 1.3, 4, n2 < 5 ? `${E(`ui.companion.god.study`, { rank: n2 + 1 })}${ae()}${Qe(r(S2), n2 + 1)}` : oe(Qe(r(S2), n2)))).setWrap(h3), t2?.divineOn === r(S2) && F2.add(new J(e3, {}, { px: e3.fs(`xs`), weight: 700, color: pe.up, align: `center` }, 1.3, 2, j.pets?.out === t2.uid ? E(`ui.companion.god.active`) : E(`ui.companion.god.idle`))).setWrap(h3);
    let I2 = F2.add(v2 ? new q(e3, { dir: `col`, align: `stretch`, gap: 6, pad: [4, 0, 0, 0] }) : new Le(e3, { pad: [4, 0, 0, 0] }, { gap: 12, rowGap: 8, end: true }));
    if (i3) {
      let t3 = v2 ? I2 : I2.add(new q(e3, { dir: `row`, align: `center`, gap: 12 })), n3 = t3.add(new q(e3, { dir: `row`, align: `center`, gap: 10, justify: `center` }));
      n3.add(Oe(new Ee(e3, {}, { item: p(r(S2)), have: A(p(r(S2))), need: i3.god, compact: true }))), n3.add(Oe(new Ee(e3, {}, { item: m(r(S2)), have: A(m(r(S2))), need: i3.base, compact: true }))), v2 || t3.add(new fe(e3, { w: 1, h: 44, shrink: 0 }, `god-sep`, { r: 0, fill: W.sky300 }));
    }
    let L3 = A(c), B2 = n2 >= 5, V2 = I2.add(v2 ? new je(e3, {}, { gap: 8, rowGap: 6, justify: `center`, align: `center`, width: () => h3 }) : new q(e3, { dir: `row`, align: `center`, gap: 8, justify: `end` }));
    V2.add(Oe(new Ee(e3, { shrink: 0 }, { item: c, have: L3, need: 100, compact: true })));
    let se2 = v2 ? void 0 : { minW: 110 };
    V2.add(new Y(e3, {}, { text: E(`ui.companion.god.craft`), size: O.row, variant: `line`, dims: se2, busy: C2.at(`craft`), disabled: C2.on || B2 || L3 < 100, reason: C2.on ? void 0 : E(B2 ? `ui.companion.god.max` : `ui.companion.god.sources`) }, () => {
      let e4 = r(S2), t3 = A(p(e4));
      C2.run(() => z(`petGodCraft`, { skill: e4, at: L3 }), { key: `craft`, until: () => A(p(e4)) !== t3 });
    }));
    let ce3 = V2.add(new Y(e3, {}, { text: E(`ui.kit.goFind`), icon: `compass`, size: O.row, variant: `line`, dims: se2 }, () => le2(ce3))), H3 = M2.add(new je(e3, {}, { gap: Z(e3, 42, 14, 10), rowGap: 4, align: `center`, justify: `center`, width: () => l2 })), U3 = t2?.divineOn === r(S2), ue3 = a2 === `pet` ? E(`ui.companion.god.needPet`) : a2 === `evo` ? E(`ui.companion.god.needEvo`) : a2 === `base` ? E(`ui.companion.god.needBase`, { skill: P.petSkill(r(S2)) }) : E(`ui.companion.god.none`), G2 = (t3, n3) => y2 ? void 0 : { h: Z(e3, 46, 33), minW: Z(e3, t3, n3) }, K2 = y2 ? void 0 : X(e3, 18, 14);
    if (H3.add(new Y(e3, {}, { text: E(U3 ? `ui.companion.god.remove` : `ui.companion.god.choose`), size: `lg`, variant: i3 ? `line` : `gold`, ...!i3 && { skin: Pe, ink: W.ink900 }, dims: G2(203, 123), px: K2, busy: C2.at(`equip`), disabled: C2.on || !U3 && !!a2, reason: C2.on ? void 0 : ue3 }, () => {
      if (!t2) return;
      let e4 = r(S2);
      C2.run(() => z(`petGodEquip`, { uid: t2.uid, ...U3 ? {} : { skill: e4 } }), { key: `equip`, until: () => t2.divineOn === (U3 ? void 0 : e4) });
    })), i3) {
      let t3 = A(p(r(S2))) < i3.god ? p(r(S2)) : m(r(S2)), a3 = t3 === p(r(S2)) ? i3.god : i3.base;
      H3.add(new Y(e3, {}, { text: E(`ui.companion.god.study`, { rank: n2 + 1 }), size: `lg`, variant: `gold`, skin: Pe, ink: W.ink900, dims: G2(270, 152), px: K2, busy: C2.at(`study`), disabled: C2.on || A(p(r(S2))) < i3.god || A(m(r(S2))) < i3.base, reason: C2.on ? void 0 : `${P.item(t3)} · ${E(`ui.companion.skillUpNeed`, { n: a3, have: A(t3) })}` }, () => {
        let e4 = r(S2);
        C2.run(() => z(`petGodStudy`, { skill: e4, at: n2 }), { key: `study`, until: () => w(j.pets, e4) !== n2 });
      }));
    }
    e3.dirty();
  }
  let U2 = Me(g2, Se(i2), { title: E(`ui.companion.god.title`), icon: `book-aura`, width: 660, pad: [0, 0, 0, 0] }, (e3, t2, n2, r2) => {
    k2 = e3, M2 = t2, N2 = n2, R2 = r2, e3.lay.gap = 0, t2.lay.pad = [Z(n2, 12, 8), 0, Z(n2, 18, 12), 0], t2.lay.justify = `center`, H2();
  }), ue2 = ge(() => {
    let e3 = D2(), t2 = JSON.stringify([r(S2), j.pets?.divine, e3?.divineOn, e3?.skills, e3?.skillLv, e3?.evo, j.pets?.out, A(c), f.map((e4) => [A(p(e4)), A(m(e4))]), C2.on, C2.key]);
    t2 !== L2 && (L2 = t2, n(() => {
      try {
        H2();
      } catch (e4) {
        ce2(e4);
      }
    }));
  });
  U2.top.c.once(ze.GameObjects.Events.DESTROY, () => {
    ue2(), C2.done();
  });
}
export { Je as a, X as c, Ue as d, He as f, qe as i, Z as l, Be as m, Xe as n, Ve as o, Ke as p, We as r, Ge as s, $e as t, Ye as u };
