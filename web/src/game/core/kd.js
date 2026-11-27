// Thiên Kiếp Lục — src/game/core/kd.js
import { U as e, V as t, rt as n, tt as r } from "./client.js";
import { s as i, u as a } from "./toastNoticeStore.js";
import { Al as o, Au as s, Cu as ee, El as c, Gf as l, Kl as te, Qs as u, no as ne, sp as re, wp as d, wu as ie, xp as ae } from "../data/maps.js";
import { au as f, ou as p, tc as oe } from "../data/tinhVuc.js";
import { a as m, u as h } from "../data/cosmetic.js";
import { Lt as se, in as ce } from "../data/liveops.js";
import { N as g, O as le, R as ue, T as de, U as _, W as v, _ as fe, a as y, j as pe, o as me, p as he, r as b, x as ge, z as _e } from "../data/kyDuyen.js";
import { v as x } from "../network/track.js";
import { c as S, n as C } from "../data/artIndex.js";
import { _ as w, d as T } from "./i18nTranslator.js";
import { a as E, c as D, r as O } from "./gameSessionStore.js";
import { d as ve } from "./windowManagerStore.js";
import { t as k } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { Yo as ye, ar as A, o as j, qo as M, ti as N } from "../network/net.js";
import { n as P } from "../engine/motion.js";
import { h as F } from "../hud/PartyAndTargetFramesHud.js";
import { H as be } from "./assets.js";
import { ct as I } from "../data/companion.js";
var L = (e2, t2) => w(e2 === `layer` || e2 === `spirit` ? `ui.cos.tab.${c[t2]?.slot ?? `back`}` : `ui.kd.slot.${e2}`), R = (e2) => C(`${c[e2]?.slot === `spirit` ? `spirit` : `back`}/${e2}`), xe = (e2) => c[e2]?.slot === `outfit`, z = (e2) => C(S(`ride/${e2}`) ? `ride/${e2}.big` : `ride/${e2}`), B = (e2) => {
  let t2 = be(e2);
  return C(S(t2) ? `${t2}.big` : t2);
}, Se = (e2) => `${T(e2)}%`, V = (e2) => {
  let t2 = E();
  return !!t2 && h(t2, e2);
}, Ce = (e2) => {
  let t2 = E();
  return !!t2 && fe({ ...t2, sword: O.sword }, e2);
}, H = (e2) => {
  let t2 = E();
  return t2 ? de({ ...t2, sword: O.sword }, e2) : [0, le(e2).length];
}, U = () => M.geoOff.includes(`kdSetReward`), we = (e2) => {
  let t2 = c[e2]?.fxSkin && !U() ? y(e2) : void 0;
  if (!t2) return;
  let n2 = E(), [r2, i2] = H(t2);
  return { b: t2, n: r2, max: i2, on: !!n2 && b({ ...n2, sword: O.sword }) === e2 };
}, Te = () => {
  let e2 = E(), t2 = e2 && { ...e2, sword: O.sword };
  return U() ? [] : o.filter((e3) => e3.fxSkin && (!t2 || m(t2, e3))).flatMap((e3) => {
    let n2 = y(e3.id);
    if (!n2) return [];
    let [r2, i2] = H(n2);
    return [{ id: e3.id, b: n2, n: r2, max: i2, done: r2 >= i2, wearing: t2?.cos?.on.outfit === e3.id, active: !!t2 && b(t2) === e3.id }];
  });
}, W = (e2) => l[e2] ? k.sword(e2) : c[e2] ? k.cos(e2) : e2, Ee = new Map(p.map((e2) => [f[e2].token, e2]));
function De(e2) {
  if (`reward` in e2) {
    let t3 = e2.reward.items?.[0], n2 = t3 && Ee.get(t3.id);
    return t3 && n2 ? { name: `${w(`ui.kd.tab.hon`)} ×${T(t3.qty)}`, sub: k.legend(n2), rank: `minor`, icon: u[t3.id]?.icon ?? `present` } : t3 ? { name: k.item(t3.id), sub: `×${T(t3.qty)}`, rank: `small`, icon: u[t3.id]?.icon ?? `present` } : { name: w(`ui.kd.lt`), sub: T(e2.reward.linhThach ?? 0), rank: `small`, icon: `gems` };
  }
  if (e2.slot === `mount`) return { name: W(e2.id), sub: L(e2.slot, e2.id), rank: `major`, img: z(e2.id), fit: `ride`, fresh: !e2.dup, dup: e2.dup };
  let t2 = c[e2.id];
  return { name: k.cos(e2.id), sub: L(e2.slot, e2.id), rank: e2.slot === `outfit` ? `major` : `minor`, fresh: !e2.dup, dup: e2.dup, ...e2.slot === `outfit` || e2.slot === `layer` && t2.slot === `outfit` ? { outfit: e2.id } : e2.slot === `layer` || e2.slot === `spirit` ? { img: R(e2.id), fit: `ring` } : e2.slot === `frame` ? { img: C(`frame/${e2.id}`), fit: `ring` } : { img: C(`bg/${e2.id}`), fit: `scene` } };
}
function Oe(e2, t2) {
  if (`reward` in e2) {
    let t3 = e2.reward.items?.[0];
    return { name: t3 ? k.item(t3.id) : w(`ui.kd.lt`), sub: `×${T(t3?.qty ?? e2.reward.linhThach ?? 0)}`, rank: `small`, icon: t3 && u[t3.id]?.icon || `present` };
  }
  return { name: W(e2.id), sub: e2.hidden ? w(`ui.kd.hidden`) : t2, rank: e2.hidden ? `major` : `minor`, img: z(e2.id), fit: `ride`, fresh: !e2.dup, dup: e2.dup };
}
function G(e2) {
  if (`reward` in e2) {
    let t2 = e2.reward.items?.[0];
    return { name: t2 ? k.item(t2.id) : w(`ui.kd.lt`), sub: `×${T(t2?.qty ?? e2.reward.linhThach ?? 0)}`, rank: `small`, icon: t2 && u[t2.id]?.icon || `gems` };
  }
  return { name: k.companion(e2.sp), sub: I(e2.sp), rank: e2.tier === `than` ? `major` : `minor`, ...e2.tier === `than` ? { sfx: `vt-than` } : {}, img: B(e2.sp), fit: `ride`, fresh: !e2.dup, dup: e2.dup, ...e2.dup ? {} : { egg: d(e2.sp) } };
}
var K = { xam: { shake: 1050, pop: 420, token: ee, entry: `kdThiemKhoa`, gain: 1 }, tui: { shake: 900, pop: 520, token: ie, entry: `kdTuiKhoa`, gain: 0.6 }, thu: { shake: 1100, pop: 480, token: ae, entry: `vtHuongKhoa`, gain: 0.8 } }, ke = 4e3, Ae = class {
  #e = n(`idle`);
  get phase() {
    return t(this.#e);
  }
  set phase(e2) {
    r(this.#e, e2, true);
  }
  #t = n(null);
  get cards() {
    return t(this.#t);
  }
  set cards(e2) {
    r(this.#t, e2, true);
  }
  #n = n(1);
  get lastN() {
    return t(this.#n);
  }
  set lastN(e2) {
    r(this.#n, e2, true);
  }
  #r = n(null);
  get sparkCards() {
    return t(this.#r);
  }
  set sparkCards(e2) {
    r(this.#r, e2, true);
  }
  pickP = new F();
  sparkP = new F();
  buyP = new F();
  shopP = new F();
  #i = n(null);
  get sparked() {
    return t(this.#i);
  }
  set sparked(e2) {
    r(this.#i, e2, true);
  }
  seen = M.kd.seq;
  t0 = 0;
  giveUp;
  hold;
  kind;
  drawGuard;
  card;
  constructor(e2, t2) {
    this.kind = e2, this.card = t2;
  }
  get held() {
    return D(K[this.kind].token);
  }
  cost(e2) {
    return me(this.kind, e2, this.held);
  }
  lack(e2) {
    return this.kind === `thu` ? ue(O, e2, oe(O, ce(M.wallet.topupVnd).bagSlots)) : 0;
  }
  get khoa() {
    let e2 = ne[K[this.kind].entry], t2 = se(e2, ye());
    return { KE: e2, limit: t2, left: Math.max(0, t2 - (M.shop.buys[e2.id] ?? 0)) };
  }
  draw(e2, t2 = false) {
    if (this.phase !== `idle`) return;
    let n2 = this.drawGuard?.();
    if (n2) return a(n2, `error`);
    if (he(this.kind, g(O)) && !O.sword) return a(w(this.kind === `tui` ? `ui.kd.needSword` : `ui.kd.needSwordRide`), `error`);
    let r2 = this.lack(e2);
    if (r2) return a(w(`ui.vt.bagRoomTip`, { n: e2, lack: r2 }), `error`);
    let o2 = t2 ? { items: 0, ngoc: 0 } : this.cost(e2);
    if (o2.ngoc && M.geoOff.includes(`kyDuyenPaid`)) return a(w(`ui.kd.geoOff`), `error`);
    if (o2.ngoc > M.wallet.ngoc) {
      a(w(`ui.kd.needNgoc`, { n: T(o2.ngoc) }), `error`), A(K[this.kind].token, () => ve(`topup`, true));
      return;
    }
    this.lastN = e2, this.cards = null, this.phase = `shake`, this.t0 = performance.now(), x.sfx(P() ? `click` : this.kind === `thu` ? `vt-huong` : `kd-shake`, this.kind === `xam` ? void 0 : { gain: K[this.kind].gain }), j(`kdDraw`, { kind: this.kind, n: e2, ...t2 ? { free: true } : {} }), clearTimeout(this.giveUp);
    let s2 = i.errors;
    this.giveUp = setTimeout(() => {
      this.phase === `shake` && (this.phase = `idle`, i.errors === s2 && a(w(`ui.kit.noReply`), `error`));
    }, ke);
  }
  sync() {
    let t2 = M.kd;
    t2.seq !== this.seen && e(() => this.result(t2));
    let n2 = this.sparked;
    n2 && n2.have() ? e(() => {
      this.sparked = null, this.sparkCards = [n2.card()];
    }) : n2 && !this.sparkP.on && e(() => {
      this.sparked = null;
    });
  }
  result(e2) {
    if (this.seen = e2.seq, e2.res?.kind !== this.kind || this.phase !== `shake`) return;
    let t2 = e2.res.got, n2 = P(), r2 = K[this.kind];
    clearTimeout(this.giveUp), this.hold = setTimeout(() => {
      this.phase = `pop`, this.kind === `tui` ? x.sfx(`kd-bag`) : n2 || x.sfx(`kd-stick`), this.hold = setTimeout(() => {
        this.cards = t2.map(this.card), this.phase = `idle`;
      }, n2 ? 0 : r2.pop);
    }, n2 ? 0 : Math.max(0, r2.shake - (performance.now() - this.t0)));
  }
  spark(e2, t2, n2, r2) {
    if (pe(O).pts < t2) return a(w(`ui.kd.needPts`, { n: t2 }), `error`);
    this.sparked = { id: e2, card: r2, have: n2 }, this.sparkP.run(() => {
      x.sfx(`claim`), j(`kdSpark`, { id: e2 });
    }, { until: n2 });
  }
  buy(e2 = 1) {
    let { KE: t2, left: n2 } = this.khoa, r2 = Math.max(1, Math.min(e2, n2));
    if (!n2) return;
    if (M.wallet.khoa < t2.price * r2) return a(w(`ui.kd.needKhoa`, { n: t2.price * r2 }), `error`);
    let i2 = M.shop.buys[t2.id] ?? 0;
    this.buyP.run(() => {
      x.sfx(`buy`), j(`shopBuy`, { entry: t2.id, qty: r2, pay: `khoa` });
    }, { until: () => (M.shop.buys[t2.id] ?? 0) > i2 });
  }
  wish(e2) {
    e2 !== g(O).id && this.pickP.run(() => {
      x.sfx(`claim`, { gain: 0.6 }), j(`kdPick`, { banner: e2 });
    }, { until: () => g(O).id === e2 });
  }
  aim(e2) {
    e2 !== v(O) && this.pickP.run(() => {
      x.sfx(`claim`, { gain: 0.6 }), j(`vtPick`, { sp: e2 });
    }, { until: () => v(O) === e2 });
  }
  sparkThu(e2, t2) {
    if (_(O).pts < t2) return a(w(`ui.vt.needPts`, { n: t2 }), `error`);
    let n2 = d(e2), r2 = D(n2), i2 = () => D(n2) > r2;
    this.sparked = { id: e2, have: i2, card: () => G({ sp: e2, tier: re[e2]?.tier === `than` ? `than` : `di`, dup: 0 }) }, this.sparkP.run(() => {
      x.sfx(`claim`), j(`vtSpark`, { sp: e2 });
    }, { until: i2 });
  }
  vtShop(e2) {
    let t2 = O, n2 = s.find((t3) => t3.id === e2), r2 = _e(t2, e2);
    if (!n2) return;
    if (r2) return a(w(`ui.vt.why.${r2}`, { n: n2.pts, have: n2.paid ? _(t2).paid ?? 0 : _(t2).pts }), `error`);
    let i2 = _(t2).pts;
    N(w(`ui.vt.shopTitle`), `buy`), this.shopP.run(() => j(`vtShop`, { id: e2 }), { key: e2, until: () => _(O).pts < i2 });
  }
  hunt(e2) {
    this.pickP.run(() => {
      x.sfx(`claim`, { gain: 0.6 }), j(`kdPick`, { ride: e2 });
    }, { until: () => ge(O) === e2 });
  }
  done() {
    clearTimeout(this.giveUp), clearTimeout(this.hold), this.pickP.done(), this.sparkP.done(), this.buyP.done(), this.shopP.done();
  }
}, je = class {
  cards;
  #e = n(false);
  get dealt() {
    return t(this.#e);
  }
  set dealt(e2) {
    r(this.#e, e2, true);
  }
  #t = n(0);
  get shown() {
    return t(this.#t);
  }
  set shown(e2) {
    r(this.#t, e2, true);
  }
  #n = n(-1);
  get tease() {
    return t(this.#n);
  }
  set tease(e2) {
    r(this.#n, e2, true);
  }
  #r = n(0);
  get flash() {
    return t(this.#r);
  }
  set flash(e2) {
    r(this.#r, e2, true);
  }
  #i = n(null);
  get big() {
    return t(this.#i);
  }
  set big(e2) {
    r(this.#i, e2, true);
  }
  timer;
  reduce = P();
  constructor(e2) {
    this.cards = e2, this.dealt = this.reduce, this.shown = this.reduce ? e2.length : 0;
  }
  get done() {
    return this.shown >= this.cards.length && !this.big;
  }
  get best() {
    let e2 = this.cards;
    return e2.some((e3) => e3.rank === `major`) ? `major` : e2.some((e3) => e3.rank === `minor`) ? `minor` : `small`;
  }
  reveal(e2) {
    e2.rank === `major` ? (x.sfx(e2.sfx ?? `kd-rare`), this.flash++, this.big = e2) : e2.rank === `minor` ? x.sfx(`kd-rare`, { gain: 0.45 }) : x.sfx(`kd-stick`, { gain: 0.65 });
  }
  next = () => {
    if (this.big || this.shown >= this.cards.length) return;
    let e2 = this.cards[this.shown];
    if (e2.rank === `major` && this.tease !== this.shown) {
      this.tease = this.shown, x.sfx(`kd-shake`, { gain: 0.5 }), this.timer = setTimeout(this.next, 420);
      return;
    }
    this.tease = -1, this.shown++, this.reveal(e2), this.big || (this.timer = setTimeout(this.next, 170));
  };
  start() {
    return this.reduce ? () => {
    } : this.cards.length > 10 ? (this.tap(), () => clearTimeout(this.timer)) : (x.sfx(`kd-stick`, { gain: 0.4 }), this.timer = setTimeout(() => {
      this.dealt = true, this.timer = setTimeout(this.next, 380 + this.cards.length * 45);
    }, 30), () => clearTimeout(this.timer));
  }
  tap() {
    if (this.big) {
      this.big = null, this.timer = setTimeout(this.next, 170);
      return;
    }
    if (this.done) return;
    clearTimeout(this.timer), this.dealt = true, this.tease = -1;
    let e2 = this.cards.slice(this.shown);
    this.shown = this.cards.length;
    let t2 = e2.find((e3) => e3.rank === `major`);
    t2 ? this.reveal(t2) : e2.some((e3) => e3.rank === `minor`) && x.sfx(`kd-rare`, { gain: 0.45 });
  }
};
function q(e2) {
  return e2.src.by === `seal` ? e2.src.cost : 0;
}
var J = Object.fromEntries(p.map((e2) => {
  let t2 = Object.values(c).filter((t3) => te(t3) === e2).sort((e3, t3) => q(e3) - q(t3));
  return [e2, { items: t2, outfit: t2.find((e3) => e3.slot === `outfit`), bg: t2.find((e3) => e3.slot === `bg`), get short() {
    return k.legend(e2);
  } }];
})), Y = (e2) => f[e2].token, X = (e2) => D(Y(e2)), Z = (e2) => J[e2].items.find((e3) => !V(e3.id) && (e3.slot !== `outfit` || e3.gender === O.appearance?.gender)), Q = (e2) => {
  let t2 = Z(e2);
  return t2 ? Math.max(0, q(t2) - X(e2)) : 0;
}, $ = (e2) => Z(e2) ? Q(e2) : 10, Me = (e2, t2) => Math.min($(e2), Math.floor(t2 / 2));
function Ne(e2, t2, n2, r2, i2 = t2) {
  if (n2 < 1 || r2 < n2 * 2) return;
  let a2 = X(t2);
  e2.run(() => {
    x.sfx(`claim`), j(`kdHon`, { legend: t2, n: n2 });
  }, { key: i2, until: () => X(t2) > a2 });
}
export { L as C, De as E, Se as S, Oe as T, Ce as _, z as a, U as b, Te as c, Q as d, Z as f, xe as g, $ as h, B as i, Me as l, Y as m, Ae as n, V as o, Ne as p, je as r, we as s, J as t, X as u, W as v, G as w, R as x, H as y };
