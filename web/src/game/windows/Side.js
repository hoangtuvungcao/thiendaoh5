// Thiên Kiếp Lục — src/game/windows/Side.js
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { g as n, s as r } from "../core/toastNoticeStore.js";
import { tn as i } from "../data/nguyenThan.js";
import { Fr as a, Ia as o, Qi as s, Qs as c, fm as l, t as u, vt as d, xt as f } from "../data/maps.js";
import { h as p } from "../data/traits.js";
import { n as m, o as h } from "../data/artIndex.js";
import { _ as g, v as _ } from "../core/i18nTranslator.js";
import { l as v, r as y, t as b } from "../core/gameSessionStore.js";
import { a as x } from "../core/phaserSceneBridge.js";
import { o as ee, t as S } from "../core/responsiveUiScaler.js";
import { t as te } from "../hud/lines.js";
import { y as C } from "../hud/social.js";
import { a as ne, d as re, f as ie, s as ae } from "../core/windowManagerStore.js";
import { G as oe, P as se, W as ce, at as le, j as w, lt as ue, rt as T } from "../hud/BossDamageRankingHud.js";
import { t as E } from "../data/vietnameseDisplayNames.js";
import { a as D } from "../data/shared.js";
import { a as O } from "../core/indexClient.js";
import { A as de, Bt as fe, Dt as pe, F as me, Kt as he, Mo as ge, Ot as _e, St as ve, bt as ye, c as k, dn as be, go as xe, jo as Se, l as Ce, o as we, st as Te, to as Ee, u as De, vt as Oe, wt as ke, yt as Ae } from "../network/net.js";
import { h as je, i as A } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { t as Me } from "../engine/phaser.js";
import { M as Ne, Q as j, U as Pe, a as Fe, ct as Ie, dt as Le, i as M, n as N, nt as Re, r as P, rt as F, tt as I, z as density } from "../ui/canvasFlexLayoutNode.js";
import { n as ze, r as L, t as Be } from "../ui/parts.js";
import { I as R, M as Ve, _ as He, j as Ue, l as We, v as z, w as Ge } from "../ui/layout.js";
import { M as B, S as V, _ as H, c as Ke, d as qe, i as U, k as W, m as Je, s as Ye, t as Xe, u as Ze, y as Qe } from "../ui/pop.js";
import { a as $e } from "../ui/scroll.js";
import { S as et, _ as tt, b as nt, g as rt, h as it, l as at, p as ot, t as st, v as ct, x as lt, y as G } from "../ui/portrait.js";
import { O as ut, T as dt, b as K, c as ft, t as q, u as pt, y as mt } from "../ui/canvasButtonsAndInputs.js";
import { t as ht } from "../ui/factionMark.js";
import { $ as gt, F as _t, J, U as vt, k as yt, nt as bt, o as xt } from "../ui/window.js";
import { $n as St, Bn as Ct, Fn as wt, Gn as Tt, Hn as Et, In as Dt, Jn as Ot, Kn as kt, Ln as At, Nn as jt, Pn as Mt, Qn as Nt, Rn as Pt, Un as Ft, Wn as It, Xn as Lt, Yn as Rt, Zn as zt, ar as Bt, er as Vt, ir as Ht, nr as Ut, or as Wt, qn as Gt, rr as Kt, sr as qt, tr as Jt, xi as Yt } from "../data/itemsAndEquipmentCatalog.js";
import { o as Xt, y as Zt } from "../ui/itemAndSkillTooltipBuilder.js";
import { a as Qt } from "../data/reward.js";
import { t as $t } from "../hud/SkillShortcutBarHud.js";
import { a as Y, c as en, i as tn, l as X, n as nn, o as rn, r as an, s as Z, t as on } from "../core/hubSurface.js";
import { a as sn, i as cn, n as ln, r as un, t as dn } from "../ui/actCard.js";
import { t as fn } from "../core/coach.js";
import { t as pn } from "../ui/button.js";
import { E as mn } from "../data/cultivationFormulasCatalog.js";
import { C as hn, S as gn } from "../ui/social.js";
import { o as _n } from "../data/sectMartialSkillsCatalog.js";
import { t as vn } from "../core/figure.js";
import { t as yn } from "../core/vucFlag.js";
import { n as bn, t as xn } from "../core/thUp.js";
var Sn = e(Me(), 1), Cn = () => (C.party?.members ?? []).filter((e3) => e3.name !== y.name), wn = () => Cn().slice(0, 4), Tn = () => 4 - wn().length, En = () => C.party?.leader === y.name, Dn = () => !C.party || En(), On = (e3) => e3.online && e3.map === y.map && e3.line && te.line && e3.line !== te.line ? e3.line : 0, kn = (e3) => e3.online ? e3.dead ? g(`ui.party.dead`) : e3.map && e3.map !== y.map ? E.map(e3.map) : On(e3) ? g(`ui.line.n`, { line: On(e3) }) : `` : g(`ui.party.offline`), An = (e3) => Math.ceil(e3.hp / (e3.maxHp || 1) * 100), jn = () => _.short ? 34 : _.narrow ? 30 : 36, Mn = () => x.near.filter((e3) => !e3.mate).slice(0, 6), Nn = () => x.near.filter((e3) => e3.mate).map((e3) => `|${e3.name}|`).join(``), Pn = (e3) => x.near.find((t2) => t2.name === e3 && t2.mate), Q = v(() => ({ invited: null, sent: {}, asked: {} })), Fn;
function In(e3) {
  let t2 = e3.trim();
  return t2 ? (we(`partyInvite`, { name: t2 }), Q.invited = { name: t2, errs: r.errors }, clearTimeout(Fn), Fn = setTimeout(() => Q.invited = null, 8e3), true) : false;
}
var Ln = () => !!Q.invited && r.errors === Q.invited.errs;
function Rn(e3, t2) {
  we(e3, { name: t2 }), Q.sent = { ...Q.sent, [t2]: Date.now() }, Q.asked = { ...Q.asked, [t2]: e3 === `partyAsk` };
}
var zn = (e3) => Date.now() - (Q.sent[e3] ?? 0) < 8e3, Bn = (e3) => !!Q.asked[e3];
function Vn() {
  let e3 = Mn().slice(0, Tn()).map((e4) => e4.name);
  Xt(e3);
  for (let t2 of e3) Q.sent = { ...Q.sent, [t2]: Date.now() }, Q.asked = { ...Q.asked, [t2]: false };
}
var Hn = () => {
  k.on ? De() : Ce();
}, Un = () => we(`partySummon`, { on: !C.party?.summon }), Wn = () => we(`partyLeave`, {});
const partyTouchSize = (root, size) => _.touch ? Math.max(size, 44 * density() / root.k) : size;
function partyNameLabel(root, lay, style) {
  if (!_.touch) return new N(root, lay, style);
  let px = Math.max(style.px, 14 * density());
  return new B(root, { ...lay, h: Math.max(lay.h ?? 0, px * 1.3 / root.k) }, { ...style, px }, 1.3, 1);
}
function bindTouchPartyRow(row) {
  row.onTap(() => {
    if (!row.m) return;
    let canvas = row.scene.game.canvas, bounds = canvas.getBoundingClientRect(), scale = bounds.width / (canvas.width || 1), rect = $e(row);
    ae(row.m.name, { clientX: bounds.left + (rect.x + rect.w / 2) * scale, clientY: bounds.top + (rect.y + rect.h) * scale });
  }, () => {
    row.m && H(row.scene, $e(row), row.m.name, [g(`ui.party.nameTip`), `${An(row.m)} %`, kn(row.m)].filter(Boolean).join(` · `));
  });
  row.act.onTap(() => {
    let member = row.m;
    if (!member) return;
    let line = On(member), nearby = Pn(member.name);
    !kn(member) && nearby ? Te({ map: b.mapId, x: nearby.x, y: nearby.y, label: member.name }) : line && we(`lineGo`, { line });
  }, () => {
    row.m && H(row.scene, $e(row.act), ``, On(row.m) ? g(`ui.line.go`, { line: On(row.m) }) : g(`ui.party.goTo`, { name: row.m.name }));
  });
}
function addTouchPartyList(parent, root, cleanups) {
  let list = parent.add(new P(root, { dir: `col`, align: `stretch`, gap: 6 * density() / root.k })), rows = new Map(), signature = ``;
  cleanups.push(R(() => {
    let members = Cn().map((member) => ({ ...member })), leader = C.party?.leader, nearby = Nn();
    t(() => {
      if (!list.c.active) return;
      let next = members.map((member) => member.name).join(`|`);
      if (next !== signature) {
        signature = next, list.clear(), rows.clear();
        for (let member of members) {
          let row = list.add(new ri(root));
          bindTouchPartyRow(row), rows.set(member.name, row);
        }
      }
      for (let member of members) {
        let row = rows.get(member.name), away = kn(member);
        row.set(member, { leader: member.name === leader, away, at: !away && nearby.includes(`|${member.name}|`), line: On(member), pct: true, healed: 0 }), row.tick(1000);
      }
      list.shown = members.length > 0, root.dirty();
    });
  }));
}
function trackerBottom(root, height, layout, cluster, joystick, chatTop) {
  // Chat and the joystick sit beside each other in landscape. Reserve the
  // taller obstruction once, rather than adding the stick above the chat.
  return height / root.k * cluster - Math.max(layout.stickBottom + (joystick ? 148 : 0), chatTop + 4) - 16;
}
function trackerHeaderTop(root, height, requested, layout, headerHeight, cluster, joystick, chatTop) {
  if (!_.touch || !_.short) return requested;
  let top = Math.max(0, layout.edgeTop ?? 0), bottom = trackerBottom(root, height, layout, cluster, joystick, chatTop);
  return Math.max(top, Math.min(requested, bottom - headerHeight * cluster));
}
function Gn(e3, t2, n2) {
  let r2 = Ne(), i2 = e3.scale.width / r2, a2 = _.narrow ? Math.min(420, i2 * 0.82) : n2, o2 = t2.x / r2, s2 = t2.w / r2, c2 = o2 + s2 + 8;
  return c2 + a2 > i2 - 8 && (c2 = o2 - a2 - 8), c2 < 8 && (c2 = Math.max(8, Math.min(i2 - a2 - 8, o2 + s2 / 2 - a2 / 2))), { x: (c2 + a2 / 2) * r2, y: t2.y - 6 * r2, w: 0, h: 0 };
}
function Kn(e3, t2, n2) {
  _t(e3, t2, { icon: `portal`, title: g(`ui.auto.tpTitle`, { name: Oe(n2) }), price: Ae(n2.map) ?? 0, cur: `linhThach`, have: y.linhThach ?? 0, confirmLabel: g(`ui.auto.tpNow`), body: (e4, t3, n3, r2) => {
    e4.add(yt(t3, r2, g(`ui.auto.tpNote`)));
  }, onconfirm: () => {
    ye(n2), Ke();
  } });
}
var qn = `ui/paper-cloud`;
function Jn(e3, t2) {
  let n2 = t2.add(new P(e3, { dir: `row`, gap: 4, align: `center`, pad: [2, 0, 0, 0] })), r2 = () => {
    In(i2.value) && (i2.value = ``, o2.set({ disabled: true }));
  }, i2 = n2.add(new Yt(e3, { grow: 1 }, { size: _.narrow ? `sm` : `md`, icon: `person`, placeholder: g(`ui.party.namePlaceholder`), maxlength: 24, onInput: (e4) => o2.set({ disabled: !e4.trim() }), onEnter: r2 })), a2 = i2.kids.find((e4) => e4 instanceof L);
  if (a2) {
    a2.shown = false;
    let t3 = Math.round((a2.lay.h ?? 16) * 0.78);
    i2.add(Xn(e3, t3, j.sky700)).lay.abs = { x: (a2.lay.abs?.x ?? 8) - 2, y: (a2.lay.abs?.y ?? 0) + ((a2.lay.h ?? 16) - t3) / 2 };
  }
  let o2 = n2.add(new q(e3, {}, { variant: `gold`, size: _.row, text: g(`ui.party.invite`), disabled: true }));
  o2.onTap(() => {
    i2.value.trim() ? r2() : i2.focus();
  });
  let s2 = t2.add(new P(e3, { dir: `row`, gap: 4, align: `center` }));
  s2.add(new L(e3, z(12), `hourglass`));
  let c2 = s2.add(new N(e3, { shrink: 1 }, { px: e3.fs(`xs`), weight: 700, color: j.success }));
  return R(() => {
    let e4 = !!Q.invited && Ln();
    s2.shown = e4, e4 && (c2.text = g(`ui.party.inviteSent`, { name: Q.invited.name }));
  });
}
function Yn(e3, t2, n2) {
  let r2 = _.short, i2 = r2 ? 40 : K(e3, _.row), a2 = Math.round(i2 * 0.6), o2 = new q(e3, {}, { variant: `line`, size: _.row, tip: g(`ui.party.invite`), ...r2 ? { dims: { h: i2, w: Math.round(i2 * (n2 ? 1.3 : 1.55)) } } : {} }, t2);
  return o2.add(Xn(e3, a2, j.navy900)), o2;
}
var Xn = (e3, t2, n2) => new V(e3, { w: Math.round(t2 * 1.45), h: t2 }, (e4, t3, r2, i2) => {
  let a2 = i2 * 0.48, o2 = r2 - i2 * 0.3, s2 = i2 * 0.62, c2 = i2 * 0.22;
  e4.fillStyle = n2, e4.beginPath(), e4.arc(a2, i2 * 0.27, i2 * 0.24, 0, Math.PI * 2), e4.fill(), e4.beginPath(), e4.ellipse(a2, i2, i2 * 0.46, i2 * 0.44, 0, Math.PI, Math.PI * 2), e4.fill(), e4.strokeStyle = n2, e4.lineWidth = i2 * 0.15, e4.lineCap = `round`, e4.beginPath(), e4.moveTo(o2 - c2, s2), e4.lineTo(o2 + c2, s2), e4.moveTo(o2, s2 - c2), e4.lineTo(o2, s2 + c2), e4.stroke();
});
function Zn(e3, n2, r2) {
  let i2 = [], a2 = r2 === `add` ? 400 : _.narrow ? 300 : 360, o2 = ut(e3, Gn(e3, n2, dt(e3, a2)), (n3, a3, o3) => {
    n3.lay.pad = [12, 14, 12, 14];
    a3.add(new q(o3, {}, { variant: `line`, text: `Đóng` }, () => Ke()));
    let s3 = o3.top.lay.w, c2 = s3 - 28;
    n3.lay.minW = s3;
    let l2 = n3.add(new P(o3, { dir: `row`, align: `center`, gap: 6, pad: [0, 34, 0, 0] }));
    if (l2.add(new N(o3, {}, { px: o3.fs(_.short ? r2 === `add` ? `x3` : `x2` : `xl`), weight: 800, color: j.navy900 }, g(r2 === `add` ? `ui.party.inviteTitle` : `ui.party.options`))), r2 === `menu`) {
      let e4 = l2.add(new vt(o3, {}, g(`ui.party.options`), [[`person`, g(`ui.party.kickHow`)]], _.narrow ? 24 : 30));
      _.touch && addTouchPartyList(n3, o3, i2);
      let r3 = n3.add(new P(o3, { dir: `col`, align: `stretch`, gap: 6 }));
      i2.push(Jn(o3, r3));
      let a4 = n3.add(new P(o3, { dir: `col`, align: `stretch`, gap: _.narrow ? 6 : 8, pad: [4, 0, 0, 0] })), s4 = ``;
      i2.push(R(() => {
        let n4 = C.party, i3 = En(), c3 = Cn().length > 0;
        r3.shown = Dn() && Tn() > 0, e4.shown = i3 && c3;
        let l3 = JSON.stringify([!!n4, i3, c3, k.on, !!n4?.summon]);
        l3 !== s4 && (s4 = l3, t(() => {
          a4.clear();
          let e5 = (e6, t2, n5, r4, i4 = false) => {
            i4 && a4.kids.length && a4.add(new V(o3, { h: 2 }, (e7, t3, n6) => {
              e7.fillStyle = j.sky400;
              for (let r5 = 0; r5 < n6; r5 += 6 * t3) e7.beginPath(), e7.arc(r5 + t3, t3, t3 * 0.9, 0, Math.PI * 2), e7.fill();
            }));
            let s5 = _.narrow, c4 = (e7) => bt(e7, o3), l4 = a4.add(new M(o3, { dir: `row`, align: `center`, gap: s5 ? 8 : c4(12), pad: s5 ? [4, 10, 4, 4] : [c4(5), c4(14), c4(5), c4(6)], minH: s5 ? 44 : c4(56) }, `pp-row`, { r: F.lg, fill: [[0, `#ffffff`], [1, j.sky200]], border: [1.5, j.sky400], drop: [[2, 3, Le(0.12)]] }));
            l4.add(new J(o3, {}, { size: s5 ? 36 : c4(48), icon: e6 }));
            let u3 = l4.add(new N(o3, { grow: 1, shrink: 1 }, { px: o3.fs(`md`), weight: 800, color: i4 ? j.rose600 : j.navy900 }, t2));
            if (n5 !== null) {
              let e7 = s5 ? 40 : c4(52), t3 = s5 ? 22 : c4(28);
              l4.add(new V(o3, { w: e7, h: t3, shrink: 0 }, (e8, t4, r5, i5) => {
                let a5 = e8.createLinearGradient(0, 0, 0, i5);
                a5.addColorStop(0, n5 ? j.gold200 : `#e3e7ef`), a5.addColorStop(1, n5 ? j.gold400 : `#c7cdd9`), e8.fillStyle = a5, e8.beginPath(), e8.roundRect(0, 0, r5, i5, i5 / 2), e8.fill(), e8.strokeStyle = n5 ? j.gold600 : `#aab3c4`, e8.lineWidth = 1.2 * t4, e8.stroke();
                let o4 = i5 / 2 - 2.5 * t4, s6 = n5 ? r5 - i5 / 2 : i5 / 2;
                e8.save(), e8.shadowColor = Le(0.3), e8.shadowBlur = 2 * t4, e8.shadowOffsetY = 1 * t4, e8.fillStyle = `#ffffff`, e8.beginPath(), e8.arc(s6, i5 / 2, o4, 0, Math.PI * 2), e8.fill(), e8.restore();
              }));
            }
            return l4.add(new N(o3, {}, { px: o3.fs(`lg`), weight: 900, color: j.navy800 }, `›`)), l4.onTap(r4), u3;
          };
          if (n4 && !i3 && e5(`three-friends`, k.on ? g(`ui.party.following`) : g(`ui.party.follow`), k.on, () => {
            Hn(), Ke();
          }), i3 && c3 && e5(`footprint`, n4?.summon ? g(`ui.party.summonStop`) : g(`ui.party.summon`), !!n4?.summon, () => {
            Un(), Ke();
          }), n4) {
            e5(`exit-door`, g(`ui.party.leave`), null, () => {
              Wn(), Ke();
            }, true);
          }
          a4.shown = a4.kids.length > 0;
        }));
      }));
      return;
    }
    let u2 = l2.add(new ft(o3, {}, g(`ui.party.inviteTitle`), [g(`ui.party.howto`)])), d2 = n3.add(new P(o3, { dir: `row`, align: `start`, gap: 2, pad: [4, 0, 2, 0] }));
    i2.push(R(() => {
      let e4 = C.party, n4 = e4?.members ?? [{ name: y.name ?? ``, sect: y.sect ?? ``, gender: y.appearance?.gender, realm: y.realm ?? 0 }], r3 = JSON.stringify([e4?.leader, n4.map((e5) => [e5.name, e5.sect, e5.gender, e5.realm])]);
      r3 !== d2.c.name && (d2.c.name = r3, t(() => {
        d2.clear();
        let t2 = _.short ? 50 : _.narrow ? 66 : 56, r4 = t2 + (_.short ? 14 : _.narrow ? 8 : 7), i3 = G(t2), a4 = e4?.leader ?? y.name, s4 = () => d2.add(new P(o3, { dir: `col`, align: `center`, gap: 2, w: r4 })), c3 = [...n4].sort((e5, t3) => +(t3.name === a4) - (e5.name === a4));
        for (let e5 of c3.slice(0, 5)) {
          let n5 = s4(), c4 = n5.add(new P(o3, { w: t2, h: t2 }));
          if (c4.add(new st(o3, { abs: { x: (t2 - i3) / 2, y: (t2 - i3) / 2 } }, { name: e5.name, sect: e5.sect, gender: e5.gender === `nu` ? `nu` : `nam`, realm: e5.realm, size: i3, ring: `none`, bare: true, under: true, bust: at })), c4.add(nt(o3, t2, t2 / 2, t2 / 2, false)), e5.name === a4) {
            let e6 = c4.add(new L(o3, Math.round(t2 * 0.42), `crown`));
            e6.lay.abs = { r: -4, y: -6 };
          }
          n5.add(new N(o3, { maxW: r4 }, { px: o3.fs(_.short ? `sm` : `xs`), weight: 800, color: j.navy900 }, e5.name)), hn(c4, e5.name, ``);
        }
        for (let e5 = c3.length; e5 < 5; e5++) {
          let e6 = s4().add(new V(o3, { w: t2, h: t2 }, (e7, t3, n5) => {
            let r5 = n5 * 0.13;
            e7.strokeStyle = j.sky400, e7.lineWidth = 2 * t3, e7.setLineDash([4 * t3, 3 * t3]), e7.beginPath(), e7.arc(n5 / 2, n5 / 2, n5 * 0.42, 0, Math.PI * 2), e7.stroke(), e7.setLineDash([]), e7.strokeStyle = j.sky500, e7.lineWidth = 2.5 * t3, e7.beginPath(), e7.moveTo(n5 / 2 - r5, n5 / 2), e7.lineTo(n5 / 2 + r5, n5 / 2), e7.moveTo(n5 / 2, n5 / 2 - r5), e7.lineTo(n5 / 2, n5 / 2 + r5), e7.stroke();
          }));
          hn(e6, g(`ui.party.addSeat`), ``);
        }
        let l3 = d2.add(new P(o3, { h: t2, dir: `row`, align: `center`, pad: [0, 0, 0, 4] }));
        (_.narrow ? l3.add(new M(o3, { dir: `row`, align: `center`, pad: [2, 9] }, `pi-count`, { r: F.pill, fill: [[0, j.sky150], [1, j.sky200]] })) : l3).add(new N(o3, {}, { px: o3.fs(_.short ? `x2` : `lg`), weight: 800, color: j.navy900 }, `${Math.min(n4.length, 5)}/5`));
      }));
    }));
    let f2 = n3.add(new P(o3, { dir: `row`, pad: [4, 0, 0, 0] })), p2 = _.narrow ? null : f2.add(new V(o3, { grow: 1, h: 6 }, (e4, t2, n4, r3) => {
      e4.strokeStyle = Ie(j.sky700, 45, `#ffffff`), e4.lineWidth = 1.5 * t2, e4.setLineDash([2 * t2, 3 * t2]), e4.beginPath(), e4.moveTo(0, r3 / 2), e4.lineTo(n4, r3 / 2), e4.stroke();
    })), v2 = f2.add(new M(o3, { dir: `row`, align: `center`, pad: [2, 20, 2, 20] }, `pi-near`, { r: F.pill, fill: [[0, j.sky150], [1, j.sky200]] }));
    if (v2.add(new N(o3, {}, { px: o3.fs(`sm`), weight: 800, color: j.navy700 }, g(`ui.party.near`))), p2 && (v2.shown = false), h(qn)) for (let e4 of [true, false]) v2.add(new Fe(o3, { w: 26, h: 16, abs: e4 ? { x: -6, b: -3 } : { r: -6, b: -3 } }).src(`ui:${qn}`, m(qn))).img.setFlipX(e4).setAlpha(0.8);
    let b2 = n3.add(new P(o3, { dir: `col`, align: `stretch`, gap: 4 })), x2 = n3.add(new P(o3, { dir: `col`, align: `center` }));
    x2.add(new q(o3, { minW: Math.round(c2 * 0.55) }, _.short ? { size: _.ctl, text: g(`ui.party.inviteAll`), ink: j.navy900, px: o3.fs(`md`), dims: { h: 32 }, skin: { key: `pi-all`, spec: { r: F.pill, lipCurve: true, inset: [[1.5, `rgba(255,255,255,0.85)`]], fill: [[0, `#eef7ff`], [0.5, `#cfe6fd`], [1, `#a9d2fa`]], lip: [3, `#78ade6`], drop: [[2.5, 3, Le(0.2)]] } } } : { size: _.ctl, variant: `gold`, text: g(`ui.party.inviteAll`) }, Vn));
    let ee2 = n3.add(new P(o3, { dir: `col`, align: `stretch`, gap: 6 }));
    i2.push(Jn(o3, ee2));
    let S2 = /* @__PURE__ */ new Map(), te2 = ``;
    i2.push(R(() => {
      let n4 = C.party, r3 = Dn(), i3 = Mn();
      u2.shown = true, x2.shown = r3 && i3.length > 1, ee2.shown = r3, f2.shown = i3.length > 0, d2.shown = r3;
      let a4 = JSON.stringify([!!n4, r3, i3.map((e4) => JSON.stringify([e4.name, e4.sect, e4.realm, e4.layer, e4.look, zn(e4.name)])).sort()]);
      t(() => {
        let t2 = o3, s4 = a4 !== te2, l3 = new Map(i3.map((e4, t3) => [S2.get(e4.name), t3])), u3 = !s4 && i3.some((e4, t3) => b2.kids[t3] !== S2.get(e4.name));
        if (u3 && (b2.kids.sort((e4, t3) => (l3.get(e4) ?? 0) - (l3.get(t3) ?? 0)), t2.dirty()), s4) {
          te2 = a4, b2.clear(), S2.clear();
          for (let e4 of i3) {
            let t3 = b2.add(new pt(o3, {}, { face: _.short ? void 0 : _.narrow ? 56 : 52 })), i4 = !_.narrow;
            t3.name.style({ weight: 800 }), t3.sep = true, _.short && (t3.name.style({ px: o3.fs(`sm`) }), t3.sub.style({ px: o3.fs(`xs`) }), t3.note.style({ px: o3.fs(`xs`) }));
            let a5 = t3.trail;
            zn(e4.name) ? (a5.add(new L(o3, z(i4 ? 18 : 14), `hourglass`, j.ink500, true)), a5.add(new N(o3, {}, { px: o3.fs(`xs`), weight: 700, color: I.sub }, g(Bn(e4.name) ? `ui.party.askedShort` : `ui.party.invitedShort`)))) : (r3 && a5.add(Yn(o3, () => Rn(`partyInvite`, e4.name), !n4)), n4 || a5.add(new q(o3, {}, { variant: `line`, size: _.row, text: g(`ui.party.ask`) }, () => Rn(`partyAsk`, e4.name)))), S2.set(e4.name, t3);
          }
          if (!i3.length) {
            let e4 = b2.add(new P(o3, { dir: `row`, align: `center`, justify: `between`, gap: 8 }));
            e4.add(new N(o3, { shrink: 1 }, { px: o3.fs(`xs`), weight: 500, color: I.sub, wrap: c2 - 110 }, g(`ui.party.nearNone`))), e4.add(new q(o3, { shrink: 0 }, { variant: `line`, size: _.row, icon: `magnifying-glass`, text: g(`ui.party.findTeam`) }, () => {
              Ke(), ie.activityTab = `lfg`, re(`activity`, true);
            }));
          }
          t2.layout(true);
        }
        for (let e4 of i3) {
          let t3 = gn(e4, g(`ui.unit.tile`, { n: Math.round(e4.d) }));
          S2.get(e4.name)?.set({ name: e4.name, sect: e4.sect, gender: e4.look?.split(`|`)[0] === `nu` ? `nu` : `nam`, realm: e4.realm, ..._.short && t3.note ? { ...t3, sub: `${t3.sub} · ${t3.note}`, note: `` } : t3 });
        }
        if ((s4 || u3) && _.narrow) {
          let n5 = e3.scale.height / t2.k * (_.short ? 0.86 : 0.72), r4 = i3.map((e4) => S2.get(e4.name)).filter(Boolean);
          for (let e4 of r4) e4.shown = true;
          for (t2.layout(true); t2.top.mh > n5 && r4.length > 1; ) r4.pop().shown = false, t2.layout(true);
        }
      });
    }));
  }, { width: a2 }), s2 = () => o2.layout();
  return e3.events.on(Sn.Scenes.Events.UPDATE, s2), o2.top.c.once(Sn.GameObjects.Events.DESTROY, () => {
    e3.events.off(Sn.Scenes.Events.UPDATE, s2);
    for (let e4 of i2) e4();
  }), o2;
}
var Qn = (e3) => e3 === `primary` ? { variant: `gold` } : e3 === `soft` || e3 === "default" ? { variant: `line` } : { variant: e3 }, $n = (e3, t2) => e3 === `var(--silver-500)` ? `#a3aec2` : e3 === `var(--silver-300)` ? `#d5dce8` : un(e3, t2), er = (e3) => e3.replaceAll(` · `, ` · `).replace(/(\d) (?=\p{L})/gu, `$1 `), tr = (e3) => e3 === `gold` ? tn() : e3 === `danger` ? nn() : e3 === `success` ? en() : e3 === `accent` ? on() : e3 === `muted` ? Z() : e3 === `love` ? Y() ? `#ffb8d2` : j.pink600 : X().color, nr = () => Y() ? on() : j.blue500, rr = (e3) => e3 === `gold` ? I.value : e3 === `danger` ? I.down : e3 === `success` ? I.up : e3 === `accent` ? I.link : e3 === `muted` ? I.body : e3 === `love` ? j.pink600 : j.ink900, ir = class extends P {
  a;
  b;
  armed = false;
  timer = null;
  run = () => {
  };
  constructor(e3, t2, n2, r2) {
    super(e3, { dir: `row`, align: `center` });
    let i2 = () => {
      if (this.timer?.remove(), this.timer = null, !this.armed) {
        this.arm(true), this.timer = this.scene.time.delayedCall(3e3, () => this.arm(false));
        return;
      }
      this.arm(false), this.run();
    };
    this.a = this.add(new q(e3, {}, { ...Qn(`soft`), size: `xs`, text: t2, icon: r2 }, i2)), this.b = this.add(new q(e3, {}, { variant: `danger`, size: `xs`, text: n2, icon: `check-mark` }, i2)), this.b.shown = false;
  }
  arm(e3) {
    this.armed = e3, this.a.shown = !e3, this.b.shown = e3;
  }
  set(e3, t2) {
    this.a.set({ text: e3 }), this.b.set({ text: t2 });
  }
  destroy() {
    this.timer?.remove(), super.destroy();
  }
}, ar = class extends P {
  on;
  off;
  glow;
  dot;
  run = () => {
  };
  constructor(e3, t2, n2 = ``) {
    super(e3, { dir: `row`, align: `center` }), this.glow = this.add(new M(e3, { abs: { x: 0, y: 0 } }, `claim-glow`, { r: F.md, drop: [[0, 5, `rgba(242,177,52,0.85)`]] })), this.on = this.add(new q(e3, {}, { ...Qn(`primary`), size: `xs`, text: t2, icon: n2 }, () => this.run())), this.off = this.add(new pn(e3, {}, `ghost`, `xs`, t2, n2)), this.dot = this.add(new Be(e3, { abs: { r: -4, y: -4 } })), this.off.onTap(() => {
    }), this.off.disabled = true, this.off.label?.style({ ...X(), color: Z() }), this.ready = true;
  }
  set ready(e3) {
    this.on.shown = e3, this.off.shown = !e3, this.glow.shown = e3, this.dot.count = e3;
  }
  set label(e3) {
    this.on.set({ text: e3 }), this.off.label && (this.off.label.text = e3);
  }
  arrange(e3, t2, n2, r2) {
    this.glow.lay.w = n2, this.glow.lay.h = r2, this.glow.measure(), super.arrange(e3, t2, n2, r2);
  }
}, or = (e3, t2, n2, r2 = ``, i2) => {
  let a2 = new q(e3, {}, { ...Qn(t2), size: `xs`, text: n2, icon: r2 }, i2);
  return t2 === `ghost` && a2.label.style({ ...X(), color: Z() }), a2;
}, sr = 16, cr = () => _.narrow ? 16 : 15, lr = class extends P {
  track;
  fill;
  marks = [];
  at = [];
  v = 0;
  skin = ``;
  constructor(e3, t2 = cr()) {
    super(e3, { h: t2, grow: 1, shrink: 1 }), this.track = this.add(new M(e3, { abs: { x: 0, y: 0 } }, `tk-track`, { r: F.pill, fill: j.sky150, inset: [[1, `rgba(20,30,60,0.16)`]] })), this.fill = this.add(new M(e3, { abs: { x: 0, y: 0 } }, `tk-fill`, { r: F.pill, fill: j.sky500 })), this.tint(j.sky500);
  }
  tint(e3, t2) {
    let n2 = t2 ? t2.map((e4) => e4.join(`:`)).join(`|`) : e3;
    n2 !== this.skin && (this.skin = n2, this.fill.setSkin(`tkf-${n2}`, { r: F.pill, fill: t2 ?? [[0, Ie(e3, 55, `#ffffff`)], [1, e3]], gloss: [0.45, `rgba(255,255,255,0.5)`, `rgba(255,255,255,0.08)`] }));
  }
  set value(e3) {
    let t2 = Math.max(0, Math.min(1, Number.isFinite(e3) ? e3 : 0));
    t2 !== this.v && (this.v = t2, this.sync());
  }
  set ticks(e3) {
    if (e3.join() !== this.at.join()) {
      this.at = [...e3];
      for (let e4 of this.marks) this.remove(e4);
      this.marks = e3.map(() => this.add(new M(this.root, { w: 2 }, `tick-navy700`, { r: 1, fill: j.navy700 })));
    }
  }
  intrinsic() {
    return [this.lay.w ?? 40, this.lay.h ?? cr()];
  }
  sync() {
    if (this.w <= 0) return;
    let e3 = this.v > 0, t2 = Math.min(this.w, Math.max(this.h, this.w * this.v));
    e3 !== this.fill.shown && (this.fill.shown = e3), e3 && this.fill.arrange(0, 0, t2, this.h);
  }
  arrange(e3, t2, n2, r2) {
    this.track.lay.w = n2, this.track.lay.h = r2, this.track.measure(), this.fill.lay.w = Math.min(n2, Math.max(r2, n2 * this.v)), this.fill.lay.h = r2, this.fill.measure(), this.marks.forEach((e4, t3) => {
      e4.lay.abs = { x: this.at[t3] * n2 - 1, y: 1 }, e4.lay.h = r2 - 2, e4.measure();
    }), super.arrange(e3, t2, n2, r2), this.sync();
  }
}, ur = class extends P {
  bar;
  cap;
  txt;
  gone;
  ok;
  halo;
  cs;
  capOn = false;
  down = false;
  end = false;
  constructor(e3, t2 = z(24)) {
    super(e3, { h: t2, grow: 1, shrink: 1 }), this.cs = t2, this.bar = this.add(new lr(e3)), this.halo = this.add(new M(e3, { w: Math.round(t2 * 1.3), h: Math.round(t2 * 1.3) }, `cap-halo`, { r: F.pill, fill: `rgba(225,75,98,0.3)` })), this.halo.shown = false, this.cap = this.add(new L(e3, t2)), this.cap.sticker = 1, this.txt = this.add(new N(e3, {}, { px: e3.fs(`sm`), weight: 800, ...X() })), this.txt.shown = false, this.gone = this.add(new M(e3, { w: Math.round(t2 * 0.5), h: Math.round(t2 * 0.5) }, `cap-x`, { r: F.pill, fill: `#ffffff` })), this.gone.add(new L(e3, Math.round(t2 * 0.42), `cross-mark`)).lay.abs = { x: Math.round(t2 * 0.04), y: Math.round(t2 * 0.04) }, this.gone.shown = false, this.ok = this.add(new M(e3, { w: Math.round(t2 * 0.56), h: Math.round(t2 * 0.56), dir: `row`, align: `center`, justify: `center` }, `cap-ok`, { r: F.pill, border: [1.5, `#ffffff`], fill: j.jade500 })), this.ok.add(new L(e3, Math.round(t2 * 0.34), `check-mark`, `#ffffff`)), this.ok.shown = false;
  }
  set(e3) {
    this.capOn = !!e3.icon, this.cap.shown = this.capOn, e3.icon && this.cap.name(e3.icon), this.down = !!e3.down, this.end = !!e3.end, this.cap.c.setAlpha(this.down ? 0.75 : e3.dim ? 0.45 : 1), this.down ? this.cap.img.setTint(10134456) : this.cap.img.clearTint(), this.gone.shown = this.down, this.ok.shown = !!e3.done && !this.down && this.capOn, this.halo.shown = !!e3.alert && !this.down && this.capOn, this.bar.value = this.down ? 0 : e3.value, this.bar.tint(e3.color ?? j.sky500, e3.stops), this.bar.ticks = e3.ticks ?? [];
    let t2 = e3.text ?? ``;
    this.txt.shown = !!t2, t2 && this.txt.text !== t2 && (this.txt.text = t2), t2 && this.txt.style({ color: e3.textTone ?? X().color });
  }
  intrinsic() {
    return [this.lay.w ?? 60, this.cs];
  }
  arrange(e3, t2, n2, r2) {
    let i2 = this.cs, a2 = this.bar.lay.h ?? cr(), o2 = this.capOn ? Math.round(i2 * 0.55) : 0, s2 = this.end ? 0 : o2, c2 = 0;
    this.txt.shown && (this.txt.measure(), c2 = this.txt.mw + 6, this.txt.lay.abs = { x: n2 - this.txt.mw - (this.end ? i2 + 4 : 0), y: (i2 - this.txt.mh) / 2 }), this.bar.lay.abs = { x: s2, y: Math.round((i2 - a2) / 2) }, this.bar.lay.w = Math.max(10, n2 - o2 - c2 - (this.end ? Math.round(i2 * 0.45) : 0)), this.bar.measure();
    let l2 = this.end ? n2 - i2 : 0;
    this.cap.lay.abs = { x: l2, y: 0 }, this.cap.measure(), this.gone.measure(), this.ok.measure(), this.halo.measure(), this.gone.lay.abs = this.ok.lay.abs = { x: l2 + Math.round(i2 * 0.62), y: -Math.round(i2 * 0.12) }, this.end || (this.ok.lay.abs = { x: s2 + this.bar.lay.w - Math.round(this.ok.mw * 0.85), y: Math.round((i2 - this.ok.mh) / 2) }), this.halo.lay.abs = { x: l2 - Math.round(i2 * 0.15), y: -Math.round(i2 * 0.15) }, super.arrange(e3, t2, n2, r2);
  }
}, dr = class extends P {
  cols = [];
  seps = [];
  iw;
  constructor(e3, t2) {
    super(e3, { dir: `row`, align: `stretch`, pad: [2, 0, 0, 0] }), this.iw = t2;
  }
  set(e3) {
    let t2 = this.root;
    for (; this.cols.length < e3.length; ) {
      this.cols.length && this.seps.push(this.add(new M(t2, { w: 1, shrink: 0 }, `obj-sep`, { r: 0, fill: `rgba(23,42,100,0.12)` })));
      let e4 = this.add(new P(t2, { dir: `col`, gap: 2, align: `stretch`, grow: 1, basis0: true, pad: [0, 5] })), n3 = e4.add(new ur(t2, z(26))), r3 = e4.add(new P(t2, { dir: `row`, gap: 4, align: `center`, justify: `center` })), i3 = { box: e4, cap: n3, lab: r3, name: r3.add(new B(t2, { shrink: 1 }, { px: t2.fs(`sm`), weight: 800, align: `center`, ...X() }, 1.15, 2)), val: r3.add(new N(t2, {}, { px: t2.fs(`sm`), weight: 800, ...X() })), tone: ``, nw: -1, item: null }, a2 = () => {
        i3.item?.tip && H(this.scene, U(e4), i3.item.name, i3.item.tip);
      };
      e4.onTap(a2, a2), this.cols.push(i3);
    }
    this.cols.forEach((t3, n3) => {
      let r3 = e3[n3] ?? null;
      if (t3.item = r3, t3.box.shown = !!r3, n3 > 0 && (this.seps[n3 - 1].shown = !!r3), !r3) return;
      t3.cap.set({ icon: r3.icon, value: r3.frac, color: r3.color, down: r3.down, dim: r3.dim, done: r3.done, alert: r3.alert }), t3.lab.shown = !!r3.name || !!r3.value, t3.name.shown = !!r3.name, t3.name.text !== r3.name && (t3.name.text = r3.name, t3.nw = -1), t3.name.style({ color: r3.down || r3.dim ? Z() : X().color }), t3.val.shown = !!r3.value, r3.value && t3.val.text !== r3.value && (t3.val.text = r3.value), t3.val.shown && t3.val.measure(), t3.nw < 0 && (t3.name.setWrap(0), t3.name.measure(), t3.nw = t3.name.mw);
      let i3 = r3.tone ?? X().color;
      i3 !== t3.tone && (t3.tone = i3, t3.val.style({ color: i3 }));
    });
    let n2 = Math.max(24, (this.iw - (e3.length - 1)) / e3.length - 10), r2 = this.cols.filter((e4) => e4.item), i2 = r2.some((e4) => e4.val.shown && e4.name.shown && e4.nw + 4 + e4.val.mw > n2);
    for (let e4 of r2) e4.lab.lay.dir = i2 ? `col` : `row`, e4.lab.lay.gap = i2 ? 0 : 4, e4.name.setWrap(i2 || !e4.val.shown ? n2 : Math.max(24, n2 - e4.val.mw - 4));
  }
}, fr = class extends P {
  bar;
  halo;
  rider;
  end;
  riderLab;
  pins = [];
  v = null;
  pulse = null;
  cs = z(30);
  ps = z(26);
  constructor(e3) {
    super(e3, { grow: 1, shrink: 1 }), this.bar = this.add(new lr(e3)), this.bar.tint(j.gold400), this.end = this.add(new L(e3, this.cs, ``)), this.end.sticker = 1, this.halo = this.add(new M(e3, { w: this.cs, h: this.cs }, `route-halo`, { r: F.pill, fill: `rgba(225,75,98,0.5)` })), this.rider = this.add(new L(e3, this.cs, ``)), this.rider.sticker = 1, this.riderLab = this.add(new B(e3, {}, { px: e3.fs(`sm`), weight: 800, align: `center`, ...X() }, 1.15));
    let t2 = (e4, t3) => {
      let n2 = () => H(this.scene, U(e4), t3(), ``);
      e4.onTap(n2, n2);
    };
    t2(this.rider, () => this.v?.riderTip ?? ``), t2(this.end, () => this.v?.endTip ?? ``);
  }
  set(e3) {
    this.v = e3;
    let t2 = this.root;
    this.bar.value = e3.at, this.bar.tint(e3.endOn ? j.jade500 : j.gold400), this.rider.name(e3.rider), this.end.name(e3.end), this.rider.c.setAlpha(e3.idle ? 0.55 : 1), this.end.c.setAlpha(e3.endOn ? 1 : 0.9), this.halo.shown = !!e3.alert, e3.alert && !this.pulse ? this.pulse = this.scene.tweens.add({ targets: this.halo.c, alpha: { from: 0.25, to: 1 }, yoyo: true, repeat: -1, duration: 550 }) : !e3.alert && this.pulse && (this.pulse.remove(), this.pulse = null);
    let n2 = !_.short, r2 = e3.pins.some((t3) => !t3.done && e3.at >= t3.at - 0.08 && e3.at <= t3.at + 0.01);
    for (this.riderLab.shown = n2 && !!e3.label && !r2, e3.label && this.riderLab.text !== e3.label && (this.riderLab.text = e3.label); this.pins.length < e3.pins.length; ) {
      let e4 = this.ps, n3 = this.add(new P(t2, { w: e4, h: e4 })), r3 = n3.add(new L(t2, Math.round(e4 * 0.62), `check-mark`));
      r3.lay.abs = { x: Math.round(e4 * 0.19), y: Math.round(e4 * 0.19) };
      let i2 = { face: null, head: ``, ring: ``, done: r3, lab: this.add(new B(t2, {}, { px: t2.fs(`sm`), weight: 800, align: `center`, ...X() }, 1.15)), box: n3, p: null }, a2 = () => {
        i2.p && H(this.scene, U(n3), i2.p.tip, ``);
      };
      n3.onTap(a2, a2), this.pins.push(i2), this.c.bringToTop(this.halo.c), this.c.bringToTop(this.rider.c);
    }
    this.pins.forEach((r3, i2) => {
      let a2 = e3.pins[i2] ?? null;
      r3.p = a2, r3.box.shown = !!a2, r3.lab.shown = !!a2 && n2 && !!a2.label, a2 && ((r3.head !== a2.head || r3.ring !== a2.ring) && (r3.face && r3.box.remove(r3.face), r3.face = r3.box.add(new vn(t2, { abs: { x: 0, y: 0 } }, a2.head, { size: this.ps, look: `gem`, h: this.ps * 2.2, from: 0.12, crop: 0.45, ring: a2.ring })), r3.head = a2.head, r3.ring = a2.ring), r3.face.shown = !a2.done, r3.done.shown = !!a2.done, a2.label && r3.lab.text !== a2.label && (r3.lab.text = a2.label));
    }), this.root.dirty();
  }
  intrinsic() {
    let e3 = !_.short && (!!this.v?.label || !!this.v?.pins.some((e4) => e4.label));
    return [this.lay.w ?? 120, this.cs + (e3 ? Math.round(this.root.fs(`sm`) * 1.2) : 0)];
  }
  arrange(e3, t2, n2, r2) {
    let i2 = this.cs, a2 = cr(), o2 = Math.round(i2 * 0.5), s2 = n2 - Math.round(i2 * 0.8), c2 = Math.max(10, s2 - o2), l2 = i2 / 2, u2 = (e4) => o2 + Math.max(0, Math.min(1, e4)) * c2;
    this.bar.lay.abs = { x: o2, y: Math.round(l2 - a2 / 2) }, this.bar.lay.w = c2, this.bar.lay.h = a2, this.bar.measure(), this.end.lay.abs = { x: n2 - i2, y: 0 }, this.end.measure();
    let d2 = u2(this.v?.at ?? 0);
    for (let e4 of this.pins) if (e4.p && !e4.p.done) {
      let t3 = u2(e4.p.at) - (i2 + this.ps) * 0.42;
      d2 > t3 && d2 <= u2(e4.p.at) + 1 && (d2 = t3);
    }
    let f2 = Math.round(d2 - i2 / 2);
    this.rider.lay.abs = { x: f2, y: 0 }, this.rider.measure(), this.halo.lay.abs = { x: f2, y: 0 }, this.halo.measure();
    let p2 = (e4, t3) => {
      e4.shown && (e4.measure(), e4.lay.abs = { x: Math.round(Math.max(0, Math.min(n2 - e4.mw, t3 - e4.mw / 2))), y: i2 });
    };
    p2(this.riderLab, f2 + i2 / 2);
    for (let e4 of this.pins) {
      if (!e4.p) continue;
      let t3 = this.ps, n3 = Math.round(u2(e4.p.at) - t3 / 2);
      e4.box.lay.abs = { x: n3, y: Math.round((i2 - t3) / 2) }, e4.box.measure(), p2(e4.lab, n3 + t3 / 2);
      let r3 = this.riderLab.lay.abs, a3 = e4.lab.lay.abs;
      this.riderLab.shown && e4.lab.shown && r3 && a3 && r3.x !== void 0 && a3.x !== void 0 && r3.x < a3.x && r3.x + this.riderLab.mw + 6 > a3.x && (r3.x = Math.max(0, a3.x - this.riderLab.mw - 6));
    }
    super.arrange(e3, t2, n2, r2);
  }
  destroy() {
    this.pulse?.remove(), super.destroy();
  }
}, pr = class extends P {
  pic;
  fac = {};
  flag = null;
  vuc = ``;
  cur = ``;
  s;
  constructor(e3, t2) {
    super(e3, { dir: `row`, align: `center` }), this.s = t2, this.pic = this.add(new L(e3, t2));
  }
  set(e3) {
    if (e3 === this.cur) return;
    this.cur = e3;
    let t2 = e3 === `fac:chinh` ? `chinh` : e3 === `fac:ta` ? `ta` : null, n2 = e3.startsWith(`flag:`) ? e3.slice(5) : ``;
    t2 && !this.fac[t2] && (this.fac[t2] = this.add(new ht(this.root, {}, t2, this.s))), n2 && !this.flag && (this.flag = this.add(new V(this.root, { w: Math.round(this.s * 1.4), h: Math.round(this.s * 0.95) }, (e4, t3, n3, r2) => {
      this.vuc && se(e4, this.vuc, 0, 0, n3, r2);
    }))), this.pic.shown = !t2 && !n2, !t2 && !n2 && this.pic.name(e3);
    for (let e4 of [`chinh`, `ta`]) this.fac[e4] && (this.fac[e4].shown = e4 === t2);
    this.flag && (this.flag.shown = !!n2, n2 && (this.vuc = n2, this.flag.update(n2)));
  }
}, mr = class extends P {
  icon;
  val;
  s = null;
  tone = ``;
  constructor(e3) {
    super(e3, { dir: `row`, gap: 4, align: `center` }), this.icon = this.add(new pr(e3, z(26))), this.val = this.add(new N(e3, {}, { px: e3.fs(_.short ? `xl` : `lg`), weight: 800, ...X() }));
    let t2 = () => {
      let e4 = this.s;
      e4 && H(this.scene, U(this), e4.tip, e4.note ?? ``);
    };
    this.onTap(t2, t2);
  }
  set(e3) {
    this.s = e3, this.icon.set(e3.icon), this.val.text !== e3.value && (this.val.text = e3.value);
    let t2 = tr(e3.tone);
    t2 !== this.tone && (this.tone = t2, this.val.style({ color: t2 }));
  }
}, hr = class extends P {
  icon;
  constructor(e3, t2) {
    super(e3, { w: t2, h: t2 }), this.add(ct(e3, rt, t2, t2, { x: 0, y: 0 }));
    let n2 = Math.round(t2 * 0.6);
    this.icon = this.add(new L(e3, n2)), this.icon.sticker = 1, this.icon.lay.abs = { x: (t2 - n2) / 2, y: (t2 - n2) / 2 - t2 * 0.02 };
  }
};
function gr(e3, t2, n2, r2) {
  let i2 = n2.y;
  for (let t3 = n2.parent; t3 && t3 !== e3; t3 = t3.parent) i2 += t3.y;
  let a2 = t2.lay.h ?? t2.h;
  t2.arrange(t2.x, Math.max(2, Math.round(i2 + r2 / 2 - a2 * 0.49)), a2, a2);
}
var $ = class e2 extends it {
  medal;
  title;
  sub;
  subRow;
  clock;
  clockBox;
  titleRow;
  close;
  closeBox;
  stats;
  chips = [];
  seps = [];
  line;
  prog;
  bar;
  progAct;
  barSlot;
  footRow;
  foot;
  act;
  v = null;
  cw;
  padX = 0;
  hdIn = 0;
  detail = null;
  tw = 40;
  tuckWant = false;
  clockUp = false;
  subColor = ``;
  titleColor = ``;
  natText = ``;
  natW = 0;
  subNat() {
    let e3 = this.sub.text;
    return e3 !== this.natText && (this.natText = e3, this.sub.setWrap(0), this.sub.measure(), this.natW = this.sub.mw), this.natW;
  }
  wide = false;
  constructor(e3, t2, n2) {
    let r2 = _.narrow, [i2, , a2] = ln(), o2 = r2 ? 33 : 32, s2 = r2 ? 8 : 10, c2 = -6 + o2 + (r2 ? 4 : 6) - s2, l2 = [i2 + (r2 ? 3 : 1), 12, a2 + (r2 ? 3 : 1), s2];
    super(e3, { dir: `col`, gap: 4, align: `stretch`, pad: l2 }, `qcard`, Y()), this.cw = n2, this.padX = l2[1] + l2[3], this.hdIn = c2, this.medal = this.add(new hr(e3, o2)), this.medal.lay.abs = { x: -6, y: 0 };
    let u2 = this.add(new P(e3, { dir: `row`, gap: 6, align: `center`, pad: [0, 0, 0, c2], minH: o2 - 6 })), d2 = u2.add(new P(e3, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 }));
    this.titleRow = d2.add(new P(e3, { dir: `row`, align: `center`, gap: 6 })), this.title = this.titleRow.add(new B(e3, { grow: 1, shrink: 1 }, { px: sn(e3), weight: 800, ...X(), color: tn() }, 1.2, 2)), this.subRow = d2.add(new P(e3, { dir: `row`, align: `center`, justify: `end`, gap: 6 })), this.sub = this.subRow.add(new B(e3, { grow: 1, shrink: 1 }, { px: e3.fs(`sm`), weight: 700, ...X(), color: nr() }, 1.2, 2)), this.clockBox = u2.add(new P(e3, { shrink: 0 })), this.clock = this.clockBox.add(new B(e3, { shrink: 0 }, { px: e3.fs(_.short ? `xl` : `lg`), weight: 800, ...X(), color: Z() }, 1.2)), this.close = new q(e3, { abs: { x: 0, y: -6 } }, { ...Qn(`soft`), size: _.row }, () => this.v?.close?.run()), this.close.add(qe(e3)), this.close.measure(), this.closeBox = u2.add(new P(e3, { shrink: 0, w: this.close.mw - 6, h: Math.max(1, this.close.mh - 12) })), this.closeBox.add(this.close), this.line = this.add(new P(e3, { dir: `row`, align: `center`, gap: 8, pad: [2, 0, 0, 0] })), this.stats = this.line.add(new P(e3, { dir: `row`, align: `center`, gap: sr, grow: 1, shrink: 1 })), this.prog = this.add(new P(e3, { dir: `row`, align: `center`, gap: 8, pad: [4, 0, 0, 0] })), this.bar = this.prog.add(new ur(e3, z(30))), this.barSlot = this.prog.add(new P(e3, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), this.progAct = this.prog.add(new P(e3, { dir: `row`, align: `center` })), this.footRow = this.add(new P(e3, { dir: `row`, align: `center`, justify: `end`, gap: 6, pad: [6, 0, 0, 0] })), this.foot = this.footRow.add(new P(e3, { dir: `row`, align: `center`, gap: 6, grow: 1, shrink: 1, justify: `end` })), this.act = this.footRow.add(new q(e3, { shrink: 0 }, { ...Qn(`soft`), size: `xs`, text: ` `, icon: `exit-door` }, () => this.v?.act?.run())), this.onTap(() => this.openDetail(false), () => this.openDetail(true));
  }
  get inner() {
    return this.cw - this.padX;
  }
  arrange(e3, t2, n2, r2) {
    super.arrange(e3, t2, n2, r2), gr(this, this.medal, this.title, this.title.h / Math.max(1, this.title.rows));
  }
  set(e3, t2 = {}) {
    this.v = e3, this.medal.icon.name(e3.glyph), this.title.text = er(e3.title), this.sub.text = e3.sub ? er(e3.sub) : ``, this.sub.shown = !!e3.sub;
    let n2 = e3.subTone ? tr(e3.subTone) : e3.quiet ? Z() : nr(), r2 = e3.quiet ? X().color : tn();
    r2 !== this.titleColor && (this.titleColor = r2, this.title.style({ color: r2 })), n2 !== this.subColor && (this.subColor = n2, this.sub.style({ color: n2 }));
    let i2 = e3.secs ?? null;
    this.clock.shown = i2 !== null, i2 !== null && (this.clock.text = le(i2), this.clock.style({ color: e3.warn ? nn() : Z() })), this.closeBox.shown = i2 === null && !!e3.close;
    let a2 = (e3.stats ?? []).slice(0, 3);
    for (; this.chips.length < a2.length; ) this.chips.length && this.seps.push(this.stats.add(new M(this.root, { w: 1, h: z(22), shrink: 0 }, `obj-sep`, { r: 0, fill: `rgba(23,42,100,0.12)` }))), this.chips.push(this.stats.add(new mr(this.root)));
    this.chips.forEach((e4, t3) => {
      e4.shown = t3 < a2.length, a2[t3] && e4.set(a2[t3]);
    }), this.seps.forEach((e4, n3) => {
      e4.shown = !!t2.seps && n3 + 1 < a2.length;
    }), this.stats.shown = a2.length > 0;
    let o2 = e3.progress ?? null;
    this.bar.shown = o2 !== null && !t2.bar, this.barSlot.shown = !!t2.bar, this.prog.shown = o2 !== null || !!t2.bar, o2 !== null && this.bar.set({ icon: e3.progressIcon, value: o2, color: $n(e3.accent), ticks: e3.ticks, text: e3.progressText, textTone: e3.progressTone ? tr(e3.progressTone) : void 0, end: e3.progressEnd, done: e3.progressDone }), e3.act && this.act.set({ text: e3.act.label, icon: e3.act.icon ?? `exit-door` }), this.act.shown = !!e3.act, this.foot.shown = !!t2.foot, this.footRow.shown = !!t2.foot || !!e3.act, this.tuckWant = this.footRow.shown && !this.prog.shown, this.wide = !!t2.wide, this.clockUp = this.tuckWant && this.clock.shown && !this.stats.shown, this.clockBox.shown = this.clock.shown && !this.clockUp;
    let s2 = 0;
    this.clock.shown && this.clock.measure(), this.clockBox.shown ? s2 = this.clock.mw : this.closeBox.shown && (s2 = this.closeBox.lay.w), this.tw = Math.max(40, this.inner - this.hdIn - (s2 ? s2 + 6 : 0)), this.retuck();
  }
  static move(e3, t2) {
    e3.parent !== t2 && (e3.parent?.detach(e3), t2.add(e3));
  }
  tuckKey = ``;
  tuckMode = -1;
  retuck() {
    let t2 = this.clockUp, n2 = t2 ? (this.clock.measure(), this.clock.mw + 6) : 0;
    this.stats.lay.gap = sr;
    let r2 = -1;
    if (this.footRow.lay.dir = `row`, this.footRow.lay.align = `center`, this.footRow.shown) {
      this.footRow.lay.pad = 0, this.footRow.measure();
      let e3 = this.footRow.mw;
      if (this.stats.shown && this.fitStats(8 + e3) && (r2 = 0), r2 < 0 && this.prog.shown && !this.wide && this.inner - e3 - 8 >= Math.max(60, this.inner * 0.5) && (r2 = 1), r2 < 0 && this.tuckWant && !this.stats.shown) {
        let i3 = `${this.tw}|${e3}|${n2}|${this.title.text}|${this.sub.shown ? this.sub.text : ``}`;
        if (i3 === this.tuckKey) r2 = this.tuckMode;
        else {
          let a2 = this.tw - e3 - 6, o2 = this.sub.shown ? this.subNat() : 0, s2 = o2 > a2 && o2 < a2 * 1.4;
          a2 >= 56 && !s2 && (!this.sub.shown || (this.sub.setWrap(a2), !this.sub.clipped)) ? r2 = 2 : t2 && a2 >= 24 && (this.title.setWrap(a2), this.title.rows <= 1) && (!this.sub.shown || (this.sub.setWrap(this.tw - n2), !this.sub.clipped)) && (r2 = 3), this.tuckKey = i3, this.tuckMode = r2;
        }
      }
    }
    r2 !== 0 && this.stats.shown && this.fitStats(0), e2.move(this.footRow, r2 === 0 ? this.line : r2 === 1 ? this.progAct : r2 === 2 ? this.subRow : r2 === 3 ? this.titleRow : this), e2.move(this.clock, t2 ? r2 === 3 ? this.subRow : this.titleRow : this.clockBox), this.footRow.lay.pad = r2 >= 0 ? 0 : [6, 0, 0, 0], this.footRow.lay.shrink = r2 >= 0 ? 0 : void 0, r2 < 0 && this.footRow.shown && this.foot.shown && this.footRow.mw > this.inner + 0.5 && (this.footRow.lay.dir = `col`, this.footRow.lay.align = `end`), this.progAct.shown = r2 === 1, this.line.shown = this.stats.shown, this.subRow.shown = this.sub.shown || r2 === 2 || t2 && r2 === 3;
    let i2 = this.footRow.mw + 6;
    this.title.setWrap(this.tw - (r2 === 3 ? i2 : t2 ? n2 : 0)), this.sub.setWrap(this.tw - (r2 === 2 ? i2 : t2 && r2 === 3 ? n2 : 0));
  }
  fitStats(e3) {
    this.stats.lay.gap = sr, this.stats.measure();
    let t2 = this.chips.filter((e4) => e4.shown).length, n2 = this.stats.mw + e3 - this.inner;
    return n2 > 0 && t2 > 1 && (this.stats.lay.gap = Math.max(6, Math.floor(sr - n2 / (t2 - 1))), this.stats.measure()), this.stats.mw + e3 <= this.inner;
  }
  measure() {
    this.retuck(), super.measure();
  }
  openDetail(e3) {
    let t2 = this.v;
    if (!t2) return;
    e3 || t2.onDetail?.();
    let n2 = _.narrow, r2 = n2 ? 320 : 416, i2 = n2 ? 12 : 14, a2 = () => this.v ?? t2, o2 = (e4, t3) => {
      let n3 = R(() => {
        O.sec;
        let n4 = t3();
        e4.text !== n4 && (e4.text = n4);
      });
      return e4.c.once(Sn.GameObjects.Events.DESTROY, n3), e4;
    }, s2 = (r3, i3, s3) => {
      let c3 = n2 ? 8 : 10, l3 = r3.add(new P(i3, { dir: `row`, gap: c3, align: `center` })), u2 = s3;
      if (e3) {
        let e4 = n2 ? 40 : 48;
        l3.add(new J(i3, {}, { size: e4, icon: t2.glyph, glyph: true })), u2 -= e4 + c3;
      }
      let d2 = l3.add(new B(i3, { grow: 1, shrink: 1 }, { px: i3.fs(_.short ? `lg` : `xl`), weight: 800, color: I.title }, 1.25, 0, er(t2.title))), f2 = () => {
        let e4 = a2().secs;
        return e4 == null ? `` : le(e4);
      };
      if (t2.secs !== null && t2.secs !== void 0 && !t2.secsTip) {
        let e4 = o2(l3.add(new N(i3, { shrink: 0 }, { px: i3.fs(`lg`), weight: 800, color: I.sub }, f2())), f2);
        e4.measure(), u2 -= e4.mw + c3;
      }
      if (t2.tip && !e3) {
        let e4 = l3.add(new vt(i3, { shrink: 0 }, t2.title, [[t2.glyph, t2.tip]], n2 ? 24 : 28));
        e4.measure(), u2 -= e4.mw + c3;
      }
      if (d2.setWrap(u2), t2.sub) {
        let e4 = r3.add(new P(i3, { dir: `row`, gap: 7, align: `center` }));
        e4.add(gt(i3, n2 ? 10 : 13)), o2(e4.add(new B(i3, { shrink: 1 }, { px: i3.fs(`md`), weight: 800, color: t2.subTone ? rr(t2.subTone) : j.navy900 }, 1.35, 0, t2.sub)), () => a2().sub ?? ``).setWrap(s3 - 20), r3.add(new M(i3, { h: 1.5, shrink: 0 }, `obj-sep`, { r: 0, fill: `rgba(23,42,100,0.12)` }));
      }
      let p2 = t2.stats ?? [];
      if (p2.length || t2.secsTip) {
        let e4 = r3.add(new P(i3, { dir: `col`, gap: 4, align: `stretch`, pad: [2, 0, 0, 0] })), c4 = (t3, r4, a3, c5) => {
          let l4 = e4.add(new P(i3, { dir: `row`, gap: 6, align: `center` }));
          l4.add(new pr(i3, z(n2 ? 16 : 20))).set(t3), l4.add(new B(i3, { grow: 1, shrink: 1 }, { px: i3.fs(`sm`), weight: 600, color: I.body }, 1.3, 2, r4)).setWrap(s3 - 90), o2(l4.add(new N(i3, { shrink: 0 }, { px: i3.fs(`md`), weight: 800, color: rr(c5) }, a3())), a3);
        };
        t2.secsTip && c4(`hourglass`, t2.secsTip, f2, t2.warn ? `danger` : void 0), p2.forEach((e5, t3) => c4(e5.icon, e5.note ? `${e5.tip} · ${e5.note}` : e5.tip, () => a2().stats?.[t3]?.value ?? e5.value, e5.tone));
      }
      (t2.lines ?? []).forEach((e4, t3) => {
        e4.text && o2(r3.add(new B(i3, {}, { px: i3.fs(`xs`), weight: 700, color: rr(e4.tone ?? `muted`) }, 1.4, 0, e4.text)), () => a2().lines?.[t3]?.text ?? e4.text).setWrap(s3);
      }), this.detail?.(r3, i3, s3, e3);
    }, c2 = U(this);
    if (e3) {
      Ze(this.scene, c2, (e4, t3) => {
        let n3 = e4.add(new M(t3, { dir: `col`, align: `stretch`, gap: 8, pad: [12, i2, i2, i2], grow: 1 }, `pop-face`, Xe));
        n3.cloudIf = () => false, s2(n3, t3, r2 - 2 * i2);
      }, r2, { screen: false, tip: true, side: true });
      return;
    }
    let l2 = xt(this.scene, c2, { width: r2, pad: [10, i2, 4, i2], title: g(`ui.win.activity`), icon: t2.glyph }, (e4, r3, i3, a3) => {
      s2(e4, i3, a3);
      let o3 = t2.go;
      o3 && (r3.lay.justify = `center`, r3.add(new q(i3, { minW: Math.min(a3, n2 ? 190 : 290) }, { variant: `gold`, size: `lg`, icon: o3.icon ?? ``, text: o3.label }, () => {
        Ye(l2), o3.run();
      })));
    });
  }
}, _r = class extends $ {
  btn = null;
  btnKey = ``;
  wait = new je();
  row = null;
  constructor(e3, t2, n2) {
    super(e3, t2, n2), this.detail = (e4, t3, n3, r3) => {
      let i2 = this.row?.discard;
      if (!i2 || r3) return;
      let a2 = e4.add(new P(t3, { dir: `row`, justify: `center` })).add(new q(t3, {}, { variant: `line`, size: _.ctl, text: i2.label }, () => {
        _t(this.scene, U(a2), { title: i2.label, icon: `treasure-map`, confirmLabel: i2.label, danger: true, body: (e5, t4, n4, r4) => e5.add(yt(t4, r4, i2.consequence, I.body)), onconfirm: () => {
          Ke(), i2.run();
        } });
      }));
    };
    let r2 = R(() => {
      let e4 = this.wait.on;
      this.btn?.set({ busy: e4 });
    });
    this.c.once(Sn.GameObjects.Events.DESTROY, () => {
      r2(), this.wait.done();
    });
  }
  setRow(e3) {
    this.row = e3;
    let t2 = e3.foot ? `${e3.foot.icon}|${e3.foot.label}` : ``;
    t2 !== this.btnKey && (this.wait.done(), this.btnKey = t2, this.foot.clear(), this.btn = null, e3.foot && (this.btn = this.foot.add(new q(this.root, {}, { ...Qn(`primary`), size: `xs`, text: e3.foot.label, icon: e3.foot.icon }, () => {
      let e4 = this.row;
      e4?.foot && this.wait.run(() => e4.foot.run(), { until: () => this.row?.key !== e4.key || !this.row?.foot || this.row.sub !== e4.sub });
    })))), this.set(e3, { foot: !!e3.foot, seps: e3.key === `tide` });
  }
};
function vr(e3, t2, n2, r2) {
  let i2 = null, c2 = null, l2 = () => !!a(y.gv?.day, o(O.sec)).bk?.[n2.aid], u2 = () => {
    let e4 = (i2?.value ?? ``).trim();
    e4 && n2.bp.run(() => we(`gvBook`, { text: e4 }), { until: l2 });
  }, d2 = () => {
    let e4 = !(i2?.value ?? ``).trim();
    c2?.set({ disabled: e4, busy: n2.bp.on });
  }, f2 = _n(e3, t2, (e4, t3, r3) => {
    e4.add(new P(r3, { pad: [0, 24, 0, 0] })).add(mn(r3, g(`ui.gv.card.bookTitle`, { name: n2.name }), { fs: `lg`, w: 700, lh: 1.25, wrap: true })), i2 = e4.add(new Yt(r3, {}, { maxlength: 60, placeholder: g(`ui.gv.card.bookPh`), onInput: d2, onEnter: u2 })), e4.add(mn(r3, g(`ui.gv.card.bookNote`, { n: 60 }), { fs: `xs`, c: I.body, wrap: true })), c2 = t3.add(new P(r3, { dir: `row`, justify: `end` })).add(new q(r3, {}, { size: _.ctl, variant: `gold`, disabled: true, reason: g(`ui.gv.card.bookPh`), text: g(`ui.gv.card.bookSend`) }, u2));
  }, { width: 300, place: `side` }), p2 = R(() => {
    n2.bp.on, d2(), s(a(y.gv?.day, o(O.sec)), n2.aid) && !n2.bp.on && queueMicrotask(() => {
      Je() === f2 && Ke();
    });
  });
  return f2.top.c.once(`destroy`, () => {
    p2(), r2?.();
  }), f2;
}
var yr = j.navy700, br = j.sky100, xr = { chinh: j.blue500, ta: j.purple600 }, Sr = (e3, t2, n2, r2, i2 = 1.45) => new B(e3, {}, { ...X(), px: e3.fs(t2), weight: n2, color: r2 }, i2), Cr = (e3, t2) => e3.src(`ui:${t2}`, m(t2));
function wr(e3, t2) {
  if (t2.confirm) {
    let n2 = new ir(e3, t2.label, t2.confirm, t2.icon ?? `exit-door`);
    return n2.run = () => t2.run(), n2;
  }
  if (t2.claim) {
    let n2 = new ar(e3, t2.label, t2.icon ?? ``);
    return n2.ready = t2.ready ?? true, n2.run = () => t2.run(), n2;
  }
  return or(e3, t2.variant ?? `soft`, t2.label, t2.icon ?? ``, () => t2.run());
}
var Tr = class {
  key = ``;
  cur = null;
  fn = null;
  parent;
  constructor(e3) {
    this.parent = e3;
  }
  set(e3) {
    this.fn = e3;
    let t2 = e3 ? `${e3.confirm ? `c` : e3.claim ? `k${e3.ready}` : e3.variant}|${e3.icon}|${e3.label}|${e3.confirm ?? ``}` : ``;
    if (t2 === this.key) {
      this.cur?.c.setAlpha(e3?.disabled || e3?.busy ? 0.55 : 1);
      return;
    }
    this.key = t2, this.cur &&= (this.parent.remove(this.cur), null), e3 && (this.cur = this.parent.add(wr(this.parent.root, { ...e3, run: () => {
      !this.fn?.disabled && !this.fn?.busy && this.fn?.run();
    } })), this.cur.c.setAlpha(e3.disabled || e3.busy ? 0.55 : 1));
  }
};
function Er(e3, t2, n2, r2, i2, a2 = `start`) {
  e3.clear();
  let o2 = null, s2 = 0;
  for (let i3 of t2) i3.measure(), (!o2 || s2 && s2 + r2 + i3.mw > n2) && (o2 = e3.add(new P(e3.root, { dir: `row`, gap: r2, align: `center`, justify: a2 })), s2 = 0), o2.add(i3), s2 += (s2 ? r2 : 0) + i3.mw;
  e3.lay.gap = i2;
}
function Dr(e3) {
  let { root: n2 } = e3, r2 = new $(n2, e3.md, e3.cw), i2 = new je(), a2 = new je(), o2 = new je(), s2 = 0, c2 = r2.foot.add(new Fe(n2, { w: 30, h: 30 })), l2 = r2.foot.add(new P(n2, { dir: `row`, gap: 4, align: `center` })), u2 = _.narrow ? 40 : 44, d2 = (e4, t2) => {
    let r3 = l2.add(new q(n2, { w: u2, h: u2 }, { variant: `line`, size: `xs`, icon: e4 }, t2));
    return r3.icon.lay.w = r3.icon.lay.h = Math.round(u2 * 0.66), r3;
  }, f2 = null, p2 = d2(`heart-plus`, () => f2?.guest?.like.run()), m2 = d2(`scroll-quill`, () => {
    let t2 = f2?.guest;
    t2 && vr(e3.scene, U(m2), { name: t2.owner, aid: t2.aid, bp: o2 });
  }), h2 = d2(`mountains`, () => f2?.guest?.snap.run()), g2 = (e4, t2) => e4.set({ disabled: !!t2.disabled, busy: !!t2.busy, tip: t2.tip, reason: t2.tip }), v2 = r2.foot.add(new P(n2, { grow: 1 })), y2 = new Tr(r2.foot);
  return c2.onTap(() => {
    f2?.ev && H(e3.scene, U(c2), ``, f2.ev.tip);
  }), { card: r2, sync: () => {
    let e4 = O.sec, n3 = !Se() && ge();
    t(() => {
      s2 = n3 ? s2 || e4 : 0;
    });
    let u3 = f2 = zt({ waitLong: !Se() && !!s2 && e4 - s2 > 8e3, retry: () => s2 = O.sec, p: i2, lp: a2, bp: o2 });
    r2.shown = !!u3, u3 && (c2.shown = !!u3.ev, u3.ev && Cr(c2, u3.ev.art), l2.shown = !!u3.guest, u3.guest && (g2(p2, u3.guest.like), g2(m2, u3.guest.book), g2(h2, u3.guest.snap)), v2.shown = !!u3.ev || !!u3.guest, y2.set(u3.guest ? null : u3.btn), r2.set(u3.card, { foot: true, seps: !u3.guest }));
  }, destroy: () => {
    i2.done(), a2.done(), o2.done();
  } };
}
function Or(e3) {
  let n2 = new $(e3.root, e3.md, e3.cw), r2 = new kt();
  return { card: n2, sync: () => {
    de() && w.msg || t(() => {
      r2.at = 0;
    });
    let e4 = Kt(r2);
    n2.shown = !!e4, e4 && n2.set(e4.card);
  } };
}
function kr(e3) {
  let n2 = new $(e3.root, e3.md, e3.cw), r2 = new kt();
  return { card: n2, sync: () => {
    w.msg || t(() => {
      r2.at = 0;
    });
    let e4 = Ut(r2);
    n2.shown = !!e4, e4 && n2.set(e4.card);
  } };
}
function Ar(e3) {
  let t2 = new $(e3.root, e3.md, e3.cw);
  return { card: t2, sync: () => {
    let e4 = Vt();
    t2.shown = !!e4, e4 && t2.set(e4.card);
  } };
}
function jr(e3) {
  let { root: t2 } = e3, n2 = new $(t2, e3.md, e3.cw), r2 = [];
  n2.detail = (t3, n3, i3) => {
    if (!r2.length) return;
    let a3 = t3.add(new P(n3, { dir: `row`, gap: 3, align: `center` })), o3 = Math.min(36, (i3 - 15) / 6);
    for (let t4 of r2) {
      let r3 = a3.add(new P(n3, { w: o3, h: o3, dir: `row`, align: `center`, justify: `center` }));
      t4.art ? Cr(r3.add(new Fe(n3, { w: o3 * 0.92, h: o3 * 0.92 })), t4.art) : r3.add(new L(n3, 16, `than-tuong`)), r3.c.setAlpha(t4.dead ? 0.45 : 1), r3.onTap(() => {
        t4.tip && H(e3.scene, U(r3), ``, t4.tip);
      });
    }
  };
  let i2 = n2.barSlot.add(new P(t2, { dir: `row`, justify: `between`, align: `center`, pad: [2, 0, 0, 0] })), a2 = ``, o2 = () => {
    let o3 = r2.map((e4) => `${e4.id}:${+e4.dead}`).join();
    if (o3 === a2) return;
    a2 = o3, i2.clear();
    let s2 = Math.min(z(48), (n2.inner - 15) / Math.max(1, r2.length));
    for (let n3 of r2) {
      let r3 = i2.add(new M(t2, { w: s2, h: s2, dir: `row`, align: `center`, justify: `center` }, `gen-disc`, { r: F.pill, fill: [[0, `#ffffff`], [1, j.sky150]], drop: [[0, 2, `rgba(23,42,100,0.18)`]] }));
      n3.art ? r3.add(new Qe(t2, { w: s2 * 0.9, h: s2 * 0.9 }, m(n3.art), { r: 999, zoom: 1.75, focus: [0.5, 0.1], saturate: n3.dead ? 0.2 : 1 })) : r3.add(new L(t2, s2 * 0.7, `than-tuong`)), n3.dead && (r3.add(new L(t2, Math.round(s2 * 0.55), `check-mark`)).lay.abs = { r: -4, b: -4 }), r3.onTap(() => {
        n3.tip && H(e3.scene, U(r3), ``, n3.tip);
      });
    }
  };
  return { card: n2, sync: () => {
    let e4 = Rt();
    if (n2.shown = !!e4, !e4) return;
    r2 = e4.gens;
    let t3 = r2.length > 0 && (e4.card.progress ?? null) === null;
    t3 && o2(), n2.set(e4.card, { bar: t3, wide: t3 });
  } };
}
var Mr = { r: F.pill, fill: [[0, `#eefbe4`], [0.5, `#e4f6d2`], [1, `#cdecbd`]], border: [1.5, `#6f9f6e`], lip: [1.5, `#9cd993`] };
function Nr(e3) {
  let { root: t2 } = e3, n2 = new $(t2, e3.md, e3.cw), r2 = n2.barSlot.add(new P(t2, { dir: `row`, align: `center`, gap: 8 })), i2 = r2.add(new ur(t2)), a2 = r2.add(new P(t2, { dir: `row`, align: `center`, shrink: 0 })), o2 = a2.add(new M(t2, { dir: `row`, align: `center`, gap: 4, pad: [3, 9, 3, 7] }, `dh-stoked`, Mr));
  o2.add(new L(t2, z(14), `check-mark`, `#116e35`));
  let s2 = o2.add(Sr(t2, `xs`, 800, `#165b2d`, 1.2)), c2 = new Tr(a2);
  return { card: n2, sync: () => {
    let e4 = Lt();
    if (n2.shown = !!e4, !e4) return;
    e4.fire !== null && i2.set({ icon: `dao-hoa`, value: e4.fire, stops: [[0, j.gold300], [0.55, j.gold500], [1, j.rose500]] }), o2.shown = !!e4.stoked, s2.text !== e4.stoked && (s2.text = e4.stoked), c2.set(e4.stoked ? null : e4.stoke), a2.shown = !!e4.stoked || !!e4.stoke, a2.measure();
    let t3 = a2.shown && a2.mw > n2.inner * 0.5, l2 = t3 ? n2.foot : r2;
    a2.parent !== l2 && (a2.parent?.detach(a2), l2.add(a2)), n2.set(e4.card, { bar: e4.fire !== null, foot: t3 });
  } };
}
function Pr(e3) {
  let t2 = new $(e3.root, e3.md, e3.cw), n2 = new je(), r2 = new Tr(t2.foot), i2 = t2.barSlot.add(new P(e3.root, { dir: `col`, align: `stretch`, gap: _.narrow ? 24 : 8 })), a2 = i2.add(new B(e3.root, {}, { ...X(), px: e3.root.fs(`xs`), weight: 700 }, 1.2, 2)), o2 = (n3, r3 = false) => {
    let a3 = (t2.inner - 6 * (n3 - 1)) / n3, o3 = i2.add(new P(e3.root, { dir: `row`, align: `center`, gap: 6 })), s3 = [], c3 = Array.from({ length: n3 }, (t3, n4) => o3.add(new q(e3.root, { w: a3, dir: r3 ? `col` : `row` }, { size: r3 ? `sm` : `xs`, dims: { pad: [0, 2] } }, () => s3[n4]?.run())));
    return (e4) => {
      s3 = e4, o3.shown = e4.length > 0;
      for (let [t3, n4] of e4.entries()) {
        let e5 = c3[t3];
        e5.set({ text: n4.label, icon: n4.icon ?? ``, variant: n4.variant ?? `soft`, disabled: !!n4.disabled, tip: n4.tip }), r3 && (e5.lay.gap = 0, e5.icon.lay.w = e5.icon.lay.h = (e5.lay.h ?? 0) * 0.45);
      }
    };
  }, s2 = o2(3, true), c2 = o2(2), l2 = t2.barSlot.add(new dr(e3.root, t2.inner)), u2 = t2.barSlot.add(new fr(e3.root));
  return { card: t2, sync: () => {
    let e4 = Bt(n2);
    if (t2.shown = !!e4, !e4) return;
    r2.set(e4.towerLeave), i2.shown = !!e4.boons.length || !!e4.choiceNote, a2.text = e4.choiceNote, a2.shown = !!e4.choiceNote, a2.setWrap(t2.inner), s2(e4.boons), c2(e4.votes);
    let o3 = e4.strip ?? e4.waves;
    l2.shown = !!o3, o3 && l2.set(o3), u2.shown = !!e4.route, e4.route && u2.set(e4.route), t2.set(e4.card, { foot: !!e4.towerLeave, bar: !!o3 || !!e4.route || i2.shown });
  }, destroy: () => n2.done() };
}
var Fr = (e3) => (t2, n2, r2, i2) => {
  let a2 = r2 / 2, o2 = i2 / 2, s2 = (e4, n3) => {
    t2.beginPath(), t2.moveTo(a2 - e4, o2), t2.quadraticCurveTo(a2, o2 - n3 * 2, a2 + e4, o2), t2.quadraticCurveTo(a2, o2 + n3 * 2, a2 - e4, o2), t2.closePath();
  }, c2 = t2.createLinearGradient(0, 0, 0, i2);
  c2.addColorStop(0, e3 ? `#ffe27a` : `#e4e8ef`), c2.addColorStop(1, e3 ? `#f29a1a` : `#9aa3b4`), s2(r2 / 2 - n2, i2 / 2 - n2), t2.fillStyle = c2, t2.fill(), t2.strokeStyle = e3 ? `#8a4b0c` : `#5d6678`, t2.lineWidth = 1.5 * n2, t2.stroke(), s2(r2 * 0.33, i2 * 0.27), t2.fillStyle = e3 ? `#fffbea` : `#f1f3f7`, t2.fill(), t2.beginPath(), t2.arc(a2, o2, i2 * 0.26, 0, Math.PI * 2), t2.fillStyle = e3 ? `#7a3d12` : `#6b7385`, t2.fill(), t2.beginPath(), t2.arc(a2, o2, i2 * 0.12, 0, Math.PI * 2), t2.fillStyle = e3 ? `#2a1408` : `#3a4152`, t2.fill(), t2.beginPath(), t2.arc(a2 - i2 * 0.09, o2 - i2 * 0.09, i2 * 0.06, 0, Math.PI * 2), t2.fillStyle = `#ffffff`, t2.fill();
};
function Ir(e3) {
  let { root: t2 } = e3, n2 = new $(t2, e3.md, e3.cw), r2 = n2.barSlot.add(new P(t2, { dir: `col`, gap: 6, align: `stretch` })), i2 = r2.add(new P(t2, { dir: `row`, gap: 14, align: `center` })), a2 = i2.add(new P(t2, { dir: `row`, gap: 8, align: `center` })), o2 = [], s2 = z(30), c2 = Math.round(s2 * 0.6), u2 = i2.add(new N(t2, {}, { px: t2.fs(_.short ? `xl` : `lg`), weight: 800, ...X() })), d2 = r2.add(new ur(t2)), f2 = ``, p2 = ``, m2 = ``, h2 = () => {
    f2 && H(e3.scene, U(i2), f2, ``);
  };
  return i2.onTap(h2, h2), { card: n2, sync: () => {
    let e4 = St();
    if (n2.shown = !!e4, !e4) return;
    let r3 = e4.vuc;
    if (r3) {
      f2 = r3.tip;
      let e5 = r3.eyes.map(Number).join(``);
      if (e5 !== m2) {
        for (m2 = e5; o2.length < r3.eyes.length; ) o2.push(a2.add(new V(t2, { w: s2, h: c2 }, Fr(true))));
        o2.forEach((e6, t3) => {
          e6.shown = t3 < r3.eyes.length;
          let n4 = !!r3.eyes[t3];
          e6.update(n4 ? `on` : `off`, Fr(n4));
        });
      }
      u2.text !== `${r3.held}/${r3.n}` && (u2.text = `${r3.held}/${r3.n}`);
      let n3 = tr(r3.all ? `success` : `danger`);
      n3 !== p2 && (p2 = n3, u2.style({ color: n3 })), d2.set({ icon: l.yvVuc.icon, value: r3.hold, stops: [[0, j.gold300], [1, j.gold500]], text: r3.pct });
    }
    n2.set(e4.card, { bar: !!r3 });
  } };
}
function Lr(e3, t2) {
  let n2 = t2.tuong, r2 = (n2 && n2.chinh >= 0 ? 1 : 0) + (n2 && n2.ta >= 0 ? 1 : 0), i2 = t2.flags?.length ?? 0;
  return new V(e3, { w: i2 * 14 + r2 * 22 + Math.max(0, i2 + r2 - 1) * 10, h: 14 }, (e4, r3) => {
    let i3 = [];
    n2 && n2.chinh >= 0 && i3.push({ kind: `tg`, side: `chinh`, hp: n2.chinh });
    for (let e5 of t2.flags ?? []) i3.push({ kind: `flag`, owner: e5.owner, hp: e5.hp, mine: e5.owner === t2.mine });
    n2 && n2.ta >= 0 && i3.push({ kind: `tg`, side: `ta`, hp: n2.ta });
    let a2 = 0, o2 = 14 * r3;
    i3.forEach((t3, n3) => {
      if (n3 && (a2 += 10 * r3), t3.kind === `tg` && (a2 += 4 * r3), e4.save(), t3.kind === `tg`) {
        t3.hp === 0 && (e4.globalAlpha = 0.3), e4.translate(a2 + o2 / 2, o2 / 2), e4.rotate(Math.PI / 4);
        let n4 = 10 * r3;
        e4.fillStyle = j.navy900, e4.fillRect(-n4 / 2 - 1.5 * r3, -n4 / 2 - 1.5 * r3, n4 + 3 * r3, n4 + 3 * r3), e4.fillStyle = xr[t3.side], e4.fillRect(-n4 / 2, -n4 / 2, n4, n4), e4.setTransform(1, 0, 0, 1, 0, 0);
      } else e4.beginPath(), e4.arc(a2 + o2 / 2, o2 / 2, o2 / 2 + (t3.mine ? 2 : 1.5) * r3, 0, Math.PI * 2), e4.fillStyle = t3.mine ? j.gold400 : j.navy900, e4.fill(), e4.beginPath(), e4.arc(a2 + o2 / 2, o2 / 2, o2 / 2, 0, Math.PI * 2), e4.fillStyle = t3.owner === `chinh` ? xr.chinh : t3.owner === `ta` ? xr.ta : br, e4.fill();
      e4.restore();
      let i4 = Math.max(0, t3.hp) * 12 * r3;
      i4 > 0 && (e4.save(), t3.kind === `tg` && t3.hp === 0 && (e4.globalAlpha = 0.3), e4.fillStyle = j.jade500, e4.beginPath(), e4.roundRect(a2 + r3, o2 + 2 * r3, i4, 2 * r3, r3), e4.fill(), e4.restore()), a2 += o2, t3.kind === `tg` && (a2 += 4 * r3);
    });
  }, 4);
}
var Rr = class extends P {
  bar;
  l;
  rt;
  cs;
  bh;
  constructor(e3, t2, n2, r2 = z(24)) {
    super(e3, { h: r2, grow: 1, shrink: 1 }), this.cs = r2, this.bh = n2, this.bar = this.add(new V(e3, { h: n2 }, t2, 2)), this.l = this.add(new pr(e3, r2)), this.rt = this.add(new pr(e3, r2));
  }
  set(e3, t2) {
    this.l.set(e3[0]), this.rt.set(e3[1]), this.bar.update(t2);
  }
  intrinsic() {
    return [this.lay.w ?? 80, this.cs];
  }
  arrange(e3, t2, n2, r2) {
    let i2 = this.cs, a2 = Math.round(i2 * 0.5);
    this.bar.lay.abs = { x: a2, y: Math.round((r2 - this.bh) / 2) }, this.bar.lay.w = Math.max(10, n2 - a2 * 2), this.bar.measure(), this.l.measure(), this.rt.measure(), this.l.lay.abs = { x: 0, y: (r2 - this.l.mh) / 2 }, this.rt.lay.abs = { x: n2 - this.rt.mw, y: (r2 - this.rt.mh) / 2 }, super.arrange(e3, t2, n2, r2);
  }
};
function zr(e3) {
  let { root: t2 } = e3, n2 = new $(t2, e3.md, e3.cw), r2 = null, i2 = cr() + 2, a2 = n2.barSlot.add(new Rr(t2, (e4, t3, n3, i3) => {
    if (!r2) return;
    let a3 = n3 * r2.frac, o2 = i3 / 2;
    e4.save(), e4.beginPath(), e4.roundRect(0, 0, n3, i3, o2), e4.clip();
    let s2 = (n4, r3, a4, o3) => {
      let s3 = e4.createLinearGradient(0, 0, 0, i3);
      s3.addColorStop(0, Ie(a4, 55, `#ffffff`)), s3.addColorStop(1, a4), e4.fillStyle = s3, e4.fillRect(n4, 0, r3 - n4, i3), o3 && r3 - n4 > 0 && (e4.strokeStyle = Re, e4.lineWidth = 1.5 * t3, e4.strokeRect(n4 + t3, t3, Math.max(0, r3 - n4 - 2 * t3), i3 - 2 * t3));
    };
    s2(0, a3, xr.chinh, r2.mine === `chinh`), s2(a3, n3, xr.ta, r2.mine === `ta`);
    let c2 = e4.createLinearGradient(0, 0, 0, i3 * 0.5);
    c2.addColorStop(0, `rgba(255,255,255,0.45)`), c2.addColorStop(1, `rgba(255,255,255,0.05)`), e4.fillStyle = c2, e4.fillRect(0, 0, n3, i3 * 0.5), e4.fillStyle = Le(0.25), e4.fillRect(n3 / 2 - 0.5 * t3, 0, t3, i3), e4.restore();
    let l2 = e4.createRadialGradient(a3, i3 / 2, 0, a3, i3 / 2, i3 * 0.9);
    l2.addColorStop(0, `rgba(255,255,255,0.95)`), l2.addColorStop(0.4, `rgba(255,236,170,0.7)`), l2.addColorStop(1, `rgba(255,236,170,0)`), e4.fillStyle = l2, e4.beginPath(), e4.arc(a3, i3 / 2, i3 * 0.9, 0, Math.PI * 2), e4.fill();
  }, i2, z(32)));
  return n2.detail = (e4, t3) => {
    r2?.flags && e4.add(new P(t3, { dir: `row`, justify: `center`, pad: [2, 0, 4, 0] })).add(Lr(t3, r2)).update(JSON.stringify([r2.flags, r2.tuong, r2.mine]));
  }, { card: n2, sync: () => {
    let e4 = r2 = Wt();
    n2.shown = !!e4, e4 && (a2.set(e4.ends, `${e4.frac.toFixed(3)}|${e4.mine}`), n2.set(e4.card, { bar: true }));
  } };
}
function Br(e3) {
  return (t2) => {
    let { root: n2 } = t2, r2 = new $(n2, t2.md, t2.cw), i2 = r2.foot.add(new P(n2, { dir: `col`, align: `end` })), a2 = ``, o2 = [], s2 = null;
    return r2.detail = (e4, t3, n3) => {
      if (!s2) return;
      let r3 = _.narrow ? 26 : 30, i3 = [];
      for (let e5 of s2.items) {
        let n4 = new W(t3, {}, r3), a3 = c[e5.id];
        n4.setIcon(a3?.icon ?? ``, a3 ? Zt[a3.kind] : void 0), n4.count = e5.qty > 1 ? T(e5.qty) : ``, i3.push(n4);
      }
      if (s2.tuVi) {
        let e5 = new W(t3, {}, r3);
        e5.setIcon(`lightning-helix`), e5.count = ue(s2.tuVi), i3.push(e5);
      }
      Er(e4.add(new P(t3, { dir: `col`, align: `stretch` })), i3, n3, 4, 4);
    }, { card: r2, sync: () => {
      let t3 = Ht(e3);
      if (r2.shown = !!t3, !t3) return;
      s2 = t3.res?.chest ?? null, o2 = t3.res?.foot ?? [];
      let c2 = o2.map((e4) => `${e4.claim}|${e4.ready}|${e4.label}|${e4.icon}|${e4.variant}`).join();
      if (c2 !== a2) {
        a2 = c2;
        let e4 = o2.map((e5, t4) => wr(n2, { ...e5, run: () => o2[t4]?.run() }));
        Er(i2, e4, r2.inner, 6, 6, `end`);
      }
      r2.set(t3.card, { foot: o2.length > 0, seps: true });
    } };
  };
}
function Vr(e3) {
  let t2 = new $(e3.root, e3.md, e3.cw), n2 = new Tr(t2.foot);
  return { card: t2, sync: () => {
    let e4 = Nt();
    t2.shown = !!e4, e4 && (n2.set(e4.foot), t2.set(e4.card, { foot: !!e4.foot }));
  } };
}
var Hr = class extends P {
  ring;
  pic;
  lbl;
  lblT;
  st = { frac: 1, ring: ``, face: br, down: false };
  constructor(e3, t2, n2) {
    super(e3, { w: t2, h: t2 }), this.ring = this.add(new V(e3, { abs: { x: 0, y: 0 }, w: t2, h: t2 }, (e4, t3, n3) => {
      let r2 = n3 / 2, i2 = this.st;
      if (e4.beginPath(), e4.arc(r2, r2, r2 - 3 * t3, 0, Math.PI * 2), e4.fillStyle = i2.face, e4.fill(), i2.down) {
        e4.save(), e4.translate(r2, r2), e4.rotate(-40 * Math.PI / 180), e4.fillStyle = j.rose600, e4.fillRect(-(n3 * 0.84) / 2, -n3 * 0.1, n3 * 0.84, Math.max(1, t3)), e4.restore();
        return;
      }
      let a2 = n3 * 0.46;
      e4.lineWidth = n3 * 0.11, e4.lineCap = `round`, e4.beginPath(), e4.arc(r2, r2, a2, 0, Math.PI * 2), e4.strokeStyle = `#d5dce8`, e4.stroke(), i2.frac > 0 && (e4.beginPath(), e4.arc(r2, r2, a2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, i2.frac)), e4.strokeStyle = i2.ring, e4.stroke());
    })), this.pic = this.add(new L(e3, n2, ``)), this.pic.lay.abs = { x: (t2 - n2) / 2, y: (t2 - n2) / 2 }, this.lbl = this.add(new M(e3, { abs: { x: 0, b: -5 }, pad: [0, 2] }, `pip-lbl`, { r: F.sm, fill: yr })), this.lblT = this.lbl.add(new B(e3, {}, { px: e3.fs(_.short ? `microSm` : `xs`), weight: 800, color: `#ffffff` }, 1.25));
  }
  set(e3, t2, n2, r2, i2, a2) {
    this.pic.name(e3), this.st = { frac: t2, ring: n2, face: r2, down: i2 }, this.ring.update(`${t2.toFixed(3)}|${n2}|${r2}|${i2}`), this.c.setAlpha(i2 ? 0.45 : 1), this.lbl.shown = !!a2, this.lblT.text = a2;
  }
  arrange(e3, t2, n2, r2) {
    this.lbl.shown && (this.lbl.measure(), this.lbl.lay.abs = { x: (n2 - this.lbl.mw) / 2, b: -5 }), super.arrange(e3, t2, n2, r2);
  }
};
function Ur(e3) {
  let { root: t2 } = e3, n2 = new $(t2, e3.md, e3.cw);
  n2.foot.lay.justify = `start`;
  let r2 = n2.barSlot.add(new dr(t2, n2.inner)), i2 = n2.foot.add(new P(t2, { dir: `row`, gap: 4, align: `center` }));
  n2.foot.add(new P(t2, { grow: 1 }));
  let a2 = null, o2 = ``, s2 = [];
  return n2.detail = (e4, t3, n3) => {
    let r3 = a2;
    if (!r3 || r3.remind) return;
    let i3 = e4.add(new P(t3, { dir: `col`, gap: 6, align: `stretch`, pad: [2, 0, 2, 0] })), o3 = (e5, r4, a3, o4, s3, c2, l2, u2) => {
      let d2 = i3.add(new P(t3, { dir: `row`, gap: 8, align: `center` }));
      d2.add(new Hr(t3, 26, u2)).set(e5, r4, a3, o4, s3, c2), d2.add(new B(t3, { grow: 1, shrink: 1 }, { px: t3.fs(`xs`), weight: 700, color: I.body }, 1.35, 0, l2)).setWrap(n3 - 34);
    };
    for (let e5 of r3.gates) o3(`tran-mon`, e5.frac, $n(e5.ring), br, e5.down, ``, e5.text, 18);
    for (let e5 of r3.eyes) o3(e5.glyph, e5.frac, $n(e5.ring), e5.side === `ally` ? Ie(`#b4f5d2`, 70, br) : e5.side === `foe` ? Ie(j.rose200, 70, br) : br, false, ``, e5.text, 20);
  }, { card: n2, sync: () => {
    if (a2 = Jt(), n2.shown = !!a2, !a2) return;
    let c2 = !a2.remind && a2.live;
    if (i2.shown = c2, c2) {
      let n3 = a2.sally ? a2.sally.wait ? 1 : a2.sally.gates.length : 0, r3 = `${a2.slot}|${a2.kit.map((e4) => e4.id).join()}|${n3}|${a2.sally?.wait ? `w` : ``}`;
      if (r3 !== o2) {
        o2 = r3, i2.clear(), s2.length = 0;
        let c3 = a2.kit.length + n3;
        for (let n4 = 0; n4 < c3; n4++) {
          let r4 = i2.add(new W(t2, {}, a2.slot)), o3 = n4;
          r4.onTap(() => {
            let t3 = a2, n5 = t3?.kit.length ?? 0;
            if (!t3) return;
            if (o3 < n5) {
              let n6 = t3.kit[o3];
              n6.ok ? n6.run() : H(e3.scene, U(r4), n6.name, n6.tip);
              return;
            }
            let i3 = t3.sally;
            i3 && (i3.wait ? H(e3.scene, U(r4), i3.name, i3.tip) : i3.gates[o3 - n5]?.run());
          }, () => {
            let t3 = a2, n5 = t3?.kit.length ?? 0;
            t3 && (o3 < n5 ? H(e3.scene, U(r4), t3.kit[o3].name, t3.kit[o3].tip) : t3.sally && H(e3.scene, U(r4), t3.sally.name, t3.sally.tip));
          }), s2.push(r4);
        }
        Qt(s2, 1.5, `#a3aec2`);
      }
      if (a2.kit.forEach((e4, t3) => {
        let n4 = s2[t3];
        n4.setIcon(e4.icon), n4.dim = e4.dim, n4.sweep = e4.cd, n4.cd = e4.cdText, n4.count = e4.count === void 0 ? `` : String(e4.count), n4.corner = ``, n4.halo = false;
      }), a2.sally) {
        let e4 = a2.kit.length;
        if (a2.sally.wait) {
          let t3 = s2[e4];
          t3.setIcon(`khai-tran`), t3.dim = true, t3.sweep = a2.sally.wait.frac, t3.cd = a2.sally.wait.text, t3.count = ``, t3.corner = ``, t3.halo = false;
        } else a2.sally.gates.forEach((t3, n4) => {
          let r4 = s2[e4 + n4];
          r4.setIcon(`khai-tran`), r4.dim = false, r4.sweep = 0, r4.cd = ``, r4.count = ``, r4.corner = t3.corner, r4.halo = true;
        });
      }
    }
    let l2 = c2 && a2.eyes.length > 0;
    l2 && r2.set(a2.eyes.map((e4) => ({ icon: e4.glyph, frac: e4.frac, color: $n(e4.ring), name: e4.name, tip: e4.text }))), n2.set(a2.card, { foot: c2 && s2.length > 0, bar: l2 });
  } };
}
function Wr(e3) {
  let t2 = new $(e3.root, e3.md, e3.cw);
  return { card: t2, sync: () => {
    let e4 = qt();
    t2.shown = !!e4, e4 && t2.set(e4.card);
  } };
}
function Gr(e3) {
  let t2 = new $(e3.root, e3.md, e3.cw);
  return { card: t2, sync: () => {
    let e4 = O.now, n2 = ve.msg, r2 = b.mapId === f, i2 = !!n2 && n2.phase !== `live`;
    if (t2.shown = r2 || i2 && e4 < ve.resultUntil, !t2.shown) return;
    let a2 = n2?.rank ? g(`ui.tranMon.rank`, { n: n2.rank }) : ``, o2 = n2?.need ? Math.min(1, n2.damage / n2.need) : 0, s2 = n2?.need ? g(`ui.tranMon.credit`, { n: T(n2.damage), max: T(n2.need) }) : ``, c2 = n2?.leaders.map((e5, t3) => ({ text: `${t3 + 1}. ${e5.name} · ${T(e5.damage)}` })) ?? [];
    i2 && s2 && c2.unshift({ text: s2 });
    let l2 = u[f]?.portals[0];
    t2.set({ glyph: `crowned-skull`, accent: j.gold600, title: i2 ? g(`ui.tranMon.result`) : E.monster(d), sub: i2 ? g(n2.phase === `down` ? `ui.tranMon.down` : `ui.tranMon.withdraw`) : a2 || g(`ui.pk.mode.guild`), secs: !i2 && n2 ? Math.max(0, Math.ceil((n2.endsAt - e4) / 1e3)) : null, progress: !i2 && n2?.need ? o2 : null, progressText: !i2 && s2 ? s2 : void 0, lines: i2 ? [...a2 ? [{ text: a2 }] : [], { text: n2.phase === `withdraw` ? ke(e4) : g(n2.reward ? `ui.tranMon.sent` : `ui.tranMon.unpaid`) }, ...c2] : c2, tip: g(`ui.tranMon.rules`), ...i2 ? { close: { label: g(`ui.win.close`), run: () => {
      ve.resultUntil = 0;
    } }, act: n2.reward ? { icon: `envelope`, label: g(`ui.win.mail`), run: () => re(`mail`, true) } : void 0, go: n2.auction ? { icon: `dau-bao`, label: g(`msg.sender.auction`), run: () => ne(`dauBao`) } : void 0 } : l2 ? { act: { icon: `exit-door`, label: g(`ui.vault.leave`), run: () => Te({ map: f, x: l2.x + l2.w / 2, y: l2.y + l2.h / 2, label: E.map(l2.to) }) } } : {} });
  } };
}
function Kr(e3) {
  let n2 = _.narrow, r2 = (n2 ? S : 1) * ee(), i2 = e3.scene, a2 = new P(e3, { dir: `col`, gap: n2 ? 7 : 9, align: `stretch` }), o2 = { root: e3, cw: He().sideW / r2 - (n2 ? 3 : 6), md: Ft(), scene: i2 }, s2 = [Gr, Dr, Ar, Or, kr, jr, Nr, Pr, Ir, zr, Br(`here`), Vr, Ur, Br(`away`), Wr].map((e4) => e4(o2));
  for (let e4 of s2) e4.card.shown = false, a2.add(e4.card);
  let c2 = s2.map((e4) => R(e4.sync));
  c2.push(R(() => {
    b.epoch, t(() => {
      Gt(), Ot();
    });
  }));
  let l2 = [setInterval(Gt, 3e4), setInterval(Ot, 3e4)];
  return { node: a2, destroy: () => {
    for (let e4 of c2) e4();
    for (let e4 of l2) clearInterval(e4);
    for (let e4 of s2) e4.destroy?.();
    a2.destroy();
  } };
}
var qr = en, Jr = () => Y() ? { r: F.pill, fill: `rgba(23,40,63,0.34)` } : { r: F.pill, fill: [[0, `#ffffff`], [1, j.sky100]], drop: [[2, 0, Le(0.16)], [2, 3, Le(0.14)]] }, Yr = () => Y() ? { ...an(), r: F.md } : { ...Jr(), r: F.md };
function Xr(e3, t2) {
  let n2 = `ui:chev:${Y() ? `m` : `p`}@${t2.toFixed(3)}`;
  if (e3.textures.exists(n2)) return n2;
  let r2 = Math.ceil(10 * t2), i2 = Math.ceil(6 * t2), a2 = e3.textures.createCanvas(n2, r2, i2), o2 = a2.context;
  return o2.fillStyle = Y() ? Z() : j.navy800, o2.beginPath(), o2.moveTo(0, 0), o2.lineTo(r2, 0), o2.lineTo(r2 / 2, i2), o2.closePath(), o2.fill(), a2.refresh(), n2;
}
var Zr = class extends Fe {
  constructor(e3) {
    super(e3, { w: 10, h: 6 }, Xr(e3.scene, e3.k));
  }
  set up(e3) {
    this.img.setRotation(e3 ? Math.PI : 0);
  }
}, Qr = class extends it {
  label;
  n;
  nT;
  padX;
  cloud;
  baseMin;
  constructor(e3, t2, n2) {
    let r2 = _.narrow, i2 = _.touch && !r2, a2 = partyTouchSize(e3, r2 ? n2(26) : i2 ? n2(36) : 35);
    super(e3, { dir: `row`, align: `center`, justify: `center`, gap: r2 || i2 ? 4 : 5, h: a2, minW: r2 ? n2(84) : i2 ? n2(88) : 116, pad: 0 }, `tabOff`, Y()), this.baseMin = this.lay.minW, this.padX = r2 ? 5 : i2 || _.dev === `laptop` ? 4 : 6, this.cloud = Math.round(a2 * 0.26), this.label = this.add(new N(e3, {}, { px: e3.fs(r2 ? `sm` : i2 ? `md` : `lg`), weight: 800, color: j.navy800 }, t2)), this.n = this.add(new M(e3, { dir: `row`, justify: `center`, align: `center`, minW: r2 ? 16 : 20, pad: [1, r2 ? 4 : 5], h: cn(e3, r2 ? `sm` : `md`, 1.3) }, `chip-n-b`, { r: F.md, fill: `#d6e6f8` })), this.nT = this.n.add(new N(e3, {}, { px: e3.fs(r2 ? `sm` : `md`), weight: 900, color: j.navy700, align: `center` }));
  }
  set(e3, t2) {
    this.lay.minW = this.baseMin, this.bg.set(e3 ? `tabOn` : `tabOff`, !e3 && Y());
    let n2 = this.padX, r2 = this.cloud;
    this.lay.pad = e3 ? [0, n2 + r2 / 2, 0, n2 + r2 / 2] : [0, n2, 0, n2 + r2], this.label.style(e3 || !Y() ? { color: e3 ? j.gold900 : j.navy800, halo: void 0, stroke: void 0, shadowY: void 0 } : X()), this.n.setSkin(e3 ? `chip-n-on-b` : `chip-n-b`, { r: F.md, fill: e3 ? j.gold300 : `#d6e6f8` }), this.nT.style({ color: e3 ? j.gold900 : j.navy700 }), this.n.shown = t2 > 0, this.nT.text = t2 ? String(t2) : ``;
  }
  fit(e3) {
    this.measure();
    let t2 = this.lay.pad, n2 = t2[1] + t2[3], r2 = n2 ? Math.min(1, Math.max(0, (e3 - this.mw + n2) / n2)) : 1;
    this.lay.pad = [0, t2[1] * r2, 0, t2[3] * r2], this.lay.minW = Math.min(this.baseMin, e3), this.lay.w = e3;
  }
};
function $r(e3, t2) {
  let n2 = partyTouchSize(e3, _.narrow ? t2(26) : _.touch ? t2(32) : 30);
  return new M(e3, { w: n2, h: n2, dir: `row`, align: `center`, justify: `center` }, rn(`side-mini-b`), Jr());
}
var ei = class extends it {
  seal;
  mark;
  sealArt;
  run;
  col;
  pre;
  title;
  lines = [];
  colW;
  go;
  goIc;
  tp;
  ready = false;
  constructor(e3, t2, n2) {
    let r2 = _.narrow, [i2, , a2] = ln(), o2 = r2 ? 33 : 32;
    super(e3, { dir: `row`, gap: r2 ? 5 : 6, align: `center`, pad: [i2 + (r2 ? 3 : 1), r2 ? 12 : 16, a2 + (r2 ? 3 : 1), -6 + o2 + (r2 ? 4 : 6)] }, `qcard`, Y()), this.colW = n2 - (-6 + o2 + (r2 ? 4 : 6)) - (r2 ? 12 : 16) - (r2 ? 0 : 6), this.seal = this.add(new P(e3, { abs: { x: -6, y: 0 }, w: o2, h: o2, dir: `row`, align: `center`, justify: `center` })), this.sealArt = this.seal.add(ct(e3, rt, o2, o2, { x: 0, y: 0 })), this.run = this.seal.add(bn(e3, `…`, Math.round(o2 * 0.84))), this.mark = this.seal.add(new N(e3, { dy: -1 }, { px: e3.fs(`x2`), weight: 900, color: `#6e3f10`, align: `center` })), this.col = this.add(new P(e3, { dir: `col`, gap: 1, grow: 1, shrink: 1, align: `stretch` })), this.pre = this.col.add(new N(e3, { h: cn(e3, `xs`, r2 ? 1.2 : 1.25) }, { px: e3.fs(`xs`), weight: 700, ...X(), color: Z() }));
    let s2 = sn(e3), c2 = s2 * 1.25 / e3.k, l2 = r2 ? this.col.add(new P(e3, { dir: `row`, align: `center`, gap: 5 })) : this.col;
    this.title = l2.add(new N(e3, r2 ? { h: c2, grow: 1, shrink: 1 } : { h: c2 }, { px: s2, weight: 800, ...X() })), this.go = (r2 ? l2 : this).add(new P(e3, { w: r2 ? 22 : 34, ...r2 ? { h: c2 } : {}, dir: `row`, justify: `center`, align: `center`, shrink: 0 })), this.goIc = this.go.add(new L(e3, r2 ? 20 : 34, ``, Z())), this.tp = this.add(new pn(e3, { abs: { r: 3, y: 0 } }, `ghost`, _.row, ``, `portal`)), this.tp.icon?.name(`portal`, Z());
  }
  set(e3) {
    let t2 = this.root, n2 = _.narrow;
    this.ready = e3.ready;
    let r2 = e3.mark === `…`;
    for (this.run.shown = r2, this.sealArt.shown = !r2, this.mark.shown = !r2, this.mark.text = r2 ? `` : e3.mark, this.mark.style({ color: e3.ready ? `#1d6b3c` : `#6e3f10` }), this.pre.text = e3.pre ?? ``, this.pre.shown = !!e3.pre, this.title.text = e3.title, this.title.style({ color: e3.ready || e3.main ? tn() : X().color }); this.lines.length < e3.lines.length; ) {
      let e4 = { px: t2.fs(n2 ? `xs` : `sm`), weight: 700, ...X(), color: Z() }, r3 = n2 ? 1.2 : 1.25, i3 = this.col.add(new P(t2, { dir: `row`, align: `start`, gap: 3 })), a3 = i3.add(new B(t2, { shrink: 0 }, e4, r3, 1)), o2 = i3.add(new B(t2, { shrink: 1 }, e4, r3, 2)), s2 = i3.add(new B(t2, { shrink: 0 }, e4, r3, 1)), c2 = this.col.add(new P(t2, { dir: `col`, align: `stretch`, pad: [2, 0, 2, n2 ? 10 : 12] })), l2 = c2.add(new dn(t2, { h: n2 ? 5 : 7 }, `cast`, j.sky500, !Y()));
      this.lines.push({ g: a3, l: o2, n: s2, bar: c2, b: l2 });
    }
    let i2 = n2 ? e3.tp ? 29 : 0 : e3.tp ? 24 : 34, a2 = this.colW - i2;
    n2 && (this.col.lay.pad = [0, i2, 0, 0]), this.lines.forEach((t3, n3) => {
      let r3 = e3.lines[n3];
      if (t3.l.parent.shown = !!r3, t3.bar.shown = !!r3?.bar, !r3) return;
      let i3 = /^[◆◇] /.test(r3.text) ? r3.text[0] : ``, o2 = i3 ? r3.text.slice(2) : r3.text, s2 = /^(.*\S)\s+(\d[\d.,]*\s*\/\s*\d[\d.,]*)$/.exec(o2);
      t3.g.shown = !!i3, t3.g.text = i3, t3.g.style({ color: r3.color, weight: r3.weight }), t3.l.style({ color: r3.color, weight: r3.weight }), i3 && t3.g.measure();
      let c2 = a2 - (i3 ? t3.g.mw + 3 : 0);
      s2 && t3.l.fontCtx().measureText(`${o2} `).width / t3.l.k <= c2 && (s2 = null), t3.l.text = s2 ? s2[1] : o2, t3.n.shown = !!s2, t3.n.text = s2 ? s2[2] : ``, t3.n.style({ color: r3.color, weight: r3.weight }), s2 && t3.n.measure(), t3.l.setWrap(c2 - (s2 ? t3.n.mw + 3 : 0)), t3.l.lay.grow = +!!s2, r3.bar && (t3.b.kind = r3.bar.kind, t3.b.value = r3.bar.v);
    }), this.tp.shown = e3.tp, this.goIc.shown = !e3.tp, e3.tp || this.goIc.name(e3.icon), n2 ? this.go.shown = !e3.tp : this.go.lay.w = e3.tp ? 24 : 34;
  }
  arrange(e3, t2, n2, r2) {
    this.tp.shown && (this.tp.measure(), this.tp.lay.abs = { r: 3, y: (r2 - this.tp.mh) / 2 }), super.arrange(e3, t2, n2, r2), gr(this, this.seal, this.title, this.title.h);
  }
};
function ti(e3, t2, n2) {
  let r2 = be();
  if (!r2) return;
  let i2 = D(y), a2 = e3.add(new P(t2, { dir: `col`, align: `stretch`, gap: 4, pad: [2, 0, 0, 0] })), o2 = a2.add(new P(t2, { dir: `row`, align: `center`, gap: 6 }));
  o2.add(new N(t2, { shrink: 1 }, { px: t2.fs(`sm`), weight: 700, color: I.sub, wrap: n2 / 2 - 14 }, E.level(i2))), o2.add(new N(t2, { grow: 1 }, { px: t2.fs(`md`), weight: 900, color: I.sub, align: `center` }, `→`)), o2.add(new N(t2, { shrink: 1 }, { px: t2.fs(`sm`), weight: 800, color: I.title, align: `right`, wrap: n2 / 2 - 14 }, E.level(r2.level)));
  let s2 = a2.add(new dn(t2, { h: _.narrow ? 7 : 9 }, `cast`, j.sky500, true));
  s2.value = (i2 - r2.from) / Math.max(1, r2.level - r2.from), a2.add(new N(t2, {}, { px: t2.fs(`sm`), weight: 800, color: I.body, align: `center` }, g(`ui.soon.left`, { n: r2.level - i2 })));
}
var ni = 1, ri = class extends it {
  pt;
  eld;
  skull;
  nameBox;
  crown;
  nameL;
  flag;
  whereBox;
  whereIc;
  pin;
  where;
  offL;
  hpBox;
  hp;
  pctL;
  pctGap = 4;
  hpW = 0;
  hpV = 0;
  flowPct = false;
  whereFits = true;
  nameFit = ``;
  act;
  heal;
  healAt = 0;
  body;
  m = null;
  med;
  M;
  rowH;
  medal;
  constructor(e3, t2) {
    let n2 = _.narrow, r2 = _.short, i2 = r2 ? 0.72 : n2 ? 0.66 : _.dev === `tablet` ? 0.8 : 1, a2 = n2 && !r2 ? 0.92 : _.dev === `tablet` ? 0.94 : i2, o2 = n2 && !r2 ? 0.86 : _.dev === `tablet` ? 0.87 : i2, s2 = partyTouchSize(e3, Math.round(54 * o2)), c2 = Math.round(66 * a2), l2 = G(c2), u2 = Math.round(8 * i2);
    super(e3, { dir: `row`, gap: Math.round(8 * i2), align: `center`, minH: s2, pad: [0, Math.round(14 * i2), 0, u2] }, `rowWin`, Y()), this.plateLeft = u2 + Math.round(c2 / 2 - c2 * 0.575), this.med = l2, this.M = c2, this.rowH = s2, this.heal = this.add(new M(e3, { abs: { x: u2 + Math.round(c2 * 0.6) - 2, y: -2 } }, `side-heal`, { r: F.lg, fill: `rgba(249,201,95,0.28)` })), this.heal.shown = false;
    let d2 = this.add(new P(e3, { w: c2, h: s2, shrink: 0, ...i2 === 1 ? { dx: -2, dy: 1 } : {} }));
    this.pt = d2.add(new st(e3, { abs: { x: (c2 - l2) / 2, y: (s2 - l2) / 2 } }, { size: l2, ring: `none`, bare: true, under: true, bust: ni })), this.medal = d2.add(nt(e3, c2, c2 / 2, s2 / 2, false));
    let f2 = Math.round(10 * Math.max(0.8, i2));
    this.eld = d2.add(new M(e3, { abs: { x: c2 * 0.82 - f2 / 2, y: s2 / 2 + c2 * 0.28 }, w: f2, h: f2 }, `side-eld`, { r: F.pill, border: [1.5, `#ffffff`], fill: j.sky500 }));
    let p2 = Math.round(23 * Math.max(0.7, a2));
    this.skull = d2.add(new M(e3, { abs: { x: c2 * 0.84 - p2 / 2, y: s2 / 2 + c2 * 0.31 - p2 / 2 }, w: p2, h: p2, dir: `row`, align: `center`, justify: `center` }, `side-skull${p2}`, { r: F.pill, border: [1.5, `#ffffff`], fill: [[0, `#f0564c`], [1, `#c8242c`]] })), this.skull.add(new tt(e3, Math.round(p2 * 0.74)));
    let m2 = this.add(new P(e3, { dir: `col`, gap: Math.round(5 * i2), grow: 1, shrink: 1, align: `stretch` })), h2 = m2.add(new P(e3, { dir: `row`, gap: 4, align: `center`, justify: `between` }));
    this.nameBox = h2.add(new P(e3, { dir: `row`, gap: 5, align: `center`, grow: 1, shrink: 1 })), this.crown = this.nameBox.add(new L(e3, z(12), `crown`, j.gold500)), this.nameL = this.nameBox.add(partyNameLabel(e3, { h: cn(e3, `md`, 1.3), shrink: 1 }, { px: e3.fs(`md`), weight: 800, ...X() })), this.flag = this.nameBox.add(new yn(e3, Math.max(8, Math.round(cn(e3, `md`, 0.72))))), this.whereBox = h2.add(new P(e3, { dir: `row`, gap: 3, align: `center`, shrink: 1, maxWPct: n2 ? 0.5 : 0.62 })), this.pin = this.whereBox.add(new ot(e3, Math.round(16 * Math.max(0.8, i2)))), this.whereIc = this.whereBox.add(new L(e3, z(14), `portal`)), this.where = this.whereBox.add(new N(e3, { shrink: 1 }, { px: e3.fs(`xs`), weight: 700, ...X(), align: `right` })), this.offL = m2.add(new N(e3, { shrink: 0 }, { px: e3.fs(n2 ? `xs` : `sm`), weight: 700, ...X(), color: Z() }, g(`ui.party.offline`))), this.hpBox = m2.add(new P(e3, { dir: `row`, align: `center`, gap: Math.round(8 * i2) })), m2.detach(this.offL), m2.add(this.offL);
    let v2 = n2;
    this.flowPct = v2, this.hpW = Math.round(v2 ? r2 ? 100 : 114 : 166 * i2), this.hp = this.hpBox.add(new ze(e3, { h: r2 ? 13 : n2 ? 10 : Math.max(10, Math.round(14 * i2)), w: this.hpW, shrink: 1 }, `hp`, false, !Y())), this.pctL = v2 ? lt(e3, this.hpBox, { px: e3.fs(`md`), weight: 800, ...X() }) : this.hpBox.add(new N(e3, { abs: { x: 0, y: 0 } }, { px: e3.fs(_.short && i2 === 1 ? `microSm` : `xs`), weight: 800, ...X() })), this.pctGap = i2 === 1 ? 15 : 4, v2 && (h2.detach(this.whereBox), this.hpBox.add(this.whereBox), Object.assign(this.whereBox.lay, { grow: 1, justify: `end`, maxWPct: void 0 })), this.act = this.add(new pn(e3, { shrink: 0 }, `ghost`, _.row, ``, `footprint`)), this.body = [this.hpBox, this.whereBox];
    if (_.touch) {
      let target = partyTouchSize(e3, 0);
      Object.assign(this.act.lay, { w: target, h: target, minW: target, minH: target });
      this.pctL.style({ px: Math.max(e3.fs(`md`), 12 * density()) }), this.where.style({ px: Math.max(e3.fs(`xs`), 12 * density()) }), this.offL.style({ px: Math.max(e3.fs(`xs`), 12 * density()) });
    }
  }
  set(e3, t2) {
    let n2 = _.narrow, r2 = this.root, a2 = !e3.online || e3.dead;
    this.m = e3, this.offL.text = g(`ui.party.offline`);
    let o2 = !!A(e3.name), s2 = o2 ? this.M : this.med;
    this.medal.shown = !o2, this.pt.lay.abs = { x: (this.M - s2) / 2, y: this.rowH / 2 - s2 / 2 }, this.pt.set({ name: e3.name, sect: e3.sect, gender: e3.gender, realm: e3.realm, size: s2, ring: `none`, offline: a2, bare: true, under: true, bust: ni }), this.offL.shown = !e3.online, this.offL.parent !== this.nameBox.parent && (this.hpBox.shown = e3.online), this.skull.shown = !!e3.dead;
    let c2 = e3.root ? i[e3.root] : null;
    this.eld.shown = false, c2 && this.eld.setSkin(`side-eld-${e3.root}`, { r: F.pill, border: [1.5, `#ffffff`], fill: c2.color }), this.crown.shown = t2.leader, this.nameL.text = e3.name, this.flag.set(e3.vuc);
    let l2 = e3.online && !e3.dead && !!t2.away;
    this.whereBox.shown = l2, l2 && (this.whereIc.shown = !!t2.line, this.pin.shown = !t2.line, this.where.text !== t2.away && (this.where.text = t2.away, this.whereFits = true), this.where.shown = this.flowPct ? this.whereFits : !n2 && _.dev !== `tablet`), t2.pct, this.hp.value = this.hpV = e3.online ? e3.hp / (e3.maxHp || 1) : 0, this.pctL.shown = e3.online && !e3.dead, this.pctL.text = `${An(e3)} %`;
    let u2 = !this.pctL.shown;
    this.hp.lay.w = u2 ? void 0 : this.hpW, this.hp.lay.grow = +!!u2;
    for (let t3 of this.body) t3.c.setAlpha(e3.online ? 1 : 0.5);
    if (this.nameL.style({ color: e3.online ? X().color : Z() }), this.act.shown = t2.at || !!t2.line, this.act.shown && this.act.icon?.name(t2.at ? `footprint` : `cycle`), t2.healed && t2.healed !== this.healAt) {
      this.healAt = t2.healed;
      let e4 = r2.scene;
      this.heal.shown = true, this.heal.c.setAlpha(1), e4.tweens.killTweensOf(this.heal.c), e4.tweens.add({ targets: this.heal.c, alpha: 0, duration: 700, ease: `Cubic.easeOut`, onComplete: () => {
        this.heal.shown = false;
      } });
    }
    r2.dirty();
  }
  arrange(e3, t2, n2, r2) {
    if (this.heal.lay.w = n2 + 4, this.heal.lay.h = r2 + 4, this.heal.measure(), super.arrange(e3, t2, n2, r2), this.flowPct && this.whereBox.shown && this.hpBox.w > 0) {
      let e4 = this.where.fontCtx().measureText(this.where.text).width / this.where.k, t3 = this.hpBox.w - this.hpW - this.pctL.mw - 2 * (this.hpBox.lay.gap ?? 0) - this.pin.mw - (this.whereBox.lay.gap ?? 0);
      e4 <= t3 !== this.whereFits && (this.whereFits = e4 <= t3, this.where.shown = this.whereFits, this.root.dirty());
    }
    let i2 = this.nameL, a2 = [...i2.text].length - 1, o2 = this.nameBox.lay.gap ?? 0, s2 = this.nameBox.w - (this.crown.shown ? this.crown.mw + o2 : 0) - (this.flag.shown ? this.flag.mw + o2 : 0), c2 = `${i2.text}|${s2}`;
    if (_.touch) {
      i2.setWrap(Math.max(1, s2));
      return;
    }
    if (a2 > 0 && s2 > 0 && c2 !== this.nameFit) {
      this.nameFit = c2;
      let e4 = i2.fontCtx().measureText(i2.text).width + 1 - s2 * i2.k;
      i2.setLetterSpacing(e4 > 0 ? -Math.min(0.07 * i2.fontPx, e4 / a2) : 0);
    }
  }
  tick(e3) {
    this.hp.tick(e3), this.flowPct || et(this.hp, this.pctL, this.hpV, X().color, this.pctGap);
  }
  destroy() {
    this.root.scene.tweens.killTweensOf(this.heal.c), super.destroy();
  }
};
function ii(e3) {
  let r2 = _.narrow, i2 = _.short, a2 = (r2 ? S : 1) * ee(), o2 = He(), s2 = _.dev === `tablet`, c2 = o2.sideW / a2, l2 = () => parseFloat(document.documentElement.style.getPropertyValue(`--buffs-h`)) || 0, u2 = Math.max(o2.sideTop, We() + l2() + 6), d2 = new Ve(e3, { hub: true, cluster: true, depth: 28, lay: { w: c2, dir: `col`, gap: 4, align: `stretch` }, place: () => [o2.edge / a2, (u2 + (s2 ? 6 : 0)) / a2] }), f2 = d2.top, m2 = (e4) => e4 * Pe() * d2.tz / d2.k, h2 = Ft(), v2 = r2 ? [1, 2, 3, 1] : [2, 4, 4, 2], x2 = c2 - v2[1] - v2[3], te2 = (t2) => {
    let n2 = e3.game.canvas, r3 = n2.getBoundingClientRect(), i3 = r3.width / (n2.width || 1), a3 = $e(t2);
    return new DOMRect(r3.left + a3.x * i3, r3.top + a3.y * i3, a3.w * i3, a3.h * i3);
  }, ne2 = () => e3.game.scene.getScene(`hudTop`) ?? e3, se2 = (e4, t2) => {
    Ke(), Zn(ne2(), $e(e4), t2);
  }, le2 = (e4, t2) => {
    if (fe(p(`tp`)), (Ae(t2.map) ?? 0) <= (y.linhThach ?? 0)) {
      ye(t2);
      return;
    }
    Ke(), Kn(ne2(), $e(e4), t2);
  }, w2 = (t2, n2, r3 = ``) => H(e3, $e(t2), n2, r3), ue2 = (e4) => g(e4 && Ae(e4.map) === 0 ? `ui.auto.tpFree` : `ui.auto.tpNow`), T2 = `quest`, E2 = true, D2 = false, O2 = 0, de2 = false, ge2 = f2.add(new M(d2, { dir: `row`, gap: r2 ? 4 : s2 || _.dev === `laptop` ? 5 : 6, align: `center`, pad: [0, 0, 0, r2 ? 2 : 4] }, rn(`side-tabs`), null)), ve2 = ge2.add(new Qr(d2, g(`ui.side.quests`), m2)), k2 = ge2.add(new Qr(d2, g(`ui.side.party`), m2)), be2 = ge2.add($r(d2, m2));
  be2.add(new N(d2, { dy: -2 }, { px: d2.fs(`sm`), weight: 900, ...X() }, `…`));
  let Se2 = ge2.add($r(d2, m2));
  Se2.add(new L(d2, z(14), `open-book`, Z()));
  let Ce2 = ge2.add($r(d2, m2)), De2 = Ce2.add(new Zr(d2)), Oe2 = (e4) => {
    T2 === e4 ? E2 = !E2 : (T2 = e4, E2 = true, D2 = false), O2 = 0, ht2();
  };
  ve2.onTap(() => Oe2(`quest`)), k2.onTap(() => Oe2(`team`)), be2.onTap(() => {
    E2 = true, ht2(), se2(be2, C.party ? `menu` : `add`);
  }, () => w2(be2, g(`ui.party.options`))), Se2.onTap(() => re(`quests`, true), () => w2(Se2, g(`ui.side.book`))), Ce2.onTap(() => {
    E2 = !E2, ht2();
  });
  let ke2 = f2.add(new P(d2, { dir: `col`, align: `stretch` })), je2 = r2 ? 7 : 9, A2 = ke2.add(new P(d2, { dir: `col`, gap: je2, pad: v2, align: `stretch` })), Me2 = ke2.add(new P(d2, { dir: `row`, justify: `center`, pad: [3, 0, 0, 0] })), Ne2 = r2 ? m2(i2 ? 26.5 : 21) : 20, j2 = Me2.add(new M(d2, { dir: `row`, align: `center`, justify: `center`, gap: 3, h: Ne2, minW: 26, pad: [0, 6] }, rn(`side-down`), Yr())), Fe2 = j2.add(new Zr(d2)), Ie2 = j2.add(new N(d2, {}, { px: d2.fs(`xs`), weight: 800, ...X() })), Le2 = () => {
  };
  j2.onTap(() => Le2());
  let Re2 = Kr(d2), I2 = A2.add(new P(d2, { dir: `col`, align: `stretch` }));
  I2.add(Re2.node);
  let ze2 = () => Re2.node.shown ? Re2.node.kids.filter((e4) => e4.shown).length : 0, Be2 = /* @__PURE__ */ new Map(), V2 = A2.add(new it(d2, { dir: `col`, align: `stretch`, pad: [3, 14, 3, 3] }, `qcard`, Y())), qe2 = V2.add(new pn(d2, {}, `primary`, _.row, g(`ui.qtrack.story`), `open-book`));
  qe2.onTap(() => Ee(true));
  let U2 = /* @__PURE__ */ new Map(), W2 = A2.add(new ei(d2, h2, x2)), Je2 = A2.add(new it(d2, { pad: [9, 18, 9, 11] }, `qcard`, Y())), Ye2 = g(`ui.qtrack.none`), Xe2 = Je2.add(new B(d2, {}, { px: d2.fs(`xs`), weight: 500, ...X(), color: Z() }, 1.4, 0, Ye2));
  mt(Xe2, x2 - 18);
  let Ze2 = A2.add(new _r(d2, h2, x2));
  Ze2.detail = xn;
  let Qe2 = A2.add(new _r(d2, h2, x2)), et2 = A2.add(new it(d2, { pad: [8, 18, 8, 11] }, `qcard`, Y())), tt2 = A2.add(new _r(d2, h2, x2));
  tt2.detail = ti;
  let nt2 = et2.add(new N(d2, {}, { px: d2.fs(`xs`), weight: 700, ...X(), color: tn(), wrap: x2 - 20, lineSpacing: 2 })), rt2 = /* @__PURE__ */ new Map(), at2 = A2.add(new it(d2, { dir: `col`, gap: 4, align: `start`, pad: [6, 18, 5, 11] }, `qcard`, Y()));
  for (let e4 of [V2, W2, Je2, Ze2, Qe2, et2, tt2, at2]) e4.shown = false;
  let ot2 = [at2.add(new P(d2, { dir: `row`, gap: _.touch ? 6 * density() / d2.k : r2 ? 5 : 6, align: `center` })), at2.add(new P(d2, { dir: `row`, align: `center` }))], st2 = partyTouchSize(d2, jn()), ct2 = Array.from({ length: 4 }, () => {
    let e4 = ot2[0].add(new M(d2, { w: st2, h: st2, dir: `row`, align: `center`, justify: `center` }, rn(`side-seat`), { ...an(), r: F.pill, dash: [1, Z(), 3, 2] }));
    return e4.add(new N(d2, {}, { px: d2.fs(`xl`), weight: 800, ...X() }, `+`)), e4.onTap(() => {
      Dn() ? se2(e4, `add`) : w2(e4, ``, n({ k: `msg.party.leaderOnlyInvite` }));
    }), e4;
  }), lt2 = [ot2[0], ot2[1]].map((e4) => {
    let t2 = e4.add(new pn(d2, {}, `soft`, _.row, g(`ui.party.findTeam`), `magnifying-glass`));
    return t2.onTap(() => {
      ie.activityTab = `lfg`, re(`activity`, true);
    }), t2.shown = false, t2;
  }), G2 = [], ut2 = [], dt2 = [], K2 = true;
  function ft2() {
    let e4 = T2 === `quest` ? [I2, ...ut2] : dt2;
    if (e4.length === G2.length && e4.every((e5, t3) => e5 === G2[t3])) return;
    G2 = e4;
    let t2 = new Set(G2);
    for (let e5 of A2.kids) t2.has(e5) || (e5.shown = false);
    A2.kids = [...G2, ...A2.kids.filter((e5) => !t2.has(e5))], K2 = true, d2.dirty();
  }
  let q2 = (e4) => {
    let t2 = A2.kids.indexOf(e4);
    t2 >= 0 && A2.kids.splice(t2, 1), G2 = G2.filter((t3) => t3 !== e4), e4.destroy(), d2.dirty();
  };
  function pt2() {
    let t2 = T2 === `quest`, mobileTracker = i2 && _.touch;
    if (mobileTracker) {
      ge2.measure(), u2 = trackerHeaderTop(d2, e3.scale.height, u2, o2, ge2.mh, a2, Ue(), $t.landTop);
    }
    ke2.shown = E2;
    let n2 = (e4) => e4 === I2 ? ze2() : 1, c3 = G2.reduce((e4, t3) => e4 + n2(t3), 0), l3 = t2 ? Math.max(0, c3 - 2) : 0, f3 = t2 && !D2, p2 = f3 ? 2 : 1 / 0, m3 = G2.map((e4) => {
      let t3 = n2(e4);
      return !t3 || p2 <= 0 ? false : (p2 -= t3, true);
    }), h3 = e3.scale.height / d2.k * a2, g2 = h3 - 10 - (r2 && !i2 && Ue() ? Math.max(o2.stickBottom, $t.landTop + 4) + 148 : $t.landTop), _2 = (s2 ? 6 : 0) + (ge2.mh + 4 + 3 + Ne2) * a2, mobileBottom = trackerBottom(d2, e3.scale.height, o2, a2, Ue(), $t.landTop), v3 = mobileTracker ? Math.max(0, (mobileBottom - u2) / a2 - ge2.mh - 4) : f3 ? 1 / 0 : i2 ? Math.max(110, h3 - u2 - o2.stickBottom - 148 - 64) / a2 : Math.max(120, g2 - u2 - _2) / a2, y2 = A2.lay.gap ?? 0, b2 = A2.lay.pad, x3 = b2[0] + b2[2], ee2 = G2.map((e4, t3) => m3[t3] ? (e4.measure(), e4.mh) : 0), S2 = G2.map((e4, t3) => t3).filter((e4) => m3[e4]), te3 = (e4) => e4.reduce((e5, t3, n3) => e5 + ee2[t3] + (n3 ? y2 : 0), 0) + x3, C2 = false;
    if (mobileTracker) {
      // Header actions keep the full quest book or party list accessible
      // when the joystick leaves no room for tracker cards.
      let fits = [];
      for (let index of S2) te3([...fits, index]) <= v3 && fits.push(index);
      for (let index of S2) m3[index] = fits.includes(index);
      O2 = 0;
    } else if (S2.length && te3(S2) - v3 >= 12) {
      O2 = Math.max(0, Math.min(O2, S2.length - 1));
      let e4 = [];
      for (let t3 = O2; t3 < S2.length && !(e4.length && te3([...e4, S2[t3]]) > v3); t3++) e4.push(S2[t3]);
      C2 = e4[e4.length - 1] !== S2[S2.length - 1];
      for (let t3 of S2) m3[t3] = e4.includes(t3);
    } else O2 = 0;
    G2.forEach((e4, t3) => {
      e4.shown = m3[t3];
    });
    let ne3 = l3 && !D2 ? `+${l3}` : ``;
    ke2.shown = E2 && (!mobileTracker || m3.some(Boolean));
    Ie2.text = ne3, Ie2.shown = !!ne3, Me2.shown = E2 && !mobileTracker && (!!l3 || C2 || O2 > 0), Fe2.up = !C2 && (D2 || !l3), Le2 = l3 && !D2 ? () => {
      D2 = true, O2 = 0, K2 = true;
    } : l3 && D2 && !C2 ? () => {
      D2 = false, O2 = 0, K2 = true;
    } : C2 ? () => {
      O2 += Math.max(1, Math.round(G2.filter((e4) => e4.shown).length * 0.7)), K2 = true;
    } : () => {
      O2 = 0, K2 = true;
    }, d2.dirty();
  }
  function ht2() {
    let e4 = !!C.party, t2 = T2 === `team` && e4;
    ve2.set(T2 === `quest` && E2, xe() ? 0 : Object.keys(y.quests?.active ?? {}).length), k2.set(T2 === `team` && E2, C.party?.members.length ?? 0);
    let n2 = T2 === `team` && !r2 && _.dev !== `tablet`, mobileTracker = i2 && _.touch, mobileQuest = T2 === `quest` && mobileTracker, mobileTeam = T2 === `team` && mobileTracker;
    A2.lay.gap = T2 === `team` ? r2 ? 8 : n2 ? 13 : 12 : je2, A2.lay.pad = n2 ? [v2[0] + 4, v2[1], v2[2], v2[3]] : v2, be2.shown = t2 || mobileTeam, Se2.shown = !t2 && !mobileTeam && !xe() && (!r2 || mobileQuest), Ce2.shown = !(r2 && t2) && !mobileTracker, ve2.lay.w = k2.lay.w = void 0, ve2.measure(), k2.measure();
    let i3 = [be2, Se2, Ce2].filter((e5) => e5.shown), a3 = ge2.lay.gap, o3 = ge2.lay.pad;
    i3.forEach((e5) => e5.measure());
    let s3 = (c2 - o3[1] - o3[3] - i3.reduce((e5, t3) => e5 + t3.mw, 0) - a3 * (i3.length + 1)) / 2, l3 = Math.min(Math.ceil(Math.max(ve2.mw, k2.mw)), s3);
    ve2.fit(l3), k2.fit(l3), De2.up = E2, ft2(), K2 = true;
  }
  let gt2 = (e4) => e4.ready ? [{ text: e4.turnIn, color: qr(), weight: 700 }] : (i2 ? [e4.objs.find((e5) => !e5.done) ?? e4.objs[0]].filter((e5) => !!e5) : e4.objs).map((t2) => ({ text: `${t2.done ? `◆` : `◇`} ${t2.text}`, color: t2.done ? qr() : X().color, weight: 700, bar: !i2 && t2.need > 1 && !t2.done ? { v: t2.n / t2.need, kind: e4.main ? `tv` : `cast` } : void 0 })), _t2 = [], J2;
  function vt2() {
    qe2.label.text = g(`ui.qtrack.story`);
    let e4 = g(`ui.qtrack.none`);
    Ye2 !== e4 && (Ye2 = e4, Xe2.text = Ye2, mt(Xe2, x2 - 18));
    let t2 = [], n2 = jt();
    for (let [e5, t3] of Be2) n2.some((t4) => t4.key === e5) || (Be2.delete(e5), q2(t3));
    for (let e5 of n2) {
      let n3 = Be2.get(e5.key);
      n3 || (n3 = A2.add(new _r(d2, h2, x2)), n3.shown = false, Be2.set(e5.key, n3)), n3.setRow(e5), t2.push(n3);
    }
    ie.storyWaiting && !Dt() && t2.push(V2), _t2 = Et();
    for (let [e5, t3] of U2) _t2.some((t4) => t4.id === e5) || (U2.delete(e5), q2(t3));
    for (let e5 of _t2) {
      let n3 = U2.get(e5.id);
      if (!n3) {
        let t3 = n3 = A2.add(new ei(d2, h2, x2));
        t3.shown = false, t3.onTap(() => _t2.find((e6) => U2.get(e6.id) === t3)?.go(), () => w2(t3, ``, g(`ui.qtrack.tipNext`))), t3.tp.onTap(() => {
          let e6 = _t2.find((e7) => U2.get(e7.id) === t3);
          e6?.tp && le2(t3.tp, e6.tp);
        }, () => w2(t3.tp, ue2(_t2.find((e6) => U2.get(e6.id) === t3)?.tp))), U2.set(e5.id, n3);
      }
      n3.set({ ready: e5.ready, main: e5.main, title: e5.title, mark: e5.ready ? `?` : `…`, lines: gt2(e5), icon: e5.icon, tp: !!e5.tp }), t2.push(n3);
    }
    J2 = Ct(_t2.length > 0);
    let r3 = Pt(), i3 = At();
    J2 ? (W2.set({ pre: g(`ui.qtrack.new`), ready: false, main: J2.main, title: J2.title, mark: `!`, icon: `footprint`, tp: !!J2.tp, lines: [{ text: J2.accept, color: Z(), weight: 500 }] }), t2.push(W2)) : !_t2.length && !i3 && !Dt() && !r3 && t2.push(Je2);
    let a3 = Tt();
    a3 && (Ze2.setRow(a3), t2.push(Ze2)), r3 && (Qe2.setRow(r3), t2.push(Qe2)), nt2.text = i3, i3 && t2.push(et2);
    let o3 = It();
    o3 && (tt2.setRow(o3), t2.push(tt2)), ut2 = t2, T2 === `quest` && ft2();
  }
  W2.onTap(() => Te(J2?.to ?? null), () => w2(W2, ``, g(`ui.qtrack.tipGo`))), pe.set(`quest`, () => {
    for (let t2 of ut2) if (t2 instanceof ei) {
      let n2 = T2 === `quest` ? fn(e3, t2) : null;
      if (n2) return n2;
    }
    return null;
  });
  let yt2 = (e4) => e4 === W2 ? J2?.tp : _t2.find((t2) => U2.get(t2.id) === e4)?.tp;
  pe.set(`tp`, () => {
    for (let t2 of ut2) if (t2 instanceof ei && t2.tp.shown && yt2(t2)?.map !== b.mapId) {
      let n2 = T2 === `quest` ? fn(e3, t2.tp) : null;
      if (n2) return he.free = Ae(yt2(t2).map) === 0, n2;
    }
    return null;
  }), _e.set(`side`, () => fn(e3, d2.top)), W2.tp.onTap(() => {
    J2?.tp && le2(W2.tp, J2.tp);
  }, () => w2(W2.tp, ue2(J2?.tp))), e3.data.set(`side`, { tpTip: () => {
    for (let e4 of ut2) if (e4 instanceof ei && e4.tp.shown) {
      w2(e4.tp, ue2(yt2(e4)));
      return;
    }
  } });
  function bt2() {
    for (let e5 of lt2) e5.label.text = g(`ui.party.findTeam`);
    let e4 = wn(), n2 = xt2, r3 = C.party, i3 = [];
    for (let [t2, n3] of rt2) e4.some((e5) => e5.name === t2) || (rt2.delete(t2), q2(n3));
    for (let a4 of e4) {
      let e5 = rt2.get(a4.name);
      if (!e5) {
        let r4 = e5 = A2.add(new ri(d2, st2));
        r4.shown = false;
        if (_.touch) bindTouchPartyRow(r4);
        else {
        r4.nameBox.onTap(() => {
          if (!r4.m) return;
          let e6 = te2(r4.nameBox);
          ae(r4.m.name, { clientX: e6.left + e6.width / 2, clientY: e6.bottom });
        }, () => w2(r4.nameBox, ``, g(`ui.party.nameTip`))), r4.hpBox.onTap(() => {
          de2 = !de2, t(bt2);
        }, () => w2(r4.hpBox, ``, g(`ui.party.hpTip`)));
        let i4 = () => {
          r4.m && w2(r4.whereBox, ``, kn(r4.m));
        };
        r4.whereBox.onTap(i4, i4), r4.flag.onTap(() => r4.nameBox.tapNow(), () => {
          let e6 = r4.m?.vuc;
          e6 && w2(r4.flag, g(`ui.win.tinhVucHall`, { vuc: ce(e6) }), oe(e6));
        });
        }
        r4.act.onTap(() => {
          let e6 = r4.m;
          if (!e6) return;
          let t2 = On(e6), n3 = Pn(e6.name);
          !kn(e6) && n3 ? Te({ map: b.mapId, x: n3.x, y: n3.y, label: e6.name }) : t2 && we(`lineGo`, { line: t2 });
        }, () => {
          let e6 = r4.m;
          e6 && w2(r4.act, On(e6) && !n2.includes(`|${e6.name}|`) ? g(`ui.line.go`, { line: On(e6) }) : g(`ui.party.goTo`, { name: e6.name }));
        }), rt2.set(a4.name, e5);
      }
      let o4 = kn(a4);
      e5.set(a4, { leader: a4.name === r3?.leader, away: o4, at: !o4 && n2.includes(`|${a4.name}|`), line: On(a4), pct: de2, healed: C.healed[a4.name] ?? 0 }), i3.push(e5);
    }
    let a3 = Tn(), o3 = Dn();
    if (a3 > 0) {
      ct2.forEach((e6, t2) => {
        e6.shown = _.touch ? t2 === 0 : t2 < a3, e6.c.setAlpha(o3 ? 1 : 0.45);
        _.touch && (e6.kids[0].text = `+${a3}`);
      }), lt2[0].measure();
      let e5 = x2 - 16 - (_.touch ? 1 : a3) * (st2 + (ot2[0].lay.gap ?? 0)) >= lt2[0].mw + 2;
      lt2[0].shown = !r3 && e5, lt2[1].shown = !r3 && !e5, ot2[1].shown = !r3 && !e5, i3.push(at2);
    }
    dt2 = i3, T2 === `team` && ft2();
  }
  let xt2 = ``, St2 = !!C.party, Ot2 = 0;
  St2 && (T2 = `team`);
  let kt2 = [R(() => {
    vt2();
  }), R(() => {
    C.healed, bt2();
  }), R(() => {
    let e4 = Nn();
    e4 !== xt2 && (xt2 = e4, t(bt2));
  }), R(() => {
    let e4 = !!C.party;
    ve2.label.text = g(`ui.side.quests`), k2.label.text = g(`ui.side.party`), e4 !== St2 && (T2 = e4 ? `team` : `quest`, E2 = true, D2 = false, O2 = 0, St2 = e4), y.quests?.active, C.party?.members.length, t(ht2);
  }), R(() => {
    let e4 = me.msg?.survival;
    e4?.until && !e4.dead && e4.until !== Ot2 && (Ot2 = e4.until, T2 = `quest`, E2 = true, D2 = false, O2 = 0, t(ht2));
  }), R(() => {
    b.epoch, t(Mt);
  }), R(() => {
    C.guild?.id && t(Mt);
  }), R(() => {
    b.epoch, t(wt);
  })], Nt2 = setInterval(Mt, 2e4), Lt2 = setInterval(wt, 3e5), Rt2 = (e4, t2, n2, r3) => {
    if (!E2 || !A2.shown || !r3 || T2 === `quest` && !D2) return;
    let i3 = A2.c.getWorldTransformMatrix(), a3 = e4.x - i3.tx, o3 = e4.y - i3.ty;
    a3 < 0 || o3 < 0 || a3 > A2.w * d2.k || o3 > A2.h * d2.k || (O2 = Math.max(0, O2 + Math.sign(r3)), K2 = true);
  };
  e3.input.on(`wheel`, Rt2);
  let zt2 = ``;
  return { root: d2, hideIn: [`story`, `decor`, `covered`], tick: (t2) => {
    let n2 = trackerHeaderTop(d2, e3.scale.height, Math.max(o2.sideTop, We() + l2() + 6), o2, ge2.mh, a2, Ue(), $t.landTop);
    n2 !== u2 && (u2 = n2, K2 = true, d2.dirty());
    let r3 = `${e3.scale.width}x${e3.scale.height}|${ze2()}|${Math.round(Re2.node.mh)}|${$t.landTop}|${Ue()}`;
    r3 !== zt2 && (zt2 = r3, K2 = true), K2 && (K2 = false, pt2()), Re2.tick?.(t2);
    for (let e4 of rt2.values()) e4.tick(t2);
    Ge(`side`, d2.area());
  }, destroy: () => {
    Ge(`side`, null), pe.delete(`quest`), pe.delete(`tp`), _e.delete(`side`);
    for (let e4 of kt2) e4();
    clearInterval(Nt2), clearInterval(Lt2), e3.input.off(`wheel`, Rt2), Re2.destroy();
    for (let e4 of rt2.values()) e4.destroy();
    d2.destroy();
  } };
}
var ai = { id: `side`, make: ii, mist: true };
export { ai as block, ii as sidePanel };
