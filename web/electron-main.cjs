// Thiên Kiếp Lục — vỏ Desktop (Electron).
// Game là online (máy chủ Rust quyết định logic) và ~4.8 GB ảnh/âm thanh nằm trên máy chủ,
// nên bản desktop mở thẳng máy chủ game. Đổi máy chủ: TKL_SERVER_URL=http://ip:3000
const { app, BrowserWindow, shell } = require("electron");
const path = require("path");

function createWindow() {
  const serverUrl = new URL(process.env.TKL_SERVER_URL || "http://127.0.0.1:3000");
  if (!["http:", "https:"].includes(serverUrl.protocol) || serverUrl.username || serverUrl.password) {
    throw new Error("TKL_SERVER_URL must be an HTTP(S) game server URL without credentials.");
  }
  const win = new BrowserWindow({
    width: 1440,
    height: 860,
    minWidth: 960,
    minHeight: 540,
    title: "Thiên Kiếp Lục — Thế giới tu tiên",
    icon: path.join(__dirname, "dist/icons/icon-512.png"),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, webviewTag: false },
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const target = new URL(url);
      if (["http:", "https:"].includes(target.protocol) && !target.username && !target.password) {
        void shell.openExternal(target.href).catch(() => {});
      }
    } catch {}
    return { action: "deny" };
  });
  const guardNavigation = (event, url) => {
    try {
      const target = new URL(url);
      if (["http:", "https:"].includes(target.protocol) && target.origin === serverUrl.origin && !target.username && !target.password) return;
    } catch {}
    event.preventDefault();
  };
  win.webContents.on("will-navigate", guardNavigation);
  win.webContents.on("will-redirect", guardNavigation);
  win.webContents.on("will-attach-webview", (event) => event.preventDefault());
  win.webContents.session.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  win.webContents.session.setPermissionCheckHandler(() => false);
  win.loadURL(serverUrl.href);
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
