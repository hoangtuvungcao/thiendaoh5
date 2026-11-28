import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { assetVariantInventory, headMotionInventory, screenArtInventory, screenArtPlugin } from './build/screenArtPlugin.mjs';

// Thiên Kiếp Lục — Vite + React 18
//   web/index.html  -> game (src/main.jsx nạp src/game/** + lớp React)
//   web/admin.html  -> trang quản trị React (src/admin/adminMain.jsx)
//   web/public/     -> icons, manifests, sw.js, styles (copy nguyên vào dist/)
//   web/assets/     -> ảnh/âm thanh (~4.8 GB) KHÔNG copy vào dist; máy chủ Rust phục vụ trực tiếp
const backend = process.env.TKL_BACKEND || "http://127.0.0.1:3000";
const screenArtKeys = screenArtInventory(import.meta.dirname);
const assetVariantKeys = assetVariantInventory(import.meta.dirname);
const headMotionKeys = headMotionInventory(import.meta.dirname);

export default defineConfig({
  root: ".",
  publicDir: "public",
  plugins: [react({ include: /\.jsx$/ }), screenArtPlugin(screenArtKeys)],
  define: {
    __TKL_SCREEN_ART__: JSON.stringify(screenArtKeys),
    __TKL_ASSET_VARIANTS__: JSON.stringify(assetVariantKeys),
    __TKL_HEAD_MOTION__: JSON.stringify(headMotionKeys),
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    proxy: {
      "/api": { target: backend, changeOrigin: true },
      "/ws": { target: backend.replace(/^http/, "ws"), ws: true },
      "/readyz": { target: backend, changeOrigin: true },
      "/admin": { target: backend, changeOrigin: true, bypass: (req) => (req.url === "/admin.html" ? req.url : undefined) },
    },
  },
  worker: {
    format: "es",
    rollupOptions: { output: { entryFileNames: "app/workers/[name].js", chunkFileNames: "app/workers/[name].js" } },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2022",
    // Make the release intent explicit; Vite already defaults to minifying
    // production builds, and source maps must not be shipped with the client.
    minify: true,
    sourcemap: false,
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 20000,
    modulePreload: { polyfill: false },
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        admin: resolve(import.meta.dirname, "admin.html"),
      },
      // Tên file đầu ra dễ đọc, không mã băm
      output: {
        entryFileNames: "app/[name].js",
        chunkFileNames: "app/chunks/[name].js",
        assetFileNames: "app/media/[name][extname]",
      },
      onwarn(warning, warn) {
        if (warning.code === "EVAL" || warning.code === "CIRCULAR_DEPENDENCY") return;
        warn(warning);
      },
    },
  },
});
