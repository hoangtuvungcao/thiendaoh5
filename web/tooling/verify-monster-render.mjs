// Isolated, real Phaser/Worker smoke. Uses source artwork through a disposable
// Vite server; no account, database, or running game is touched.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const artifacts = mkdtempSync(join(tmpdir(), 'tkl-monster-render-'));
const profile = mkdtempSync(join(tmpdir(), 'tkl-monster-browser-'));
const html = `<!doctype html><meta charset="utf-8"><title>Creature animation QA</title>
<link rel="icon" href="data:,"><style>html,body{margin:0;background:#182238}canvas{display:block}</style>
<div id="app"></div><script>
window.metrics={workers:0,terminated:0,results:0,errors:0};
const OriginalWorker=window.Worker;
if(new URLSearchParams(location.search).has('fallback'))window.Worker=undefined;
else window.Worker=class extends OriginalWorker{
 constructor(...args){super(...args);metrics.workers++;this.addEventListener('message',e=>{if(e.data.bitmap)metrics.results++;if(e.data.error)metrics.errors++;});}
 terminate(){metrics.terminated++;return super.terminate();}};
</script><script type="module">
import {t as phaser} from '/src/game/engine/phaser.js';
import {createMonsterAnimator} from '/src/game/engine/monsterAnimation.js';
const Phaser=phaser(), names=['huyetLang','linhTho','hoangPhong','thachHauVuong','yeuVuongTranMon'];
const fallback=new URLSearchParams(location.search).has('fallback');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function check(ok,message){if(!ok)throw Error(message);}
let scene, actors=[];
const states=[{time:450,phase:0,moving:false,attack:-1,cast:-1,hurt:-1},
 {time:450,phase:Math.PI/2,moving:true,attack:-1,cast:-1,hurt:-1},
 {time:450,phase:0,moving:false,attack:.6,cast:-1,hurt:-1}];
class Scene extends Phaser.Scene{
 preload(){for(const id of names)this.load.image('mob/'+id,'/assets/mob/'+id+'.webp');}
 create(){scene=this;
  for(let row=0;row<3;row++)for(let column=0;column<names.length;column++){
   const id=names[column], key='mob/'+id;
   const sprite=this.add.image(110+column*220,205+row*220,key).setOrigin(.5,.9).setTint(0xf8fbff).setFlipX(column%2===1);
   const height=sprite.height;
   sprite.setScale(155/height);
   const animator=createMonsterAnimator(this,key,{id,boss:column>=3});
   check(fallback?!animator:!!animator,'unexpected animator support '+id);
   actors.push({id,row,sprite,animator,height,ready:fallback});
  }
  window.__monsterQA={run};
 }
 update(){for(const actor of actors){if(!actor.animator)continue;
  const scale=actor.animator.update(actor.sprite,{...states[actor.row],seed:.1});
  if(scale!==null){actor.sprite.setScale(155/actor.height*scale);actor.ready=true;}}}
}
const game=new Phaser.Game({type:Phaser.WEBGL,parent:'app',width:1100,height:690,
 antialias:true,antialiasGL:false,backgroundColor:'#182238',render:{maxTextures:8,preserveDrawingBuffer:true},
 audio:{noAudio:true},scene:[Scene]});
async function run(){
 const deadline=performance.now()+45000;
 while(actors.some(actor=>!actor.ready)){if(performance.now()>deadline)throw Error('Timeout building creature atlases');await sleep(30);}
 for(const actor of actors){check(actor.sprite.originX===.5&&actor.sprite.originY===.9,'sprite origin changed');
  check(actor.sprite.flipX===(names.indexOf(actor.id)%2===1),'sprite facing changed');
  check(Math.abs(actor.sprite.displayHeight-155)<.01,'sprite footprint changed '+actor.id+': '+actor.sprite.displayHeight);
  check(actor.sprite.tintTopLeft===0xf8fbff,'sprite tint changed');}
 const keys=()=>Object.keys(scene.textures.list).filter(key=>key.startsWith('motion/monster/'));
 check(keys().length===(fallback?0:5),'atlas cache was not shared across actors: '+keys().length);
 let estimatedBytes=0;
 for(const key of keys()){
  const texture=scene.textures.get(key), image=texture.source[0].image;
  estimatedBytes+=image.width*image.height*8;
  check(image.width<=2048&&image.height<=2048,'atlas exceeds mobile texture dimensions');
  const canvas=document.createElement('canvas');canvas.width=texture.get(0).width;canvas.height=texture.get(0).height;
  const context=canvas.getContext('2d',{willReadFrequently:true});
  const framePixels=index=>{const frame=texture.get(index);context.clearRect(0,0,canvas.width,canvas.height);
   context.drawImage(image,frame.cutX,frame.cutY,frame.cutWidth,frame.cutHeight,0,0,canvas.width,canvas.height);
   return context.getImageData(0,0,canvas.width,canvas.height).data;};
  const idle=framePixels(0),walk=framePixels(16);let alpha=0,difference=0;
  for(let i=0;i<idle.length;i++){if(i%4===3&&idle[i]>10)alpha++;if(idle[i]!==walk[i])difference++;}
  check(alpha>100,'empty creature atlas '+key);check(difference>20,'walk frame does not deform artwork '+key);
 }
 check(estimatedBytes<=48*1024*1024,'atlas memory estimate exceeds cache budget');
 if(!fallback){for(let column=0;column<names.length;column++){
  const poses=actors.filter(actor=>actor.id===names[column]);
  check(new Set(poses.map(actor=>actor.sprite.texture.key)).size===1,'actors duplicated a shared atlas');
  check(new Set(poses.map(actor=>actor.sprite.frame.name)).size===3,'per-actor poses were not independent');}}
 await sleep(80);
 // ImageBitmap ignores UNPACK_FLIP_Y_WEBGL. Compare an asymmetric creature's
 // rendered silhouette against both source orientations to catch UV regressions.
 const actor=actors[0], w=Math.round(actor.sprite.displayWidth),h=155;
 const capture=document.createElement('canvas');capture.width=w;capture.height=h;
 const ctx=capture.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(game.canvas,actor.sprite.x-actor.sprite.displayWidth*.5,actor.sprite.y-155*.9,
  actor.sprite.displayWidth,155,0,0,w,h);
 const rendered=ctx.getImageData(0,0,w,h).data;
 ctx.clearRect(0,0,w,h);ctx.drawImage(scene.textures.get('mob/huyetLang').source[0].image,0,0,w,h);
 const original=ctx.getImageData(0,0,w,h).data;
 let uprightError=0,invertedError=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4, inv=((h-1-y)*w+x)*4;
  const visible=Math.abs(rendered[i]-24)+Math.abs(rendered[i+1]-34)+Math.abs(rendered[i+2]-56)>45;
  uprightError+=visible!==(original[i+3]>60)?1:0;
  invertedError+=visible!==(original[inv+3]>60)?1:0;
 }
 check(uprightError<invertedError*.65,'creature atlas was vertically flipped: '+uprightError+' vs '+invertedError);
 window.__monsterScreenshotReady=true;
 await new Promise(resolve=>window.__monsterContinue=resolve);
 const atlasCount=keys().length;
 scene.sys.events.emit('shutdown');await sleep(30);
 check(keys().length===0,'generated textures leaked after scene shutdown');
 check(metrics.workers===metrics.terminated,'worker survived scene shutdown');
 for(const id of names)check(scene.textures.exists('mob/'+id),'source artwork was removed');
 const result={fallback,actors:actors.length,atlases:atlasCount,estimatedBytes,uprightError,invertedError,...metrics};
 game.destroy(true);return result;
}
</script>`;

