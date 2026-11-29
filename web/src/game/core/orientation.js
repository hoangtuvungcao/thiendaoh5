// Thiên Kiếp Lục — mobile play display and settings controls.
import { t as Capacitor } from "./dist.js";
import { o as saveSettings, s as settings } from "./settings.js";
import { S as locale, v as device } from "./i18nTranslator.js";
import { createMobilePlayDisplay } from "./mobilePlayDisplay.js";

const isPhone = () => device.touch && Math.min(globalThis.screen?.width ?? innerWidth, globalThis.screen?.height ?? innerHeight) < 900;
let hint = null;
let message;
let recover;
let dismiss;

function renderHint(state) {
  if (!state.visible) {
    if (hint) hint.style.display = `none`;
    return;
  }
  if (!hint) {
    hint = document.createElement(`aside`);
    hint.dataset.mobilePlayDisplay = ``;
    hint.setAttribute(`aria-label`, `Màn hình chơi game`);
    Object.assign(hint.style, { position: `fixed`, left: `max(8px, env(safe-area-inset-left, 0px))`, right: `max(8px, env(safe-area-inset-right, 0px))`, margin: `0 auto`, maxWidth: `calc(100vw - max(8px, env(safe-area-inset-left, 0px)) - max(8px, env(safe-area-inset-right, 0px)))`, maxHeight: `calc(100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px) - 16px)`, boxSizing: `border-box`, display: `grid`, gridTemplateColumns: `minmax(0, 1fr) 44px`, alignItems: `center`, gap: `4px`, border: `1px solid rgba(231,190,103,.6)`, background: `rgba(13,25,46,.94)`, color: `#fff1cc`, boxShadow: `0 3px 12px rgba(0,0,0,.25)`, font: `600 13px/1.4 system-ui,sans-serif`, overflowY: `auto`, touchAction: `manipulation`, zIndex: `1200` });
    message = document.createElement(`span`);
    message.setAttribute(`role`, `status`);
    Object.assign(message.style, { minWidth: `0`, gridColumn: `1`, gridRow: `1`, overflowWrap: `anywhere` });
    recover = document.createElement(`button`);
    recover.type = `button`;
    Object.assign(recover.style, { minWidth: `44px`, minHeight: `44px`, maxWidth: `100%`, padding: `6px 12px`, gridColumn: `1`, justifySelf: `start`, border: `0`, background: `#edc271`, color: `#17243e`, font: `700 13px/1.3 system-ui,sans-serif`, overflowWrap: `anywhere`, cursor: `pointer` });
    recover.addEventListener(`click`, () => { void requestMobilePlayDisplay(); });
    dismiss = document.createElement(`button`);
    dismiss.type = `button`;
    dismiss.textContent = `×`;
    Object.assign(dismiss.style, { width: `44px`, minHeight: `44px`, padding: `0`, gridColumn: `2`, gridRow: `1`, alignSelf: `start`, border: `0`, borderRadius: `999px`, background: `transparent`, color: `#fff1cc`, fontSize: `24px`, lineHeight: `1`, cursor: `pointer` });
    dismiss.addEventListener(`click`, () => display.dismiss());
    hint.append(message, recover, dismiss);
    document.body.append(hint);
  }
  const vi = locale.locale === `vi`;
  const rotation = state.needsRotation;
  hint.dataset.displayHint = rotation ? `rotation` : `fullscreen`;
  // Keep the top HUD clear. The recovery pill sits between the thumb controls,
  // above the collapsed chat; rotation guidance uses the center of the safe view.
  Object.assign(hint.style, { top: rotation ? `calc(50% + env(safe-area-inset-top, 0px) / 2 - env(safe-area-inset-bottom, 0px) / 2)` : `auto`, bottom: rotation ? `auto` : `calc(env(safe-area-inset-bottom, 0px) + clamp(112px, 30dvh, 144px))`, transform: rotation ? `translateY(-50%)` : `none`, width: rotation ? `320px` : `max-content`, padding: rotation ? `8px` : `3px`, borderRadius: rotation ? `14px` : `999px` });
  message.hidden = !rotation;
  message.textContent = state.needsRotation
    ? vi ? state.orientation === `port` ? `Xoay dọc điện thoại để tiếp tục chơi.` : `Xoay ngang điện thoại để chơi thoải mái hơn.` : state.orientation === `port` ? `Turn your phone upright to keep playing.` : `Rotate your phone for a wider game view.`
    : vi ? `Chạm để trở lại toàn màn hình.` : `Tap to return to fullscreen.`;
  recover.textContent = vi ? `Toàn màn hình` : `Fullscreen`;
  recover.title = vi ? `Chạm để trở lại toàn màn hình` : `Tap to return to fullscreen`;
  recover.hidden = !state.needsFullscreen;
  Object.assign(recover.style, { gridRow: rotation ? `2` : `1`, borderRadius: rotation ? `9px` : `999px` });
  dismiss.setAttribute(`aria-label`, vi ? `Đóng hướng dẫn màn hình` : `Dismiss display hint`);
  hint.style.display = `grid`;
}

const display = createMobilePlayDisplay({
  isMobile: isPhone,
  isNative: () => Capacitor.isNativePlatform(),
  getOrientation: () => settings.orient,
  onFullscreenChange(value) {
    if (settings.fullscreen !== value) settings.fullscreen = value, saveSettings();
  },
  onChange: renderHint,
});

function requestMobilePlayDisplay() { return display.requestPlay(); }
function setMobilePlayScreen(screen) { display.setActive(screen === `create` || screen === `loading` || screen === `game`); }
function applyOrientation() { return display.applyOrientation(); }
function setOrientation(value) {
  settings.orient = value;
  saveSettings();
  if (isPhone()) void display.requestPlay();
}
function canOfferFullscreen() { return device.touch && !Capacitor.isNativePlatform() && display.canFullscreen(); }
function canChooseOrientation() { return isPhone() && !Capacitor.isNativePlatform(); }
function setFullscreen(value) {
  void display.setFullscreen(value).finally(() => {
    settings.fullscreen = display.getState().fullscreen;
    saveSettings();
  });
}
function mountDisplay() {
  const cleanup = display.mount();
  renderHint(display.getState());
  return () => { cleanup(); display.setActive(false); hint?.remove(); hint = null; };
}

export { setFullscreen as a, setOrientation as i, canOfferFullscreen as n, mountDisplay as o, canChooseOrientation as r, applyOrientation as t, requestMobilePlayDisplay, setMobilePlayScreen };
