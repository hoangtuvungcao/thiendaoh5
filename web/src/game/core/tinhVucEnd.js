// Thiên Kiếp Lục — src/game/core/tinhVucEnd.js
import { u as e } from "./toastNoticeStore.js";
import { a as t, h as n, i as r, s as i, t as a, x as o, yt as s } from "../data/tinhVuc.js";
import { n as c, o as l } from "../data/artIndex.js";
import { _ as u, d } from "./i18nTranslator.js";
import { r as f, t as p } from "./gameSessionStore.js";
import { G as m, N as h, V as g, W as _, it as v } from "../hud/BossDamageRankingHud.js";
import "../data/shared.js";
import { n as y } from "./indexClient.js";
import "./assets.js";
var b = 864e5, x = n / b, S = (e2) => Math.round(e2 * 100), C = (e2) => l(e2) ? c(e2) : ``, w = new y();
function T() {
  let e2 = g.end;
  return e2 ? (g.seen = e2.id, w.add(e2.id), true) : false;
}
var E = () => w.clear(), D = () => p.screen === `loading` || p.screen === `game` && !p.worldReady && !p.quiet;
function O() {
  let t2 = g.end;
  return !t2 || h() || D() ? null : (g.seen !== t2.id && (t2.left ? (g.seen = t2.id, e(u(`ui.tv.end.leftToast`, { vuc: _(t2.vuc), result: u(`ui.tv.end.${t2.result}`) }), `info`)) : T()), w.has(t2.id) ? t2 : null);
}
var k = (e2) => C(`tv/crest-${e2}`) || C(`tv/crest-none`);
function A(e2, c2) {
  let l2 = e2.result === `win`, p2 = e2.result === `lose` ? e2.vucs.find((t2) => t2.v !== e2.vuc)?.v ?? e2.vuc : e2.vuc, h2 = e2.vucs.map((e3) => Math.round(e3.head)), g2 = new Set(h2).size < h2.length, y2 = e2.vucs.map((t2) => ({ v: t2.v, name: _(t2.v), tag: m(t2.v), n: t2.n, mine: t2.v === e2.vuc, head: d(g2 ? Math.round(t2.head * 10) / 10 : Math.round(t2.head)) })), w2 = e2.why === `points` ? u(`ui.tv.end.needPts`, { need: 30, have: e2.points }) : e2.why === `stay` ? u(`ui.tv.end.needStay`, { pct: S(s) }) : e2.why === `trial` ? u(`ui.tv.end.buffWait`, { vuc: _(e2.vuc), days: x, n: Math.max(1, Math.ceil(((f.tinhVuc?.at ?? c2) + n - c2) / b)) }) : e2.result === `draw` ? u(`ui.tv.end.drawNote`) : ``, T2 = e2.reward?.buff ?? 0;
  return { win: l2, winner: p2, rows: y2, note: w2, title: u(`ui.tv.end.${e2.result}`), seal: l2 ? u(`ui.siege.res.seal.capture`).split(`|`) : [], scene: C(`map/tinhVucChien`) || C(`art/tinh-do`), buff: T2 ? u(`ui.tv.end.buff`, { pct: S(t) }) : ``, buffSub: (e3) => T2 ? T2 <= e3 ? u(`ui.tv.end.buffOver`) : u(o(f) >= T2 ? `ui.tv.end.buffLeft` : `ui.tv.end.buffClaim`, { time: v((T2 - e3) / 1e3) }) : ``, rules: [u(`ui.tv.end.rule.head`, { exp: d(i) }), u(`ui.tv.end.rule.elig`, { pts: 30, pct: S(s) }), u(`ui.tv.end.rule.tuVi`), u(`ui.tv.end.rule.huy`, { w: a.win, d: a.draw, l: a.lose, k: 30, cap: 10 }), u(`ui.tv.end.rule.buff`, { pct: S(t), h: r / 36e5, d: x + 1 })] };
}
export { k as a, A as i, T as n, O as r, E as t };
