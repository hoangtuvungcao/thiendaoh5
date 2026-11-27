import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// Read-only login-page smoke. Targets are explicit; this never submits credentials.
const targets = process.argv.slice(2);
if (!targets.length) throw new Error('Pass one or more game login URLs.');
const profile = mkdtempSync(join(tmpdir(), 'game-login-smoke-'));
const chrome = spawn(process.env.CHROME_BIN || 'google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu',
  '--mute-audio', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-pipe', `--user-data-dir=${profile}`, 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] });
let sequence = 0;
let buffer = '';
const waiting = new Map();
const sessions = new Map();
const deadlines = new Set();
let stderr = '';
chrome.stderr.on('data', (data) => { stderr = (stderr + data).slice(-4000); });
chrome.stdio[4].on('data', (data) => {
  buffer += data.toString();
  for (let end; (end = buffer.indexOf('\0')) >= 0;) {
    const chunk = buffer.slice(0, end);
    buffer = buffer.slice(end + 1);
    if (!chunk) continue;
    const event = JSON.parse(chunk);
    if (event.id) {
      const pending = waiting.get(event.id);
      if (!pending) continue;
      waiting.delete(event.id);
      clearTimeout(pending.timer);
      event.error ? pending.reject(Error(JSON.stringify(event.error))) : pending.resolve(event.result);
      continue;
    }
    const result = sessions.get(event.sessionId);
    if (!result) continue;
    const details = event.params;
    if (event.method === 'Runtime.exceptionThrown') result.exceptions.push(details.exceptionDetails.exception?.description || details.exceptionDetails.text);
    if (event.method === 'Runtime.consoleAPICalled' && details.type === 'error') result.consoleErrors.push(details.args.map((value) => value.value ?? value.description ?? '').join(' ').slice(0, 500));
    if (event.method === 'Network.responseReceived' && details.response.status >= 400) result.httpErrors.push({ status: details.response.status, url: details.response.url });
    if (event.method === 'Network.loadingFailed' && !details.canceled) result.loadErrors.push({ error: details.errorText, blocked: details.blockedReason });
  }
});

function request(method, params = {}, sessionId) {
  const id = ++sequence;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { waiting.delete(id); reject(Error(`CDP timeout: ${method}. ${stderr}`)); }, 25000);
    waiting.set(id, { resolve, reject, timer });
    chrome.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0');
  });
}

try {
  const results = await Promise.all(targets.map(async (url) => {
    const target = await request('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await request('Target.attachToTarget', { targetId: target.targetId, flatten: true });
    const result = { url, exceptions: [], consoleErrors: [], httpErrors: [], loadErrors: [] };
    sessions.set(sessionId, result);
    await Promise.all(['Page.enable', 'Runtime.enable', 'Network.enable'].map((method) => request(method, {}, sessionId)));
    await request('Page.navigate', { url }, sessionId);
    await new Promise((resolve) => { const timer = setTimeout(() => { deadlines.delete(timer); resolve(); }, 12000); deadlines.add(timer); });
    const { result: dom } = await request('Runtime.evaluate', {
      expression: 'JSON.stringify({title:document.title,ready:document.readyState,canvas:document.querySelectorAll("canvas").length,inputs:document.querySelectorAll("input").length,text:document.body.innerText.slice(0,350)})',
      returnByValue: true,
    }, sessionId);
    result.dom = JSON.parse(dom.value);
    await request('Target.closeTarget', { targetId: target.targetId });
    return result;
  }));
  console.log(JSON.stringify(results, null, 2));
  if (results.some((result) => result.exceptions.length || result.dom.ready !== 'complete')) process.exitCode = 1;
} finally {
  for (const timer of deadlines) clearTimeout(timer);
  for (const { timer, reject } of waiting.values()) { clearTimeout(timer); reject(Error('Browser closed.')); }
  waiting.clear();
  chrome.kill('SIGTERM');
  await new Promise((resolve) => { if (chrome.exitCode !== null) resolve(); else chrome.once('exit', resolve); });
  rmSync(profile, { recursive: true, force: true });
}
