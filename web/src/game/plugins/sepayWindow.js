// Thiên Kiếp Lục — src/game/plugins/sepayWindow.js
import { o as sessionToken, a as serverTarget } from "../network/api.js";
import { r as Column, n as Text, i as Panel, a as Picture } from "../ui/canvasFlexLayoutNode.js";
import { n as ink } from "../ui/theme.js";
import { t as Button } from "../ui/canvasButtonsAndInputs.js";
import { t as CurrencyReward } from "../data/reward.v2.js";
import { d as openWindow } from "../core/windowManagerStore.js";
import { o as send, qo as player } from "../network/net.js";
import { v as viewport } from "../core/i18nTranslator.js";
class CheckoutText extends Text {
  arrange(x, y, width, height) {
    const wrap = Math.max(1, width);
    if (Math.abs((this.textStyle.wrap || 0) - wrap) > 0.5) this.style({ wrap });
    super.arrange(x, y, width, height);
  }
}
class QrPicture extends Picture {
  paintImage() {
    if (!this.key || this.w <= 0 || this.h <= 0) return;
    const textures = this.scene.textures;
    if (!textures.exists(this.key)) {
      if (!this.im) return;
      textures.addImage(this.key, this.im);
    }
    const frame = textures.getFrame(this.key);
    textures.get(this.key).setFilter(0);
    const size = Math.floor(Math.min(this.w * this.k, this.h * this.k));
    this.img.setTexture(this.key).setScale(size / frame.realWidth, size / frame.realHeight).setPosition(Math.round(this.w * this.k / 2), Math.round(this.h * this.k / 2)).setVisible(true);
  }
}
let revision = 0;
let selected = "p60", xuPack = null, checkoutError = "";
function showCheckout() {
  const current = ++revision;
  openWindow("sepay", false);
  setTimeout(() => {
    if (current === revision) openWindow("sepay", true);
  }, 300);
}
export function openCheckout(pkg) {
  selected = pkg;
  xuPack = null;
  checkoutError = "";
  showCheckout();
}
export function openXuCheckout(pack) {
  xuPack = pack;
  checkoutError = "";
  showCheckout();
}
export function openCheckoutError(message) {
  xuPack = null;
  checkoutError = message;
  showCheckout();
}
function makeLocalCheckout(win) {
  const root = win.root, body = win.body.content, pack = xuPack;
  const text = (value, bold = false) => body.add(new CheckoutText(root, { shrink: 1 }, { px: root.fs(bold ? "lg" : "sm"), weight: bold ? 800 : 500, color: ink.ink900 }, value));
  if (checkoutError) {
    text(checkoutError, true);
    text("Vui lòng thử lại. Chưa trừ xu hoặc tạo đơn thanh toán.");
  } else {
    const balance = player.wallet.xu || 0;
    body.add(new CurrencyReward(root, {}, { glyph: "kim-phieu", amount: pack.phieu, name: "Kim Phiếu" }, 48));
    text(`Nhận ${pack.phieu.toLocaleString("vi-VN")} Kim Phiếu`, true);
    text(`Giá đổi: ${pack.amount.toLocaleString("vi-VN")} xu`);
    text(`Bạn có: ${balance.toLocaleString("vi-VN")} xu`);
    win.foot.add(new Button(root, { grow: 1 }, { text: "Xác nhận đổi", variant: "gold", size: "sm", disabled: balance < pack.amount, reason: "Không đủ xu." }, () => {
      openWindow("sepay", false);
      send("coinPackBuy", { pkg: pack.id, currency: pack.currency });
    }));
  }
  win.foot.add(new Button(root, { grow: 1 }, { text: "Đóng", size: "sm" }, () => openWindow("sepay", false)));
}
export const sepayWindow = { id: "sepay", sig: () => String(revision), title: () => xuPack ? "Đổi Kim Phiếu" : "Mua Kim Phiếu", icon: "kim-phieu", width: 650, tall: true, make(win) {
  if (xuPack || checkoutError) {
    makeLocalCheckout(win);
    return;
  }
  const root = win.root, body = win.body.content;
  const narrow = viewport.narrow || win.inner() < 540 || (typeof window !== "undefined" && window.innerWidth <= 760);
  let dead = false, timer, countdown, order, reward, loading = false, creating = false, qrUrl = "", qrLoading = false, qrCode = "", qrFailed = false;
  const requests = new Set();
  win.onDispose(() => {
    dead = true;
    clearTimeout(timer);
    clearInterval(countdown);
    for (const controller of requests) controller.abort();
    requests.clear();
    if (qrUrl) URL.revokeObjectURL(qrUrl);
  });
  const text = (parent, value, { muted = false, bold = false, size = "sm", color } = {}) => parent.add(new CheckoutText(root, { shrink: 1 }, { px: root.fs(size), weight: bold ? 800 : 500, color: color || (muted ? ink.ink500 : ink.ink900) }, value));
  const button = (parent, label, fn, variant = "gold") => parent.add(new Button(root, { grow: 1, shrink: 1 }, { text: label, size: "sm", variant }, fn));
  const intro = body.add(new Panel(root, { dir: "row", align: "center", justify: "center", gap: 12, pad: 12 }, "sepay-reward", { r: 8, fill: ink.gold100, border: [1, ink.gold300] }));
  const heading = intro.add(new Column(root, { dir: "col", align: "stretch", gap: 4, grow: 1, shrink: 1, w: 0 }));
  const amount = text(heading, "Đang tạo đơn…", { bold: true, size: "lg", color: ink.gold700 });
  const subtitle = text(heading, "Thanh toán chuyển khoản ngân hàng", { muted: true });
  const main = body.add(new Column(root, { dir: narrow ? "col" : "row", align: narrow ? "stretch" : "start", gap: 14, pad: [12, 0] }));
  const qrHost = narrow ? main.add(new Column(root, { dir: "col", align: "center", shrink: 0 })) : main;
  const qrBox = qrHost.add(new Panel(root, { dir: "col", align: "center", justify: "center", pad: 12, w: 264, shrink: 0 }, "sepay-qr", { r: 8, fill: "#ffffff", border: [1, ink.sky300] }));
  const qrHint = text(qrBox, "Đang tải mã QR…", { muted: true });
  const qr = qrBox.add(new QrPicture(root, { w: 240, h: 240 }));
  qrBox.shown = false;
  const info = main.add(new Column(root, { dir: "col", align: "stretch", gap: 8, ...narrow ? {} : { grow: 1, shrink: 1, w: 0 } }));
  text(info, "THÔNG TIN CHUYỂN KHOẢN", { muted: true, bold: true });
  const bank = text(info, "", { bold: true });
  const account = text(info, "", { size: "md", bold: true });
  const parentAccount = text(info, "", { muted: true });
  parentAccount.shown = false;
  const memo = text(info, "", { bold: true, color: ink.navy700 });
  const deadline = text(info, "", { muted: true });
  const actions = info.add(new Column(root, { dir: "col", align: "stretch", gap: 6 }));
  actions.shown = false;
  button(actions, "Chép số tài khoản", () => copy(order?.subAccount || order?.account));
  button(actions, "Chép nội dung", () => copy(order?.memo));
  const notice = body.add(new Panel(root, { dir: "col", align: "stretch", gap: 5, pad: 10 }, "sepay-notice", { r: 8, fill: ink.sky100 }));
  const status = text(notice, "Đang tạo mã thanh toán…", { bold: true });
  const hint = text(notice, "Giữ nguyên số tiền và nội dung khi chuyển khoản.", { muted: true });
  const foot = win.foot.add(new Column(root, { dir: "row", align: "center", gap: 8, grow: 1 }));
  const checkButton = button(foot, "Kiểm tra thanh toán", () => order ? poll(true) : createOrder());
  button(foot, "Đóng", () => openWindow("sepay", false));
  async function copy(value) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      if (!dead) status.text = "Đã sao chép.";
    } catch {
      if (!dead) status.text = "Không sao chép được. Vui lòng dùng thông tin trên mã QR.";
    }
  }
  async function request(path, body2, image = false) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15e3);
    requests.add(controller);
    try {
      const response = await fetch((serverTarget.url || "") + "/api/payments/sepay/orders" + path, {
        method: body2 ? "POST" : "GET", cache: "no-store", credentials: "omit", redirect: "error", signal: controller.signal,
        headers: { Authorization: "Bearer " + (sessionToken.get() || ""), ...body2 ? { "Content-Type": "application/json" } : {} },
        ...body2 ? { body: JSON.stringify(body2) } : {},
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw Error(data.error || "Không kiểm tra được thanh toán. Vui lòng thử lại.");
      }
      if (image) {
        const blob = await response.blob();
        if (!blob.type.startsWith("image/")) throw Error("Mã QR không hợp lệ.");
        return blob;
      }
      return await response.json();
    } catch (error) {
      if (error.name === "AbortError" && !dead) throw Error("Kết nối thanh toán quá chậm. Vui lòng thử lại.");
      throw error;
    } finally {
      clearTimeout(timeout);
      requests.delete(controller);
    }
  }
  const pending = () => order && (order.status === "pending" || order.status === "paid" && !order.delivered);
  const canPay = () => order?.status === "pending" && Number(order.expiresAt) > Date.now();
  function updateDeadline() {
    if (dead || !order) return;
    const remaining = Math.max(0, Math.ceil((Number(order.expiresAt) - Date.now()) / 1000));
    deadline.text = "Hạn: " + new Date(order.expiresAt).toLocaleTimeString("vi-VN") + (canPay() ? ` · Còn ${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}` : "");
    if (!canPay()) {
      actions.shown = false;
      qrBox.shown = false;
      if (order.status === "pending") {
        status.text = "Đã hết thời gian chuyển khoản.";
        hint.text = "Không chuyển thêm tiền vào mã này. Nếu đã chuyển, bấm Kiểm tra thanh toán để cập nhật.";
      }
    }
  }
  function render() {
    if (dead) return;
    if (!reward) reward = intro.add(new CurrencyReward(root, {}, { glyph: "kim-phieu", amount: order.phieu, name: "Kim Phiếu" }, 40));
    amount.text = order.amount.toLocaleString("vi-VN") + " đ";
    subtitle.text = order.phieu.toLocaleString("vi-VN") + " Kim Phiếu" + (order.bonusPhieu ? " + " + order.bonusPhieu.toLocaleString("vi-VN") + " Kim Phiếu thưởng" : "");
    bank.text = "Ngân hàng: " + order.bank;
    account.text = (order.subAccount ? "Tài khoản nhận / VA: " : "Số tài khoản: ") + (order.subAccount || order.account);
    parentAccount.shown = Boolean(order.subAccount);
    parentAccount.text = order.subAccount ? "Tài khoản chính: " + (order.bankAccount || order.account) : "";
    memo.text = "Nội dung chuyển khoản:\n" + order.memo;
    actions.shown = canPay();
    qrBox.shown = !!order.qr && canPay() && !qrFailed;
    if (qrBox.shown && !qrLoading && qrCode !== order.code) loadQr();
    status.text = order.status === "paid" ? order.delivered ? "Thanh toán thành công!" : "Đã nhận thanh toán. Đang cộng Kim Phiếu…" : order.status === "expired" ? "Đơn đã hết hạn." : "Quét mã QR để thanh toán";
    hint.text = order.status === "paid" ? order.delivered ? "Kim Phiếu đã được cộng vào game." : "Ví trong game sẽ tự cập nhật, không cần tải lại." : order.status === "expired" ? "Không chuyển thêm tiền. Nếu đã chuyển đúng hạn, bấm Kiểm tra thanh toán hoặc liên hệ quản trị viên kèm mã đơn." : qrFailed || !order.qr ? "Chưa tải được QR. Bạn có thể chép số tài khoản và nội dung để chuyển đúng số tiền, hoặc bấm Kiểm tra thanh toán để tải lại QR." : "Chuyển đúng số tiền và giữ nguyên nội dung. Thưởng lần đầu chỉ áp dụng một lần cho mỗi gói; hệ thống xác nhận khi nhận tiền.";
    updateDeadline();
  }
  async function loadQr() {
    qrLoading = true;
    const code = order.code;
    try {
      const blob = await request("/" + encodeURIComponent(code) + "/qr", undefined, true);
      if (dead || order.code !== code || !order.qr || !canPay()) return;
      if (qrUrl) URL.revokeObjectURL(qrUrl);
      qrUrl = URL.createObjectURL(blob);
      qrCode = code;
      qrFailed = false;
      qrHint.shown = false;
      qr.src("sepay-qr:sharp:" + code, qrUrl);
    } catch {
      if (!dead && order.code === code && canPay()) {
        qrFailed = true;
        qrBox.shown = false;
        hint.text = "Chưa tải được QR. Chép số tài khoản và nội dung để chuyển đúng số tiền, hoặc bấm Kiểm tra thanh toán để thử lại.";
      }
    } finally {
      qrLoading = false;
    }
  }
  async function poll(manual = false) {
    clearTimeout(timer);
    if (dead || loading || creating) return;
    loading = true;
    checkButton.set({ disabled: true });
    try {
      if (order && !document.hidden) {
        const value = await request("/" + encodeURIComponent(order.code));
        if (dead) return;
        order = value;
        if (manual) qrFailed = false;
        render();
      }
    } catch {
      if (!dead) status.text = "Chưa kết nối được. Đang chờ kiểm tra lại…";
    } finally {
      loading = false;
      if (!dead) {
        checkButton.set({ disabled: false });
        if (pending()) timer = setTimeout(() => poll(), 3e3);
      }
    }
  }
  async function createOrder() {
    if (dead || creating || order) return;
    creating = true;
    checkButton.set({ disabled: true });
    try {
      const value = await request("", { pkg: selected, currency: "VND" });
      if (dead) return;
      order = value;
      render();
      countdown = setInterval(updateDeadline, 1000);
      if (pending()) timer = setTimeout(() => poll(), 3e3);
    } catch (error) {
      if (!dead) {
        status.text = error.message;
        amount.text = "Chưa tạo được đơn";
        hint.text = "Bấm Thử tạo lại đơn hoặc đóng cửa sổ và chọn lại gói. Nếu lần trước đã tạo được đơn, hệ thống sẽ mở lại đơn đang chờ.";
        checkButton.set({ text: "Thử tạo lại đơn" });
      }
    } finally {
      creating = false;
      if (!dead) checkButton.set({ disabled: false, ...order ? { text: "Kiểm tra thanh toán" } : {} });
    }
  }
  createOrder();
} };
