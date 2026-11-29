// Opt-in gameplay regression for verify-projects.mjs's disposable SQL account.
// Chrome/SwiftShader timings are diagnostic; this is not an FPS benchmark.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function installMotionProbe({ automatic, minimumDelay, maximumDelay }) {
  const scene = window.TKL.bridge.scene, ctrl = scene.ctrl, room = scene.room;
  window.__h5CombatMotion?.cleanup?.();
  if (room.capabilities?.moveAck !== true || ctrl.q.moveAck?.() !== true) {
    throw Error(`Movement fixture requires a matching acknowledgement-capable client/server: ${JSON.stringify({capabilities:room.capabilities,controllerMoveAck:ctrl.q.moveAck?.()})}`);
  }
  ctrl.stop();
  ctrl.clear();
  document.activeElement?.blur();
  const directions = [
    { key: 'ArrowRight', windowsVirtualKeyCode: 39, dx: 1, dy: 0 },
    { key: 'ArrowLeft', windowsVirtualKeyCode: 37, dx: -1, dy: 0 },
    { key: 'ArrowDown', windowsVirtualKeyCode: 40, dx: 0, dy: 1 },
    { key: 'ArrowUp', windowsVirtualKeyCode: 38, dx: 0, dy: -1 },
  ];
  const initial = { ...ctrl.pos }, maximumDistance = ctrl.speed * 1.8 + 0.5;
  for (const direction of directions) {
    direction.clear = 0;
    let from = initial;
    for (let distance = 0.1; distance <= maximumDistance; distance += 0.1) {
      const to = { x: initial.x + direction.dx * distance, y: initial.y + direction.dy * distance };
      const portal = scene.def.portals?.some((p) => to.x >= p.x - 0.7 && to.x <= p.x + p.w + 0.7 &&
        to.y >= p.y - 0.7 && to.y <= p.y + p.h + 0.7);
      if (portal || ctrl.isBlockedAt(to.x, to.y)) break;
      const resolved = ctrl.q.resolveMove(from, to);
      if (Math.hypot(resolved.x - to.x, resolved.y - to.y) > 0.001) break;
      direction.clear = distance;
      from = to;
    }
  }
  directions.sort((a, b) => b.clear - a.clear);
  const direction = directions[0];
  const holdMs = Math.min(1400, Math.floor((direction.clear - 0.25) / ctrl.speed * 1000));
  if (holdMs < maximumDelay + 300) throw Error(`No clear lane for delayed movement: ${JSON.stringify({ initial, directions })}`);
  const fixture = window.__h5CombatMotion = {
    scene, ctrl, room, automatic, direction, initial, samples: [], sent: [], acknowledgements: [],
    delivered: [], queued: [], sequence: 0, armed: false, released: null, timer: null,
  };
  const originals = { apply: room._applyState, dispatch: room._dispatchMessage, send: room.send };
  let lastDue = 0, stopped = false, raf, watchdog;
  const drain = () => {
    fixture.timer = null;
    while (fixture.queued.length && fixture.queued[0].due <= performance.now()) {
      const item = fixture.queued.shift();
      item.run();
      fixture.delivered.push({ kind: item.kind, delay: performance.now() - item.received });
    }
    if (fixture.queued.length) fixture.timer = setTimeout(drain, Math.max(0, fixture.queued[0].due - performance.now()));
  };
  const queue = (kind, run) => {
    if (stopped) return run();
    const received = performance.now();
    // Preserve socket arrival order even as the selected latency changes.
    const delay = minimumDelay + (++fixture.sequence % 4) * (maximumDelay - minimumDelay) / 3;
    const due = lastDue = Math.max(lastDue, received + delay);
    fixture.queued.push({ kind, received, due, run });
    if (!fixture.timer) fixture.timer = setTimeout(drain, Math.max(0, due - performance.now()));
  };
  room._applyState = function (...args) {
    queue('state', () => originals.apply.apply(this, args));
  };
  room._dispatchMessage = function (type, data) {
    queue(type, () => {
      originals.dispatch.call(this, type, data);
      if (type === 'moveAck') fixture.acknowledgements.push({ data: { ...data }, at: performance.now(),
        acknowledged: ctrl.prediction.acknowledged, x: ctrl.pos.x, y: ctrl.pos.y });
    });
  };
  room.send = function (type, data, options) {
    const accepted = originals.send.call(this, type, data, options);
    if (['pos', 'auto', 'target'].includes(type)) fixture.sent.push({ type, data: { ...data }, accepted });
    return accepted;
  };
  fixture.sample = (time = performance.now()) => {
    const view = scene.views.get(scene.selfId), server = ctrl.q.serverPos();
    if (window.TKL.bridge.scene !== scene || !view || !server) return;
    fixture.samples.push({ time, x: ctrl.pos.x, y: ctrl.pos.y,
      rx: view.c.x / 32, ry: (view.c.y + (view.lift || 0) + (view.perch || 0)) / 32,
      sx: server.x, sy: server.y, held: fixture.armed && ctrl.keys.has(direction.key.toLowerCase()),
      moving: ctrl.moving, automatic: !!window.TKL.character.auto,
      sequence: ctrl.prediction.sequence, acknowledged: ctrl.prediction.acknowledged,
      awaiting: ctrl.awaitingMove });
  };
  const tick = (time) => { fixture.sample(time); raf = requestAnimationFrame(tick); };
  fixture.cleanup = () => {
    stopped = true;
    clearTimeout(fixture.timer);
    clearTimeout(watchdog);
    cancelAnimationFrame(raf);
    room._applyState = originals.apply;
    room._dispatchMessage = originals.dispatch;
    room.send = originals.send;
    for (const item of fixture.queued.splice(0)) item.run();
    delete window.__h5CombatMotion;
  };
  fixture.replayOldAcknowledgement = () => {
    const old = fixture.acknowledgements.find((ack) => ack.data.s < ctrl.prediction.acknowledged);
    if (!old) throw Error('No older acknowledged movement packet to replay');
    const before = { ...ctrl.pos }, acknowledged = ctrl.prediction.acknowledged, epoch = ctrl.epoch;
    originals.dispatch.call(room, 'moveAck', old.data);
    return { sequence: old.data.s, acknowledged,
      displacement: Math.hypot(ctrl.pos.x - before.x, ctrl.pos.y - before.y),
      epochRetained: ctrl.epoch === epoch, acknowledgedRetained: ctrl.prediction.acknowledged === acknowledged };
  };
  fixture.sample();
  raf = requestAnimationFrame(tick);
  watchdog = setTimeout(fixture.cleanup, 45000);
  return { ...direction, holdMs };
}

