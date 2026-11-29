// Thiên Kiếp Lục — src/game/windows/ChatSheet.js
import { r as e } from "../core/rolldownRuntime.js";
import { Qs as t, am as n } from "../data/maps.js";
import { S as r } from "../data/traits.js";
import { g as i } from "../core/types.js";
import { n as a } from "../data/artIndex.js";
import { s as o } from "../core/settings.js";
import { _ as s, v as c, y as l } from "../core/i18nTranslator.js";
import { r as u } from "../core/gameSessionStore.js";
import { c as d } from "../core/responsiveUiScaler.js";
import { X as ee } from "../hud/BossDamageRankingHud.js";
import { t as te } from "../data/vietnameseDisplayNames.js";
import "../data/shared.js";
import { J as f, U as p, o as ne, z as re } from "../network/net.js";
import { u as ie } from "../core/assets.js";
import { t as m } from "../engine/phaser.js";
import { $ as h, Q as g, X as _, a as ae, dt as v, i as y, n as b, nt as oe, ot as se, r as x, rt as S, tt as C, z as ce } from "../ui/canvasFlexLayoutNode.js";
import { I as w, M as le, _ as T, i as E, j as ue } from "../ui/layout.js";
import { D as de, S as D, _ as fe, c as O, m as pe } from "../ui/pop.js";
import { a as k, n as me } from "../ui/scroll.js";
import { h as A } from "../ui/portrait.js";
import { F as he, M as j, O as ge, T as _e, b as ve, g as ye, t as M } from "../ui/canvasButtonsAndInputs.js";
import { E as be, J as xe, x as Se, y as Ce } from "../ui/window.js";
import { J as we, Si as N, gi as Te, xi as Ee } from "../data/itemsAndEquipmentCatalog.js";
import { a as De } from "../data/money.js";
import { n as P, o as Oe, t as F } from "../hud/SkillShortcutBarHud.js";
import { S as ke, _ as Ae, a as je, b as Me, c as Ne, f as Pe, g as Fe, h as Ie, i as Le, l as Re, m as ze, n as Be, o as Ve, p as He, r as I, s as Ue, t as We, v as Ge, x as Ke, y as qe } from "../hud/compose.js";
import { t as Je } from "../core/log.js";
import { b as Ye } from "../data/companion.js";
import { i as Xe } from "../core/nav.js";
var L = e(m(), 1), Ze = 56, R = null;
function chatControlBox(root, square = false) {
  if (!c.touch) return {};
  let size = 44 * ce() / root.k;
  return { h: size, minH: size, minW: size, shrink: 0, ...square ? { w: size } : {} };
}
function Qe(e2, t2, n2) {
  R ??= document.createElement(`canvas`).getContext(`2d`), R.font = `600 ${t2}px ${h}`;
  let r2 = e2.split(` · `);
  for (; r2.length > 1 && R.measureText(r2.join(` · `)).width > n2; ) r2.pop();
  return r2.join(` · `);
}
var $e = class extends y {
  lb;
  car;
  col = ``;
  constructor(e2) {
    super(e2, { dir: `row`, align: `center`, gap: 6, pad: [0, 10, 0, 11], minH: j(e2, 30, 36), ...chatControlBox(e2), maxW: 128, shrink: 0 }, `chat-chan`, _(S.md)), this.lb = this.add(new b(e2, { shrink: 1 }, { px: e2.fs(`sm`), weight: 800, color: g.ink900 })), this.car = this.add(new D(e2, { w: 8, h: 5 }, () => {
    }));
  }
  set(e2, t2) {
    let n2 = g.ink900;
    this.lb.text = t2, n2 !== this.col && (this.col = n2, this.lb.style({ color: n2 }), this.car.update(n2, (e3, t3, r2, i2) => {
      e3.fillStyle = n2, e3.beginPath(), e3.moveTo(0, 0), e3.lineTo(r2 / 2, i2), e3.lineTo(r2, 0), e3.closePath(), e3.fill();
    }));
  }
}, et = class extends y {
  sec;
  hint;
  fill;
  track;
  wave;
  constructor(e2) {
    super(e2, { dir: `row`, align: `center`, gap: 8, pad: [0, 10], minH: j(e2, 30, 36), ...chatControlBox(e2), grow: 1, shrink: 1 }, `chat-rec2`, { r: S.md, fill: `#ffffff`, drop: [[1, 3, v(0.18)]] }), this.add(new D(e2, { w: 12, h: 12 }, (e3, t2) => {
      e3.fillStyle = `rgba(224,64,64,0.25)`, e3.beginPath(), e3.arc(6 * t2, 6 * t2, 6 * t2, 0, Math.PI * 2), e3.fill(), e3.fillStyle = g.rose500, e3.beginPath(), e3.arc(6 * t2, 6 * t2, 4 * t2, 0, Math.PI * 2), e3.fill();
    })), this.sec = this.add(new b(e2, {}, { px: e2.fs(`sm`), weight: 900, color: C.title })), this.wave = this.add(new D(e2, { w: 54, h: 16, shrink: 0 }, () => {
    })), this.hint = this.add(new b(e2, { grow: 1, shrink: 1 }, { px: e2.fs(`xs`), weight: 700, color: C.sub })), this.track = this.add(new y(e2, { abs: { x: 6, b: 2 }, h: 3 }, `chat-rec-t`, { r: S.pill, fill: v(0.12) })), this.fill = this.add(new y(e2, { abs: { x: 6, b: 2 }, h: 3 }, `chat-rec-f`, { r: S.pill, fill: `#5fa8f0` }));
  }
  set(e2, t2, n2) {
    this.sec.text = `${Math.floor(e2 / 1e3)}/${i / 1e3}″`, this.hint.text = t2, this.sec.style({ color: n2 ? g.rose600 : g.navy900 }), this.hint.style({ color: n2 ? g.rose600 : g.ink500 });
    let r2 = Math.floor(e2 / 120);
    this.wave.update(String(r2), (e3, t3, i2, a2) => {
      e3.fillStyle = n2 ? g.ink500 : `#e86a5c`;
      for (let n3 = 0; n3 < 10; n3++) {
        let o2 = a2 * (0.3 + 0.7 * Math.abs(Math.sin((r2 + n3 * 1.7) * 0.9)));
        e3.beginPath(), e3.roundRect(i2 / 10 * n3, (a2 - o2) / 2, 2.5 * t3, o2, 1.2 * t3), e3.fill();
      }
    }), this.fill.lay.w = Math.max(3, (this.w - 12) * (e2 / i)), this.root.dirty();
  }
  arrange(e2, t2, n2, r2) {
    this.track.lay.w = n2 - 12, this.track.measure(), super.arrange(e2, t2, n2, r2);
  }
}, tt = class extends A {
  pos = { x: 0, y: 0, bottom: 0 };
  log;
  measure() {
    this.fit(), super.measure();
  }
  fit() {
    let e2 = T(), t2 = d(), n2 = this.scene.scale.width / this.k, r2 = this.scene.scale.height / this.k, i2 = (Math.max(0, l.h - l.vv) + N()) / t2, o2 = this.lay;
    if (c.short || c.narrow) {
      let pixel = ce() / this.k, viewportTop = typeof visualViewport === `undefined` ? 0 : visualViewport?.offsetTop ?? 0;
      let top = Math.max(e2.edgeTop, (viewportTop + 6) * pixel), right = e2.edgeR ?? e2.edge;
      let keyboard = Math.max(0, r2 - (viewportTop + l.vv) * pixel) + N() * pixel;
      let bottom = Math.max(c.short || f.focus ? e2.dockBottom : e2.dockBottom + 14 + E + 6, keyboard + 4 * pixel);
      let available = Math.max(0, r2 - bottom - top), width = Math.max(1, n2 - e2.edge - right);
      o2.w = Math.min(c.short ? e2.chatW + 40 : 560, width), o2.pad = c.short ? [7, 9, 7, 9] : [5, 9, 7, 9];
      let chrome = o2.pad[0] + o2.pad[2], count = this.log?.shown ? 1 : 0;
      for (let child of this.kids) {
        if (child === this.log || !child.shown || child.lay.abs) continue;
        child.measure(), chrome += child.mh, count++;
      }
      chrome += Math.max(0, count - 1) * (o2.gap ?? 0);
      let preferred = c.short ? r2 * (f.tall ? 0.8 : 0.55) : Math.min(r2 * 0.42, 300);
      o2.h = Math.min(available, Math.max(preferred, chrome + 60 * pixel));
      this.pos = { x: e2.edge + (c.short ? (width - o2.w) / 2 : 0), y: Math.max(top, r2 - bottom - o2.h), bottom };
    } else {
      let r3 = c.dev === `tablet`;
      o2.w = r3 ? Math.min(420, n2 - e2.edge * 2) : e2.chatW, delete o2.h, o2.pad = [5, 9, 9, 9], this.pos = { x: e2.edge, y: 0, bottom: Math.max(r3 && ue() ? e2.stickBottom + 154 : e2.chatBottom, i2 + 4) };
      let a3 = l.max / t2;
      this.log.lay.h = r3 ? Math.min(280, a3 * 0.26) : f.tall ? Math.min(340, a3 * 0.5) : 220;
    }
  }
};
function z(e2) {
  let i2 = c.narrow, d2 = c.touch, m2 = new le(e2, { depth: Ze, place: (e3, t2, n2, r2) => {
    let i3 = h2.pos;
    return [i3.x, c.narrow ? i3.y : t2 - i3.bottom - r2];
  } }), h2 = m2.top.add(new tt(m2, { dir: `col`, align: `stretch`, gap: 4 }, `rankPaper`, false));
  h2.add(new ae(m2, { abs: { r: 3, b: 3 }, w: 32, h: 20 })).src(`ui:chat-paper-cloud`, a(`ui/paper-cloud`)).c.setAlpha(0.15), h2.c.setInteractive(new L.Geom.Rectangle(0, 0, 1, 1), L.Geom.Rectangle.Contains), me.set(m2.holder, () => m2.dirty());
  let _2 = e2.add.zone(0, 0, 1, 1).setOrigin(0, 0).setDepth(0);
  _2.on(`pointerdown`, (e3, t2, n2, r2) => {
    r2.stopPropagation(), F.open = false;
  });
  let v2 = false, touchGap = d2 ? 6 * ce() / m2.k : 4, T2 = h2.add(new x(m2, { dir: `row`, align: `center`, gap: touchGap })), E2 = T2.add(new x(m2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1, pad: [0, d2 ? 14 : 0, 0, 0] })).add(new ye(m2, {}, { items: [], value: f.tab, variant: `chip`, size: `sm` }, (e3) => {
    f.tab = e3, Pe(e3);
  })), A2 = E2.kids[0], j2 = () => {
    A2.content.lay.gap = d2 ? touchGap : 2.5;
    for (let e3 of A2.content.kids) {
      e3.fitMau?.(3, 3, 2.5, 16), e3.tx?.style({ ls: -0.05 * e3.tx.fontPx / m2.k });
      d2 && Object.assign(e3.lay, { minW: 44 * ce() / m2.k, minH: 44 * ce() / m2.k });
    }
  }, N2 = T2.add(new M(m2, chatControlBox(m2, true), { size: `xs`, round: true, variant: `soft`, text: `›`, tip: s(`ui.chat.moreTabs`) }, () => A2.scrollTo(A2.pos >= A2.max - 2 ? 0 : Math.min(A2.max, A2.pos + A2.w * 0.8))));
  N2.shown = false;
  let R2 = i2 ? null : T2.add(new M(m2, chatControlBox(m2, true), { size: `xs`, round: true, variant: `soft`, text: `▲`, tip: s(`ui.chat.expand`) }, () => {
    f.tall = !f.tall;
  }));
  T2.add(new M(m2, chatControlBox(m2, true), { size: `xs`, round: true, variant: `soft`, tip: s(`ui.win.close`) }, () => {
    F.open = false;
  })).add(new D(m2, { w: d2 ? 14 * ce() / m2.k : 9, h: d2 ? 14 * ce() / m2.k : 9 }, (e3, t2, n2, r2) => {
    e3.strokeStyle = oe, e3.lineWidth = 2 * t2, e3.lineCap = `round`, e3.beginPath(), e3.moveTo(t2, t2), e3.lineTo(n2 - t2, r2 - t2), e3.moveTo(n2 - t2, t2), e3.lineTo(t2, r2 - t2), e3.stroke();
  }));
  let z2 = h2.add(new ye(m2, {}, { items: [], value: f.sys, variant: `chip`, size: `sm` }, (e3) => {
    f.sys = e3;
  }));
  z2.shown = false;
  let B2 = h2.log = h2.add(new Je(m2, i2 ? { grow: 1, shrink: 1 } : { h: 172 }, () => m2.layout(true)));
  h2.fit();
  let nt = () => {
    h2.fit();
    let e3 = h2.lay.pad;
    return h2.lay.w - e3[1] - e3[3];
  }, V = h2.add(new x(m2, { dir: `row`, align: `center`, gap: 6 })), rt = V.add(new $e(m2)), H = V.add(new x(m2, { dir: `col`, align: `stretch`, grow: 1, shrink: 1 })), U = H.add(new Ee(m2, {}, { size: `sm`, ...d2 ? { h: 44 * ce() / m2.k } : {}, maxlength: 140, placeholder: ze(), onInput: (e3) => {
    I.text = e3;
  }, onEnter: () => lt(), barOk: s(`ui.chat.send`) })), W = H.add(new et(m2));
  W.shown = false;
  let it = H.add(new y(m2, { abs: { r: 5, y: -8 }, pad: [0, 4] }, `chat-cnt`, { r: S.sm, fill: `#ffffff` })), at = it.add(new b(m2, {}, { px: m2.fs(`xs`), weight: 700, color: g.ink700 }));
  it.shown = false;
  let separateTools = d2 && h2.lay.w * m2.k / ce() < 480, G = (separateTools ? h2 : H).add(new x(m2, { ...separateTools ? { h: 44 * ce() / m2.k, justify: `end` } : { abs: { r: 4, y: 0 }, h: U.lay.h }, dir: `row`, align: `center`, gap: d2 ? touchGap : 0 })), K = new We(), q = G.add(new M(m2, chatControlBox(m2, true), { size: `xs`, variant: `ghost`, icon: `microphone` }));
  q.onTap(() => {
  }, () => {
    p.rec || fe(e2, k(q), s(`ui.chat.voice.mic`), s(`ui.chat.voice.hold`));
  }), G.add(new M(m2, chatControlBox(m2, true), { size: `xs`, variant: `ghost`, icon: `flag-objective`, tip: s(`ui.chat.pinTip`) }, He));
  let J = G.add(new M(m2, chatControlBox(m2, true), { size: `xs`, variant: `ghost`, icon: `gong`, tip: s(`ui.chat.horn`) }, () => {
    Ve() && pt();
  })), Y = G.add(new M(m2, chatControlBox(m2, true), { size: `xs`, variant: `ghost`, icon: `red-envelope`, tip: s(`ui.chat.hbSend`) }, () => ot()));
  function ot() {
    let r2 = (u.inventory ?? []).filter((e3) => n[e3.id]);
    if (!r2.length) {
      let n2 = `hongBao100`, r3 = (t2) => Ye(t2, n2, we(n2, () => be(e2, Y, n2))), i3 = r3(m2);
      if (!i3) {
        be(e2, Y, n2);
        return;
      }
      i3.destroy(), ge(e2, k(Y), (i4, a2, o2) => {
        i4.lay.gap = 10;
        let l2 = i4.add(new x(o2, { dir: `row`, align: `center`, gap: 12, pad: [0, 26, 0, 0] })), u2 = c.short, d3 = u2 ? 48 : c.narrow ? 40 : 48;
        l2.add(new xe(o2, {}, { size: d3, icon: t[n2]?.icon ?? `red-envelope` })), l2.add(new Te(o2, { shrink: 1 }, { px: o2.fs(u2 ? `lg` : `xl`), weight: 800, color: C.title }, s(`ui.chat.hbSend`), 1.25)).wrapTo(_e(e2, 320) - 28 - 26 - (u2 ? 64 : 48) - 12), i4.add(r3(o2));
      }, { width: 320, place: `side` });
      return;
    }
    Xe(e2, k(Y), r2.map((e3) => ({ icon: `red-envelope`, label: `${te.item(e3.id)} ×${e3.qty}`, onTap: () => ne(`useItem`, { uid: e3.uid }) })), 200);
  }
  let st = d2 ? Math.max(ve(m2, `sm`), 44 * ce() / m2.k) : ve(m2, `sm`), ct = V.add(new M(m2, { w: st, h: st, shrink: 0 }, { size: `sm`, variant: `gold`, round: true, icon: `plain-arrow`, arrow: `right`, tip: s(`ui.chat.send`) }, () => lt()));
  function lt() {
    Z && pe() === Z && O(), qe() && U.blur();
  }
  let ut = (e3) => [e3.x / ie, e3.y / ie], dt = (e3) => {
    e3.isDown && K.move(...ut(e3));
  }, ft = () => {
    e2.input.off(L.Input.Events.POINTER_MOVE, dt), e2.input.off(L.Input.Events.POINTER_UP, X), e2.input.off(L.Input.Events.POINTER_UP_OUTSIDE, X);
  }, X = () => {
    ft(), K.release();
  };
  q.c.on(L.Input.Events.GAMEOBJECT_POINTER_DOWN, (t2) => {
    K.down(...ut(t2)), ft(), e2.input.on(L.Input.Events.POINTER_MOVE, dt), e2.input.on(L.Input.Events.POINTER_UP, X), e2.input.on(L.Input.Events.POINTER_UP_OUTSIDE, X);
  }), rt.onTap(() => Xe(e2, k(rt), Ae().map(([e3, t2]) => ({ icon: Oe[e3], label: t2, checked: f.channel === e3 && !f.groupChanged(), onTap: () => {
    f.selectChannel(e3), U.focus();
  } })), 170));
  let Z = null;
  function pt() {
    Z = ge(e2, k(J), (t2, n2, i3) => {
      let a2 = _e(e2, 300) - 28, o2 = Ue(), { col: l2 } = Se(t2, i3, a2, { item: { uid: `horn-cost`, id: r, qty: 1 }, noPin: true }, s(`ui.chat.horn`)), u2 = l2.add(new x(i3, { dir: `row`, align: `center`, gap: 3 }));
      u2.add(new b(i3, {}, { px: i3.fs(`sm`), weight: 700, color: se(o2, 1) }, De(o2))), u2.add(new b(i3, {}, { px: i3.fs(`sm`), weight: 500, color: C.sub }, `/ ${De(1)}`)), t2.add(new b(i3, {}, { px: i3.fs(`sm`), weight: 700, color: C.title, wrap: a2 }, Ne())), t2.add(new b(i3, {}, { px: i3.fs(`xs`), weight: 500, color: C.body, wrap: a2 }, s(`ui.chat.hornConfirm`)));
      let { acts: d3 } = Ce(n2, i3, void 0, O);
      d3.add(new M(i3, {}, { size: c.ctl, variant: `gold`, text: s(`ui.chat.hornSend`) }, () => {
        O(), je() && U.blur();
      }));
    }, { width: 300 });
  }
  let mt = ``, ht = false, gt = false, Q = false, $ = { open: false, tab: ``, sys: `` }, _t = ``, vt = ``;
  P.focus = () => {
    Q = true;
  }, P.pending && (P.pending = false, Q = true);
  let yt = [w(() => {
    let e3 = F.open;
    f.focus, l.vv, l.h, ue(), f.tall, R2 && (R2.shown = c.dev !== `tablet`, R2.set({ text: f.tall ? `▼` : `▲`, tip: s(f.tall ? `ui.chat.collapse` : `ui.chat.expand`) })), m2.shown = e3, V.shown = G.shown = !(f.focus && d2 && c.narrow), e3 && !ht && (B2.bottom(), gt = true), e3 ? B2.follow() : (U.blur(), Q = false, pe() && pe() === Z && O()), ht = e3, m2.dirty();
  }), w(() => {
    let e3 = Ke(), t2 = f.tab, n2 = e3.map((e4) => {
      let t3 = e4[2];
      return `${t3.count === void 0 ? `` : `n`}${t3.badge ? `b` : ``}`;
    }).join();
    n2 !== mt && (mt = n2, E2.items = []), E2.items = e3, E2.value = t2, j2();
    let r2 = !i2 && t2 === `system`;
    z2.shown = r2, r2 && (z2.items = Me(), z2.value = f.sys), m2.dirty();
  }), w(() => {
    if (!F.open) {
      $.open = false;
      return;
    }
    let e3 = Ge(), t2 = Le(), n2 = $.open && $.tab === f.tab && $.sys === f.sys;
    $ = { open: true, tab: f.tab, sys: f.sys }, B2.set(e3, nt() - 8, F.born, t2, n2);
  }), w(() => {
    p.playing, p.loading, ee.listAt, ee.list, B2.sync();
  }), w(() => {
    let e3 = f.channel, t2 = I.text, n2 = ke(), r2 = p.rec;
    rt.set(e3, Be()), U.barLabel = Be(), _t = ze(), U.value !== t2 && (U.value = t2), U.shown = !r2, W.shown = r2, it.shown = !r2 && t2.length >= 120, at.text = `${t2.length}/140`, at.style({ color: t2.length >= 140 ? g.rose600 : g.ink700 }), q.shown = o.voice && re(), q.set({ variant: r2 ? `soft` : `ghost`, selected: r2 }), J.shown = e3 === `world`, J.shown && J.set({ tip: Re() ? s(`ui.chat.hornVip`) : s(`ui.chat.hornTip`, { max: 60, n: Ue() }) }), Y.shown = e3 === `guild`, n2 ? ct.set({ icon: ``, text: String(n2), disabled: true, reason: s(`ui.chat.worldWait`, { n: n2 }) }) : ct.set({ icon: `plain-arrow`, text: ``, disabled: !t2.trim(), reason: s(`ui.chat.typeFirst`) }), m2.dirty();
  }), w(() => {
    p.rec && W.set(Fe(), Ie(K.cancel), K.cancel);
  })], bt = de(() => F.open), xt = (e3) => {
    e3.key === `Escape` && U.focused && !I.text.trim() && (F.open = false);
  };
  return addEventListener(`keydown`, xt, true), { root: m2, hideIn: [`story`, `decor`], tick: (t2) => {
    let n2 = m2.shown && m2.gate && m2.holder.alpha > 0.01 && c.narrow;
    if (n2 && (_2.width !== e2.scale.width || _2.height !== e2.scale.height) && _2.setSize(e2.scale.width, e2.scale.height), n2 !== v2 && (v2 = n2, n2 ? _2.setInteractive() : _2.disableInteractive()), !m2.shown) {
      f.focus && (f.focus = false);
      return;
    }
    B2.tick(t2), U.focused !== f.focus && (f.focus = U.focused), gt && (gt = false, he(h2, 0, i2 ? 40 : 12, i2 ? 220 : 180)), Q && (Q = false, U.focus());
    let r2 = A2.max > (N2.shown ? N2.w + 4 : 0) + 1;
    N2.shown !== r2 && (N2.shown = r2, m2.dirty());
    let tools = G.kids.filter((child) => child.shown), a2 = separateTools ? U.padEnd : tools.reduce((sum, child) => sum + child.w, 0) + Math.max(0, tools.length - 1) * (G.lay.gap ?? 0) + 6;
    U.padRight = a2, W.lay.pad[1] = a2;
    let o2 = `${_t}|${U.w}|${a2}`;
    U.w && o2 !== vt && (vt = o2, U.placeholder = Qe(_t, m2.fs(`sm`), (U.w - 14 - a2) * m2.k));
  }, destroy: () => {
    for (let e3 of yt) e3();
    bt(), P.focus && (P.focus = null), removeEventListener(`keydown`, xt, true), ft(), me.delete(m2.holder), _2.destroy(), m2.destroy();
  } };
}
var B = { id: `chatSheet`, make: z };
export { B as block };
