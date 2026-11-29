(() => {
  const retry = document.getElementById("retry");
  try {
    const server = new URL(new URLSearchParams(location.search).get("server") || globalThis.TKL_NATIVE_SERVER_URL);
    if (!["https:", "http:"].includes(server.protocol) || server.username || server.password) return;
    retry.href = server.href;
    retry.hidden = false;
  } catch {}
})();
