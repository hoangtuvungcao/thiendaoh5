import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { prepareNativeShell } from "../tooling/prepare-native-shell.mjs";

const require = createRequire(import.meta.url);
const configureNativeDependencies = require("../tooling/native-shell-dependencies.cjs");

test("native shells contain a connection fallback without duplicating game bundles or dependencies", async () => {
  const outputRoot = await mkdtemp(path.join(tmpdir(), "tkl-native-shell-"));
  try {
    const env = { APP_ENV: "production", GAME_SERVER_URL: "https://game.example.test/play" };
    const desktop = await prepareNativeShell("desktop", { outputRoot, env });
    const mobile = await prepareNativeShell("mobile", { outputRoot, env });
    assert.deepEqual((await readdir(desktop.output)).sort(), ["electron-main.cjs", "native-shell", "package.json", "server-config.json"]);
    const shellFiles = ["icon-512.png", "index.html", "launcher.js", "server-config.js"];
    assert.deepEqual((await readdir(path.join(desktop.output, "native-shell"))).sort(), shellFiles);
    assert.deepEqual((await readdir(mobile.output)).sort(), shellFiles);
    const manifest = JSON.parse(await readFile(path.join(desktop.output, "package.json"), "utf8"));
    assert.equal(manifest.main, "electron-main.cjs");
    assert.equal(Object.hasOwn(manifest, "dependencies"), false);
    assert.equal(Object.hasOwn(manifest, "devDependencies"), false);
    assert.equal(configureNativeDependencies({ appDir: desktop.output }), false);
    assert.equal(JSON.parse(await readFile(path.join(desktop.output, "server-config.json"), "utf8")).serverUrl, env.GAME_SERVER_URL);
    const config = await readFile(path.join(mobile.output, "server-config.js"), "utf8");
    const context = {};
    vm.runInNewContext(config, context);
    assert.equal(context.TKL_NATIVE_SERVER_URL, env.GAME_SERVER_URL);
    const packageConfig = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
    assert.equal(packageConfig.build.directories.app, "build/native-shell/desktop");
    const capacitor = JSON.parse(await readFile(new URL("../capacitor.config.json", import.meta.url), "utf8"));
    assert.equal(capacitor.webDir, "build/native-shell/mobile");
    assert.equal(capacitor.server.errorPath, "index.html");
  } finally {
    await rm(outputRoot, { recursive: true, force: true });
  }
});

test("both native release shells reject a missing or insecure server before preparing files", async () => {
  for (const platform of ["desktop", "mobile"]) {
    for (const env of [
      { APP_ENV: "production" },
      { APP_ENV: "production", GAME_SERVER_URL: "http://game.example.test" },
      { APP_ENV: "production", GAME_SERVER_URL: "https://user:secret@game.example.test" },
    ]) await assert.rejects(prepareNativeShell(platform, { env }));
  }
});

test("native fallback retries the configured server and rejects executable URLs", async () => {
  const script = await readFile(new URL("../native-shell/launcher.js", import.meta.url), "utf8");
  for (const [configured, search, expected] of [
    ["https://game.example.test/play", "", "https://game.example.test/play"],
    ["https://old.example.test", "?server=https%3A%2F%2Fgame.example.test%2F", "https://game.example.test/"],
    ["javascript:alert(1)", "", null],
    ["file:///etc/passwd", "", null],
    ["https://user:secret@game.example.test", "", null],
  ]) {
    const retry = { hidden: true };
    vm.runInNewContext(script, {
      document: { getElementById: () => retry },
      location: { search },
      TKL_NATIVE_SERVER_URL: configured,
      URL, URLSearchParams,
    });
    assert.equal(retry.hidden, expected === null);
    assert.equal(retry.href, expected ?? undefined);
  }
});