const server = await createServer({ root, configFile: false, logLevel: 'error',
  optimizeDeps: { noDiscovery: true, include: [] },
  plugins: [{ name: 'isolated-monster-qa', configureServer(instance) {
    instance.middlewares.use((req, res, next) => {
      if (!req.url?.startsWith('/__monster_qa')) return next();
      res.setHeader('Content-Type', 'text/html');res.end(html);
    });
  } }], server: { host: '127.0.0.1', port: 0 } });
await new Promise((accept, reject) => {
  server.httpServer.once('error', reject);server.httpServer.listen(0, '127.0.0.1', accept);
});
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
const chrome = spawn(process.env.CHROME_BIN || 'google-chrome', ['--headless=new', '--no-sandbox',
  '--disable-dev-shm-usage', '--enable-unsafe-swiftshader', '--mute-audio', '--no-first-run',
  '--no-default-browser-check', '--remote-debugging-pipe', `--user-data-dir=${profile}`, 'about:blank'],
{ stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] });
let sequence = 0, buffer = '', stderr = '';
const waiting = new Map(), pages = new Map();
chrome.stderr.on('data', (data) => { stderr = (stderr + data).slice(-2000); });
chrome.stdio[4].on('data', (data) => {
  buffer += data.toString();
  for (let end; (end = buffer.indexOf('\0')) >= 0;) {
    const message = JSON.parse(buffer.slice(0, end));buffer = buffer.slice(end + 1);
    if (message.id) {
      const pending = waiting.get(message.id);if (!pending) continue;
      waiting.delete(message.id);clearTimeout(pending.timer);
      message.error ? pending.reject(Error(JSON.stringify(message.error))) : pending.resolve(message.result);
    } else if (message.method === 'Runtime.exceptionThrown') {
      pages.get(message.sessionId)?.exceptions.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    } else if (message.method === 'Network.responseReceived' && message.params.response.status >= 400) {
      pages.get(message.sessionId)?.httpErrors.push(message.params.response.url);
    }
  }
});
function request(method, params = {}, sessionId) {
  const id = ++sequence;
  return new Promise((accept, reject) => {
    const timer = setTimeout(() => { waiting.delete(id);reject(Error(`CDP timeout ${method}: ${stderr}`)); }, 60000);
    waiting.set(id, { resolve: accept, reject, timer });
    chrome.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0');
  });
}
async function evaluate(expression, sessionId, awaitPromise = false) {
  const response = await request('Runtime.evaluate', { expression, returnByValue: true, awaitPromise }, sessionId);
  if (response.exceptionDetails) throw Error(response.exceptionDetails.exception?.description || JSON.stringify(response.exceptionDetails));
  return response.result.value;
}
async function until(expression, sessionId) {
  const deadline = Date.now() + 60000;
  while (!await evaluate(expression, sessionId)) {
    if (Date.now() > deadline) throw Error(`Browser timeout: ${JSON.stringify(pages.get(sessionId))}`);
    await new Promise((accept) => setTimeout(accept, 50));
  }
}

