// Thiên Kiếp Lục — src/game/plugins/adminSepayOrders.js
const states = { pending: "Chờ thanh toán", expired: "Hết hạn", paid: "Đã thanh toán · chờ cộng", delivered: "Đã cộng Kim Phiếu" };
const reasons = { paid: "Thanh toán thành công", already_paid: "Đơn đã được thanh toán", amount_mismatch: "Sai số tiền", wrong_account: "Sai tài khoản nhận", outside_payment_window: "Ngoài thời hạn đơn", unknown_order: "Không tìm thấy đơn", not_incoming: "Không phải tiền vào", invalid_amount: "Số tiền không hợp lệ" };
export async function renderSepayOrders(ctx, state = { q: "", status: "all", page: 1, period: "today", selected: null }) {
  const { win, api, content, clear, row, dead, message, Column, Panel } = ctx, root = win.root, narrow = innerWidth < 700;
  const width = Math.max(240, win.inner() - 32), leftWidth = narrow ? width : Math.floor((width - 14) * 0.58), rightWidth = narrow ? width : width - 14 - leftWidth;
  const text = (parent, value, muted = false, w = width) => {
    const n = ctx.text(parent, value, muted);
    n.style({ wrap: Math.max(100, w - 30) });
    return n;
  };
  const button = (parent, label2, fn) => {
    const n = ctx.button(parent, label2, fn);
    n.lay.h = narrow ? 44 : 34;
    n.lay.grow = 0;
    return n;
  };
  const input = (parent, label2, value = "") => {
    const n = ctx.input(parent, label2, value);
    n.lay.h = narrow ? 44 : 36;
    n.lay.grow = parent.lay?.dir === "row" ? 1 : 0;
    return n;
  };
  const col = (parent, props = {}) => parent.add(new Column(root, { dir: "col", align: "stretch", gap: 7, ...props }));
  const panel = (parent, key, props = {}) => parent.add(new Panel(root, { dir: "col", align: "stretch", gap: 9, pad: 12, ...props }, key, { r: 8, fill: "#ffffff", border: [1, "#d5deed"] }));
  const date = (n) => n ? new Date(n).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }) : "—", money = (n) => Number(n || 0).toLocaleString("vi-VN");
  const label = (o) => states[o.delivered ? "delivered" : o.status] || o.status;
  const reload = () => renderSepayOrders(ctx, state);
  const today = new Date(Date.now() + 252e5).toISOString().slice(0, 10);
  state.period ??= "today";
  state.from ??= today;
  state.to ??= today;
  const params = new URLSearchParams({ q: state.q, status: state.status, page: String(state.page), period: state.period, ...state.period === "custom" ? { from: state.from, to: state.to } : {} });
  const data = await api("sepay/orders?" + params);
  if (dead()) return;
  clear();
  text(content, "Quản lý đơn nạp SePay");
  const overview = col(content);
  overview.shown = !(narrow && state.selected);
  const periods = col(overview), periodDefs = [["today", "Hôm nay"], ["7", "7 ngày"], ["30", "30 ngày"], ["all", "Tất cả thời gian"], ["custom", "Tùy chọn ngày"]];
  for (let i = 0; i < periodDefs.length; i += narrow ? 3 : 5) {
    const r = row(periods);
    for (const [id, title] of periodDefs.slice(i, i + (narrow ? 3 : 5))) button(r, (state.period === id ? "● " : "") + title, async () => {
      state.period = id;
      state.page = 1;
      state.selected = null;
      await reload();
    });
  }
  if (state.period === "custom") {
    text(periods, "Ngày tạo đơn (giờ Việt Nam), định dạng YYYY-MM-DD", true);
    const r = col(periods), from = input(r, "Từ ngày YYYY-MM-DD", state.from), to = input(r, "Đến ngày YYYY-MM-DD", state.to);
    button(r, "Áp dụng ngày", async () => {
      state.from = from.value.trim();
      state.to = to.value.trim();
      state.page = 1;
      state.selected = null;
      await reload();
    });
  }
  const stats = data.stats;
  const metrics = [["Tiền đã xác nhận", money(stats.paidAmount) + " đ", `${stats.paidOrders} đơn · ${stats.manualOrders ?? 0} do admin duyệt`], ["Đơn đã cộng", money(stats.delivered), `${stats.paid} đơn chờ cộng`], ["Đơn chờ thanh toán", money(stats.pending), `Giá trị: ${money(stats.pendingAmount)} đ`], ["Kim Phiếu thưởng", money(stats.bonusSent) + " KP", `Đã cộng ví: ${money(stats.baseDelivered)} KP gốc`]];
  const summary = col(overview, { gap: 10 });
  let metricRow;
  for (let i = 0; i < metrics.length; i++) {
    if (i % (narrow ? 2 : 4) === 0) metricRow = row(summary);
    const box = panel(metricRow, "sepay-stat-" + i, { grow: 1, shrink: 1, w: 0 });
    const w = (width - 10) / (narrow ? 2 : 4);
    text(box, metrics[i][0], true, w);
    text(box, metrics[i][1], false, w);
    text(box, metrics[i][2], true, w);
  }
  const chart = panel(overview, "sepay-chart");
  text(chart, "Tiền đã xác nhận theo ngày tạo đơn", false, width);
  text(chart, "Tối đa 30 ngày cuối · Chạm cột xem số tiền.", true);
  const buckets = data.chart || [], max = Math.max(1, ...buckets.map((b) => b.amount));
  const plot = chart.add(new Column(root, { dir: "row", align: "end", gap: 2, h: 48 }));
  for (const b of buckets) {
    const bar = plot.add(new Panel(root, { w: 0, grow: 1, shrink: 1, h: Math.max(4, Math.round(b.amount / max * 46)) }, "sepay-day-" + b.date, { r: 3, fill: b.amount ? "#456c9b" : "#e4ebf4" }));
    bar.onTap(() => message(`${b.date}: ${money(b.amount)} đ · ${b.orders} đơn đã xác nhận`));
  }
  if (buckets.length) text(chart, buckets[0].date + " → " + buckets.at(-1).date, true);
  text(overview, "Thống kê theo ngày tạo đơn và từ khóa · Kim Phiếu gốc và thưởng được cộng thẳng vào ví khi xác nhận thanh toán.", true);
  const search = row(overview), query = input(search, "Mã đơn, tài khoản, nhân vật", state.q);
  const find = button(search, "Tìm", async () => {
    state.q = query.value;
    state.page = 1;
    state.selected = null;
    await reload();
  });
  query.o.onEnter = () => find.tapNow();
  const filterDefs = [["all", "Tất cả", "total"], ["pending", "Chờ trả", "pending"], ["expired", "Hết hạn", "expired"], ["paid", "Chờ cộng", "paid"], ["delivered", "Đã cộng", "delivered"]];
  for (let i = 0; i < filterDefs.length; i += narrow ? 2 : 5) {
    const r = row(overview);
    for (const [id, title, key] of filterDefs.slice(i, i + (narrow ? 2 : 5))) button(r, (state.status === id ? "● " : "") + title + " (" + stats[key] + ")", async () => {
      state.q = query.value;
      state.status = id;
      state.page = 1;
      state.selected = null;
      await reload();
    });
  }
  text(overview, `${data.total} đơn · Trang ${data.page} / ${Math.max(1, Math.ceil(data.total / data.pageSize))}`, true);
  const split = content.add(new Column(root, { dir: narrow ? "col" : "row", align: narrow ? "stretch" : "start", gap: 14 }));
  const list = col(split, narrow ? {} : { w: leftWidth, shrink: 0 });
  if (!narrow || !state.selected) {
    if (!data.orders.length) text(list, "Không tìm thấy đơn nạp.", true, leftWidth);
    for (const order of data.orders) {
      const box = panel(list, "sepay-order-" + order.code);
      if (order.code === state.selected) box.setSkin?.("sepay-selected", { r: 8, fill: "#eaf0fa", border: [1, "#a8bcda"] });
      button(box, order.code + " · " + label(order), async () => {
        state.listScroll = win.body.pos || 0;
        state.selected = order.code;
        await reload();
        if (narrow) win.body.toStart?.();
      });
      text(box, `${order.character_name || "Chưa có nhân vật"} (${order.username})`, false, leftWidth);
      text(box, money(order.amount) + " đ · " + money(order.phieu) + " KP gốc + " + money(order.bonus_phieu) + " thưởng", true, leftWidth);
      text(box, "Người duyệt: " + (order.approver || "Chưa duyệt"), true, leftWidth);
      text(box, date(order.created_at), true, leftWidth);
    }
    const pages = row(list);
    button(pages, "‹ Trang trước", async () => {
      state.page = Math.max(1, state.page - 1);
      state.selected = null;
      await reload();
    });
    button(pages, "Trang sau ›", async () => {
      state.page = Math.min(Math.max(1, Math.ceil(data.total / data.pageSize)), state.page + 1);
      state.selected = null;
      await reload();
    });
  }
  const detail = panel(split, "sepay-detail", narrow ? {} : { w: rightWidth, shrink: 0 });
  detail.shown = !narrow || !!state.selected;
  if (!state.selected && !narrow && data.orders.length) state.selected = data.orders[0].code;
  if (!state.selected) {
    text(detail, "Chọn một đơn để xem chi tiết.", true, rightWidth);
  } else {
    const { order, events } = await api("sepay/orders/" + encodeURIComponent(state.selected));
    if (dead()) return;
    if (narrow) button(detail, "‹ Danh sách đơn", async () => {
      state.selected = null;
      await reload();
      win.body.scrollTo?.(state.listScroll || 0);
    });
    text(detail, "Chi tiết đơn nạp", false, rightWidth);
    text(detail, order.code, true, rightWidth);
    text(detail, label(order), false, rightWidth);
    for (const line of [`Nhân vật: ${order.character_name || "—"}`, `Tài khoản: ${order.username}`, `Số tiền: ${money(order.amount)} đ`, `Kim Phiếu gốc: ${money(order.phieu)}`, `Kim Phiếu thưởng thêm: ${money(order.bonus_phieu)} Kim Phiếu`, `Người duyệt: ${order.approver || "Chưa duyệt"}`, `Duyệt lúc: ${date(order.approved_at || order.paid_at)}`, `Tạo đơn: ${date(order.created_at)}`, `Hạn thanh toán: ${date(order.expires_at)}`, `Cộng ví: ${order.delivered ? "Đã hoàn tất" : "Chưa hoàn tất"}`]) text(detail, line, true, rightWidth);
    if (order.approval_note) text(detail, "Ghi chú duyệt: " + order.approval_note, true, rightWidth);
    if (order.status === "pending" && order.expires_at > Date.now()) {
      text(detail, "Duyệt thủ công", false, rightWidth);
      text(detail, "Chỉ duyệt sau khi đã đối soát đúng khoản tiền nhận được. Đơn sẽ được cộng ví và thưởng theo cấu hình đã chốt.", true, rightWidth);
      const note = input(detail, "Ghi chú / mã giao dịch đối soát");
      button(detail, "Xác nhận duyệt đơn", async () => {
        if (!window.confirm(`Xác nhận đã nhận ${money(order.amount)} đ cho đơn ${order.code}? Chỉ duyệt sau khi kiểm tra giao dịch ngân hàng.`)) return;
        await api("sepay/orders/" + order.code + "/approve", { amount: order.amount, note: note.value });
        await reload();
        message("Đã duyệt đơn. Kim Phiếu gốc và thưởng đã cộng vào ví; người chơi online nhận cập nhật tự động.");
      });
    }
    text(detail, "Lịch sử xác thực", false, rightWidth);
    if (!events.length) text(detail, "Chưa có webhook cho đơn này.", true, rightWidth);
    for (const e of events) text(detail, `${date(e.received_at)} · ${e.verdict ? "Thành công" : "Chưa khớp"} · ${reasons[e.reason] || "Đang xử lý"}`, true, rightWidth);
    button(detail, "Làm mới chi tiết", reload);
  }
  button(content, "Làm mới đơn nạp", reload);
}
