// Thiên Kiếp Lục — src/game/windows/Offer.js
import { U as e } from "../core/client.js";
import { $a as t, Qs as n, oo as r, uo as i } from "../data/maps.js";
import { Kc as a, ic as o, tc as s } from "../data/tinhVuc.js";
import { $ as c, Dt as l, in as u, un as ee } from "../data/liveops.js";
import { v as te } from "../network/track.js";
import { S as d, _ as f, d as p, f as ne, v as m, w as h } from "../core/i18nTranslator.js";
import { r as g } from "../core/gameSessionStore.js";
import { d as re } from "../core/windowManagerStore.js";
import { at as ie, nt as ae, st as oe } from "../hud/BossDamageRankingHud.js";
import { t as se } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { a as ce } from "../core/indexClient.js";
import { Qn as le, cr as ue, dr as de, er as _, fr as fe, hr as pe, lr as me, mr as he, nr as ge, or as v, pr as y, qo as b, rr as _e, tr as ve, ur as x } from "../network/net.js";
import { n as ye, t as S } from "../engine/motion.js";
import { Q as C, f as be, i as xe, n as w, r as T, tt as E } from "../ui/canvasFlexLayoutNode.js";
import { r as Se } from "../ui/parts.js";
import { I as Ce, M as we, _ as Te, c as Ee, d as De, g as Oe, t as ke } from "../ui/layout.js";
import { M as Ae, S as je, _ as Me, i as Ne, m as Pe, n as Fe, t as Ie } from "../ui/pop.js";
import { a as Le, d as D } from "../ui/scroll.js";
import { F as Re, O as ze, P as Be, b as Ve, t as O } from "../ui/canvasButtonsAndInputs.js";
import { I as He, J as Ue, M as We, O as Ge, U as Ke, Ut as qe, V as Je, Wt as Ye, _ as Xe, dt as Ze, g as Qe, m as $e, yt as et, zt as tt } from "../ui/window.js";
import { H as nt, Y as rt, li as it } from "../data/itemsAndEquipmentCatalog.js";
import { r as at, t as k } from "../data/money.js";
import { a as ot, i as st } from "../data/reward.js";
import { n as ct } from "../ui/scrim.js";
import { C as lt, D as ut } from "../data/cultivationFormulasCatalog.js";
import { f as dt } from "../data/companion.js";
import { t as ft } from "../core/figure.js";
var pt = class extends je {
  n = [0, 4];
  d;
  constructor(e2, t2) {
    super(e2, { h: t2, w: t2 * 4 + 12 }, (e3, t3) => {
      let [n2, r2] = this.n, i2 = this.d * t3, a2 = 4 * t3;
      for (let o2 = 0; o2 < r2; o2++) {
        let r3 = o2 * (i2 + a2) + i2 / 2, s2 = i2 / 2, c2 = i2 / 2 - t3;
        e3.beginPath(), e3.moveTo(r3, s2 - c2), e3.lineTo(r3 + c2 * 0.8, s2), e3.lineTo(r3, s2 + c2), e3.lineTo(r3 - c2 * 0.8, s2), e3.closePath();
        let l2 = o2 < n2;
        if (l2) {
          let t4 = e3.createLinearGradient(0, s2 - c2, 0, s2 + c2);
          t4.addColorStop(0, C.gold200), t4.addColorStop(1, C.gold500), e3.fillStyle = t4;
        } else e3.fillStyle = `#ffffff`;
        e3.fill(), e3.lineWidth = 1.5 * t3, e3.strokeStyle = l2 ? C.gold700 : C.gold400, e3.stroke();
      }
    }), this.d = t2;
  }
  set(e2, t2) {
    this.n = [e2, t2], this.lay.w = this.d * t2 + 4 * (t2 - 1), this.update(`${e2}/${t2}`), this.root.dirty();
  }
}, A = 62, mt = { ngoc: 500, phieu: 100 };
function ht(e2) {
  let t2 = g.inventory ?? [];
  if (!e2.give.items?.length || l(a(t2), e2.give, Math.random, true, 1, s(g, u(b.wallet.topupVnd).bagSlots))) return 0;
  let n2 = a(t2);
  return l(n2, e2.give, Math.random, true, 1, 1 / 0), Math.max(1, n2.length - t2.length);
}
function gt(e2) {
  if (!i(e2.k)) return [];
  let t2 = r[e2.k], n2 = g.inventory ?? [], a2 = t2.mats.flatMap((r2) => {
    let i2 = e2.e.give.items?.find((e3) => e3.id === r2.id)?.qty, a3 = o(n2, r2.id);
    return i2 ? [{ r: [r2.id, a3, i2], low: !!t2.kp || a3 < r2.low }] : [];
  }), s2 = a2.filter((e3) => e3.low);
  return (s2.length ? s2 : a2.slice(0, 1)).slice(0, 2).map((e3) => e3.r);
}
var _t = (e2) => e2.scene.sys.settings.key.startsWith(`win:`) ? e2.scene.win ?? null : null;
function j(a2) {
  let o2 = pe(), s2 = m.narrow, l2 = m.short, u2 = m.mid && !s2, j2 = !s2 && !l2, M2 = s2 && !l2, N = j2 ? 410 : l2 ? 320 : 326, vt = l2 ? 60 : j2 ? 100 : 94, yt = l2 ? 52 : j2 ? 104 : 77, P = new we(a2, { depth: 70, place: (e2, t2, n2, r2) => {
    let i2 = Q();
    if (i2) {
      let a4 = P.k, o3 = D(i2.n), s3 = _t(i2.n), c2 = s3 ? D(s3.frame) : o3, l3 = o3.x / a4, u3 = o3.y / a4, ee2 = o3.w / a4, te2 = o3.h / a4, d2 = c2.x / a4, f2 = c2.w / a4, p2 = Math.min(u3, s3?.foot.shown && s3.foot.h > 0 ? D(s3.foot).y / a4 : u3), ne2 = (t3) => Math.max(8, Math.min(e2 - n2 - 8, t3)), h2 = (e3) => Math.max(8, Math.min(t2 - r2 - 8, e3));
      if (m.dev === `desktop` || m.dev === `laptop`) {
        let t3 = h2(u3 + te2 - r2);
        if (d2 + f2 + 8 + n2 <= e2 - 8) return [d2 + f2 + 8, t3];
        if (d2 - 8 - n2 >= 8) return [d2 - 8 - n2, t3];
      }
      return m.short ? [ne2(d2 + f2 - n2), h2(p2 - 6 - r2)] : [ne2(l3 + ee2 / 2 - n2 / 2), h2(p2 - 8 - r2)];
    }
    let a3 = Te();
    return m.dev === `tablet` ? [e2 - a3.edge - A - n2, Math.max(De(`rail`), De(`live`)) + 12] : u2 || l2 ? [e2 - a3.edge - a3.minimapW - 12 - A - n2, l2 ? Ee() : a3.edgeTop] : [e2 - a3.edge - A - n2, s2 ? a3.edgeTop + 146 : Ee()];
  }, lay: { dir: `col`, align: `end` } }), F = P.top.add(new xe(P, { w: N, dir: `col`, align: `stretch`, gap: 8, pad: [10, 0, 0, 0] }, `pop-face`, Ie));
  F.onTap(() => {
  }), F.sound = false;
  let bt = Ve(P, m.row), xt = F.add(new T(P, { dir: `row`, align: `center`, gap: j2 ? 12 : 8, pad: [0, 6 + bt + 6 + 24 + 8, 0, 10] }));
  xt.add(new Ue(P, {}, { size: yt, face: `none`, node: new ft(P, {}, `npc/tienThuong.big`, { size: Math.round(yt * 0.84), look: `gem`, ring: C.gold600 }) }));
  let St = xt.add(new T(P, { dir: `col`, gap: 2, align: `stretch`, w: 0, grow: 1, shrink: 1 })), Ct = St.add(new et(P, {}, { px: P.fs(`xs`), weight: 800, color: C.gold700 }, f(`ui.offer.trader`), 1.25)), wt = St.add(new et(P, {}, { px: P.fs(l2 ? `md` : `lg`), weight: 800, color: E.title }, ``, 1.2)), Tt = St.add(new it(P, {}, 6, 2)), Et = Tt.add(new pt(P, j2 ? 16 : M2 ? 13 : 11)), Dt = Tt.add(new w(P, { shrink: 0 }, { px: P.fs(`xs`), weight: 700, color: C.ink700 })), Ot = F.add(new Fe(P, { abs: { r: 8, y: 8 } }, ve)), kt = null, At = (e2) => [...f(`ui.offer.help`, { min: Math.round(t / 6e4) }).split(`
`), ...c(e2.k).map((e3) => [n[e3.give.items?.[0]?.id ?? ``]?.icon ?? `tien-thuong-ganh`, [e3.tier === 5 ? f(`ui.offer.top`) : f(`ui.offer.tier`, { n: e3.tier ?? 1 }), ...(e3.give.items ?? []).map((e4) => `${se.item(e4.id)} ×${p(e4.qty)}`), `${p(e3.price)} ${at(x(e3))}`].join(` · `)])], I = F.add(new T(P, { dir: `row`, gap: 6, pad: [0, 12] })), jt = [], L = F.add(new T(P, { h: vt }));
  L.add(new $e(P, { abs: { x: 0, y: 0 }, w: N, h: vt }, { url: He(4), over: We, key: `offer-4` }));
  let R = L.add(new T(P, { abs: { x: 0, b: l2 ? 6 : j2 ? 14 : 10 }, w: N, dir: `row`, justify: `center` })), Mt = L.add(new Xe(P, { abs: { x: 12, y: 8 }, pad: j2 ? [3, 14] : M2 ? [2, 10] : [1, 8] }, `rose`, ``)), z = L.add(new Xe(P, { abs: { x: 12, y: 8 } }, `gold`, ``)), B = Ze(P, `live`, { lay: { abs: { r: 10, y: 8 } } });
  L.add(B.seal);
  let Nt = B.text, V = F.add(new T(P, { dir: `col`, align: `center`, gap: 4, pad: [0, 12] })), Pt = ``, Ft = F.add(new T(P, { dir: `row`, justify: `center`, pad: [0, 12] })).add(new Ae(P, { shrink: 1 }, { px: P.fs(`xs`), weight: 600, color: E.sub, align: `center` }, 1.4, 2));
  Ft.setWrap(N - 24);
  let It = B.seal, H = F.add(new T(P, { dir: `row`, align: `center`, justify: `between`, gap: j2 ? 6 : 4, pad: j2 ? [4, 10, 12, 10] : [4, 8, 10, 8] })), U = H.add(new xe(P, { dir: `row`, align: `center`, gap: 5, pad: j2 ? [7, 14, 7, 10] : M2 ? [4, 7, 4, 5] : [3, 7, 3, 5], shrink: 1 }, `mau-chip`, Je)), Lt = U.add(new tt(P, k.ngoc, j2 ? 24 : M2 ? 20 : 16)), Rt = U.add(new w(P, { shrink: 0 }, { px: P.fs(l2 ? `xs` : `sm`), weight: 800, color: C.ink900 })), zt = U.add(new w(P, { shrink: 0 }, { px: P.fs(l2 ? `xs` : `sm`), weight: 700, color: E.sub }));
  H.add(new T(P, { grow: 1 }));
  let Bt = () => Me(a2, Ne(U), f(q && x(q.e) === `phieu` ? `ui.offer.balKp` : `ui.offer.balTip`));
  U.onTap(Bt, Bt), U.sound = false;
  let W = H.add(new O(P, { shrink: 0 }, { variant: `line`, size: m.ctl, round: true, icon: `compass`, tip: f(`ui.kit.goFind`) }, () => Kt())), Vt = H.add(new O(P, { shrink: 0 }, { variant: `line`, size: m.ctl, icon: `knapsack`, text: f(`ui.win.inventory`) }, () => {
    v(), re(`inventory`, true);
  }));
  Vt.shown = false;
  let G = H.add(new O(P, { shrink: 0 }, { variant: `gold`, size: m.ctl, text: ` `, ...l2 ? { dims: { pad: [0, 10] } } : {} })), K = null, Ht = () => {
    K &&= (G.remove(K), null);
  }, q = null, Ut = 0, J = 0, Y = 0, X = 0, Wt = false, Z = null, Q = () => {
    let e2 = q && y.open === q.k ? qe(q.k) : null;
    return e2 ? { n: e2.node, item: e2.item } : Z && Ye(Z) ? { n: Z } : null;
  }, Gt = (e2) => i(e2.k) ? Q()?.item ?? gt(e2)[0]?.[0] ?? r[e2.k].mats[0].id : void 0;
  function Kt() {
    let e2 = q && Gt(q);
    if (!e2) return;
    let t2 = (e3) => () => {
      v(), e3();
    }, n2 = rt(e2);
    ze(a2, Le(W), (r2, i2, a3) => {
      r2.add(new T(a3, { pad: [0, 24, 0, 0] })).add(new w(a3, {}, { px: a3.fs(`lg`), weight: 700, color: E.title }, se.item(e2))), r2.add(Ge(a3, { item: e2, src: n2.src.filter((e3) => e3.icon !== `treasure-pavilion`).map((e3) => ({ ...e3, run: e3.run && t2(e3.run) })), go: (n2.go ?? []).filter((e3) => e3.icon !== `tien-thuong-ganh`).map((e3) => ({ ...e3, run: t2(e3.run) })) }));
    }, { width: 300, place: `side` });
  }
  G.press(() => {
    if (!(!q || Y || Date.now() - Ut < 400)) {
      if (de(q.e)) return fe(q.k);
      if (q.e.price >= mt[x(q.e)] && Date.now() - J > 3e3) {
        J = Date.now(), G.set({ text: f(`ui.offer.confirm`, { n: p(q.e.price) }) }), Ht(), U.shown = false, W.shown = false;
        return;
      }
      J = 0, le(q);
    }
  });
  function qt(e2) {
    wt.text = nt(e2.e), Dt.text = e2.e.tier === 5 ? f(`ui.offer.top`) : f(`ui.offer.tier`, { n: e2.e.tier ?? 1 }), Mt.tx.text = `−${ne(_e(e2.e))}`, z.tx.text = f(`ui.offer.worth`, { n: ae(e2.e.was ?? 0) });
  }
  function Jt(e2) {
    kt && F.remove(kt), kt = i(e2.k) ? F.add(new Ke(P, { abs: { r: 8 + Ot.lay.w + 8, y: 8 + (Ot.lay.h - (j2 ? 30 : M2 ? 26 : 24)) / 2 } }, f(`ui.offer.trader`), At(e2), j2 ? 30 : M2 ? 26 : 24)) : null;
  }
  function Yt() {
    z.tx.measure();
    let e2 = z.shown ? Math.ceil(12 + z.tx.mw + 16 + 6) : 0, t2 = N - e2 - (e2 ? 8 : 0);
    return R.lay.abs = { ...R.lay.abs, x: e2 }, R.lay.w = t2, t2;
  }
  function Xt(e2) {
    qt(e2), Jt(e2);
    let t2 = i(e2.k);
    Pt = ``, Tt.shown = t2, t2 && (Et.shown = c(e2.k).length > 1, Et.set(he(e2), 4)), Lt.name(k[x(e2.e)]);
    let n2 = ee(e2.e);
    Mt.shown = !n2 && _e(e2.e) > 0, z.shown = n2 && !!e2.e.was;
    let r2 = Yt(), a3 = l2 ? 40 : ke.gift;
    R.clear();
    let o3 = R.add(new st(P, {}, e2.e.give, a3));
    if (o3.measure(), o3.mw > r2) {
      R.clear();
      let t3 = Math.floor(a3 * r2 / o3.mw);
      o3 = R.add(new st(P, {}, e2.e.give, l2 ? t3 : Oe(t3)));
    }
    ot(o3.cells), J = 0;
  }
  function Zt(e2, t2) {
    let r2 = !!Y;
    Nt.text = f(`ui.activity.timeLeft`, { left: ie(oe(e2.until, t2)) }), It.shown = !r2;
    for (let e3 of [xt, L, V, I]) e3.c.setAlpha(r2 ? 0.45 : 1);
    let a3 = gt(e2), o3 = `${d.locale}|${a3.map((e3) => e3.join(`:`)).join(`|`)}`;
    if (o3 !== Pt) {
      Pt = o3, V.clear(), V.shown = a3.length > 0;
      for (let [e3, t3, r3] of a3) {
        let i2 = V.add(new xe(P, { dir: `row`, align: `center`, gap: 8, pad: j2 ? [6, 18, 6, 10] : M2 ? [4, 12, 4, 8] : [3, 10, 3, 6] }, `mau-chip`, Je));
        i2.add(new Se(P, j2 ? 28 : M2 ? 22 : 18, n[e3]?.icon ?? `tien-thuong-ganh`)), i2.add(ut(P, `${se.item(e3)} ${p(t3)}`, p(t3 + r3), { fs: j2 ? `lg` : M2 ? `md` : `xs`, w: 800, c: C.navy900 }));
      }
    }
    X = r2 ? 0 : ht(e2.e);
    let s3 = de(e2.e);
    Rt.text = ae(b.wallet[x(e2.e)]), Rt.style({ color: s3 ? E.down : E.value }), zt.shown = !!s3, s3 && (zt.text = `/ ${p(e2.e.price)}`);
    let l3 = !s3 && X > 0;
    if (l3 !== Wt && (Wt = l3, Ft.style({ color: l3 ? C.danger : C.ink500 })), Ft.text = r2 ? f(`ui.offer.gone`) : l3 ? f(`ui.offer.bagFull`, { n: X }) : s3 && x(e2.e) === `ngoc` && b.wallet.khoa >= e2.e.price ? f(`ui.offer.khoaNo`) : i(e2.k) && c(e2.k).length > 1 ? f(`ui.offer.rule`) : f(e2.e.limit.per === `ever` ? `ui.offer.once` : `ui.offer.weekly`), J && Date.now() - J > 3e3 && (J = 0), U.shown !== !J && (U.shown = !J), Vt.shown = l3 && !J, W.shown = !l3 && !J && !r2 && !!Gt(e2), J) G.set({ text: f(`ui.offer.confirm`, { n: p(e2.e.price) }) });
    else {
      let t3 = s3 ? f(`ui.win.topup`) : f(`ui.offer.buy`, { n: p(e2.e.price) });
      G.set({ text: t3, icon: s3 ? `` : k[x(e2.e)], busy: _.at(e2.e.id), disabled: r2 || l3, reason: l3 ? f(`ui.offer.bagFull`, { n: X }) : void 0 }), !s3 && !l3 && e2.e.was && !ee(e2.e) && !K && (K = G.add(new Qe(P, p(e2.e.was)))), (s3 || l3) && Ht();
    }
  }
  function Qt(e2) {
    if (I.clear(), jt.length = 0, I.shown = e2.length > 1, !(e2.length < 2)) for (let t2 of e2) {
      let e3 = i(t2.k) ? n[t2.e.give.items?.[0]?.id ?? ``]?.icon ?? `tien-thuong-ganh` : `tien-thuong-bao`, r2 = Ve(P, m.row), a3 = I.add(new T(P, { w: r2, h: r2 }));
      t2.k === y.open && a3.add(new je(P, { abs: { x: -4, y: -4 }, w: r2 + 8, h: r2 + 8 }, (e4, t3, n2, i2) => lt(e4, n2 / 2, i2 / 2, r2 / 2 * t3, t3)));
      let o3 = a3.add(new O(P, { abs: { x: 0, y: 0 } }, { variant: `soft`, size: m.row, icon: e3, round: true, tip: nt(t2.e) }, () => me(t2.k, `switch`)));
      jt.push({ button: o3, offer: t2 });
    }
  }
  let $t = ct(() => !!y.open, ve), en = (e2) => {
    for (let t2 = e2; t2; t2 = t2.parentContainer) if (t2 === P.holder) return true;
    return false;
  }, tn = (e2, t2) => {
    y.open && !Pe() && !t2.some(en) && ve();
  };
  a2.input.on(`pointerdown`, tn);
  let nn = ``, rn = false, an = false;
  F.shown = false;
  let on = [h(() => {
    Ct.text = f(`ui.offer.trader`), W.set({ tip: f(`ui.kit.goFind`) }), Vt.set({ text: f(`ui.win.inventory`) });
    for (let e2 of jt) e2.button.set({ tip: nt(e2.offer.e) });
    q && (qt(q), Jt(q), Yt(), Zt(q, ce.sec));
  }), Ce(() => {
    let t2 = ce.sec, n2 = ue(t2), r2 = y.open, i2 = ge(n2) ?? null;
    b.wallet.ngoc, b.wallet.phieu, _.on, g.inventory, e(() => {
      if (!i2 && r2) {
        if (q?.k === r2 && q.until <= t2) {
          if (Y ||= Date.now(), Date.now() - Y < 3e3) i2 = q;
          else {
            Y = 0, n2[0] ? y.open = n2[0].k : v();
            return;
          }
        } else {
          q?.k === r2 && sn(q), v();
          return;
        }
      } else Y = 0;
      let e2 = `${i2?.k ?? ``}|${i2?.e.id ?? ``}|${n2.map((e3) => `${e3.k}:${e3.e.id}`).join()}`;
      if (e2 !== nn) {
        let t3 = q;
        if (nn = e2, q = i2, F.shown = !!i2, i2) {
          if (t3?.k !== i2.k) {
            rn = true, Ut = Date.now(), te.sfx(`open`);
            let e3 = be();
            (!e3 || e3.n.root !== P) && (Z = e3 && Date.now() - e3.at < 3e3 && _t(e3.n) ? e3.n : null), t3 || (cn = ``);
          } else t3.e.id !== i2.e.id && (an = true, sn(t3));
          Xt(i2);
        }
        Qt(n2), Ht();
      }
      i2 && Zt(i2, t2);
    });
  })];
  function sn(e2) {
    let t2 = Q();
    if (!t2 || !F.shown || ye()) return;
    let r2 = n[t2.item ?? Gt(e2) ?? e2.e.give.items?.[0]?.id ?? ``]?.icon;
    if (!r2) return;
    let i2 = P.k, o3 = D(R), s3 = D(t2.n), c2 = new we(a2, { depth: 80, place: () => [(o3.x + o3.w / 2) / i2 - 22, (o3.y + o3.h / 2) / i2 - 22] });
    c2.top.add(new Se(c2, 44, r2)), c2.layout(true), a2.tweens.add({ targets: c2.holder, x: s3.x + s3.w / 2 - (o3.x + o3.w / 2), y: s3.y + s3.h / 2 - (o3.y + o3.h / 2), duration: 450, ease: `Cubic.easeInOut`, onComplete: () => {
      c2.destroy(), Ye(t2.n) && Be(t2.n, S.pop, 0.85);
    } });
  }
  let cn = ``, $ = null;
  function ln() {
    if (!F.shown) {
      $ = null;
      return;
    }
    let e2 = Q();
    if (e2) $ = e2.n.scene;
    else if ($ && !$.sys.isActive()) {
      $ = null, Z = null, v();
      return;
    }
    let t2 = e2 ? D(e2.n) : null, n2 = t2 ? `${Math.round(t2.x)},${Math.round(t2.y)},${Math.round(t2.w)}` : ``;
    n2 !== cn && (cn = n2, P.dirty());
  }
  return { root: P, hideIn: [`story`, `decor`], tick: () => {
    ln(), rn && F.shown && (rn = false, ye() || Re(F, 24, 0)), an && F.shown && (an = false, te.sfx(`buy`), ye() || (Be(R), dt(L, N, vt, { color: C.gold400, flash: { box: [0, 0, 1, 1], mixW: 55, ms: S.moment }, wave: { x: 0.4, y: 0, w: 0.2, border: 3, ms: S.moment, delay: 40 } })));
  }, destroy: () => {
    for (let e2 of on) e2();
    o2(), $t(), a2.input.off(`pointerdown`, tn), _.done(), P.destroy();
  } };
}
var M = { id: `offer`, layer: `top`, make: j };
export { M as block };
