// Thiên Kiếp Lục — src/game/plugins/banNotice.js
import { t as Modal } from "../ui/modal.v2.js";
import { n as Text } from "../ui/node.js";
import { t as Button } from "../ui/controls.js";
import { n as ink } from "../ui/theme.js";
export function installBanNotice(scene) {
  if (scene.__banNoticeInstalled) return;
  scene.__banNoticeInstalled = true;
  window.__tklBanUiReady = true;
  let modal;
  const close = () => {
    modal?.destroy();
    modal = null;
    scene.__banNotice = null;
  };
  const show = (event) => {
    close();
    modal = new Modal(scene, {
      title: "Tài khoản đã bị khóa",
      icon: "lock",
      depth: 1e3,
      pad: 18,
      footPad: 12,
      size: (width, height) => ({ w: Math.min(520, width - 24), maxH: height - 24 }),
      onClose: close
    });
    const root = modal.root;
    modal.body.shown = false;
    const body = modal.foot;
    Object.assign(body.lay, { dir: "col", align: "stretch", justify: "start", gap: 14, pad: 18 });
    const wrap = Math.max(180, (modal.panel.lay.w || 520) - 40);
    body.add(new Text(root, { shrink: 1 }, { px: root.fs("sm"), weight: 700, color: ink.ink900 }, "Không thể vào máy chủ này."));
    const reason = String(event.detail || "Tài khoản đã bị khóa.");
    body.add(new Text(root, { shrink: 1 }, { px: root.fs("sm"), color: ink.ink900, wrap }, reason));
    modal.foot.add(new Button(root, {}, { text: "Đã hiểu", size: "sm" }, close));
    scene.__banNotice = modal;
    modal.show(true);
    window.dispatchEvent(new Event("tkl-ban-notice-shown"));
  };
  const update = () => modal?.update();
  window.addEventListener("tkl-account-banned", show);
  window.dispatchEvent(new Event("tkl-ban-ui-ready"));
  scene.events.on("update", update);
  scene.events.once("shutdown", () => {
    window.removeEventListener("tkl-account-banned", show);
    scene.events.off("update", update);
    close();
    scene.__banNoticeInstalled = false;
    window.__tklBanUiReady = false;
  });
}
