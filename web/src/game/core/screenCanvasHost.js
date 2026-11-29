// Thiên Kiếp Lục — src/game/core/screenCanvasHost.js
const __vite__mapDeps = () => [];
import { r as e } from "./rolldownRuntime.js";
import { t } from "./preloadHelper.v3.js";
import { v as n } from "./i18nTranslator.js";
import { t as r } from "./gameSessionStore.js";
import { m as i } from "./responsiveUiScaler.js";
import { l as a, r as o } from "../engine/tex.js";
import { i as s, r as c } from "../screens/bootSplash.js";
import { n as l } from "./indexClient.js";
import { n as u } from "../engine/motion.js";
import { createScreenFrameRate } from "../engine/screenFrameRate.js";
import { u as d } from "./assets.js";
import { t as f } from "../engine/phaser.js";
import { w as p } from "../ui/canvasFlexLayoutNode.js";
import { I as m } from "../ui/layout.js";
import { c as h } from "../ui/pop.js";
import { t as g } from "../ui/fonts.js";
import { r as _, t as v } from "../ui/flag.js";
import { o as y } from "../ui/scroll.js";
var b = e(f(), 1), x = Object.assign({ "./crash.ts": () => t(() => import("../screens/crash.js"), []), "./create.ts": () => t(() => import("./create.js"), []), "./loading.ts": () => t(() => import("../screens/loading.js"), []), "./login.ts": () => t(() => import("./login.js"), []) }), S = `*`, C = new l(), w = null;
function T() {
  return w ??= Promise.all(Object.keys(x).sort().map((e2) => x[e2]().then((e3) => e3.screen ? [e3.screen] : [], (t2) => (console.error(`[hud] màn ${e2} không nạp được`, t2), [])))).then((e2) => {
    let t2 = e2.flat();
    for (let e3 of t2) C.add(e3.id);
    return C.add(S), t2;
  });
}
v && T();
var E = (e2) => _(e2) && (!C.has(S) || C.has(e2));
s(`code`);
var D = class extends b.Scene {
  def;
  stop = void 0;
  constructor(e2) {
    super({ key: `screen:${e2.id}` }), this.def = e2;
  }
  create() {
    this.cameras.main.setScroll(0, 0), y(this);
    let e2 = this.def.preload?.() ?? [];
    e2.length ? (this.cameras.main.setAlpha(0), Promise.race([Promise.all(e2.map((e3) => a(e3))), new Promise((e3) => setTimeout(e3, 3e3))]).then(() => {
      this.sys?.isActive() && (u() ? (this.cameras.main.setAlpha(1), c()) : this.tweens.add({ targets: this.cameras.main, alpha: 1, duration: 220, ease: `Cubic.easeOut`, onComplete: c }));
    })) : this.def.id !== `boot` && this.game.events.once(b.Core.Events.POST_RENDER, c), this.build();
    let t2 = () => {
      h();
      let e3 = this.stop;
      this.stop = void 0, typeof e3 == `function` && e3();
    };
    this.events.once(b.Scenes.Events.SHUTDOWN, t2), this.events.once(b.Scenes.Events.DESTROY, t2);
  }
  build() {
    typeof this.stop == `function` && this.stop(), h();
    for (let e2 of [...this.children.list]) e2.destroy();
    this.stop = this.def.make(this);
  }
  update(e2, t2) {
    y(this).tick(t2);
  }
};
function O(e2, t2) {
  let a2 = null, c2 = false, l2 = null, u2 = () => {
  }, f2 = 0, removeVisibility = () => {}, h2 = () => [Math.max(1, e2.clientWidth) * d, Math.max(1, e2.clientHeight) * d];
  return Promise.all([document.fonts.ready, g, T()]).then(([, , g2]) => {
    if (c2) return;
    s(`game`, 0.5);
    let [_2, v2] = h2(), y2 = a2 = new b.Game({ type: b.WEBGL, parent: e2, antialias: true, antialiasGL: false, transparent: true, scale: { mode: b.Scale.NONE, width: _2, height: v2, zoom: 1 / d }, render: { autoMobileTextures: false, maxTextures: 8 }, loader: { crossOrigin: `anonymous` }, scene: [], input: { mouse: { preventDefaultWheel: false } }, audio: { noAudio: true } });
    o(y2), y2.events.once(b.Core.Events.READY, () => s(`game`));
    let frameRate = createScreenFrameRate(), T2 = ``, O2 = ``, k = y2.loop.start.bind(y2.loop);
    let onVisibility = () => frameRate.reset(performance.now());
    document.addEventListener(`visibilitychange`, onVisibility);
    removeVisibility = () => document.removeEventListener(`visibilitychange`, onVisibility);
    y2.loop.start = (e3) => k(p(e3, () => T2 === `boot` ? 30 : frameRate.target, () => frameRate.frame())), f2 = window.setInterval(() => {
      frameRate.sample(performance.now(), !!T2 && T2 !== `boot`, document.visibilityState === `visible`);
    }, 500), u2 = m(() => {
      let e3 = t2 ?? (r.screen === `loading` || r.screen === `game` ? `boot` : r.screen), a3 = E(e3) ? e3 : ``, o2 = `${n.dev}|${n.narrow}|${n.short}|${i()}`;
      if (a3 === T2) {
        if (o2 !== O2 && a3) y2.scene.getScene(`screen:${a3}`)?.build(), frameRate.reset(performance.now());
        O2 = o2;
        return;
      }
      O2 = o2, T2 && y2.scene.remove(`screen:${T2}`), T2 = a3, frameRate.reset(performance.now());
      let s2 = g2.find((e4) => e4.id === a3);
      s2 && y2.scene.add(`screen:${a3}`, new D(s2), true);
    }), l2 = new ResizeObserver(() => {
      let [e3, t3] = h2();
      (e3 !== y2.scale.width || t3 !== y2.scale.height) && y2.scale.resize(e3, t3);
    }), l2.observe(e2);
  }), () => {
    c2 = true, u2(), clearInterval(f2), removeVisibility(), l2?.disconnect(), a2?.destroy(true), a2 = null;
  };
}
export { O as mountScreenGame };
