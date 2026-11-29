// Run only against verify-projects.mjs's temporary server/account. Frame timing
// under headless SwiftShader is deliberately not an FPS or throughput assertion.
import assert from 'node:assert/strict';

async function prepareMovement() {
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const until = async (condition, label) => {
    const deadline = performance.now() + 15000;
    while (!condition()) {
      if (performance.now() > deadline) throw Error(`Movement fixture timed out: ${label}`);
      await pause(80);
    }
  };
  await until(() => {
    const scene = window.TKL?.bridge?.scene;
    return scene?.ctrl && scene.views?.get(scene.selfId) && scene.state()?.players?.get(scene.selfId);
  }, 'scene/controller/player readiness');
  const scene = window.TKL.bridge.scene, ctrl = scene.ctrl;
  // Use the same network action as manual control; never change character state.
  ctrl.manual();
  ctrl.stop();
  ctrl.clear();
  document.activeElement?.blur();
  await until(() => !window.TKL.character.auto && !ctrl.blocked() && ctrl.speed > 0 &&
    scene.views.get(scene.selfId)?.local && !ctrl.moving, 'manual movement readiness');
  const initial = { ...ctrl.pos }, maxDistance = Math.max(1.2, ctrl.speed * 0.9);
  const directions = [
    { key: 'ArrowRight', windowsVirtualKeyCode: 39, dx: 1, dy: 0 },
    { key: 'ArrowLeft', windowsVirtualKeyCode: 37, dx: -1, dy: 0 },
    { key: 'ArrowDown', windowsVirtualKeyCode: 40, dx: 0, dy: 1 },
    { key: 'ArrowUp', windowsVirtualKeyCode: 38, dx: 0, dy: -1 },
  ];
  for (const direction of directions) {
    let from = initial;
    direction.clear = 0;
    for (let distance = 0.15; distance <= maxDistance; distance += 0.15) {
      const to = { x: initial.x + direction.dx * distance, y: initial.y + direction.dy * distance };
      const portal = scene.def.portals?.some((p) => to.x >= p.x - 0.5 && to.x <= p.x + p.w + 0.5 &&
        to.y >= p.y - 0.5 && to.y <= p.y + p.h + 0.5);
      if (portal || ctrl.isBlockedAt(to.x, to.y)) break;
      const resolved = ctrl.q.resolveMove(from, to);
      if (Math.hypot(resolved.x - to.x, resolved.y - to.y) > 0.001) break;
      direction.clear = distance;
      from = to;
    }
  }
  directions.sort((a, b) => b.clear - a.clear);
  const direction = directions[0];
  // Cover the minimum hold and retain a full clamped simulation step for keyup.
  if (direction.clear < Math.max(0.75, ctrl.speed * 0.7 + 0.15)) {
    throw Error(`Movement fixture has no terrain/body-clear lane: ${JSON.stringify({ map: scene.mapId, initial, directions })}`);
  }
  window.__h5MovementCheck?.cleanup?.();
  const fixture = window.__h5MovementCheck = { scene, ctrl, initial, direction, samples: [], errors: [], released: null };
  const onError = (event) => fixture.errors.push(String(event.error?.stack || event.reason || event.message));
  addEventListener('error', onError);
  addEventListener('unhandledrejection', onError);
  let raf, watchdog;
  fixture.sample = (time = performance.now()) => {
    const view = scene.views.get(scene.selfId), server = ctrl.q.serverPos();
    if (window.TKL.bridge.scene !== scene || !view || !server) {
      fixture.errors.push('Scene/player changed during keyboard movement');
      return;
    }
    fixture.samples.push({
      time, x: ctrl.pos.x, y: ctrl.pos.y, vx: view.x / 32, vy: view.y / 32,
      rx: view.c.x / 32, ry: (view.c.y + (view.lift || 0) + (view.perch || 0)) / 32,
      sx: server.x, sy: server.y, phase: view.phase,
      moving: ctrl.moving, walking: view.moving, held: ctrl.keys.has(direction.key.toLowerCase()),
      frame: `${view.spr.texture.key}:${view.spr.frame.name}`,
    });
  };
  const tick = (time) => {
    try { fixture.sample(time); } catch (error) { fixture.errors.push(String(error.stack || error)); }
    raf = requestAnimationFrame(tick);
  };
  fixture.cleanup = () => {
    cancelAnimationFrame(raf);
    clearTimeout(watchdog);
    removeEventListener('error', onError);
    removeEventListener('unhandledrejection', onError);
    delete window.__h5MovementCheck;
  };
  fixture.sample();
  raf = requestAnimationFrame(tick);
  watchdog = setTimeout(fixture.cleanup, 25000);
  return { map: scene.mapId, ...direction };
}