function installCombatProbe() {
  window.__h5CombatProbe?.cleanup?.();
  const scene = window.TKL.bridge.scene, fx = scene.fx;
  if (!fx.monsterVisual || !fx.monsterBoom) throw Error('Species skill renderer is missing');
  if (!(fx.monsterWarnings instanceof Map)) throw Error('Authoritative monster warning cleanup is missing');
  const fixture = window.__h5CombatProbe = { scene, events: [], impacts: [], warmups: [], sent: [], coldSpecies: 'daTru' };
  const originals = { play: fx.play, boom: fx.monsterBoom, warmup: fx.monsterWarmup, has: fx.has, send: scene.room.send };
  const brief = (event) => ({ k: event.k, from: event.from, to: event.to,
    monster: event.monster ?? scene.state()?.monsters.get(event.from)?.kind,
    ability: event.ability, name: event.name, dmg: event.dmg, at: performance.now() });
  fx.play = function (events, ...args) {
    fixture.events.push(...events.map(brief));
    return originals.play.call(this, events, ...args);
  };
  let activeImpact;
  fx.has = function (key) {
    // Mask only the active normal-monster impact's texture readiness. This
    // exercises cold-art fallback without deleting textures or inventing FX.
    if (activeImpact?.monster === fixture.coldSpecies && key === activeImpact.anim) {
      activeImpact.coldFallback = true;
      return false;
    }
    return originals.has.call(this, key);
  };
  const renderMethods = ['anim', 'hgLine', 'vfx', 'shapeImg'];
  const renderOriginals = new Map();
  for (const method of renderMethods) {
    if (typeof fx[method] !== 'function') continue;
    renderOriginals.set(method, fx[method]);
    fx[method] = function (...args) {
      const result = renderOriginals.get(method).apply(this, args);
      if (activeImpact) activeImpact.renderCalls.push({ method, key: typeof args[0] === 'string' ? args[0] : null, rendered: !!result });
      return result;
    };
  }
  fx.monsterWarmup = function (event) {
    fixture.warmups.push(brief(event));
    return originals.warmup.call(this, event);
  };
  fx.monsterBoom = function (event) {
    const visual = this.monsterVisual(event), before = new Set(scene.children.list);
    const warning = this.monsterWarnings.get(event.from);
    const impact = activeImpact = { ...brief(event), kind: visual?.kind, anim: visual?.anim,
      warningWasActive: !!warning && !warning.done, renderCalls: [] };
    try {
      impact.handled = originals.boom.call(this, event);
      impact.warningCleared = !this.monsterWarnings.has(event.from);
      impact.windupTintCleared = this.v(event.from)?.spr?.tintTopLeft !== 16756896;
      const created = scene.children.list.filter((child) => !before.has(child));
      impact.created = created.map((child) => ({ type: child.type, texture: child.texture?.key }));
      fixture.impacts.push(impact);
      return impact.handled;
    } finally { activeImpact = null; }
  };
  scene.room.send = function (type, data, options) {
    const accepted = originals.send.call(this, type, data, options);
    if (['target', 'auto'].includes(type)) fixture.sent.push({ type, data: { ...data }, accepted });
    return accepted;
  };
  fixture.cleanup = () => {
    fx.play = originals.play;
    fx.monsterBoom = originals.boom;
    fx.monsterWarmup = originals.warmup;
    fx.has = originals.has;
    scene.room.send = originals.send;
    for (const [method, original] of renderOriginals) fx[method] = original;
    delete window.__h5CombatProbe;
  };
  return { map: scene.mapId, monsters: scene.state().monsters.size };
}

