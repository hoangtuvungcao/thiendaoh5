// Render the real creature atlas worker against source artwork without a game
// account or backend. Node 22 + Chrome are required; ffmpeg adds a looping GIF.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const webRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const outputIndex = args.indexOf('--output');
const output = resolve(outputIndex >= 0 ? args[outputIndex + 1] :
  join(tmpdir(), 'monster-animation-preview.png'));
const stem = output.replace(/\.png$/i, '');
const withGif = !args.includes('--no-gif');

async function gallery() {
  const { getMonsterRig } = await import('/src/game/engine/monsterRig.js');
  const creatures = [
    ['huyetLang', 'Wolf'], ['linhTho', 'Rabbit'], ['daTru', 'Boar'],
    ['hoangPhong', 'Bee'], ['thachHau', 'Ape'], ['thachHauVuong', 'Stone ape', true],
    ['yeuVuongTranMon', 'Gatekeeper', true], ['phongUng', 'Eagle'],
    ['cuuUMinhVuong', 'Spectral boss', true], ['huyetMang', 'Serpent'],
    ['huKhongKinhVuong', 'Whale', true], ['coMauNuVuong', 'Moth boss', true],
  ];
  const loadImage = (url) => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(Error(`Image unavailable: ${url}`));
    image.src = url;
  });
  const worker = new Worker('/src/game/engine/monsterAnimationWorker.js', { type: 'module' });
  const compose = (bitmap, options, id) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error(`Atlas timed out: ${id}`)), 30000);
    worker.onmessage = ({ data }) => {
      clearTimeout(timer);
      data.error ? reject(Error(`Atlas failed: ${id}`)) : resolve(data);
    };
    worker.onerror = (event) => {
      clearTimeout(timer);
      reject(Error(event.message));
    };
    worker.postMessage({ bitmap, options, id }, [bitmap]);
  });
  const entries = [], report = [];
  try {
    for (const [id, title, boss = false] of creatures) {
      const source = await loadImage(`/assets/mob/${id}.webp`);
      const rig = getMonsterRig(`mob/${id}`, { boss });
      const scale = Math.min(1, (boss ? 256 : 160) / Math.max(source.width, source.height));
      const width = Math.max(1, Math.floor(source.width * scale));
      const height = Math.max(1, Math.floor(source.height * scale));
      const bitmap = await createImageBitmap(source, { resizeWidth: width, resizeHeight: height,
        resizeQuality: 'high' });
      const started = performance.now();
      const result = await compose(bitmap, { width, height, rig }, id);
      entries.push({ id, title, boss, source, rig, ...result });
      report.push({ id, type: rig.type, source: [source.width, source.height],
        frame: [width, height], frames: result.layout.frames,
        buildMs: Math.round(performance.now() - started) });
    }
  } finally {
    worker.terminate();
  }

  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  canvas.style.maxWidth = '100%';
  document.body.append(canvas);
  const text = (value, x, y, size = 15, color = '#d8e9ec') => {
    ctx.font = `600 ${size}px sans-serif`;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  };
  const background = (width, height) => {
    canvas.width = width;
    canvas.height = height;
    ctx.fillStyle = '#0f1c28';
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
  };
  const cell = (entry, x, y, width, height, clip, progress, source = false) => {
    ctx.fillStyle = '#243744';
    ctx.fillRect(x + 3, y + 3, width - 6, height - 6);
    ctx.fillStyle = '#36505b';
    ctx.fillRect(x + 10, y + height - 22, width - 20, 1);
    const scale = Math.min((width - 28) / entry.source.width, (height - 34) / entry.source.height);
    const targetWidth = entry.source.width * scale, targetHeight = entry.source.height * scale;
    const targetX = x + (width - targetWidth) / 2, targetY = y + height - 23 - targetHeight;
    if (source) ctx.drawImage(entry.source, targetX, targetY, targetWidth, targetHeight);
    else {
      const layout = entry.layout, descriptor = layout.clips[clip];
      const loop = clip === 'idle' || clip === 'walk';
      const frame = descriptor.start + Math.min(descriptor.frames - 1,
        Math.floor(progress * (loop ? descriptor.frames : descriptor.frames - 1)));
      ctx.drawImage(entry.bitmap, frame % layout.columns * layout.width,
        Math.floor(frame / layout.columns) * layout.height, layout.width, layout.height,
        targetX, targetY, targetWidth, targetHeight);
    }
  };
  const renderSheet = () => {
    const width = 210, height = 184, columns = [
      ['Source', null, 0], ['Idle', 'idle', 0.25], ['Walk 0', 'walk', 0],
      ['Walk 1/4', 'walk', 0.25], ['Walk 1/2', 'walk', 0.5],
      ['Walk 3/4', 'walk', 0.75], ['Attack', 'attack', 0.6],
    ];
    background(width * columns.length + 20, height * entries.length + 96);
    text('Creature animation · actual source images and generated atlas frames', 12, 25, 19);
    columns.forEach(([label], index) => text(label, index * width + 16, 53));
    entries.forEach((entry, row) => {
      text(`${entry.title} · ${entry.id} · ${entry.rig.type}`, 14, row * height + 78, 12, '#99bac6');
      columns.forEach(([, clip, progress], index) => {
        cell(entry, index * width + 10, row * height + 84, width, height - 22,
          clip, progress, clip === null);
      });
    });
    return canvas.toDataURL('image/png').split(',')[1];
  };
  const renderAnimation = (index, frames = 32) => {
    const width = 260, height = 230;
    background(width * 4 + 20, height * 3 + 64);
    text('Idle → walk → attack · soft joint animation', 14, 26, 19);
    const time = index / frames;
    const clip = time < 0.25 ? 'idle' : time < 0.75 ? 'walk' : 'attack';
    const progress = clip === 'idle' ? time * 4 : clip === 'walk' ? (time - 0.25) * 4 % 1 :
      (time - 0.75) * 4;
    entries.forEach((entry, position) => {
      const x = position % 4 * width + 10, y = Math.floor(position / 4) * height + 52;
      text(`${entry.title} · ${clip}`, x + 7, y - 5, 12, '#99bac6');
      cell(entry, x, y, width, height - 24, clip, progress);
    });
    return canvas.toDataURL('image/png').split(',')[1];
  };
  return { entries, report, renderSheet, renderAnimation };
}