try {
  for (const fallback of [false, true]) {
    const { browserContextId } = await request('Target.createBrowserContext');
    const { targetId } = await request('Target.createTarget', { url: 'about:blank', browserContextId });
    const { sessionId } = await request('Target.attachToTarget', { targetId, flatten: true });
    const page = { fallback, exceptions: [], httpErrors: [] };pages.set(sessionId, page);
    await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable'].map((method) => request(method, {}, sessionId)));
    await request('Emulation.setDeviceMetricsOverride', { width: 1100, height: 690, deviceScaleFactor: 1, mobile: false }, sessionId);
    await request('Page.navigate', { url: `${origin}/__monster_qa${fallback ? '?fallback' : ''}` }, sessionId);
    await until('!!window.__monsterQA', sessionId);
    await evaluate('window.__monsterRun=window.__monsterQA.run();window.__monsterRun.catch(error=>window.__monsterFailure=error.stack);true', sessionId);
    await until('!!window.__monsterScreenshotReady||!!window.__monsterFailure', sessionId);
    const failure = await evaluate('window.__monsterFailure', sessionId);if (failure) throw Error(failure);
    const screenshot = await request('Page.captureScreenshot', { format: 'png' }, sessionId);
    const screenshotPath = join(artifacts, `${fallback ? 'fallback' : 'worker'}.png`);
    writeFileSync(screenshotPath, Buffer.from(screenshot.data, 'base64'));
    await evaluate('window.__monsterContinue();true', sessionId);
    const result = await evaluate('window.__monsterRun', sessionId, true);
    assert.deepEqual(page.exceptions, [], 'uncaught browser exception');
    assert.deepEqual(page.httpErrors, [], 'module or creature asset request failed');
    console.log(JSON.stringify({ ...result, screenshot: screenshotPath }));
    await request('Target.disposeBrowserContext', { browserContextId });
  }
  console.log(JSON.stringify({ passed: 2, artifacts }));
} finally {
  for (const { timer } of waiting.values()) clearTimeout(timer);
  chrome.kill('SIGTERM');
  await new Promise((accept) => { if (chrome.exitCode !== null) accept();else chrome.once('exit', accept); });
  await server.close();
  rmSync(profile, { recursive: true, force: true, maxRetries: 4, retryDelay: 100 });
}