export async function checkH5Combat(command, project) {
  assert.equal(project.name, 'thiendaoh5');
  assert.match(project.origin, /^http:\/\/127\.0\.0\.1:\d+$/, 'Combat fixture must use the disposable loopback server');
  const artwork = [];
  for (const key of ['bcChargeAnim', 'bcStompAnim']) {
    const response = await project.request(`/assets/vfx/${key}.webp`);
    assert.match(response.headers.get('content-type'), /^image\/webp\b/, `Combat artwork must be served as an image: ${key}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert(bytes.length > 100 && bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP',
      `Combat artwork must resolve to real WebP bytes: ${key}`);
    artwork.push({ key, bytes: bytes.length });
  }
  console.log(`  PASS H5 combat artwork HTTP delivery: ${JSON.stringify(artwork)}`);
  const evaluate = async (expression, timeout = 25000) => {
    const evaluated = await command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, timeout);
    assert(!evaluated.exceptionDetails, evaluated.exceptionDetails?.exception?.description || JSON.stringify(evaluated.exceptionDetails));
    return evaluated.result.value;
  };
  const until = async (expression, label, timeout = 20000, onWait) => {
    const deadline = Date.now() + timeout;
    let result;
    do {
      result = await evaluate(expression);
      if (result?.ready ?? result === true) return result;
      await onWait?.(result);
      await pause(180);
    } while (Date.now() < deadline);
    throw Error(`${label}: ${JSON.stringify(result)}`);
  };
  const screenshot = async (name) => {
    if (!process.env.SMOKE_SCREENSHOT_DIR) return;
    await mkdir(process.env.SMOKE_SCREENSHOT_DIR, { recursive: true });
    const shot = await command('Page.captureScreenshot', { format: 'png' });
    await writeFile(path.join(process.env.SMOKE_SCREENSHOT_DIR, name), Buffer.from(shot.data, 'base64'));
  };
  const movement = [];
  const movementAnchor = await evaluate('({...window.TKL.bridge.scene.ctrl.pos})');
  let direction;
  try {
    for (const automatic of [false, true]) {
      if (automatic) {
        await evaluate(`(() => { const c = window.TKL.bridge.scene.ctrl; c.moveTo(${movementAnchor.x}, ${movementAnchor.y}); })()`);
        await until(`(() => { const c = window.TKL.bridge.scene.ctrl, p = c.q.serverPos(); return { ready: !c.moving && !c.awaitingMove && Math.hypot(c.pos.x-${movementAnchor.x},c.pos.y-${movementAnchor.y})<0.3 && Math.hypot(c.pos.x-p.x,c.pos.y-p.y)<0.1, position:{...c.pos}, server:p, goal:c.goal, pending:c.awaitingMove, prediction:{sequence:c.prediction.sequence,acknowledged:c.prediction.acknowledged,samples:c.prediction.samples,steps:c.prediction.steps} }; })()`, 'Real return to the delayed movement start', 20000);
        console.log(`  H5 fixture returned by normal controller path to ${JSON.stringify(movementAnchor)}`);
      }
      await evaluate(`window.TKL.net.send('auto', { on: ${automatic} }); window.TKL.net.send('target', { id: '' }); window.TKL.bridge.scene.ctrl.stop(); window.TKL.bridge.scene.ctrl.clear();`);
      await until(`window.TKL.character.auto === ${automatic}`, 'Automatic/manual mode confirmation');
      const minimumDelay = Number(process.env.SMOKE_H5_DELAY_MIN_MS ?? 200);
      const maximumDelay = Number(process.env.SMOKE_H5_DELAY_MAX_MS ?? 500);
      assert(Number.isFinite(minimumDelay) && minimumDelay >= 0 && Number.isFinite(maximumDelay) && maximumDelay >= minimumDelay && maximumDelay <= 2000,
        'SMOKE_H5_DELAY_MIN_MS/MAX_MS must describe an ordered delay within 0–2000ms');
      direction = await evaluate(`(${installMotionProbe.toString()})(${JSON.stringify({ automatic, minimumDelay, maximumDelay })})`);
      await evaluate('window.__h5CombatMotion.armed = true');
      await command('Input.dispatchKeyEvent', { type: 'keyDown', key: direction.key, code: direction.key, windowsVirtualKeyCode: direction.windowsVirtualKeyCode });
      await pause(direction.holdMs);
      await command('Input.dispatchKeyEvent', { type: 'keyUp', key: direction.key, code: direction.key, windowsVirtualKeyCode: direction.windowsVirtualKeyCode });
      await evaluate("window.__h5CombatMotion.released = performance.now(); window.TKL.net.send('auto', { on: false }); window.TKL.bridge.scene.ctrl.stop(); window.TKL.bridge.scene.ctrl.flush(true)");
      await until(`(() => { const f = window.__h5CombatMotion, c = f.ctrl, p = c.q.serverPos(); return { ready: !window.TKL.character.auto && !c.awaitingMove && performance.now() - f.released > 700 && Math.hypot(c.pos.x - p.x, c.pos.y - p.y) < 0.35, gap: Math.hypot(c.pos.x - p.x, c.pos.y - p.y), acknowledgements: f.acknowledgements.length, pending: c.awaitingMove }; })()`, 'Delayed keyboard movement did not settle');
      const result = await evaluate(`(() => { const f = window.__h5CombatMotion; return { samples: f.samples, released: f.released, sent: f.sent, acknowledgements: f.acknowledgements, delivered: f.delivered, stale: f.replayOldAcknowledgement() }; })()`);
      const held = result.samples.filter((sample) => sample.held);
      assert(held.length >= 4, 'Delayed movement needs rendered samples while the key is held');
      const first = held[0], last = held.at(-1);
      let maximumBackward = 0, maximumRenderedBackward = 0;
      for (let index = 1; index < held.length; index++) {
        const before = held[index - 1], after = held[index];
        maximumBackward = Math.max(maximumBackward, -((after.x - before.x) * direction.dx + (after.y - before.y) * direction.dy));
        maximumRenderedBackward = Math.max(maximumRenderedBackward, -((after.rx - before.rx) * direction.dx + (after.ry - before.ry) * direction.dy));
      }
      const distance = (last.x - first.x) * direction.dx + (last.y - first.y) * direction.dy;
      assert(distance > 0.25, `Delayed keyboard movement made no sustained progress: ${distance}`);
      assert(maximumBackward < 0.3, `Delayed authoritative replies pulled the held player backward ${maximumBackward.toFixed(3)} tiles`);
      assert((last.rx - first.rx) * direction.dx + (last.ry - first.ry) * direction.dy > 0.15, 'Rendered player did not follow sustained delayed input');
      assert(maximumRenderedBackward < 0.35, `Delayed replies pulled the rendered player backward ${maximumRenderedBackward.toFixed(3)} tiles`);
      assert(result.acknowledgements.length >= 2, 'Server must acknowledge movement commands');
      assert(result.sent.some((packet) => packet.type === 'pos' && packet.accepted && packet.data.s > 0 && Number.isSafeInteger(packet.data.e)), 'Movement commands need a sequence and movement epoch');
      assert.equal(result.stale.displacement, 0, 'An old movement acknowledgement moved the player');
      assert(result.stale.epochRetained && result.stale.acknowledgedRetained, 'An old acknowledgement changed movement sequence/epoch');
      if (automatic) assert(held.some((sample) => sample.automatic), 'The automatic movement handoff was not exercised');
      const final = result.samples.at(-1);
      const releaseRollback = Math.max(0, ...result.samples.filter((sample) => sample.time >= result.released)
        .map((sample) => (last.x - sample.x) * direction.dx + (last.y - sample.y) * direction.dy));
      assert(releaseRollback < (automatic ? 0.65 : 0.3), `Releasing input rolled the player back ${releaseRollback.toFixed(3)} tiles`);
      const deliveryDelays = result.delivered.filter((packet) => packet.kind === 'moveAck').map((packet) => packet.delay);
      const summary = { automatic, delay: [minimumDelay, maximumDelay], key: direction.key,
        distance: +distance.toFixed(3), maximumBackward: +maximumBackward.toFixed(3),
        maximumRenderedBackward: +maximumRenderedBackward.toFixed(3),
        releaseRollback: +releaseRollback.toFixed(3),
        acknowledgements: result.acknowledgements.length, staleSequence: result.stale.sequence,
        deliveredAckDelay: [Math.round(Math.min(...deliveryDelays)), Math.round(Math.max(...deliveryDelays))],
        serverGap: +Math.hypot(final.x - final.sx, final.y - final.sy).toFixed(3) };
      movement.push(summary);
      console.log(`  PASS H5 delayed ${automatic ? 'AUTO handoff' : 'manual'} keyboard movement + stale acknowledgement: ${JSON.stringify(summary)}`);
      await evaluate('window.__h5CombatMotion.cleanup()');
      direction = null;
    }

    // Only this fixture account is strengthened/travelled; all attacks, AI and
    // effects below still pass through the real server and current renderer.
    const characters = await project.json('/api/admin/characters?q=SmokeDao', { token: project.env.ADMIN_TOKEN });
    assert.equal(characters.characters.length, 1);
    const accountId = characters.characters[0].accountId ?? characters.characters[0].account_id;
    const adminRoute = `/api/admin/characters/${encodeURIComponent(accountId)}`;
    const admin = (body) => project.json(adminRoute, { token: project.env.ADMIN_TOKEN,
      body: { ...body, reason: 'Disposable browser combat regression fixture' } });
    // Finish leaving first so this fixture does not depend on concurrent
    // online administrator travel and its screen-transition timing.
    await evaluate("window.TKL.net.send('auto', {on:false}); window.TKL.net.send('target', {id:''}); window.TKL.bridge.scene.ctrl.clear(); window.TKL.bridge.scene.ctrl.stop(); window.TKL.bridge.scene.room.leave()", 15000);
    const offlineDeadline = Date.now() + 10000;
    let detached;
    do {
      detached = await project.json(adminRoute, { token: project.env.ADMIN_TOKEN });
      if (detached.online === false) break;
      await pause(180);
    } while (Date.now() < offlineDeadline);
    assert.equal(detached.online, false, 'The isolated character must leave the live room before fixture travel');
    await admin({ action: 'level', realm: 1, layer: 1 });
    await admin({ action: 'heal' });
    const travelled = await admin({ action: 'teleport', mapId: 'bichThao' });
    assert.equal(travelled.character.map, 'bichThao', 'The isolated character must reach the requested combat map');
    const durableTravel = await project.json(adminRoute, { token: project.env.ADMIN_TOKEN });
    assert.equal(durableTravel.character.data.map, 'bichThao', 'The disconnected fixture travel must persist before browser rejoin');
    await command('Page.navigate', { url: project.origin });
    let combatGateEntered = false;
    await until(`(() => {
      const s = window.TKL?.bridge?.scene;
      const ready = !!(s?.mapId === 'bichThao' && s.ctrl?.mapId === 'bichThao' && s.fx && s.views.has(s.selfId) && s.state()?.monsters?.size);
      const button = !ready && [...document.querySelectorAll('button')].find(button => /^\\s*Vào trò chơi\\s*$/.test(button.textContent));
      const entered = !!(button && !button.disabled);
      if (entered) button.click();
      const loading = document.querySelector('#loading, #boot'), style = loading && getComputedStyle(loading);
      const blocked = !document.documentElement || document.documentElement.hasAttribute('data-loading') || (loading && style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0' && loading.getBoundingClientRect().height > 0);
      return { ready, map: s?.mapId, controllerMap: s?.ctrl?.mapId, characterMap: window.TKL?.character?.map,
        entered, canvasGate: !s && !blocked && !!document.querySelector('canvas') && !!document.querySelector('#root, #tkl-react-root') && !performance.getEntriesByName('map:ready').length,
        monsters: s?.state()?.monsters?.size, title: document.title, text: document.body?.innerText?.slice(0,200) ?? '' };
    })()`, 'Combat map/player readiness', 60000, async (state) => {
      combatGateEntered ||= state?.entered;
      if (!combatGateEntered && state?.canvasGate) {
        await command('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 320, y: 515 });
        await command('Input.dispatchMouseEvent', { type: 'mousePressed', x: 320, y: 515, button: 'left', clickCount: 1 });
        await command('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 320, y: 515, button: 'left', clickCount: 1 });
        combatGateEntered = true;
      }
    });
    const initial = await evaluate(`(${installCombatProbe.toString()})()`);
    console.log(`  H5 real combat fixture ready: ${JSON.stringify(initial)}`);
    const encounters = [];
    for (const species of ['daTru', 'baoNhaTruVuong']) {
      await admin({ action: 'heal' });
      const target = await evaluate(`(() => { const s = window.TKL.bridge.scene; s.ctrl.manual(); s.ctrl.stop(); window.TKL.net.send('target', {id: ''}); const targets = [...s.state().monsters].filter(([,m]) => m.kind === ${JSON.stringify(species)} && m.hp > 0).sort(([,a],[,b]) => Math.hypot(a.x-s.ctrl.pos.x,a.y-s.ctrl.pos.y)-Math.hypot(b.x-s.ctrl.pos.x,b.y-s.ctrl.pos.y)); const found = targets[0]; if (!found) throw Error('Missing live species ${species}'); s.ctrl.attack(found[0]); return {id:found[0],species:found[1].kind,x:found[1].x,y:found[1].y}; })()`);
      const expected = species === 'daTru' ? ['charge'] : ['xungPhong', 'diaChan'];
      const deadline = Date.now() + 75000;
      let observed, captured = false, lastHeal = Date.now();
      do {
        observed = await evaluate(`(() => { const f = window.__h5CombatProbe, s = f.scene, c = window.TKL.character; const impacts = f.impacts.filter(e => e.from === ${JSON.stringify(target.id)}); return { ready: ${JSON.stringify(expected)}.every(id => impacts.some(e => e.ability === id && e.handled && (${JSON.stringify(species)} !== 'baoNhaTruVuong' || e.renderCalls.some(call => ['anim','hgLine'].includes(call.method) && call.rendered)))) && f.events.some(e => e.from === s.selfId && e.to === ${JSON.stringify(target.id)} && (e.k === 'atk' || e.k === 'cast')) && f.events.some(e => e.k === 'hit' && e.from === ${JSON.stringify(target.id)} && e.to === s.selfId), impacts, warmups: f.warmups.filter(e => e.from === ${JSON.stringify(target.id)}), hp:c.hp,maxHp:c.stats.maxHp,position:{...s.ctrl.pos},target:s.state().monsters.get(${JSON.stringify(target.id)}),goal:s.ctrl.goal,sent:f.sent.filter(e=>e.type==='target'&&e.data.id===${JSON.stringify(target.id)}) }; })()`);
        if (!captured && observed.impacts.length) {
          await screenshot(`thiendaoh5-${species}-skill.png`);
          captured = true;
        }
        if (observed.ready) break;
        if (Date.now() - lastHeal > 5000 && observed.hp < observed.maxHp * 0.65) {
          await admin({ action: 'heal' });
          lastHeal = Date.now();
        }
        await pause(180);
      } while (Date.now() < deadline);
      assert(observed?.ready, `Live ${species} encounter did not complete: ${JSON.stringify(observed)}`);
      assert(observed.sent.some((packet) => packet.accepted), 'Target selection must reach the live room');
      for (const ability of expected) {
        const impact = observed.impacts.find((event) => event.ability === ability && event.handled);
        assert(impact.kind && impact.anim, `Missing semantic effect profile for ${species}/${ability}`);
        assert(impact.renderCalls.some((call) => ['anim', 'hgLine'].includes(call.method)) || impact.created.some((child) => child.type === 'Graphics'),
          `No semantic animation or immediate geometry rendered for ${species}/${ability}`);
        assert(!impact.renderCalls.some((call) => call.method === 'shapeImg'), `Species impact fell back to generic filled footprint: ${species}/${ability}`);
        assert(impact.warningCleared, `Authoritative impact left its warning active: ${species}/${ability}`);
        assert(observed.warmups.some((event) => event.ability === ability), `Missing authoritative warning for ${species}/${ability}`);
      }
      if (species === 'baoNhaTruVuong') assert(new Set(observed.impacts.filter((event) => expected.includes(event.ability)).map((event) => event.kind)).size >= 2,
        'Boss charge and ground stomp must render different visual actions');
      if (species === 'daTru') assert(observed.impacts.some((event) => event.coldFallback && event.created.some((child) => child.type === 'Graphics')),
        'A live normal-monster skill must render immediate geometry while its art is cold');
      else for (const ability of expected) assert(observed.impacts.some((event) => event.ability === ability && event.renderCalls.some((call) => ['anim', 'hgLine'].includes(call.method) && call.rendered)),
        `Loaded boss skill artwork did not render for ${ability}`);
      encounters.push({ species, target: target.id, abilities: expected.map((ability) => {
        const effect = observed.impacts.find((impact) => impact.ability === ability && impact.handled &&
          (species !== 'baoNhaTruVuong' || impact.renderCalls.some((call) => ['anim', 'hgLine'].includes(call.method) && call.rendered)));
        return { ability, kind: effect.kind, animation: effect.anim, created: effect.created.length,
          warningCleared: effect.warningCleared, windupTintCleared: effect.windupTintCleared };
      }) });
      await evaluate("window.TKL.bridge.scene.ctrl.stop(); window.TKL.net.send('target', { id: '' });");
      console.log(`  PASS H5 live monster/player hits + species skill effects: ${JSON.stringify(encounters.at(-1))}`);
    }
    const result = { generatedAt: new Date().toISOString(),
      scope: 'Disposable local SQL account and real Chrome gameplay; headless SwiftShader timings are not an FPS benchmark.',
      runtime: await evaluate("({userAgent:navigator.userAgent,resourceCount:performance.getEntriesByType('resource').length,build:document.querySelector('meta[name=tkl-build]')?.content??null})"),
      artwork, movement, encounters };
    if (process.env.SMOKE_SCREENSHOT_DIR) await writeFile(path.join(process.env.SMOKE_SCREENSHOT_DIR, 'thiendaoh5-combat-movement.json'), JSON.stringify(result, null, 2) + '\n');
    return result;
  } catch (error) {
    await screenshot('thiendaoh5-combat-failure.png').catch(() => {});
    if (process.env.SMOKE_SCREENSHOT_DIR) {
      const diagnostics = await evaluate(`(() => { const f = window.__h5CombatMotion, c = window.__h5CombatProbe, s = window.TKL?.bridge?.scene, ctrl = s?.ctrl; return { message: ${JSON.stringify(String(error.message))}, artwork: ${JSON.stringify(artwork)}, completedMovement: ${JSON.stringify(movement)}, controller:ctrl ? {position:{...ctrl.pos},server:ctrl.q.serverPos(),moving:ctrl.moving,goal:ctrl.goal,pending:ctrl.awaitingMove,prediction:{sequence:ctrl.prediction.sequence,acknowledged:ctrl.prediction.acknowledged,samples:ctrl.prediction.samples,steps:ctrl.prediction.steps}} : null, movement: f ? { automatic:f.automatic,direction:f.direction,initial:f.initial,released:f.released,samples:f.samples,sent:f.sent,acknowledgements:f.acknowledgements,delivered:f.delivered } : null, combat:c ? {events:c.events,impacts:c.impacts,warmups:c.warmups,sent:c.sent} : null }; })()`).catch(() => null);
      if (diagnostics) await writeFile(path.join(process.env.SMOKE_SCREENSHOT_DIR, 'thiendaoh5-combat-failure.json'), JSON.stringify(diagnostics, null, 2) + '\n').catch(() => {});
    }
    throw error;
  } finally {
    if (direction) await command('Input.dispatchKeyEvent', { type: 'keyUp', key: direction.key, code: direction.key,
      windowsVirtualKeyCode: direction.windowsVirtualKeyCode }).catch(() => {});
    await evaluate("window.__h5CombatMotion?.cleanup?.(); window.__h5CombatProbe?.cleanup?.(); window.TKL?.bridge?.scene?.ctrl?.clear(); window.TKL?.bridge?.scene?.ctrl?.stop(); window.TKL?.net?.send('auto', {on:false}); window.TKL?.net?.send('target', {id:''});").catch(() => {});
  }
}