const html = `<!doctype html><meta charset="utf-8"><title>Creature animation preview</title>
<body style="margin:0;background:#0f1c28"><script type="module">
window.monsterPreviewReady=(${gallery.toString()})().then(v=>window.monsterPreview=v);
</script>`;
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname === '/' || pathname === '/preview') {
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(html);
      return;
    }
    const target = resolve(webRoot, `.${pathname}`);
    if (!target.startsWith(webRoot + sep)) throw Error('Path outside web root');
    const content = await readFile(target);
    const mime = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.webp': 'image/webp' };
    response.writeHead(200, { 'Content-Type': mime[extname(target)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store' });
    response.end(content);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const address = `http://127.0.0.1:${server.address().port}/preview`;
const profile = await mkdtemp(join(tmpdir(), 'monster-preview-chrome-'));
const framesDirectory = await mkdtemp(join(tmpdir(), 'monster-preview-frames-'));
let browser, socket;
const requests = new Map();
let commandId = 0;
try {
  browser = spawn(process.env.CHROME_BINARY || '/usr/bin/google-chrome', [
    '--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run',
    '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  const endpoint = await new Promise((resolve, reject) => {
    let log = '';
    const timer = setTimeout(() => reject(Error(`Chrome startup timed out: ${log.slice(-1200)}`)), 15000);
    browser.stderr.on('data', (chunk) => {
      log += chunk;
      const match = log.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    browser.once('error', reject);
    browser.once('exit', (code) => reject(Error(`Chrome exited: ${code}`)));
  });
  const endpointUrl = new URL(endpoint);
  const pages = await fetch(`http://${endpointUrl.host}/json/list`).then(response => response.json());
  const page = pages.find(page => page.type === 'page');
  assert(page?.webSocketDebuggerUrl, 'Chrome page unavailable');
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    const pending = requests.get(message.id);
    if (!pending) return;
    clearTimeout(pending.timer);
    requests.delete(message.id);
    message.error ? pending.reject(Error(JSON.stringify(message.error))) : pending.resolve(message.result);
  });
  const command = (method, params = {}, timeout = 60000) => new Promise((resolve, reject) => {
    const id = ++commandId;
    const timer = setTimeout(() => { requests.delete(id); reject(Error(`CDP timeout: ${method}`)); }, timeout);
    requests.set(id, { resolve, reject, timer });
    socket.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const result = await command('Runtime.evaluate', { expression, awaitPromise: true,
      returnByValue: true });
    assert(!result.exceptionDetails, result.exceptionDetails?.exception?.description);
    return result.result.value;
  };
  await command('Page.enable');
  await command('Page.navigate', { url: address });
  await evaluate(`new Promise((resolve,reject)=>{const t=setInterval(()=>{
    if(window.monsterPreviewReady){clearInterval(t);window.monsterPreviewReady.then(()=>resolve(true),reject)}
  },20);setTimeout(()=>{clearInterval(t);reject(Error('Gallery module unavailable'))},45000)})`);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, Buffer.from(await evaluate('monsterPreview.renderSheet()'), 'base64'));
  const report = await evaluate('monsterPreview.report');
  await writeFile(`${stem}.json`, `${JSON.stringify(report, null, 2)}\n`);
  if (withGif) {
    for (let frame = 0; frame < 32; frame++) {
      const data = await evaluate(`monsterPreview.renderAnimation(${frame},32)`);
      await writeFile(join(framesDirectory, `${String(frame).padStart(3, '0')}.png`), Buffer.from(data, 'base64'));
    }
    const gif = spawn('ffmpeg', ['-v', 'error', '-y', '-framerate', '12', '-i',
      join(framesDirectory, '%03d.png'), '-filter_complex',
      '[0:v]split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a',
      '-loop', '0', `${stem}.gif`], { stdio: ['ignore', 'ignore', 'pipe'] });
    let errors = '';
    gif.stderr.on('data', chunk => { errors += chunk; });
    const code = await new Promise((resolve, reject) => { gif.once('exit', resolve); gif.once('error', reject); });
    assert.equal(code, 0, errors);
  }
  process.stdout.write(`${JSON.stringify({ png: output, gif: withGif ? `${stem}.gif` : null,
    creatures: report }, null, 2)}\n`);
} finally {
  for (const pending of requests.values()) clearTimeout(pending.timer);
  socket?.close();
  if (browser && browser.exitCode === null) {
    browser.kill('SIGTERM');
    await new Promise(resolve => {
      const timer = setTimeout(() => { browser.kill('SIGKILL'); resolve(); }, 3000);
      browser.once('exit', () => { clearTimeout(timer); resolve(); });
    });
  }
  await new Promise(resolve => server.close(resolve));
  await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 150 });
  await rm(framesDirectory, { recursive: true, force: true });
}