async function holdMovement() {
  const fixture = window.__h5MovementCheck;
  if (!fixture) throw Error('Movement fixture expired before keyboard hold');
  const started = performance.now(), first = fixture.samples[0];
  while (performance.now() - started < 4000) {
    await new Promise((resolve) => setTimeout(resolve, 25));
    const elapsed = performance.now() - started;
    const distance = Math.hypot(fixture.ctrl.pos.x - first.x, fixture.ctrl.pos.y - first.y);
    const stepped = fixture.samples.some((sample) => sample.held && sample.walking && sample.phase > first.phase + 0.01);
    if (elapsed >= 400 && distance >= 0.2 && stepped) return;
    if (distance >= fixture.direction.clear - fixture.ctrl.speed * 0.24 - 0.15) {
      throw Error(`Keyboard hold reached its clear-lane limit: ${JSON.stringify({ elapsed, distance, stepped, clear: fixture.direction.clear })}`);
    }
  }
  throw Error(`Keyboard hold did not produce movement and steps in 4s: ${JSON.stringify(fixture.samples.slice(-4))}`);
}

async function finishMovement() {
  const fixture = window.__h5MovementCheck;
  if (!fixture) throw Error('Movement fixture expired before keyboard release');
  fixture.released = performance.now();
  const deadline = fixture.released + 8000;
  while (performance.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 80));
    const last = fixture.samples.at(-1);
    const released = fixture.samples.filter((sample) => sample.time >= fixture.released + 250);
    const recent = released.filter((sample) => sample.time >= last.time - 450);
    const tail = recent.length >= 3 ? recent : released.slice(-3);
    if (tail.length < 3 || tail.at(-1).time - tail[0].time < 250) continue;
    const settled = tail.every((sample) => !sample.held && !sample.moving && !sample.walking &&
      Math.hypot(sample.x - last.x, sample.y - last.y) < 0.02 && Math.abs(sample.phase - last.phase) < 0.0001);
    const serverGap = Math.hypot(last.x - last.sx, last.y - last.sy);
    const renderGap = Math.hypot(last.x - last.rx, last.y - last.ry);
    if (settled && serverGap < 0.35 && renderGap < 0.12) {
      return { samples: fixture.samples, errors: fixture.errors, serverGap, renderGap };
    }
  }
  throw Error(`Keyboard release did not settle: ${JSON.stringify({ errors: fixture.errors, tail: fixture.samples.slice(-6) })}`);
}

export async function checkH5Movement(command) {
  const evaluate = async (expression, timeout = 25000) => {
    const result = await command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, timeout);
    assert(!result.exceptionDetails, result.exceptionDetails?.exception?.description || JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  let direction;
  try {
    direction = await evaluate(`(${prepareMovement.toString()})()`);
    const { key, windowsVirtualKeyCode } = direction;
    await command('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode });
    try {
      await evaluate(`(${holdMovement.toString()})()`);
    } finally {
      await command('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode });
    }
    const result = await evaluate(`(${finishMovement.toString()})()`);
    assert.deepEqual(result.errors, [], 'Keyboard movement raised browser JavaScript errors');
    const { samples } = result, first = samples[0], last = samples.at(-1);
    assert(samples.length >= 5, `Too few rendered movement samples: ${samples.length}`);
    for (const sample of samples) {
      assert(['x', 'y', 'vx', 'vy', 'rx', 'ry', 'sx', 'sy', 'phase'].every((key) => Number.isFinite(sample[key])),
        `Nonfinite movement sample: ${JSON.stringify(sample)}`);
    }
    const walked = samples.filter((sample) => sample.held && sample.walking);
    const distance = Math.hypot(last.x - first.x, last.y - first.y);
    assert(distance > 0.08, `Keyboard input did not move the player: ${distance} tiles`);
    assert((last.x - first.x) * direction.dx + (last.y - first.y) * direction.dy > 0.05,
      'Keyboard movement went in the wrong direction');
    assert(Math.hypot(last.rx - first.rx, last.ry - first.ry) > 0.05, 'Rendered player did not follow movement');
    assert(Math.hypot(last.sx - first.sx, last.sy - first.sy) > 0.03, 'Authoritative player did not receive movement');
    assert(walked.length > 0 && last.phase > first.phase + 0.01, 'Rendered movement did not advance walking steps');
    for (let index = 1; index < samples.length; index++) {
      assert(samples[index].phase >= samples[index - 1].phase - 0.000001, 'Walking phase jumped backward');
    }
    return {
      map: direction.map, key: direction.key, samples: samples.length, distance: +distance.toFixed(3),
      walkFrames: new Set(walked.map((sample) => sample.frame)).size,
      serverGap: +result.serverGap.toFixed(3), renderGap: +result.renderGap.toFixed(3),
    };
  } finally {
    if (direction) await command('Input.dispatchKeyEvent', {
      type: 'keyUp', key: direction.key, code: direction.key, windowsVirtualKeyCode: direction.windowsVirtualKeyCode,
    }).catch(() => {});
    await evaluate('window.__h5MovementCheck?.cleanup?.()').catch(() => {});
  }
}
