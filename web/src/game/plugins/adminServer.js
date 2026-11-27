// Thiên Kiếp Lục — src/game/plugins/adminServer.js
export async function renderServerSettings(ctx) {
  const { win, content, api, dead, clear, text, row, message, Column, Panel = Column, Text, popup, origin } = ctx;
  const [rates, opening, config] = await Promise.all([api("rates"), api("realm-opening"), api("sepay")]);
  if (dead()) return;
  clear();
  const root = win.root, narrow = innerWidth < 700, fields = {};
  const button = (parent, label, fn) => {
    const control = ctx.button(parent, label, fn);
    control.lay.h = narrow ? 48 : 36;
    control.lay.grow = 0;
    return control;
  };
  const input = (parent, placeholder, value) => {
    const control = ctx.input(parent, placeholder, value);
    control.lay.grow = 0;
    control.lay.h = narrow ? 48 : 38;
    return control;
  };
  let enabled = config.enabled, secret = "", disposed = false;
  const outer = content.add(new Column(root, { dir: narrow ? "col" : "row", align: "stretch", gap: 14 }));
  function card(width, key) {
    return outer.add(new Panel(root, { dir: "col", align: "stretch", gap: 10, pad: 14, ...narrow ? {} : width ? { w: width, shrink: 0 } : { grow: 1, shrink: 1, w: 0 } }, key, { r: 8, fill: "#ffffff", border: [1, "#d5deed"] }));
  }
  const operations = card(280, "admin-server-operations");
  text(operations, "Vận hành máy chủ");
  text(operations, "Điều chỉnh tu luyện và chế độ test.", true);
  text(operations, "Hệ số tu vi", true);
  const rate = input(operations, "Hệ số > 0, tối đa 1000", rates.tuVi);
  button(operations, "Lưu hệ số", async () => {
    await api("rates", { tuVi: Number(rate.value) });
    message("Đã lưu hệ số tu vi.");
  });
  text(operations, "Chế độ test");
  const testStatus = text(operations, opening.full ? "● Đang bật" : "Đang tắt", true);
  text(operations, "Mở toàn bộ cảnh giới và tính năng theo ngày mở server.", true);
  for (const [full, label] of [[true, "Mở test"], [false, "Tắt test"]]) button(operations, label, async () => {
    await api("realm-opening", { full });
    await (await import("./testCalendar.js")).refreshTestCalendar();
    testStatus.text = full ? "● Đang bật" : "Đang tắt";
    message("Đã cập nhật chế độ test cho toàn bộ người chơi.");
  });
  const payment = card(null, "admin-server-sepay");
  const heading = row(payment);
  text(heading, "Thanh toán SePay");
  button(heading, "?", () => {
    const pointer = win.scene.input.activePointer;
    popup(win.scene, { x: pointer.x, y: pointer.y, w: 0, h: 0 }, (body, foot, popRoot, width) => {
      const add = (value, bold = false) => {
        const t = body.add(new Text(popRoot, { shrink: 1 }, { px: popRoot.fs("sm"), weight: bold ? 700 : 500, color: "#344563" }, value));
        t.style({ wrap: width });
      };
      add("Hướng dẫn cấu hình SePay", true);
      for (const [title, value] of [
        ["Ngân hàng", "Nhập mã / tên gateway của ngân hàng liên kết trên SePay, trùng với gateway trong webhook."],
        ["Số tài khoản", "Nhập số tài khoản chính nhận tiền, chỉ gồm chữ số."],
        ["Tài khoản phụ / VA", "Chỉ nhập nếu đang nhận tiền qua tài khoản phụ / VA; không dùng thì để trống."],
        ["Tiền tố mã thanh toán", "1–8 chữ A–Z, ví dụ KP. Trong SePay → Công ty → Cấu hình chung → Cấu trúc mã thanh toán, đặt cùng tiền tố, loại Số và chữ, phần sau tiền tố đúng 16 ký tự."],
        ["Tiền tố nội dung", "Không bắt buộc. Chỉ dùng chữ A–Z, số và khoảng trắng; nhập nếu ngân hàng yêu cầu dấu hiệu nội dung riêng."],
        ["Hệ số thưởng nạp", "Nhập số nguyên từ 1 đến 1000. x1 nhận số Kim Phiếu gốc; x2 nhận gấp đôi. Kim Phiếu gốc và thưởng cộng thẳng vào ví khi xác nhận thanh toán. Hệ số lần đầu áp dụng thêm một lần cho mỗi gói."],
        ["Khóa webhook", (config.authMode === "api_key" ? "SePay đang dùng API Key." : "SePay đang dùng HMAC-SHA256.") + " Nhập cùng khóa bên SePay. Khóa cũ không hiển thị; để trống để giữ nguyên. Có thể đổi cách xác thực tại /admin → Nạp tiền SePay."],
        ["Địa chỉ webhook", new URL("/api/payments/sepay/webhook", origin || location.href).href],
        ["Thiết lập webhook", "Chọn Tiền vào, định dạng JSON, tài khoản nhận tiền và đúng cách xác thực đang lưu. Bật Dùng để xác thực thanh toán. URL nhận webhook phải truy cập được từ Internet qua HTTPS; địa chỉ localhost chỉ dùng thử giao diện. Thử bằng giao dịch mô phỏng trước khi nhận tiền thật."],
        ["Lưu cấu hình", "Nhập ngân hàng, tài khoản và khóa trước khi bật SePay. Bấm Lưu cấu hình SePay để áp dụng. Tránh đổi thông tin khi còn đơn chờ thanh toán."]
      ]) {
        add(title, true);
        add(value);
      }
    }, { width: 480, place: "pin" });
  });
  const badge = text(payment, config.enabled ? "● Đang bật" : config.hasSecret ? "Đang tắt" : "Chưa cấu hình", true);
  const toggle = button(payment, enabled ? "Thanh toán SePay: Bật" : "Thanh toán SePay: Tắt", () => {
    enabled = !enabled;
    toggle.set({ text: enabled ? "Thanh toán SePay: Bật" : "Thanh toán SePay: Tắt" });
  });
  const defs = [["bank", "Ngân hàng", "Nhập mã ngân hàng"], ["account", "Số tài khoản nhận tiền", "Nhập số tài khoản"], ["subAccount", "Tài khoản phụ / VA", "Không bắt buộc"], ["prefix", "Tiền tố mã thanh toán", "KP"], ["memoPrefix", "Tiền tố nội dung", "Không bắt buộc"]];
  for (let i = 0; i < defs.length; i += 2) {
    const group = payment.add(new Column(root, { dir: narrow ? "col" : "row", align: "stretch", gap: 10 }));
    for (const [key, label, placeholder] of defs.slice(i, i + 2)) {
      const cell = group.add(new Column(root, { dir: "col", align: "stretch", gap: 5, ...narrow ? {} : { grow: 1, shrink: 1, w: 0 } }));
      text(cell, label, true);
      fields[key] = input(cell, placeholder, config[key]);
    }
  }
  text(payment, "Hệ số thưởng nạp (x)", true);
  const multiplier = input(payment, "Số nguyên từ 1 đến 1000", config.topupMultiplier ?? 1);
  text(payment, "Hệ số mua lần đầu mỗi gói (x)", true);
  const firstMultiplier = input(payment, "Số nguyên từ 1 đến 1000", config.firstTopupMultiplier ?? 1);
  text(payment, "Mỗi tài khoản được hệ số lần đầu một lần cho từng gói Kim Phiếu; các lần sau dùng hệ số thường.", true);
  text(payment, "x1: không thưởng thêm · x2: nạp 25, thưởng thêm 25 Kim Phiếu.", true);
  text(payment, "Áp dụng cho đơn mới. Thưởng lần đầu chỉ nhận một lần cho mỗi gói khi thanh toán thành công; Kim Phiếu cộng thẳng vào ví.", true);
  text(payment, config.authMode === "api_key" ? "Khóa webhook API Key" : "Khóa webhook HMAC-SHA256", true);
  const secretState = text(payment, config.hasSecret ? "•••••••• · Đã có khóa" : "Chưa có khóa", true);
  button(payment, "Nhập / thay khóa webhook", async () => {
    const { editWebhookSecret } = await import("./sepayAdmin.js");
    const value = await editWebhookSecret(config.authMode);
    if (value !== null && !disposed) {
      secret = value;
      secretState.text = value ? "•••••••• · Khóa mới chưa lưu" : config.hasSecret ? "•••••••• · Giữ khóa hiện tại" : "Chưa có khóa";
    }
  });
  text(payment, "Khóa đã lưu được ẩn. Để trống để giữ nguyên.", true);
  button(payment, "Lưu cấu hình SePay", async () => {
    const result = await api("sepay", { enabled, secret, topupMultiplier: Number(multiplier.value), firstTopupMultiplier: Number(firstMultiplier.value), ...Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, field.value])) });
    secret = "";
    config.hasSecret = result.hasSecret;
    badge.text = result.enabled ? "● Đang bật" : "Đang tắt";
    secretState.text = result.hasSecret ? "•••••••• · Đã có khóa" : "Chưa có khóa";
    message("Đã lưu cấu hình SePay.");
  });
  const wrapText = () => {
    for (const panel of [operations, payment]) {
      const visit = (node) => {
        if (node instanceof Text) node.style({ wrap: Math.max(80, (node.parent?.w || panel.w || win.inner()) - 28) });
        for (const child of node.kids || []) visit(child);
      };
      visit(panel);
    }
  };
  win.scene.time.delayedCall(30, wrapText);
  win.onDispose(() => {
    disposed = true;
    secret = "";
  });
}
