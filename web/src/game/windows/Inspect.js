// Thiên Kiếp Lục — src/game/windows/Inspect.js
import { $ as e, U as t } from "../core/client.kd.js";
import { A as n, O as r, a as i, dn as a, fn as o, h as s, i as c, o as l, tn as u, wt as d } from "../data/nguyenThan.kd.js";
import { Cd as f, If as p, Vd as m, Wd as h, _d as g, dd as _, dg as v, fd as y, kf as b, nf as x } from "../data/maps.kd.js";
import { Qs as S, Vu as C, Ws as ee, ll as te, sc as ne } from "../data/tongVan.kd.js";
import { Ha as re, Ho as ie, Qa as ae, ho as oe, jo as se } from "../data/tinhVuc.kd.js";
import { ri as ce } from "../data/activityDrops.kd.js";
import { n as w, o as le, u as ue } from "../data/artIndex.kd.js";
import { S as de, _ as T, d as fe, l as E, r as pe, v as D } from "../core/t.kd.js";
import { r as O } from "../core/session.js";
import { i as me, y as k } from "../hud/social.kd.js";
import { t as A } from "../data/names.kd.js";
import { d as he } from "../data/shared.kd.js";
import { o as ge, rt as _e, wa as ve } from "../network/net.kd.js";
import { _ as ye, v as be, w as xe } from "../ui/copy.kd.js";
import "../core/assets.kd.js";
import { Z as j, et as M, k as Se, lt as Ce, n as N, nt as we, r as P } from "../ui/node.kd.js";
import { r as F } from "../ui/parts.kd.js";
import { S as Te } from "../ui/pop.kd.js";
import { a as I, l as Ee, r as L } from "../ui/scroll.kd.js";
import { B as De, _ as Oe, f as R, g as ke, m as Ae, o as je, t as z } from "../ui/controls.kd.js";
import { At as Me, Dt as B, G as Ne, Tt as Pe, _t as Fe, bt as Ie, c as Le, ft as Re, ht as ze, l as Be, mt as Ve, t as He, vt as Ue, wt as We, yt as Ge } from "../ui/window.kd.js";
import { v as Ke } from "../ui/tipModel.kd.js";
import { t as qe } from "../ui/mauPick.kd.js";
import { F as Je, I as Ye, L as Xe, Q as Ze, W as Qe, Y as V, _ as H, et as $e, g as U, i as et, nt as tt, r as W, t as nt, w as rt } from "../data/cultivate.js";
import { a as it } from "../engine/char.kd.js";
import { s as at } from "../data/companion.kd.js";
import { _ as ot, b as G, f as st, g as K, h as q, l as ct, n as lt, o as ut, p as dt, s as ft, u as pt, v as mt } from "./KyNgo.kd.js";
import { a as J, i as ht, n as Y, r as gt, t as _t } from "./Character.js";
import { n as vt } from "../core/ml.kd.js";
import { a as yt, n as bt, o as xt, s as St } from "../ui/haloStage.kd.js";
import { t as Ct } from "../core/pet.js";
var X = { congPhap: `cong-phap`, matTich: `spell-book`, kinhMach: `kinh-mach`, luyenThe: `luyen-the`, nguyenThan: `nguyen-than` };
function Z(e2) {
  let t2 = ve(e2);
  return Object.keys(X).filter((e3) => t2[e3].has).map((e3) => ({ k: e3, sub: t2[e3].text }));
}
var wt = (e2, t2, n2, r2) => {
  let i2 = [];
  for (let [a2, o2] of e2.entries()) {
    if (!t2(o2, a2)) {
      i2.push({ ...r2(o2, a2), muted: true });
      break;
    }
    let e3 = n2(o2, a2);
    e3 && i2.push(e3);
  }
  return i2;
}, Tt = (e2) => ({ icon: `padlock`, title: e2, sub: T(`ui.tl.lock.kicker`) });
function Et(e2, t2, r2) {
  if (e2 === `congPhap`) {
    let e3 = t2.cp;
    return e3 ? [{ lines: e3.on.flatMap((t3, n2) => {
      let r3 = p[t3], i2 = n2 ? 0 : ne(e3.lv[t3] ?? 0);
      return r3 ? [{ medal: { glyph: Qe(t3), tone: Je[r3.el], on: true }, title: A.congPhap(t3), sub: `${n2 ? T(`ui.cp.sub`, { n: n2 }) : T(`ui.cp.main`)} · ${A.element(r3.el)} · ${A.cpRole(r3.role)}`, value: T(`ui.cp.layer`, { n: e3.lv[t3] ?? 0, max: 12 }), tag: n2 && S(e3.on, n2) ? T(`ui.cp.sinh`) : void 0, note: i2 ? `${T(`ui.cp.quyet`, { name: A.quyetName(t3) })} · ${T(`ui.tp.rank`, { r: i2, max: ee.length })}` : void 0 }] : [];
    }) }] : [];
  }
  if (e2 === `matTich`) {
    let e3 = t2.mt ?? 0;
    return [{ label: T(`ui.mt.quyet`), lines: wt(ce, (t3) => e3 >= t3, (e4, n2) => ({ icon: `lightning-helix`, title: A.matTichQuyet(r2, n2, t2.mq?.[n2] ?? 0), sub: T(`ui.mt.quyetAt`, { n: e4 }) }), (e4) => Tt(T(`ui.mt.quyetAt`, { n: e4 }))) }];
  }
  if (e2 === `kinhMach`) {
    let e3 = t2.km;
    if (!e3) return [];
    let n2 = (e4, t3) => {
      let n3 = b[e4], r4 = Ye[n3.id];
      return { glyph: r4 && `icon/${r4[1]}`, tone: r4?.[0], color: n3.color, on: t3 };
    }, r3 = b.flatMap((t3, r4) => {
      let i3 = e3.n[r4] ?? 0, a3 = se(e3, r4), o3 = e3.tal?.[r4];
      return i3 ? [{ medal: n2(r4, true), title: A.meridian(t3.id), value: `${i3}/9`, good: a3 ? A.canh(a3 - 1) : void 0, sub: i3 >= 9 && o3 !== void 0 ? A.kmTalent(t3.id, o3) : void 0 }] : [];
    }), i2 = b.flatMap((t3, n3) => e3.n[n3] ? [] : [n3]);
    return [...r3.length ? [{ lines: r3, cols: 2 }] : [], ...i2.length ? [{ lines: [{ medal: n2(i2[0], false), title: i2.map((e4) => A.meridian(b[e4].id)).join(` · `), value: `0/9`, muted: true }] }] : []];
  }
  if (e2 === `luyenThe`) {
    if (!t2.lt) return [];
    let e3 = { ...t2.lt };
    m(e3);
    let n2 = Math.min(f.length - 1, Math.floor(e3.s / 10)), r3 = Object.keys(e3.tc ?? {}).map(Number).filter((t3) => e3.s >= h(t3)).sort((e4, t3) => e4 - t3).map((t3) => A.ltTc(t3, e3.tc[t3])), i2 = Object.keys(e3.ph ?? {}).map(Number).sort((e4, t3) => e4 - t3).flatMap((t3) => e3.ph[t3]).map((e4) => ({ q: v[e4.q] ? e4.q : 0, title: e4.k === `atk` ? T(`ui.lt.ph.atk`) : ye(e4.k), value: be(e4.k === `atk` ? `patkPct` : e4.k, x(e4)) }));
    return [{ lines: [{ medal: { glyph: `icon/ltg-${n2 + 1}`, tone: `ho`, on: true }, title: T(`ui.char.tl.lt`, { name: A.ltTrong(n2), n: e3.s - n2 * 10, max: 10, top: 0 }) }] }, ...r3.length ? [{ label: T(`ui.lt.tc`), lines: [{ title: r3.join(` · `) }] }] : [], ...i2.length ? [{ label: T(`ui.lt.mode.phach`), lines: i2 }] : [], { label: T(`ui.lt.mode.art`), lines: wt(y, (t3) => e3.s >= t3 * 10, (t3, n3) => {
      let r4 = e3.tt?.[n3], i3 = r4 === void 0 ? void 0 : _[n3]?.[r4];
      return i3 ? { art: i3.id, title: E(`content.ltArt.${i3.id}.name`, i3.name), sub: A.ltTrong(t3 - 1), tip: E(`content.ltArt.${i3.id}.desc`, i3.desc) } : null;
    }, (e4) => Tt(T(`ui.lt.art.at`, { trong: A.ltTrong(e4 - 1) }))) }];
  }
  let a2 = t2.nt;
  if (!a2) return [];
  let o2 = s.filter((e3) => a2.forms[e3.id]).sort((e3, t3) => +(t3.id === a2.on) - (e3.id === a2.on)).map((e3) => {
    let t3 = a2.forms[e3.id];
    return { medal: { face: e3.id, tone: Je[e3.el], color: u[e3.el].color, on: true }, title: A.phapTuong(e3.id), sub: A.element(e3.el), value: T(`ui.pt.stars`, { n: t3, max: t3 > 5 ? 10 : 5 }), tag: a2.on === e3.id ? T(`ui.pt.on`) : void 0 };
  });
  return [...o2.length ? [{ label: T(`ui.pt.label`), lines: o2 }] : [], { label: T(`ui.nt.mode.tt`), lines: wt(l, (e3, t3) => n(a2, t3), (e3, t3) => {
    let n2 = a2.tt?.[t3], r3 = n2 === void 0 ? void 0 : i[t3]?.[n2];
    return r3 ? { art: r3.id, title: E(`content.ntTt.${r3.id}.name`, r3.name), sub: T(`ui.nt.lvShort`, { n: e3 }), tip: E(`content.ntTt.${r3.id}.desc`, r3.desc) } : null;
  }, (e3) => Tt(T(`ui.nt.lvShort`, { n: e3 }))) }];
}
function Dt(e2, t2) {
  let n2 = o(e2), r2 = oe(e2);
  return [T(`ui.inspect.rootReact`, { name: A.reaction(ae(d[t2]?.element ?? n2, n2)) }), ...r2 ? [`${T(`ui.root.talents`, { name: T(`ui.rootTalent.${n2}`) })}${pe()}${Array.from({ length: r2 }, (t3, r3) => xe(n2, r3, e2.variant)).join(`; `)}.`] : []].join(` `);
}
function Ot(e2) {
  let t2 = !!k.guild && te.invite(k.guild.me.rank) && !e2.guild;
  return [{ icon: `chat-bubble`, label: T(`ui.target.whisper`), tip: T(`ui.target.whisperTip`, { name: e2.name }), run: () => _e(e2.name), primary: true }, ...e2.online ? [{ icon: `three-friends`, label: T(`ui.target.party`), tip: T(`ui.target.partyTip`, { name: e2.name }), run: () => ge(`partyInvite`, { name: e2.name }), primary: false }] : [], ...me(e2.name) ? [] : [{ icon: `heart-plus`, label: T(`ui.target.friend`), tip: T(`ui.target.friendTip`, { name: e2.name }), run: () => ge(`friendAdd`, { name: e2.name }), primary: false }], ...t2 && k.guild ? [{ icon: `pagoda`, label: T(`ui.target.guild`), tip: T(`ui.target.guildTip`, { name: e2.name, guild: k.guild.name }), run: () => ge(`guildInvite`, { name: e2.name }), primary: false }] : []];
}
function kt() {
  if (!k.inspectPending) return;
  let e2 = setTimeout(() => k.inspectPending = false, 8e3);
  return () => clearTimeout(e2);
}
var At = () => D.narrow ? [17, 12.5] : [24, 16];
function Q(e2, t2, n2, r2, i2, a2) {
  let o2 = yt(e2, a2);
  o2.measure();
  let s2 = (xt(1) - 1) / 2, c2 = Math.max(40, Math.min(n2 / (1 + 2 * s2), (r2 - o2.mh - 4) / (1 + s2))), l2 = c2 * s2, u2 = (n2 - c2) / 2;
  return t2.add(new bt(e2, St(i2))).at(n2 / 2, l2 + c2 / 2, Math.min(xt(c2), n2)), t2.add(o2).lay.abs = { x: Math.round(n2 / 2 - o2.mw / 2), y: Math.round(l2 + c2 + 4) }, { x0: u2, top: l2, side: c2 };
}
function jt(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = 0, c2 = new et(() => l2.update(`${++s2}`), () => l2.c.active), l2 = t2.add(new Te(e2, { abs: { x: n2, y: r2 }, w: i2, h: i2 }, (e3, t3, n3) => {
    let r3 = n3 / 100, i3 = c2.get(w(a2));
    i3 && (e3.save(), e3.shadowColor = `rgba(20, 30, 60, 0.3)`, e3.shadowOffsetY = 3 * t3, U(e3, i3, 5.5 * r3, 5.5 * r3, 89 * r3, 89 * r3), e3.restore()), o2?.(e3, t3, r3, n3, (e4) => c2.get(e4));
  }, 16));
  l2.update(`0`);
}
var Mt = (e2, t2, n2, r2, i2, a2) => {
  let o2 = (i3, a3, o3, s2, c2 = 0) => {
    e2.save(), e2.globalAlpha = a3, e2.strokeStyle = i3, e2.lineWidth = o3 * n2, e2.lineCap = `round`, c2 && (e2.shadowColor = i3, e2.shadowBlur = c2 * t2), e2.beginPath(), e2.arc(r2 / 2, r2 / 2, 35.6 * n2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * s2), e2.stroke(), e2.restore();
  };
  o2(j.navy900, 0.16, 2, 1), o2(j.gold500, 0.75, 0.6, 1), i2 > 0 && (o2(a2, 0.9, 2.2, i2, 1.2), o2(j.gold100, 0.9, 0.6, i2));
};
function Nt(e2, t2, n2, i2) {
  let a2 = D.narrow, o2 = t2 === `congPhap` ? a2 ? 200 : 240 : a2 ? 256 : 316, [l2, d2] = At(), h2 = new at(e2, {}, () => o2);
  if (h2.name.shown = h2.sub.shown = false, h2.bg.shown = false, t2 === `kinhMach`) {
    let r2 = n2.km;
    return r2 ? (h2.art(JSON.stringify(r2.n), (n3, i3, a3) => {
      let { x0: o3, top: s2, side: c2 } = Q(e2, n3, i3, a3, t2, [{ text: `${ie(r2)}/${b.length * 9} ${T(`ui.km.points`)}`, px: l2, weight: 900 }]);
      jt(e2, n3, o3, s2, c2, `art/bat-mach-do`, (e3, t3, n4, i4, a4) => {
        b.forEach((i5, a5) => {
          let o5 = r2.n[a5] ?? 0;
          if (!o5) return;
          let s3 = V(a5, 21), c3 = V(a5, 21 + (Xe - 21) * o5 / 9);
          e3.save(), e3.strokeStyle = i5.color, e3.lineWidth = 2.4 * n4, e3.lineCap = `round`, e3.shadowColor = i5.color, e3.shadowBlur = 1.2 * t3, e3.globalAlpha = 0.9, e3.beginPath(), e3.moveTo(s3.x * n4, s3.y * n4), e3.lineTo(c3.x * n4, c3.y * n4), e3.stroke(), e3.restore();
        });
        let o4 = a4(w(`art/kinh-mach-do`));
        if (o4) {
          let r3 = 42 * n4, a5 = i4 / 2 - r3 / 2, s3 = i4 / 2 - r3 * 0.52;
          H(e3, o4, a5, s3, r3, r3, Ce(j.jade400, 0.6), 10 * t3), U(e3, o4, a5, s3, r3, r3);
        }
      }), b.forEach((t3, i4) => {
        let a4 = r2.n[i4] ?? 0, l3 = Ye[t3.id], u2 = V(i4, 41);
        n3.add(new W(e2, {}, c2 * 0.115, { name: A.meridian(t3.id), tone: l3?.[0], glyph: l3 && `icon/${l3[1]}`, color: t3.color, on: a4 > 0, tier: a4 >= 9 ? 2 : +!!a4, label: `${a4}/9` })).at(o3 + u2.x / 100 * c2, s2 + u2.y / 100 * c2);
      });
    }), h2) : null;
  }
  if (t2 === `congPhap`) {
    let t3 = n2.cp;
    return t3?.on.some(Boolean) ? (h2.art(JSON.stringify([t3.on, t3.lv]), (n3, r2, i3) => {
      let a3 = Math.min(r2 * 0.25, i3 * 0.75);
      n3.add(new bt(e2, St(`congPhap`))).at(r2 / 2, i3 / 2, Math.min(i3 * 1.1, r2));
      let o3 = [1, 0, 2].map((t4) => yt(e2, [{ text: t4 ? T(`ui.cp.sub`, { n: t4 }) : T(`ui.cp.main`), px: t4 ? d2 : d2 * 1.15, weight: t4 ? 800 : 900, color: t4 ? j.ink700 : j.navy900 }])), s2 = o3[1], c2 = i3 * 0.4;
      s2.measure();
      let l3 = (i3 - (c2 + 14 + s2.mh)) / 2 + c2 / 2;
      [1, 0, 2].forEach((s3, d3) => {
        let f2 = t3.on[s3] ?? ``, m2 = f2 ? p[f2] : void 0, h3 = s3 ? i3 * 0.31 : c2, g2 = r2 / 2 + (d3 - 1) * a3, _3 = l3 + (s3 ? i3 * 0.04 : 0), v3 = n3.add(new W(e2, {}, h3, m2 ? { name: A.congPhap(f2), shape: `h`, glyph: Qe(f2), tone: Je[m2.el], color: u[m2.el].color, on: true, tier: !s3 && ne(t3.lv[f2] ?? 0) ? 3 : 1, label: `${t3.lv[f2] ?? 0}/12` } : { name: ``, shape: `h`, on: false }));
        v3.at(g2, _3);
        let y2 = n3.add(o3[d3]);
        y2.measure(), y2.lay.abs = { x: Math.round(g2 - y2.mw / 2), y: Math.round(_3 + v3.B / 2 + 14) };
      });
    }), h2) : null;
  }
  if (t2 === `matTich`) {
    let r2 = n2.mt ?? 0, a3 = ue(`icon/mat-tich-${i2}`) ? `mat-tich-${i2}` : `spell-book`;
    return h2.art(String(r2), (n3, o3, s2) => {
      let { x0: c2, top: u2, side: f2 } = Q(e2, n3, o3, s2, t2, [{ text: A.matTich(i2), px: l2, weight: 900 }, { text: T(`ui.cp.layer`, { n: r2, max: 10 }), px: d2, weight: 700, color: M.body }]);
      jt(e2, n3, c2, u2, f2, `art/mat-tich-do`, (e3, t3, n4, i3, o4) => {
        Mt(e3, t3, n4, i3, tt(r2), j.gold400);
        let s3 = o4(rt(a3)), c3 = i3 * 0.34, l3 = (i3 - c3) / 2;
        s3 && (r2 && H(e3, s3, l3, l3, c3, c3, `rgba(242, 177, 52, 0.75)`, 12 * t3), U(e3, s3, l3, l3, c3, c3));
      });
    }), h2;
  }
  if (t2 === `luyenThe`) {
    if (!n2.lt) return null;
    let r2 = { ...n2.lt };
    m(r2);
    let i3 = Math.min(f.length - 1, Math.floor(r2.s / 10));
    return h2.art(String(r2.s), (n3, a3, o3) => {
      let { x0: s2, top: c2, side: u2 } = Q(e2, n3, a3, o3, t2, [{ text: `${r2.s}/${g} ${T(`ui.lt.steps`)}`, px: l2, weight: 900 }]);
      jt(e2, n3, s2, c2, u2, `art/luyen-the-do`, (e3, t3, n4, i4) => Mt(e3, t3, n4, i4, Ze(r2.s), j.jade500)), f.forEach((t3, r3) => {
        let a4 = $e(r3);
        n3.add(new W(e2, {}, u2 * 0.12, { name: A.ltTrong(r3), glyph: `icon/ltg-${r3 + 1}`, tone: `ho`, on: r3 <= i3, tier: r3 < i3 ? 2 : +(r3 === i3) })).at(s2 + a4.x / 100 * u2, c2 + a4.y / 100 * u2);
      }), n3.add(new W(e2, {}, u2 * 0.28, { name: A.ltTrong(i3), glyph: `icon/ltg-${i3 + 1}`, tone: `ho`, on: true, tier: 2 })).at(a3 / 2, c2 + u2 / 2);
    }), h2;
  }
  let _2 = n2.nt;
  if (!_2) return null;
  let v2 = s.find((e3) => e3.id === _2.on);
  return h2.art(JSON.stringify([_2.on, _2.lv]), (n3, i3, a3) => {
    let { x0: o3, top: s2, side: f2 } = Q(e2, n3, i3, a3, t2, [{ text: v2 ? A.phapTuong(v2.id) : T(`ui.nt.title`), px: l2, weight: 900 }, { text: `${T(`ui.nt.lvShort`, { n: _2.lv })} · ${A.ntStage(c.indexOf(r(_2.lv)))}`, px: d2, weight: 700, color: M.body }]);
    if (v2) {
      let t3 = 0, r2 = new et(() => i4.update(`${++t3}`), () => i4.c.active), i4 = n3.add(new Te(e2, { abs: { x: o3, y: s2 }, w: f2, h: f2 }, (e3, t4, n4) => {
        let i5 = r2.get(w(`phap/${v2.id}`));
        i5 && (H(e3, i5, 0, 0, n4, n4, Ce(u[v2.el].color, 0.55), 14 * t4), U(e3, i5, 0, 0, n4, n4));
      }, 20));
      i4.update(`0`);
    } else n3.add(new W(e2, {}, f2 * 0.5, { name: T(`ui.nt.title`), shape: `h`, tone: `thuat`, glyph: `icon/nguyen-than`, on: true, tier: 1 })).at(i3 / 2, s2 + f2 / 2);
  }), h2;
}
var Pt = (e2) => le(`icon/pt-face-${e2}`) ? { src: `icon/pt-face-${e2}`, own: true, off: false } : { src: `phap/${e2}`, own: false, off: false };
function Ft(e2, t2) {
  let n2 = D.narrow, r2 = t2.medal, i2 = r2 ? n2 ? 36 : 44 : n2 ? 30 : 34, a2 = r2 ? new W(e2, { shrink: 0 }, i2, { name: t2.title, tone: r2.tone, glyph: r2.glyph, color: r2.color, on: r2.on, face: r2.face && Pt(r2.face) }) : t2.q === void 0 ? void 0 : new Oe(e2, { shrink: 0 }, { text: A.rarity(t2.q), color: v[t2.q].color, soft: true }), o2 = t2.good || t2.note ? new P(e2, { dir: `col`, align: `stretch`, gap: 2 }) : void 0;
  if (o2) {
    let r3 = e2.fs(n2 ? `xs` : `sm`);
    if (t2.good && o2.add(new Fe(e2, {}, { px: r3, weight: 700, color: j.jade700 }, t2.good, 1.25)), t2.sub && o2.add(new Fe(e2, {}, { px: r3, weight: 400, color: j.ink500 }, t2.sub, 1.25)), t2.note) {
      let r4 = o2.add(new P(e2, { dir: `row`, align: `start`, gap: 4 }));
      r4.add(new F(e2, n2 ? 14 : 16, `lightning-helix`)), r4.add(new Fe(e2, { grow: 1 }, { px: e2.fs(`xs`), weight: 700, color: j.gold900 }, t2.note, 1.25));
    }
  }
  let s2 = new ze(e2, {}, { big: true, lead: a2, icon: a2 ? void 0 : t2.icon ?? (t2.art ? nt[t2.art] ?? `sparkles` : void 0), iconSize: i2, title: t2.title, sub: t2.sub, subNode: o2, wrap: true, muted: t2.muted, value: t2.value, ...t2.tip ? { tip: () => [t2.title, t2.tip] } : {} });
  return t2.tag && s2.trail.add(new Oe(e2, {}, { text: t2.tag, tone: `success`, soft: true })), s2;
}
function It(e2, t2, n2) {
  if (!n2.lines.length) return;
  let r2 = t2.add(new R(e2, {}, { label: n2.label, tone: j.jade500, bare: true })), i2 = n2.cols && !D.narrow ? r2.rows.add(new Ue(e2, {}, 2, r2)) : r2.rows;
  for (let t3 of n2.lines) i2.add(Ft(e2, t3));
}
function $(e2, t2, n2) {
  let r2 = t2.tl, i2 = Z(r2).map((e3) => e3.k);
  if (!r2 || !i2.length) return;
  let a2 = i2.includes(n2) ? n2 : i2[0], o2 = e2;
  for (; o2 && !(o2 instanceof J); ) o2 = o2.parent ?? Ee(o2) ?? null;
  let s2 = I(e2), c2 = o2 instanceof J ? I(o2.bar) : null, l2 = c2 ? c2.y + c2.h : s2.y, u2 = e2.scene.scale, d2 = { x: s2.x, y: l2, w: s2.w, h: 0 }, f2 = Math.min((u2.height - l2) / Se() - 22, D.narrow ? u2.height / Se() * 0.72 : 1 / 0), p2;
  De(e2.scene, d2, { title: T(`ui.win.tuLuyen`), icon: `lotus`, width: 700, place: `down`, maxH: f2, subhead: (e3, t3) => {
    let n3 = e3.add(new Ne(t3, { pad: [8, 19, 0, 19] }, i2.map((e4) => [e4, T(`ui.tl.tab.${e4}`), X[e4]]), a2, (e4) => p2(e4), { size: `sm`, scroll: D.narrow }));
    if (!D.narrow) for (let e4 of n3.kids) e4.lay.grow = 1;
  } }, (e3, n3, i3, o3, s3) => {
    let c3 = e3.add(new P(i3, { dir: `col`, align: `stretch`, gap: 10 }));
    p2 = (e4) => {
      s3.toStart(), c3.clear();
      let n4 = Nt(i3, e4, r2, t2.sect);
      n4 && c3.add(n4);
      for (let n5 of Et(e4, r2, t2.sect)) It(i3, c3, n5);
    }, p2(a2);
  });
}
var Lt = { sect: [60, 21, 14.6], head: [20.5, 0], tl: [49, 14.6, 14.6], id: [45, 15.6, 13, 54], feat: [36, 18.75, 14.6, 47] }, Rt = { sect: [29, 15, 10.5], head: [12.5, 14], tl: [30, 10, 10], id: [20, 10.5, 9, 23], feat: [20, 15, 10.5, 26] }, zt = { ...Lt, id: [39, 15.6, 13, 54], feat: [30, 18.75, 14.6, 47] };
function Bt(e2, t2, n2) {
  let r2 = D.dev === `tablet` && e2.scene.scale.height > e2.scene.scale.width, i2 = G() ? D.dev === `phone` ? Rt : r2 ? zt : Lt : null, a2 = (t3) => q(e2, t3), o2 = (t3) => K(e2, t3), s2 = t2.add(new P(e2, { dir: `col`, align: `stretch`, gap: i2 ? a2(D.dev === `phone` ? 2 : 14) : 12 }));
  if (d[n2.sect]) {
    let t3 = dt(e2, s2, n2.sect, i2 ? o2(i2.sect[1]) : void 0, i2 ? { crest: a2(i2.sect[0]), sub: o2(i2.sect[2]), gap: a2(D.dev === `phone` ? 8 : 10) } : void 0);
    if (n2.name !== O.name) {
      let r3 = t3.parent?.parent;
      if (!i2 && r3 && n2.power && D.dev !== `phone`) {
        t3.parent.lay.align = `stretch`;
        let i3 = r3.add(new P(e2, { dir: `col`, align: `end`, gap: 0, shrink: 0 }));
        i3.add(new N(e2, {}, { px: e2.fs(`xs`), weight: 600, color: M.sub }, T(`ui.power.title`))), i3.add(new N(e2, {}, { px: e2.fs(D.short ? `x2` : D.narrow ? `xl` : `x2`), weight: 900, color: M.value }, fe(n2.power)));
        let a3 = O.power ? n2.power - O.power : 0;
        a3 && i3.add(new N(e2, {}, { px: e2.fs(`xs`), weight: 700, color: a3 > 0 ? M.down : j.sky700 }, T(`ui.inspect.vsMe`, { d: `${a3 > 0 ? `▲` : `▼`} ${fe(Math.abs(a3))}` })));
      }
      let s3 = t3.add(new P(e2, { dir: `row`, align: `center`, gap: 4, pad: i2 ? [0, 0, 0, a2(D.dev === `phone` ? 6 : 10)] : 0 }));
      s3.add(new Re(e2, {}, n2.online ? `success` : `faint`)), s3.add(new N(e2, {}, { px: i2 ? o2(i2.sect[2]) : e2.fs(`xs`), weight: 700, color: n2.online ? j.jade700 : j.ink500 }, T(n2.online ? `ui.pmenu.online` : `ui.pmenu.offline`)));
    }
  }
  i2 ? Vt(e2, s2, n2, i2) : Ht(e2, s2, n2, !D.narrow && !D.touch ? 3 : We(2, true)), pt(e2, s2, { sect: n2.sect, origin: n2.origin, root: n2.root, guild: n2.guild, emblem: n2.guildEmblem, partner: n2.partner && `${n2.partner.name} ♥ ${C(n2.partner.love)}` }, void 0, n2.root ? () => Dt(n2.root, n2.sect) : void 0, i2 || n2.partner ? 2 : 3, i2 ? { z: i2, line: true } : void 0);
  let c2 = s2.add(new Ve(e2, {}, { bosses: n2.bosses, pvp: n2.pvp ?? 0, tower: n2.tower ?? { solo: 0, party: 0 }, titles: n2.titles ?? 0, cos: n2.cos ?? 0, dao: n2.dq?.vi ?? 0, columns: 3, hideZero: true }));
  if (i2) {
    ct(c2, { feHead: i2.head, feat: i2.feat }), ft(c2, o2(i2.head[0]), i2.head[1] ? a2(i2.head[1]) : 0, true);
    return;
  }
  d[n2.sect] && st(e2, s2, n2.sect), s2.add(new Ge(e2, {}, n2.equipment));
}
function Vt(e2, t2, n2, r2) {
  let i2 = Z(n2.tl), a2 = n2.tl;
  if (!i2.length && !n2.tt) return;
  let o2 = (t3) => q(e2, t3), s2 = (t3) => K(e2, t3), c2 = t2.add(new R(e2, {}, { label: T(`ui.win.tuLuyen`), icon: `lotus`, tone: j.jade500, bare: true }));
  ft(c2, s2(r2.head[0]), r2.head[1] ? o2(r2.head[1]) : 0, true);
  let l2 = [], u2 = [], d2 = () => c2.rows.w || t2.w || 400, p2 = -1, m2 = 6, h2 = c2.rows.add(new Le(e2, {}, { cols: () => {
    let e3 = d2();
    return e3 !== p2 && (p2 = e3, m2 = 6), m2;
  }, fit: true, gap: 2, rowGap: 6, width: d2 })), g2 = (e3) => {
    if (e3 === `congPhap`) {
      let e4 = a2?.cp?.on[0];
      return [T(`ui.inspect.tlv.cp`, { n: e4 ? a2.cp.lv[e4] ?? 0 : 0 }), false];
    }
    if (e3 === `matTich`) return [T(`ui.char.tl.mt`, { n: a2?.mt ?? 0, max: 10 }), (a2?.mt ?? 0) >= 10];
    if (e3 === `kinhMach`) {
      let e4 = (a2?.km?.n ?? []).reduce((e5, t4) => e5 + t4, 0), t3 = b.reduce((e5, t4) => e5 + t4.points.length, 0);
      return [T(`ui.inspect.tlv.km`, { n: e4, max: t3 }), e4 >= t3];
    }
    if (e3 === `luyenThe`) {
      let e4 = a2?.lt?.s ?? 0, t3 = e4 - Math.min(f.length - 1, Math.floor(e4 / 10)) * 10;
      return [T(`ui.inspect.tlv.lt`, { n: t3, max: 10 }), t3 >= 10];
    }
    return [T(`ui.inspect.tlv.nt`, { n: a2?.nt?.lv ?? 0 }), false];
  }, _2 = h2.arrange.bind(h2);
  h2.arrange = (t3, n3, r3, i3) => {
    _2(t3, n3, r3, i3);
    let a3 = Math.min(...l2.map((e3) => e3.fontPx));
    for (let e3 of l2) e3.fontPx !== a3 && e3.style({ px: a3 });
    m2 === 6 && [...l2, ...u2].some((e3) => (e3.measure(), e3.mw > e3.w + 0.5)) && (m2 = 3, e2.dirty());
  };
  let v2 = (t3, n3, [i3, a3], c3) => {
    let d3 = h2.add(new P(e2, { dir: `col`, align: `stretch`, gap: 0 }));
    d3.add(new P(e2, { dir: `row`, justify: `center` })).add(new Be(e2, { pad: [0, 0, o2(2), 0] }, { size: o2(r2.tl[0]), icon: t3, iconSize: o2(r2.tl[0]) * 0.72 })), l2.push(d3.add(new lt(e2, { maxW: 999 }, { px: s2(r2.tl[1]), weight: 800, color: M.title, align: `center`, ls: mt(e2, s2(r2.tl[1])) }, n3))), u2.push(d3.add(new lt(e2, {}, { px: s2(r2.tl[2]), weight: 700, color: a3 ? M.up : M.value, align: `center`, ls: mt(e2, s2(r2.tl[2])) }, i3))), c3 && d3.onTap(c3);
  };
  for (let e3 of i2) v2(X[e3.k], T(`ui.tl.tab.${e3.k}`), g2(e3.k), () => $(t2, n2, e3.k)), typeof location < `u` && new URLSearchParams(location.search).get(`tlpop`) === e3.k && setTimeout(() => {
    t2.c.active && $(t2, n2, e3.k);
  }, 300);
  n2.tt && v2(`tinh-tu-do`, T(`ui.inspect.tt`), [T(`ui.inspect.tlv.tt`, { n: n2.tt.sao, max: 112 }), n2.tt.sao >= 112]);
}
function Ht(e2, t2, n2, r2) {
  let i2 = Z(n2.tl);
  if (!i2.length && !n2.tt) return;
  let a2 = t2.add(new R(e2, {}, { label: T(`ui.win.tuLuyen`), icon: `lotus`, tone: j.jade500, bare: true })), o2 = a2.rows.add(new Ue(e2, {}, r2, a2)), s2 = D.short ? { pad: [12, 6] } : r2 === 3 ? { minH: 0, pad: [4, 4] } : {};
  for (let r3 of i2) {
    let i3 = o2.add(new ze(e2, s2, { icon: X[r3.k], iconSize: D.narrow ? 24 : 28, title: T(`ui.tl.tab.${r3.k}`), sub: r3.sub, wrap: true, chevron: true }, () => $(t2, n2, r3.k)));
    D.short && (i3.ti.parent.lay.gap = 12), typeof location < `u` && new URLSearchParams(location.search).get(`tlpop`) === r3.k && setTimeout(() => {
      t2.c.active && $(t2, n2, r3.k);
    }, 300);
  }
  n2.tt && o2.add(new ze(e2, s2, { icon: `tinh-tu-do`, iconSize: D.narrow ? 24 : 28, title: T(`ui.inspect.tt`), sub: T(`ui.inspect.ttSub`, { sao: n2.tt.sao, max: 112, n: n2.tt.luc }), wrap: true }));
}
function Ut(e2, t2, n2) {
  let r2 = n2.name !== O.name;
  ht(e2, t2, n2.stats, n2.sect, { mine: r2 ? O.stats : void 0, attrs: true, mau: G() });
}
function Wt(t2) {
  return e({ tab: t2 });
}
var Gt = { id: `inspect`, title: () => T(`ui.win.inspect`), icon: `magnifying-glass`, width: 1140, tall: true, phoneH: 0.8, phoneFrame: 634, make: Kt, get maxHeight() {
  return D.dev === `tablet` ? gt.maxHeight : G() && !D.touch && !D.narrow ? 668 : void 0;
} };
function Kt(e2) {
  let n2 = e2.root, r2 = (t2) => e2.crash(t2), i2 = Wt(`profile`), a2 = e2.body.content.add(new P(n2, { dir: `col`, align: `stretch` })), o2;
  e2.watch(() => {
    k.inspectPending, t(() => {
      o2?.(), o2 = kt();
    });
  }), e2.onDispose(() => o2?.()), e2.bindTitle(() => {
    let e3 = k.inspect;
    return e3 ? T(`ui.win.inspectNamed`, { name: e3.name }) : T(`ui.win.inspect`);
  });
  let s2 = D.dev === `phone`, c2 = G(), l2 = () => Y() === `side` && !qt(e2), u2 = e2.foot.add(new P(n2, { dir: `row`, align: `center`, gap: 8, grow: 1 }));
  if (c2) {
    let t2 = (e3) => q(n2, e3);
    e2.foot.lay.pad = s2 ? [t2(8), t2(5), t2(6), t2(5)] : [t2(13), t2(15), t2(3), t2(14)], u2.lay.gap = t2(s2 ? 7 : 6);
  }
  let d2 = (t2) => Pe(t2, () => {
    let e3 = k.inspect, n3 = t2 === u2 && c2 && l2();
    return e3 && e3.name !== O.name && !n3 ? JSON.stringify([e3.name, ...Ot(e3).map((e4) => e4.icon)]) : ``;
  }, () => {
    let r3 = k.inspect;
    if (t2.shown = !!r3 && r3.name !== O.name && !(t2 === u2 && c2 && l2()), t2 === u2 && e2.syncFoot(), !t2.shown) return;
    let i3 = Ot(r3), a3 = i3.find((e3) => e3.primary), o3 = i3, d3 = !c2 && D.narrow && !D.short && o3.length > 3, f3 = !D.narrow && !D.short, p2 = c2 ? s2 ? { h: 38, px: 15, icon: 22 } : { h: 44, px: 20.5, icon: 26 } : null;
    for (let e3 of o3) if (!e3.primary) {
      let r4 = t2.add(new z(n2, p2 ? { grow: 1, w: 0 } : {}, { size: D.short ? `lg` : D.ctl, variant: d3 ? `soft` : `line`, dims: f3 && !p2 ? { minW: 150 } : void 0, round: d3, icon: e3.icon, text: d3 ? void 0 : e3.label, tip: e3.tip }, e3.run));
      p2 && (ut(r4, { w: 0, h: q(n2, p2.h), px: K(n2, p2.px), icon: q(n2, p2.icon) }), r4.lay.minW = 0);
    }
    if (p2 || t2.add(new P(n2, { grow: 1 })), a3) {
      let e3 = t2.add(new z(n2, p2 ? { grow: 1, w: 0 } : { shrink: 1 }, { size: D.short ? `lg` : D.ctl, variant: `gold`, skin: qe, ink: j.ink900, dims: f3 && !p2 ? { minW: 170 } : void 0, icon: a3.icon, text: a3.label }, a3.run));
      p2 && (ut(e3, { w: 0, h: q(n2, p2.h), px: K(n2, p2.px), icon: q(n2, p2.icon) }), e3.lay.minW = 0);
    }
  }, r2);
  d2(u2);
  let f2 = ``;
  e2.watch(() => {
    let r3 = k.inspect, o3 = Y(), s3 = r3 ? `v|${o3}|${r3.name}` : `${de.locale}|${k.inspectPending ? `wait` : `none`}`;
    s3 !== f2 && t(() => {
      if (f2 = s3, a2.clear(), !r3) {
        k.inspectPending ? a2.add(new Ae(n2, {}, { rows: 4, avatar: true })) : a2.add(new je(n2, {}, { icon: `magnifying-glass`, title: T(`ui.inspect.notFound`) }));
        return;
      }
      Yt(e2, a2, o3, i2, c2 && l2() ? d2 : void 0);
    });
  });
}
var qt = (e2) => D.dev === `tablet` && e2.scene.scale.height > e2.scene.scale.width;
function Jt(e2, t2, n2, r2 = false) {
  let i2 = e2.root, s2 = (t3) => e2.crash(t3), c2 = ot(i2, `other`), l2 = t2.add(new it(i2, n2 ? { grow: 1, shrink: 1 } : {}, { variant: `showcase`, mau: c2 && r2 ? { ...c2, r: [0, 0, 0, we.xl - 5] } : c2, grow: n2, live: `other`, special: k.inspect?.ml?.worn ? (e3) => {
    let t3 = e3.add(new z(i2, {}, { size: D.ctl, variant: `soft`, round: true, icon: `menh-luan`, iconSize: D.narrow ? 20 : 24, tip: T(`ui.win.menhLuan`) }, () => {
      let e4 = k.inspect;
      e4?.ml && vt(t3.scene, I(t3), e4.ml, e4.realm);
    }));
  } : void 0, badges: Y() === `tabs` && !G() ? (e3) => {
    let t3 = G(), n3 = t3 ? K(i2, 9.1) : i2.fs(`xs`), r3 = t3 ? q(i2, 13) : 14, c3 = t3 ? { halo: j.navy900, stroke: 2 } : {};
    e3.lay.gap = t3 ? q(i2, 10) : e3.lay.gap;
    let l3 = e3.add(new P(i2, { dir: `row`, align: `center`, gap: 5 })), u2 = e3.add(new P(i2, { dir: `row`, align: `center`, gap: 5 }));
    B(e3, () => {
      let e4 = k.inspect;
      if (l3.clear(), u2.clear(), e4?.root) {
        let s3 = a(e4.root), u3 = re(e4.root);
        l3.add(new F(i2, r3, Ke[o(e4.root)], s3)), l3.add(new N(i2, {}, { px: n3, weight: 700, color: t3 ? `#ffffff` : j.ink900, ...c3 }, he(e4.root))), u3 && l3.add(new N(i2, {}, { px: n3, weight: 700, color: t3 ? j.gold300 : j.gold500, ...c3 }, `★`.repeat(u3)));
      }
      l3.shown = !!e4?.root, e4?.partner && (u2.add(new F(i2, r3, `hearts`)), u2.add(new N(i2, {}, { px: n3, weight: 700, color: t3 ? `#ff9fc6` : j.pink600, ...c3 }, e4.partner.name))), u2.shown = !!e4?.partner;
    }, s2);
  } : void 0 }));
  return B(l2, () => {
    let e3 = k.inspect;
    if (!e3) return;
    let t3 = e3.name !== O.name;
    l2.set({ sect: e3.sect, gender: e3.appearance.gender, realm: e3.realm, layer: e3.layer, outfit: e3.outfit, bg: e3.bg, back: e3.back, spirit: e3.spirit, ml: e3.ml?.worn?.q ?? 0, name: e3.name, title: e3.title, power: e3.power, delta: t3 && O.power ? e3.power - O.power : void 0, equipment: e3.equipment, legacyGearSlots: e3.legacyGearSlots });
  }, s2), l2;
}
function Yt(e2, t2, n2, r2, i2) {
  let a2 = e2.root, o2 = (t3) => e2.crash(t3), s2 = D.touch, c2 = n2 === `tabs`, l2 = k.inspect, u2 = n2 === `side` && !s2, d2 = He(), f2 = n2 === `side` && G(), p2 = f2 && !!i2;
  e2.body.content.lay.pad = f2 ? [0, d2[1], 0, 0] : c2 && G() ? [d2[0], 0, d2[2], 0] : d2, r2.tab === `pet` && !l2.pet && (r2.tab = `profile`);
  let m2 = () => [[`profile`, T(`ui.inspect.profile`), { icon: `scroll-unfurled` }], [`stats`, T(`ui.char.stats`), { icon: `crossed-swords` }], ...l2.pet ? [[`pet`, T(`ui.inspect.pet`), { icon: `fox-tail` }]] : []], h2 = () => r2.tab, g2 = (e3, t3) => {
    let n3 = e3.add(new ke(a2, {}, { items: m2(), value: r2.tab, ...t3 }, (e4) => {
      r2.tab = e4;
    }));
    B(n3, () => {
      n3.items = m2(), n3.value = h2();
    }, o2);
  }, _2 = (e3, t3) => Pe(e3, () => JSON.stringify(k.inspect), () => {
    let n3 = k.inspect;
    n3 && (t3 === `stats` ? Ut(a2, e3, n3) : t3 === `pet` && n3.pet ? Ct(a2, e3, n3.pet, n3.petDivine) : Bt(a2, e3, n3));
  }, o2), v2 = (e3, t3) => Me(e3, h2, (e4, t4) => _2(e4, t4), { sc: t3, fail: o2 }), y2 = t2.add(new _t(a2, { dir: `col`, align: `stretch`, gap: 8 }, () => e2.bodyMax()));
  if (c2) {
    let t3 = G(), n3 = y2.add(new J(a2, t3 ? { body: 0.45, minStage: q(a2, 350), inset: [d2[3], d2[1]] } : void 0));
    Jt(e2, n3.stage, true), B(n3, () => n3.showStage(h2() === `profile`), o2), g2(n3.bar, {});
    let r3 = n3.scroll({ dir: `col`, align: `stretch`, gap: 10, pad: t3 ? [2, 5, 4, 5] : [2, 10, 8, 10] });
    v2(r3.content, r3);
    return;
  }
  if (u2) {
    let t3 = G(), n3 = y2.add(new P(a2, { dir: `row`, align: `stretch`, gap: t3 ? q(a2, 17) : 18, grow: 1, shrink: 1 }));
    Jt(e2, n3.add(new L(a2, { w: t3 ? q(a2, 450) : 440, shrink: 1 }, { content: { dir: `col`, align: `stretch`, pad: t3 ? 0 : [0, 4, 0, 0] } })).content.add(new _t(a2, { dir: `col`, align: `stretch` }, (t4) => Math.max(t4, e2.bodyMax()))), true, p2);
    let r3 = n3.add(new P(a2, { dir: `col`, align: `stretch`, gap: 10, w: 0, grow: 1, shrink: 1, ...f2 && { pad: [d2[0], 0, p2 ? q(a2, 28) : d2[2], 0] } }));
    g2(r3, D.short ? { size: `sm` } : {});
    let o3 = r3.add(new L(a2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: [2, 12, 8, 2] } }));
    v2(o3.content, o3), i2 && i2(r3.add(new P(a2, { dir: `row`, align: `center`, gap: q(a2, 12), pad: [q(a2, 8), q(a2, 6), 0, q(a2, 4)] })));
    return;
  }
  let b2 = y2.add(new Ie(a2, { grow: 1, shrink: 1 }, n2 === `side` ? `row` : `col`, n2 === `side` ? [0.9, 1.1] : [0.95, 1], 12)), x2 = b2.add(new L(a2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch` } }));
  Jt(e2, x2.content.add(new _t(a2, { dir: `col`, align: `stretch` }, (t3) => Math.max(t3, x2.h || e2.bodyMax()))), true, p2);
  let S2 = b2.add(new P(a2, { dir: `col`, align: `stretch`, gap: 10, ...f2 && { pad: [d2[0], 0, d2[2], 0] } }));
  g2(S2, { fill: n2 === `stack`, ...D.short && { size: `sm` } });
  let C2 = S2.add(new L(a2, { grow: 1, shrink: 1 }, { content: { dir: `col`, align: `stretch`, gap: 10, pad: [2, 12, 8, 2] } }));
  v2(C2.content, C2), i2 && i2(S2.add(new P(a2, { dir: `row`, align: `center`, gap: q(a2, 12), pad: [q(a2, 8), q(a2, 6), 0, q(a2, 4)] })));
}
export { Gt as win };
