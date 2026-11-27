// Thiên Kiếp Lục — src/game/windows/PlayerMenu.js
import { r as e } from "../core/rolldownRuntime.js";
import { U as t } from "../core/client.js";
import { wt as n } from "../data/nguyenThan.js";
import { ll as r } from "../data/maps.js";
import { r as i, zi as a } from "../data/tinhVuc.js";
import { p as o, s } from "../core/tinhVucHall.js";
import { n as c, o as l, r as u } from "../data/artIndex.js";
import { _ as d, v as f } from "../core/i18nTranslator.js";
import { r as p, u as m } from "../core/gameSessionStore.js";
import { a as h } from "../core/phaserSceneBridge.js";
import { c as g } from "../core/responsiveUiScaler.js";
import { f as _ } from "../core/windowManagerStore.js";
import { W as ee, nt as te } from "../hud/BossDamageRankingHud.js";
import { t as ne } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { J as v } from "../network/net.js";
import { n as y } from "../engine/motion.js";
import { f as b, m as x } from "../hud/PartyAndTargetFramesHud.js";
import "../core/assets.js";
import { t as S } from "../engine/phaser.js";
import { G as C, Q as w, a as re, ct as ie, i as T, lt as ae, n as E, r as D, rt as oe, tt as O } from "../ui/canvasFlexLayoutNode.js";
import { r as se } from "../ui/parts.js";
import { I as k, M as A } from "../ui/layout.js";
import { M as j, S as M, d as N, i as ce, v as P } from "../ui/pop.js";
import { M as le, P as F, m as ue, n as de, t as I } from "../ui/canvasButtonsAndInputs.js";
import { t as fe } from "../ui/factionMark.js";
import { Jt as L, ht as pe, mt as me } from "../ui/window.js";
import { xi as R } from "../data/itemsAndEquipmentCatalog.js";
import { s as he } from "../ui/itemAndSkillTooltipBuilder.js";
import { t as ge } from "../core/ornament.js";
import { r as _e, t as ve } from "../core/seatSeal.js";
import { n as ye } from "../ui/plate.js";
import { l as be, s as xe, u as Se } from "../engine/char.js";
import { t as Ce } from "../core/guildEmblem.js";
import { o as we, t as Te } from "../ui/social.js";
import { a as Ee, c as z, i as De, l as B, n as V, o as Oe, r as H, s as ke, t as U, u as W } from "../core/playerActs.js";
var Ae = e(S(), 1), je = 8990, Me = 40, Ne = { partner: { icon: `hearts`, fill: w.rose100, ink: w.rose700 }, mate: { icon: `three-friends`, fill: w.sky150, ink: w.navy800 }, friend: { icon: `heart-plus`, fill: w.jade100, ink: w.jade700 }, guild: { icon: `pagoda`, fill: w.gold100, ink: w.gold800 }, enemy: { icon: `crossed-swords`, fill: w.rose100, ink: w.rose700 } };
function Pe(e2, t2, n2, r2, i2) {
  let a2 = null, o2 = 0;
  for (let s2 of n2) s2.measure(), (!a2 || o2 + i2 + s2.mw > r2) && (a2 = t2.add(new D(e2, { dir: `row`, gap: i2, align: `center` })), o2 = -i2), a2.add(s2), o2 += i2 + s2.mw;
}
function Fe(e2, t2, n2, r2) {
  let i2 = f.touch && (f.short || f.narrow);
  if (i2 && !f.short) {
    let i3 = Math.min(340, t2 - 2 * n2 - r2);
    return { w: Math.min(640, e2 - 2 * n2), h: i3, sw: 0, top: Math.max(0, Math.min(260, t2 - 2 * n2 - r2 - i3)) };
  }
  return i2 ? { w: Math.min(640, e2 - 2 * n2), h: Math.min(300, t2 - 2 * n2 - r2), sw: 212, top: 0 } : f.touch ? { w: Math.min(780, e2 - 2 * n2), h: Math.min(350, t2 - 2 * n2 - r2), sw: 270, top: 0 } : { w: Math.min(920, e2 - 2 * n2), h: Math.min(380, t2 - 2 * n2 - 110), sw: 330, top: 0 };
}
function G(e2) {
  let S2 = new A(e2, { depth: je, place: () => [0, 0] });
  S2.shown = false;
  let G2 = null, K2 = null, Ie = () => {
    G2?.root.layout(), K2?.root.layout();
  };
  function Le() {
    K2 &&= (K2.scrim.destroy(), K2.root.destroy(), null);
  }
  function q() {
    Le(), G2 &&= (e2.events.off(Ae.Scenes.Events.UPDATE, Ie), G2.scrim.destroy(), G2.dim?.destroy(), G2.root.destroy(), null);
  }
  function Re(t2) {
    let n2 = f.touch, r2 = !!t2.list, i2 = `${t2.name}|${n2}|${r2}|${t2.x},${t2.y}`, a2 = G2?.key !== i2, o2 = g(), s2 = 8 / o2, c2 = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--safe-bottom`)) || 0) / o2;
    if (a2) {
      q();
      let n3 = new A(e2, { depth: je, lay: { dir: `col`, align: `stretch` }, place: (i3, a4, o3, l3) => {
        if (!r2) return [(i3 - o3) / 2, Math.max(s2, (a4 - c2 - l3) / 2)];
        let u3 = e2.game.canvas, d3 = u3.getBoundingClientRect(), f2 = u3.width / (d3.width || 1), p2 = (t2.x - d3.left) * f2 / n3.k, m2 = (t2.y - d3.top) * f2 / n3.k;
        return [Math.max(s2, Math.min(p2, i3 - o3 - s2)), Math.max(s2, Math.min(m2, a4 - c2 - l3 - s2))];
      } }), a3 = e2.add.zone(0, 0, e2.scale.width, e2.scale.height).setOrigin(0, 0).setDepth(8989).setInteractive();
      a3.on(`pointerdown`, (e3, t3, n4, r3) => {
        r3.stopPropagation(), _.playerMenu = null;
      }), G2 = { root: n3, scrim: a3, dim: r2 ? null : e2.add.image(0, 0, `__WHITE`).setOrigin(0, 0).setDisplaySize(e2.scale.width, e2.scale.height).setTint(1318460).setAlpha(0.35).setDepth(8988), key: i2 }, e2.events.on(Ae.Scenes.Events.UPDATE, Ie);
    } else G2.root.top.clear();
    let l2 = G2.root;
    if (r2) {
      l2.top.lay.w = n2 ? 236 : 216;
      let e3 = Ve(l2, t2.name);
      l2.layout(true), a2 && F(e3, 120, 0.94, 0, `Cubic.easeOut`);
      return;
    }
    let u2 = Fe(e2.scale.width / l2.k, e2.scale.height / l2.k, s2, c2);
    J(t2.name) || (n2 && f.narrow || (u2.w = Math.min(u2.w, 460)), u2.sw = 0, u2.top = 0), l2.top.lay.w = u2.w;
    let d2 = qe(l2, t2.name, u2, a2);
    l2.layout(true), a2 && F(d2, 160, 0.94, 0, `Cubic.easeOut`);
  }
  let ze;
  function Be(t2) {
    let n2 = t2.sub;
    if (!n2) {
      Le();
      return;
    }
    let r2 = !K2;
    if (r2) {
      let t3 = new A(e2, { depth: 8993, lay: { dir: `col`, align: `stretch` }, place: (e3, r4, i3, a3) => {
        let o2 = t3.k, s2 = n2.x / o2, c2 = n2.y / o2, l2 = n2.w / o2, u2 = n2.h / o2, d2 = Math.max(8, Math.min(s2 + l2 - i3, e3 - i3 - 8)), f2 = c2 + u2 + 11, p2 = c2 - a3 - 11, m2 = p2 < 8, h2 = m2 ? Math.max(8, Math.min(f2, r4 - a3 - 8)) : p2, g2 = s2 + l2 / 2 - d2;
        return ze?.(Math.abs(h2 - (m2 ? f2 : p2)) < 0.5 && g2 >= 12 && g2 <= i3 - 12, m2, g2, a3), [d2, h2];
      } }), r3 = e2.add.zone(0, 0, e2.scale.width, e2.scale.height).setOrigin(0, 0).setDepth(8992).setInteractive();
      r3.on(`pointerdown`, (e3, t4, n3, r4) => {
        r4.stopPropagation();
        let i3 = _.playerMenu;
        i3 && (_.playerMenu = { ...i3, sub: void 0 });
      }), K2 = { root: t3, scrim: r3 };
    } else K2.root.top.clear();
    let i2 = K2.root;
    i2.top.lay.w = f.touch ? 236 : 216;
    let a2 = Ve(i2, t2.name, true);
    ze = P(i2.top, i2), i2.layout(true), r2 && F(a2, 120, 0.94, 0, `Cubic.easeOut`);
  }
  function Ve(e3, t2, n2 = false) {
    let r2 = e3.top.add(new T(e3, { dir: `col`, align: `stretch`, pad: 5 }, `hud`, C.hud));
    r2.onTap(() => {
    }), r2.sound = false;
    let { main: i2, rest: a2 } = V(t2), o2 = e3.top.lay.w - 10, s2 = le(e3, 30, 40);
    n2 || r2.add(new D(e3, { pad: [4, 8, 2, 8] })).add(new E(e3, { shrink: 1 }, { px: e3.fs(`xs`), weight: 700, color: O.sub }, t2));
    let c2 = n2 ? a2 : [...i2, ...a2], l2 = () => r2.add(n2 ? new M(e3, { h: 9, pad: [0, 8] }, (e4, t3, n3, r3) => {
      e4.fillStyle = `rgba(154,172,207,0.6)`;
      for (let i3 = 8 * t3; i3 < n3 - 8 * t3; i3 += 6 * t3) e4.fillRect(i3, r3 / 2, 3 * t3, Math.max(1, t3));
    }) : new D(e3, { h: 4 }));
    return c2.forEach((t3, n3) => {
      t3.danger && !c2[n3 - 1]?.danger && l2(), r2.add(new we(e3, { icon: t3.icon, label: H(t3), sub: t3.why ?? t3.note, disabled: !!t3.why, danger: t3.danger, w: o2, minH: s2 }, () => z(t3)));
    }), t2 !== p.name && ((!n2 || !c2.at(-1)?.danger) && l2(), r2.add(new we(e3, { icon: `flag-objective`, label: d(`ui.pmenu.report`), danger: true, w: o2, minH: s2 }, () => {
      let e4 = _.playerMenu;
      e4 && (_.playerMenu = { name: e4.name, x: e4.x, y: e4.y, report: true });
    }))), r2;
  }
  function He(e3) {
    if (e3 === p.name) return s(p, m());
    let t2 = B(e3), n2 = t2?.vc;
    if (!n2) for (let t3 = v.lines.length - 1; t3 >= 0; t3--) {
      let r2 = v.lines[t3].from === e3 ? v.lines[t3].who : void 0;
      if (r2) {
        n2 = r2.vc;
        break;
      }
    }
    return n2 ? { v: n2[0], k: n2[1] } : o(t2?.title);
  }
  function J(e3) {
    let t2 = B(e3);
    if (t2) return x(t2);
    if (e3 === p.name) return b();
    let n2 = W(e3);
    return n2 ? x(n2) : null;
  }
  function Ue(t2, i2, a2, o2, s2) {
    let c2 = B(a2), l2 = W(a2)?.sect, d2 = i2.add(new D(t2, { w: o2.sw, h: o2.h }));
    d2.add(new Se(t2, { abs: { x: 0, y: 0 }, w: o2.sw, h: o2.h }, u(c2?.bg, l2), l2 ? n[l2]?.colors.accent : void 0));
    let f2 = c2?.title && r[c2.title] ? c2.title : ``, p2 = J(a2);
    if (p2) {
      let n2 = f2 ? { ...p2, title: f2 } : p2, r2 = o2.h - 14 - (f2 ? Me : 10), i3 = Math.min(r2 / 1.18, o2.sw * 0.98 / 0.95);
      (n2.back || n2.ml) && (i3 *= 0.86), i3 = Math.round(i3);
      let a3 = d2.add(new L(t2, { abs: { x: (o2.sw - i3 * 0.95) / 2, y: o2.h - 14 - i3 * 1.12 } }, n2, i3, 0, void 0, {}));
      s2 && !y() && (a3.c.setAlpha(0), a3.ready.then(() => {
        a3.c.active && e2.tweens.add({ targets: a3.c, alpha: 1, duration: 220 }), a3.breathe(240);
      }));
    }
  }
  function We(e3, t2) {
    return new M(e3, t2 === `h` ? { h: 2 } : { w: 2, shrink: 0 }, (e4, n2, r2, i2) => {
      e4.fillStyle = `rgba(120,140,180,0.55)`;
      let a2 = t2 === `h` ? r2 : i2, o2 = 5 * n2;
      for (let r3 = 0; r3 < a2; r3 += o2) t2 === `h` ? e4.fillRect(r3, 0, 2 * n2, 1.5 * n2) : e4.fillRect(0, r3, 1.5 * n2, 2 * n2);
    });
  }
  function Ge(e3, t2, r2, a2, o2) {
    let s2 = B(r2), u2 = W(r2), m2 = r2 === p.name, g2 = De(r2), v2 = Ee(r2), y2 = u2 && u2.sect in n ? n[u2.sect] : null, b2 = f.touch && (f.short || f.narrow), x2 = f.short, S3 = t2.add(new D(e3, { dir: `row`, align: `center`, gap: 8 })), C2 = null;
    if (v2) {
      let t3 = Ne[v2];
      C2 = new T(e3, { dir: `row`, align: `center`, gap: 5, pad: b2 ? [3, 10, 3, 6] : [5, 14, 5, 8] }, `pm-rel2-${v2}`, { r: oe.pill, fill: t3.fill }), C2.add(new se(e3, b2 ? 20 : 26, t3.icon)), C2.add(new E(e3, {}, { px: e3.fs(x2 ? `lg` : `md`), weight: 800, color: t3.ink }, d(`ui.pmenu.rel.${v2}`))), C2.measure();
    }
    S3.add(new j(e3, { shrink: 1 }, { px: e3.fs(x2 ? `x3` : `xl`), weight: 900, color: ae(y2?.colors.accent ?? w.gold500, 62, w.navy900) }, 1.15, 1, r2)).setWrap(a2 - (C2 ? C2.mw + 8 : 0) - 44), C2 && S3.add(C2);
    let k2 = He(r2);
    if (k2) {
      let n2 = t2.add(new D(e3, { dir: `row`, align: `center`, gap: 6 }));
      n2.add(ve(e3, {}, k2.k, k2.v, b2 ? 18 : 22)), n2.add(new E(e3, { shrink: 1 }, { px: e3.fs(`sm`), weight: 800, color: ie(i[k2.v].color, 70, w.navy900) }, `${_e(k2.k)} · ${ee(k2.v)}`));
    }
    let A2 = t2.add(new D(e3, { dir: `row`, align: `center`, gap: 10 }));
    g2 && A2.add(ye(e3, { dir: `row`, pad: b2 ? [2, 10] : [4, 16] }, `ribbon`)).add(new xe(e3, {}, `x2`)).set(g2, !m2 && p.power ? g2 - p.power : void 0, true);
    let M2 = !m2 && h.near.some((e4) => e4.name === r2), N2 = M2 || s2?.online;
    if (!m2 && (M2 || s2)) {
      let t3 = A2.add(new D(e3, { dir: `row`, align: `center`, gap: 5, shrink: 1 }));
      t3.add(new me(e3, {}, N2 ? `success` : `faint`)), t3.add(new E(e3, { shrink: 1 }, { px: e3.fs(`md`), weight: 700, color: N2 ? w.jade700 : w.ink500 }, d(M2 ? `ui.pmenu.near` : N2 ? `ui.pmenu.online` : `ui.pmenu.offline`)));
    }
    if (!u2 && !m2) {
      if (U.lost) {
        let n2 = t2.add(new D(e3, { dir: `row`, align: `center`, gap: 8 })), r3 = new I(e3, { shrink: 0 }, { size: f.row, variant: `line`, icon: `cycle`, text: d(`ui.kit.retry`) }, () => {
          let e4 = _.playerMenu;
          e4 && Je(e4);
        });
        r3.measure(), n2.add(new j(e3, { shrink: 1 }, { px: e3.fs(`sm`), weight: 500, color: O.body }, 1.4, 3, d(`ui.pmenu.noInfo`))).setWrap(a2 - r3.mw - 8), n2.add(r3);
      } else t2.add(new ue(e3, {}, { rows: 3, flush: true }));
    }
    if (u2) {
      let n2 = t2.add(new D(e3, { dir: `col`, gap: b2 ? 4 : 7, pad: [b2 ? 0 : 2, 0, 0, 0] })), r3 = x2 ? 24 : b2 ? 20 : 24, i2 = e3.fs(x2 ? `lg` : `md`);
      n2.add(new be(e3, {}, { realm: u2.realm, layer: u2.layer, size: `md`, px: i2, mark: r3 }));
      let a3 = n2.add(new D(e3, { dir: `row`, align: `center`, gap: 6 })), o3 = `sect/crest-${u2.sect}`;
      l(o3) && a3.add(new re(e3, { w: r3, h: r3 })).src(o3, c(o3)), a3.add(new E(e3, { shrink: 1 }, { px: i2, weight: 700, color: O.title }, y2 ? ne.sect(u2.sect) : ``)), y2 && a3.add(new fe(e3, {}, y2.faction, b2 ? 14 : 16));
      let f2 = n2.add(new D(e3, { dir: `row`, align: `center`, gap: 6 }));
      if (u2.guild ? (f2.add(new Ce(e3, {}, { emblem: s2?.guildEmblem, size: r3 })), f2.add(new E(e3, { shrink: 1 }, { px: i2, weight: 700, color: O.title }, u2.guild))) : f2.add(new E(e3, {}, { px: i2, weight: 500, color: O.off }, d(`ui.pmenu.noGuild`))), s2?.partner && v2 !== `partner`) {
        let t3 = n2.add(new D(e3, { dir: `row`, align: `center`, gap: 6 }));
        t3.add(new se(e3, r3, `hearts`)), t3.add(new E(e3, { shrink: 1 }, { px: i2, weight: 700, color: w.rose700 }, d(`ui.pmenu.partner`, { name: s2.partner.name })));
      }
    }
    if (t2.add(new D(e3, { grow: 1 })), s2) {
      t2.add(We(e3, `h`));
      let n2 = t2.add(new D(e3, { dir: `row`, gap: 6, align: `stretch`, pad: [0, 0, 6, 0] }));
      [[`crowned-skull`, d(`ui.rank.bosses`), s2.bosses], [`castle`, d(`ui.pmenu.featTower`), s2.tower?.solo ?? 0], [`crossed-swords`, d(`ui.rank.pvp`), s2.pvp ?? 0], [`khung-lenh`, d(`ui.rank.cos`), s2.cos ?? 0]].forEach(([t3, r3, i2], a3) => {
        a3 && n2.add(We(e3, `v`)), n2.add(new pe(e3, { grow: 1, basis0: true }, { icon: t3, label: r3, value: te(i2), on: i2 > 0, size: b2 ? `sm` : `md`, stack: true }));
      });
    }
    let { view: P2, main: le2 } = V(r2), F2 = (o2 ?? t2).add(new D(e3, { dir: `row`, align: `stretch`, gap: b2 ? 6 : 10 })), de2 = F2.add(new I(e3, x2 ? { shrink: 0, h: 52 } : { grow: 1.6, basis0: true }, { variant: `gold`, size: f.touch && !f.narrow ? f.ctl : `lg`, icon: P2.icon, text: d(`ui.pmenu.view`), ...x2 ? { iconSize: 24, dims: { h: 52, pad: [0, 14] }, px: e3.fs(`x2`) } : {} }, () => z(P2))), L2 = x2 ? 52 : de2.lay.h ?? 42, R2 = (t3, n2, r3, i2 = {}) => F2.add(new Te(e3, { grow: +!i2.w, basis0: !i2.w, w: i2.w, h: L2 }, { icon: t3, label: n2, iconSize: x2 ? 24 : Math.round(L2 * 0.42), danger: i2.danger, look: `line` }, r3));
    for (let e4 of le2) R2(e4.icon, H(e4), () => z(e4), { danger: e4.danger });
    if (!m2) {
      let e4 = R2(``, `⋯`, () => {
        let t3 = _.playerMenu;
        t3 && (_.playerMenu = { ...t3, sub: ce(e4) });
      }, { w: x2 ? 44 : L2 });
    }
  }
  function Ke(e3, t2, n2, r2) {
    t2.add(new j(e3, {}, { px: e3.fs(`lg`), weight: 800, color: w.rose700 }, 1.2, 1, d(`ui.report.title`, { name: n2 }))).setWrap(r2 - 40), t2.add(new E(e3, {}, { px: e3.fs(`xs`), weight: 500, color: O.sub }, d(`ui.report.reason`))), Pe(e3, t2.add(new D(e3, { dir: `col`, gap: 4 })), a.map((t3) => new de(e3, {}, { text: d(`ui.report.reason.${t3}`), size: f.ctl, on: U.reason === t3 }, () => {
      U.reason = t3;
    })), r2, 4), t2.add(new R(e3, {}, { size: `sm`, maxlength: 200, placeholder: d(`ui.report.note`), value: U.note, onInput: (e4) => {
      U.note = e4;
    } })), t2.add(new D(e3, { grow: 1 }));
    let i2 = t2.add(new D(e3, { dir: `row`, gap: 6 }));
    i2.add(new I(e3, { grow: 1, basis0: true }, { variant: `danger`, size: f.ctl, icon: `flag-objective`, text: d(`ui.report.send`) }, Oe)), i2.add(new I(e3, { grow: 1, basis0: true }, { variant: `line`, size: f.ctl, text: d(`ui.report.cancel`) }, () => {
      U.reporting = false;
    }));
  }
  function qe(e3, t2, n2, r2) {
    let i2 = f.touch && (f.short || f.narrow), a2 = n2.top > 0, o2 = i2 ? [a2 ? 2 : 12, 12, 10, n2.sw ? 4 : 12] : [20, 20, 16, n2.sw ? 8 : 20], s2 = n2.w - n2.sw - o2[1] - o2[3], c2 = new D(e3, { dir: `col`, align: `stretch`, gap: i2 ? 6 : 10, grow: 1, shrink: 1, pad: [...o2] }), l2 = (!f.touch || f.short) && n2.sw && !a2 && !U.reporting ? new D(e3, { dir: `col`, align: `stretch`, pad: f.short ? [2, 16, 16, 16] : [4, 24, 22, 24] }) : void 0;
    U.reporting ? Ke(e3, c2, t2, s2) : Ge(e3, c2, t2, s2, l2);
    let u2 = n2.h;
    !a2 && n2.sw && (c2.measure(), u2 = Math.round(Math.max(n2.h - 60, Math.min(n2.h, c2.mh))));
    let d2 = e3.top.add(new T(e3, a2 || l2 ? { dir: `col`, align: `stretch` } : { dir: `row`, align: `stretch`, h: n2.sw ? u2 : void 0 }, i2 ? `pm-card4` : `pm-card5`, ge(oe.lg + 4, i2 ? 4 : 5))), p2 = l2 ? d2.add(new D(e3, { dir: `row`, align: `stretch`, h: u2 })) : d2;
    return d2.onTap(() => {
    }), d2.sound = false, a2 ? Ue(e3, d2, t2, { h: n2.top, sw: n2.w }, r2) : n2.sw && Ue(e3, p2, t2, { h: u2, sw: n2.sw }, r2), p2.add(c2), l2 && d2.add(l2), d2.add(new D(e3, { abs: { r: i2 ? 8 : 10, y: i2 ? 8 : 10 } })).add(new I(e3, {}, { variant: `soft`, size: f.touch ? f.ctl : `xs`, round: true }, () => {
      _.playerMenu = null;
    })).add(N(e3)), d2;
  }
  let Y = null, X = ``, Z = ``, Q = ``, $;
  function Je(e3) {
    U.lost = false, he(e3.name), clearTimeout($), $ = setTimeout(() => {
      _.playerMenu === e3 && !B(e3.name) && (U.lost = true);
    }, 4e3);
  }
  let Ye = k(() => {
    let e3 = _.playerMenu;
    if (!e3) {
      Y = null, X = ``, Z = ``, Q = ``, clearTimeout($), t(q);
      return;
    }
    let n2 = e3 === Y ? X : `${e3.name}|${e3.x}|${e3.y}|${!!e3.list}|${!!e3.report}`;
    n2 !== X && (Y = e3, X = n2, Z = ``, Q = `\0`, clearTimeout($), t(() => {
      ke(), e3.report && (U.reporting = true), !(e3.name === p.name || B(e3.name)) && Je(e3);
    }));
    let r2 = V(e3.name), i2 = B(e3.name), a2 = JSON.stringify([e3.name, f.touch, f.short, W(e3.name), De(e3.name), Ee(e3.name), h.near.some((t2) => t2.name === e3.name), i2 && [i2.outfit, i2.bg, i2.back, i2.spirit, i2.ml?.worn?.q, i2.title, i2.online, i2.guildEmblem, i2.partner?.name], U.reporting, U.lost, U.reporting && U.reason, (e3.list ? [r2.view, ...r2.main, ...r2.rest] : [r2.view, ...r2.main]).map((e4) => [H(e4), e4.icon, e4.why, e4.note, e4.danger])]);
    Y = e3;
    let o2 = e3.sub ? JSON.stringify([e3.name, e3.sub, [...r2.main, ...r2.rest].map((e4) => [H(e4), e4.why, e4.danger])]) : ``;
    a2 !== Z && (Z = a2, Q = `\0`, t(() => Re(e3))), o2 !== Q && (Q = o2, t(() => Be(e3)));
  });
  return { root: S2, destroy: () => {
    Ye(), clearTimeout($), q(), S2.destroy();
  } };
}
var K = { id: `playerMenu`, layer: `top`, make: G };
export { K as block };
