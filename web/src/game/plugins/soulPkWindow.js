// Thiên Kiếp Lục — src/game/plugins/soulPkWindow.js
import { r as Column, n as Text, i as Panel } from "../ui/canvasFlexLayoutNode.js";
import { t as Button } from "../ui/canvasButtonsAndInputs.js";
import { n as ink } from "../ui/theme.js";
import { d as openWindow } from "../core/windowManagerStore.js";
import { r as Icon } from "../ui/parts.v2.js";
export const soulWindow = { id: "soul", title: () => "Đoạt Hồn", icon: "skx-nt_phienPhap", width: 480, tall: true, make(win) {
  const root = win.root, body = win.body.content;
  const text = (parent, value, bold = false, color = ink.ink900) => parent.add(new Text(root, { shrink: 1 }, { px: root.fs(bold ? "md" : "sm"), weight: bold ? 700 : 500, color, wrap: Math.max(180, win.inner() - 40) }, value));
  const seconds = (data, until) => Math.max(0, Math.ceil((until - data.at) / 1e3));
  const send = (name, id) => window.__tklSoulCommand?.(name, { id });
  function render() {
    body.clear();
    const data = window.__tklSoulInfo;
    if (!data?.at) return;
    if (data.enabled === false) {
      text(body, "Tính năng Đoạt Hồn chưa được máy chủ mở.");
      return;
    }
    if (data.bannerUntil > data.at) {
      text(body, "Đoạt Hồn Phiên đang có hiệu lực", true);
      text(body, `Còn ${seconds(data, data.bannerUntil)} giây. Hạ đối thủ trong PK sẽ để lại dấu hồn; đứng trong 4 ô để thu hồn. Một lần bắt thành công hoặc tử trận sẽ mất hiệu lực phiên.`);
    }
    if (!data.wait && !data.jail && !data.channel) text(body, "Hồn phách chờ tối đa 30 giây sau khi bị người có phiên hạ. Đoạt Hồn cần 5 giây; đồng đội hoặc người cùng tông Chiêu Hồn trong 10 giây. Giam giữ tối đa 2 phút; hết hạn hoặc được cứu sẽ hồi sinh tại Lạc Phong.");
    if (data.wait) {
      text(body, "Hồn phách đang chờ thu nhận", true);
      text(body, `Còn ${seconds(data, data.wait.until)} giây. Hết thời gian sẽ trở về Lạc Phong.`);
    }
    if (data.jail) {
      text(body, "Hồn phách bị giam giữ", true, ink.rose700);
      text(body, `Người giữ hồn: ${data.jail.keeperName}`);
      text(body, `Còn ${seconds(data, data.jail.until)} giây. Đồng đội hoặc người cùng tông có thể Chiêu Hồn để giải thoát.`);
    }
    if (data.wait || data.jail) {
      const loc = (data.wait ?? data.jail).location;
      text(body, loc ? `Điểm Chiêu Hồn: ${loc.name ?? loc.map} · Tuyến ${loc.line ?? 1} · (${Math.floor(loc.x)}, ${Math.floor(loc.y)}).` : "Điểm Chiêu Hồn là dấu hồn tại nơi bị hạ, đúng bản đồ và tuyến cũ.");
      text(body, "Đồng đội hoặc người cùng tông đến trong 4 ô quanh dấu hồn, bấm biểu tượng Đoạt Hồn ở hàng hiệu ứng, chọn “Chiêu Hồn · 10 giây”. Người cứu đến dấu hồn ở map cũ, không đến chỗ người bị giam tại Lạc Phong.");
      const shares = body.add(new Column(root, { dir: "row", gap: 8, align: "stretch" }));
      for (const [ch, label] of [["party", "Gửi tọa độ tổ đội"], ["guild", "Gửi tọa độ tông môn"]]) shares.add(new Button(root, { grow: 1 }, { text: label, size: "sm" }, () => window.__tklSoulCommand?.("soulShare", { ch })));
    }
    if (data.punishment) {
      text(body, "Thiên Phạt", true, ink.rose700);
      text(body, data.punishment.phase === "warning" ? `Trở về trấn chịu phạt sau ${seconds(data, data.punishment.next)} giây.` : `Đã chịu ${data.punishment.bolts} / 9 đạo sét.`);
    }
    const channel = data.channel;
    if (channel) {
      const box = body.add(new Panel(root, { dir: "col", gap: 6, pad: 12 }, "soul-channel", { r: 8, fill: ink.sky100 }));
      text(box, channel.kind === "capture" ? "Đang thu hồn…" : "Đang Chiêu Hồn…", true);
      text(box, `Còn ${seconds(data, channel.until)} giây · Di chuyển hoặc chịu sát thương từ người chơi sẽ ngắt vận công. Quái đánh không ngắt.`);
    }
    const markers = (data.markers ?? []).filter((m) => m.near && (m.canCapture || m.canRescue));
    for (const m of markers) {
      const card = body.add(new Panel(root, { dir: "col", align: "stretch", gap: 8, pad: 12 }, "soul-" + m.id, { r: 8, fill: ink.sky100, border: [1, ink.sky300] }));
      const heading = card.add(new Column(root, { dir: "row", align: "center", gap: 10 }));
      heading.add(new Icon(root, 36, "skx-nt_phienPhap"));
      text(heading, m.victimName, true);
      text(card, `${m.status === "waiting" ? "Hồn phách chờ thu nhận" : "Hồn phách đang bị giam"} · ${seconds(data, m.until ?? m.expires)} giây`, false, ink.ink500);
      if (m.canCapture) card.add(new Button(root, { grow: 1 }, { text: "Đoạt Hồn · 5 giây", variant: "gold", size: "sm", disabled: !!channel }, () => send("soulCapture", m.id)));
      if (m.canRescue) card.add(new Button(root, { grow: 1 }, { text: "Chiêu Hồn · 10 giây", size: "sm", disabled: !!channel }, () => send("soulRescue", m.id)));
    }
    if (markers.some((m) => m.canCapture)) text(body, "Bắt thành công 1 người sẽ tiêu hao hiệu lực phiên.", false, ink.ink500);
    root.dirty();
  }
  render();
  window.addEventListener("tkl-soul-status", render);
  win.onDispose(() => window.removeEventListener("tkl-soul-status", render));
  win.foot.add(new Button(root, { grow: 1 }, { text: "Đóng", size: "sm" }, () => openWindow("soul", false)));
} };
