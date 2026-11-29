// Optional real-browser check. Uses local assets and an isolated Vite server;
// never signs in, starts a backend, or changes a running game's state.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { assetVariantInventory, headMotionInventory, screenArtInventory } from "./screen-art-plugin.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const artifactDir = mkdtempSync(join(tmpdir(), "tkl-portrait-render-"));
const profile = mkdtempSync(join(tmpdir(), "tkl-portrait-browser-"));
const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portrait render QA</title><link rel="icon" href="data:,">
<style>html,body{margin:0;overflow:hidden;background:#182238}canvas{display:block;width:100vw;height:100vh}</style>
<div id="app"></div><script>
window.__portraitMetrics={workers:0,terminated:0,workerResults:0,workerErrors:0,bitmaps:[],uploads:[]};
const metrics=window.__portraitMetrics, OriginalWorker=window.Worker, originalBitmap=window.createImageBitmap;
if(new URLSearchParams(location.search).has('fallback'))window.Worker=undefined;
else window.Worker=class extends OriginalWorker{
constructor(...args){super(...args);metrics.workers++;this.addEventListener('message',e=>{if(e.data.front){metrics.workerResults++;metrics.bitmaps.push(e.data.front,e.data.back);}if(e.data.error)metrics.workerErrors++;});}
terminate(){metrics.terminated++;return super.terminate();}};
window.createImageBitmap=async function(...args){const bitmap=await originalBitmap.apply(this,args);metrics.bitmaps.push(bitmap);return bitmap;};
</script><script type="module">
import {t as PortraitCast} from '/src/game/engine/cast.js';
import {t as phaser} from '/src/game/engine/phaser.js';
import {s as settings} from '/src/game/core/settings.js';
const Phaser=phaser(), metrics=window.__portraitMetrics;
settings.calm=false;
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function check(ok,message){if(!ok)throw Error(message);}
async function until(condition,label,ms=18000){const start=performance.now();while(!condition()){if(performance.now()-start>ms)throw Error('Timeout '+label);await sleep(15);}}
const DPR=devicePixelRatio, W=Math.round(innerWidth*DPR), H=Math.round(innerHeight*DPR);
// create.js caps its mobile character stage near 520 CSS px. Testing the
// entire tall viewport would intentionally evict earlier full-size portraits.
const mobileStageHeight=Math.min(H,520*DPR);
const portraitBounds=innerWidth<600
?{x:0,y:H-mobileStageHeight,w:W,h:mobileStageHeight,hb:.72,hf:.94,bx:.84,fx:.5}
:{x:0,y:0,w:W,h:H,hb:.73,hf:.95,bx:.31,fx:.65};
let scene, cast;
class Scene extends Phaser.Scene{
create(){scene=this;
const original=this.textures.addImage.bind(this.textures);
this.textures.addImage=(key,source,...args)=>{if(key.startsWith('cast:')){
const sample=document.createElement('canvas');sample.width=sample.height=32;const ctx=sample.getContext('2d');ctx.drawImage(source,0,0,32,32);const rgba=ctx.getImageData(0,0,32,32).data;let alpha=0;for(let i=3;i<rgba.length;i+=4)if(rgba[i]>10)alpha++;
metrics.uploads.push({key,frame:this.game.loop.frame,width:source.width,height:source.height,alpha});}
return original(key,source,...args);};
cast=new PortraitCast(this,10);cast.place(portraitBounds,DPR);
window.__portraitQA={run};}}
const game=new Phaser.Game({type:Phaser.WEBGL,parent:'app',width:W,height:H,antialias:true,antialiasGL:false,backgroundColor:'#182238',render:{maxTextures:8,preserveDrawingBuffer:true},audio:{noAudio:true},scene:[Scene]});
async function select(sect,gender='nam'){
cast.set(sect,gender);
await until(()=>cast.cur?.sect===sect&&cast.vis===cast.cur&&cast.cur.pts.length===cast.cur.need&&cast.textureJobs.size===0,'selected '+sect);
await until(()=>cast.cur.c.alpha>.99,'crossfade completes '+sect);
await sleep(50);
check(cast.cur.pts.length===2,sect+' missing gender art');
for(const point of cast.cur.pts)for(const key of [point.front.texture.key,point.back.texture.key]){
check(scene.textures.exists(key),'missing '+key);const source=scene.textures.get(key).source[0];check(source.width>0&&source.height>0,'empty '+key);}
check(cast.cur.c.alpha>.99,'selected group remains transparent '+sect);
}
async function run(){
await select('thaiHu');
window.__portraitScreenshotReady=true;
await new Promise(resolve=>{window.__portraitContinue=resolve;});
const initialUploads=metrics.uploads.length;
cast.set('thaiHu','nu');await sleep(650);
check(metrics.uploads.length===initialUploads,'gender swap recomposed cached textures');
await select('tinhLien','nu');
const beforeWarm=metrics.uploads.length;await select('thaiHu');
check(metrics.uploads.length===beforeWarm,'warm repeat generated new textures');
cast.prepare('viemHoang');
await until(()=>cast.textureJobs.size===0,'prepared art');
const beforePrepared=metrics.uploads.length;await select('viemHoang');
check(metrics.uploads.length===beforePrepared,'prepared selection recomposed art');
for(const [index,sect] of ['bangTam','tuLa','uMinh','biNgan','bangTam','tuLa','uMinh','biNgan','minhDuc'].entries()){
cast.set(sect,index%2?'nu':'nam');await sleep(22);}
await select('minhDuc','nu');
await select('bangTam');await select('tuLa','nu');
// Incoming Cubic alpha reaches .99 before outgoing Sine fade completes.
// Pinned textures may exceed the LRU budget until that group is released.
await until(()=>cast.groups.size===1&&cast.textureJobs.size===0,'outgoing portrait released');
check(cast.textureCache.size<=6,'portrait LRU count exceeded: '+cast.textureCache.size);
check(cast.cacheBytes<=cast.cacheBudget,'settled portrait cache exceeded budget');
check(metrics.uploads.every(upload=>upload.alpha>0),'blank texture uploaded');
const perFrame=new Map();for(const upload of metrics.uploads)perFrame.set(upload.frame,(perFrame.get(upload.frame)||0)+1);
check(Math.max(...perFrame.values())<=1,'multiple portrait stages uploaded in one frame');
const cacheEntries=cast.textureCache.size,cacheBytes=cast.cacheBytes;
const from=cast.vis;cast.set('minhDuc','nam');
await until(()=>cast.vis!==from,'crossfade starts');
await sleep(80);const duringFade=cast.groups.size;check(duringFade>=2,'crossfade not observed');
cast.destroy();await sleep(800);
const leftovers=()=>Object.keys(scene.textures.list).filter(key=>key.startsWith('cast:'));
check(cast.groups.size===0&&cast.textureCache.size===0&&cast.textureJobs.size===0,'cast state leaked after destroy');
check(leftovers().length===0,'textures leaked after destroy '+leftovers().join(','));
const beforeCancelUploads=metrics.uploads.length;
const transient=new PortraitCast(scene,10);transient.place(portraitBounds,DPR);transient.set('thaiHu','nam');
await until(()=>transient.textureJobs.size>0,'transient load');
await sleep(5);transient.destroy();await sleep(600);
check(transient.textureJobs.size===0&&transient.groups.size===0,'cancelled cast state leaked');
check(leftovers().length===0,'cancelled job uploaded or leaked textures');
check(metrics.uploads.length===beforeCancelUploads,'cancelled job uploaded after teardown');
const result={width:innerWidth,height:innerHeight,dpr:DPR,fallback:new URLSearchParams(location.search).has('fallback'),
uploads:metrics.uploads.length,maxUploadsPerFrame:Math.max(...perFrame.values()),cacheEntries,cacheBytes,cacheBudget:cast.cacheBudget,
workerCreated:metrics.workers,workerTerminated:metrics.terminated,workerResults:metrics.workerResults,workerErrors:metrics.workerErrors,
openBitmaps:metrics.bitmaps.filter(bitmap=>bitmap.width>0&&bitmap.height>0).length,remainingTextures:leftovers().length,duringFade};
check(result.workerCreated===result.workerTerminated,'worker leaked after teardown');
check(result.openBitmaps===0,'main-thread ImageBitmap remained open');
check(result.fallback?result.workerCreated===0:result.workerResults>0,'wrong worker/fallback path');
game.destroy(true);return result;
}
</script>`;

const server = await createServer({ root, configFile: false, logLevel: "error",
  define: { __TKL_SCREEN_ART__: JSON.stringify(screenArtInventory(root)),
    __TKL_ASSET_VARIANTS__: JSON.stringify(assetVariantInventory(root)),
    __TKL_HEAD_MOTION__: JSON.stringify(headMotionInventory(root)) },
  plugins: [{ name: "isolated-portrait-qa", configureServer(instance) {
    instance.middlewares.use((req, res, next) => {
      if (!req.url?.startsWith("/__portrait_qa")) return next();
      res.setHeader("Content-Type", "text/html");res.end(html);
    });
  } }], server: { host: "127.0.0.1", port: 0 } });
// Vite treats port: 0 as its default port. Listen on the initialized HTTP
// server directly so the operating system supplies a genuinely ephemeral port.
await new Promise((resolve, reject) => {
  server.httpServer.once("error", reject);
  server.httpServer.listen(0, "127.0.0.1", resolve);
});
const address = server.httpServer.address();
const origin = `http://127.0.0.1:${address.port}`;
const chrome = spawn(process.env.CHROME_BIN || "google-chrome", ["--headless=new", "--no-sandbox",
  "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--mute-audio", "--no-first-run",
  "--no-default-browser-check", "--remote-debugging-pipe", `--user-data-dir=${profile}`, "about:blank"],
{ stdio: ["ignore", "ignore", "pipe", "pipe", "pipe"] });
let sequence = 0, buffer = "", stderr = "";
const waiting = new Map(), pages = new Map();
chrome.stderr.on("data", (data) => { stderr = (stderr + data).slice(-2000); });
chrome.stdio[4].on("data", (data) => {
  buffer += data.toString();
  for (let end; (end = buffer.indexOf("\0")) >= 0;) {
    const event = JSON.parse(buffer.slice(0, end));buffer = buffer.slice(end + 1);
    if (event.id) {
      const pending = waiting.get(event.id);if (!pending) continue;
      waiting.delete(event.id);clearTimeout(pending.timer);
      event.error ? pending.reject(Error(JSON.stringify(event.error))) : pending.resolve(event.result);
    } else {
      const page = pages.get(event.sessionId);if (!page) continue;
      if (event.method === "Runtime.exceptionThrown") page.exceptions.push(event.params.exceptionDetails.exception?.description || event.params.exceptionDetails.text);
      if (event.method === "Network.responseReceived" && event.params.response.status >= 400) page.httpErrors.push({ url: event.params.response.url, status: event.params.response.status });
    }
  }
});
function request(method, params = {}, sessionId) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { waiting.delete(id);reject(Error(`CDP timeout ${method}: ${stderr}`)); }, 90000);
    waiting.set(id, { resolve, reject, timer });
    chrome.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + "\0");
  });
}
async function evaluate(expression, sessionId, awaitPromise = false) {
  const value = await request("Runtime.evaluate", { expression, returnByValue: true, awaitPromise }, sessionId);
  if (value.exceptionDetails) throw Error(value.exceptionDetails.exception?.description || JSON.stringify(value.exceptionDetails));
  return value.result.value;
}
async function untilBrowser(expression, sessionId, label) {
  const deadline = Date.now() + 45000;
  while (!await evaluate(expression, sessionId)) {
    if (Date.now() > deadline) throw Error(`Timeout ${label}; ${JSON.stringify(pages.get(sessionId))}`);
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

const results = [];
const requestedCases = new Set(process.argv.slice(2));
try {
  for (const mode of [{ name: "desktop", width: 1066, height: 600, dpr: 1 },
    { name: "mobile", width: 390, height: 844, dpr: 2 }]) {
    for (const fallback of [false, true]) {
      const caseName = `${mode.name}-${fallback ? "fallback" : "worker"}`;
      if (requestedCases.size && !requestedCases.has(caseName)) continue;
      const { browserContextId } = await request("Target.createBrowserContext");
      const { targetId } = await request("Target.createTarget", { url: "about:blank", browserContextId });
      const { sessionId } = await request("Target.attachToTarget", { targetId, flatten: true });
      const page = { mode: mode.name, fallback, exceptions: [], httpErrors: [] };pages.set(sessionId, page);
      await Promise.all(["Page.enable", "Runtime.enable", "Network.enable"].map((method) => request(method, {}, sessionId)));
      await request("Emulation.setDeviceMetricsOverride", { width: mode.width, height: mode.height,
        deviceScaleFactor: mode.dpr, mobile: mode.name === "mobile" }, sessionId);
      await request("Page.navigate", { url: `${origin}/__portrait_qa${fallback ? "?fallback" : ""}` }, sessionId);
      await untilBrowser("!!window.__portraitQA", sessionId, "scene bootstrap");
      await evaluate("window.__portraitRun=window.__portraitQA.run();window.__portraitRun.catch(error=>window.__portraitFailure=error.stack);true", sessionId);
      await untilBrowser("!!window.__portraitScreenshotReady||!!window.__portraitFailure", sessionId, "first portrait");
      const earlyFailure = await evaluate("window.__portraitFailure", sessionId);if (earlyFailure) throw Error(earlyFailure);
      const screenshot = await request("Page.captureScreenshot", { format: "png" }, sessionId);
      const screenshotPath = join(artifactDir, `${mode.name}-${fallback ? "fallback" : "worker"}.png`);
      writeFileSync(screenshotPath, Buffer.from(screenshot.data, "base64"));
      await evaluate("window.__portraitContinue();true", sessionId);
      const result = await evaluate("window.__portraitRun", sessionId, true);
      results.push({ ...result, screenshot: screenshotPath });
      console.log(JSON.stringify(results.at(-1)));
      assert.deepEqual(page.exceptions, [], "uncaught browser exception");
      assert.deepEqual(page.httpErrors, [], "local module or portrait asset request failed");
      await request("Target.disposeBrowserContext", { browserContextId });
    }
  }
  console.log(JSON.stringify({ passed: results.length, artifacts: artifactDir }));
} finally {
  for (const { timer } of waiting.values()) clearTimeout(timer);
  chrome.kill("SIGTERM");
  await new Promise((resolve) => { if (chrome.exitCode !== null) resolve();else chrome.once("exit", resolve); });
  await server.close();
  rmSync(profile, { recursive: true, force: true });
}
