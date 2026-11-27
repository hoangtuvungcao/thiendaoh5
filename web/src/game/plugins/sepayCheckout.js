// Thiên Kiếp Lục — src/game/plugins/sepayCheckout.js
window.__tklSepayReady = false;
async function method(pkg) {
  const { a: target } = await import("../network/api.js");
  const response = await fetch((target.url || "") + "/api/payments/sepay/method" + (pkg ? "?pkg=" + encodeURIComponent(pkg) : ""), { cache: "no-store", credentials: "omit", redirect: "error", signal: AbortSignal.timeout(10e3) });
  if (!response.ok) throw Error("Không kiểm tra được phương thức thanh toán.");
  const data = await response.json();
  if (data.enabled === false) {
    window.__tklSepayReady = false;
    throw Error(data.message || "Thanh toán chưa được người vận hành cấu hình.");
  }
  if (!["sepay", "xu"].includes(data.method)) throw Error("Phương thức thanh toán không hợp lệ.");
  window.__tklSepayReady = data.method === "sepay";
  return data;
}
window.__tklSepay = async (pkg, buyWithXu) => {
  let payment;
  try {
    payment = await method(pkg);
  } catch (error) {
    const { openCheckoutError } = await import("./sepayWindow.js");
    openCheckoutError(error.message);
    return;
  }
  if (payment.method === "xu") {
    if (typeof buyWithXu === "function") return buyWithXu();
    const { openXuCheckout, openCheckoutError } = await import("./sepayWindow.js");
    if (payment.pack) openXuCheckout(payment.pack);
    else openCheckoutError("Gói Kim Phiếu không hợp lệ.");
    return;
  }
  const { openCheckout } = await import("./sepayWindow.js");
  openCheckout(pkg);
};
method().catch(() => {
});
