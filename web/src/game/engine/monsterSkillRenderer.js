// Monster attacks keep their server-authored damage footprint, while the
// impact depicts the actual ability. Graphics are the immediate fallback when
// an animation is still loading; no generated canvas texture/upload is needed.
const TILE = 32;
const liveSkills = new WeakMap();
const DIRECTIONAL = new Set([`charge`, `claw`, `sweep`, `blade`, `wind`, `water`]);
const UPRIGHT = new Set([`stomp`, `root`, `flame`, `phoenix`, `frost`, `lightning`, `summon`]);

export function monsterSkillLayout(event, profile) {
  const shape = event.shape ?? {};
  const x = Number(event.x) * TILE, y = Number(event.y) * TILE;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  const dir = Number.isFinite(event.dir) ? event.dir : 0;
  const span = Math.max(0.25, Math.min(24, Number(shape.radius ?? shape.outer ?? shape.length) || 2));
  const directional = shape.kind === `line` || shape.kind === `cone`;
  let points = [{ x: x + (directional ? Math.cos(dir) * span * TILE * 0.5 : 0),
    y: y + (directional ? Math.sin(dir) * span * TILE * 0.5 : 0) }];
  let size = Math.min(380, span * TILE * (directional ? 1 : 2));
  if (shape.kind === `ring`) {
    // Never put a filled blast in the safe centre of an annulus.
    const inner = Math.max(0, Math.min(span, Number(shape.inner) || 0));
    const radius = (inner + span) * TILE * 0.5;
    size = Math.max(18, (span - inner) * TILE * 0.75);
    points = Array.from({ length: 4 }, (_, index) => {
      const angle = dir + index * Math.PI / 2;
      return { x: x + Math.cos(angle) * radius, y: y + Math.sin(angle) * radius };
    });
  }
  return { x, y, dir, span, size: Math.max(24, size), points,
    directional: directional && DIRECTIONAL.has(profile.kind),
    upright: UPRIGHT.has(profile.kind), ring: shape.kind === `ring` };
}

export function warmMonsterSkillVisual(fx, profile) {
  if (!profile) return;
  if (profile.anim) fx.warmMonsterSkillArtwork(profile.anim);
}

function path(graphics, points, close = false) {
  graphics.beginPath().moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) graphics.lineTo(x, y);
  if (close) graphics.closePath();
  graphics.strokePath();
}

function arc(graphics, x, y, radius, start, end) {
  graphics.beginPath().arc(x, y, radius, start, end).strokePath();
}

function radial(graphics, radius, count, rotation = 0, jagged = false) {
  for (let index = 0; index < count; index++) {
    const angle = rotation + index * Math.PI * 2 / count;
    const c = Math.cos(angle), s = Math.sin(angle);
    path(graphics, jagged ? [[c * radius * 0.15, s * radius * 0.15],
      [c * radius * 0.45 - s * radius * 0.12, s * radius * 0.45 + c * radius * 0.12],
      [c * radius * 0.63 + s * radius * 0.08, s * radius * 0.63 - c * radius * 0.08],
      [c * radius, s * radius]] : [[c * radius * 0.25, s * radius * 0.25], [c * radius, s * radius]]);
  }
}

function fallback(fx, profile, layout, point, detailed) {
  const graphics = fx.s.add.graphics().setPosition(point.x, point.y)
    .setDepth(point.y + 3).setAlpha(0.95);
  const radius = Math.max(12, layout.size * 0.38);
  graphics.lineStyle(Math.max(2, Math.min(5, radius / 12)), profile.tint ?? 0xffffff, 1);
  switch (profile.kind) {
    case `charge`:
      graphics.setRotation(layout.dir);
      for (let index = -1; index <= 1; index++) path(graphics,
        [[-radius, index * radius * 0.3], [radius * 0.8, index * radius * 0.3]]);
      path(graphics, [[radius * 0.25, -radius * 0.5], [radius, 0], [radius * 0.25, radius * 0.5]]);
      break;
    case `claw`:
      graphics.setRotation(layout.dir - Math.PI / 4);
      for (let index = -1; index <= 1; index++) path(graphics,
        [[index * radius * 0.3 - radius * 0.25, -radius], [index * radius * 0.3 + radius * 0.1, -radius * 0.1],
          [index * radius * 0.3 - radius * 0.1, radius * 0.8]]);
      break;
    case `stomp`:
      radial(graphics, radius, detailed ? 8 : 5, 0, true);
      arc(graphics, 0, 0, radius * 0.65, 0, Math.PI * 2);
      graphics.setScale(1, 0.6);
      break;
    case `root`:
      for (let index = -1; index <= 1; index++) {
        const x = index * radius * 0.5;
        path(graphics, [[x - radius * 0.15, radius * 0.4], [x + radius * 0.2, 0],
          [x - radius * 0.05, -radius * 0.75], [x + radius * 0.25, -radius]]);
        path(graphics, [[x + radius * 0.1, -radius * 0.25], [x - radius * 0.3, -radius * 0.5]]);
      }
      break;
    case `web`:
      radial(graphics, radius, 6);
      for (const scale of [0.45, 0.8]) path(graphics,
        Array.from({ length: 6 }, (_, index) => [Math.cos(index * Math.PI / 3) * radius * scale,
          Math.sin(index * Math.PI / 3) * radius * scale]), true);
      break;
    case `venom`:
      // Droplets and bubbles remain recognizable before poison art is ready.
      for (const [x, y, size] of [[-0.5, 0.1, 0.24], [0.25, -0.1, 0.4], [0, -0.7, 0.14]]) {
        arc(graphics, x * radius, y * radius, size * radius, 0, Math.PI * 2);
      }
      break;
    case `flame`:
    case `phoenix`:
      path(graphics, [[-radius * 0.55, radius * 0.4], [-radius * 0.7, -radius * 0.1],
        [-radius * 0.2, -radius * 0.7], [0, -radius * 1.35], [radius * 0.35, -radius * 0.45],
        [radius * 0.65, -radius * 0.8], [radius * 0.75, 0], [radius * 0.4, radius * 0.4]], true);
      if (profile.kind === `phoenix`) {
        path(graphics, [[-radius * 1.3, -radius * 0.9], [-radius * 0.85, -radius * 0.15], [0, 0],
          [radius * 0.85, -radius * 0.15], [radius * 1.3, -radius * 0.9]]);
      }
      break;
    case `frost`:
      radial(graphics, radius, 6, -Math.PI / 2);
      for (let index = 0; index < 6; index++) {
        const angle = index * Math.PI / 3;
        const c = Math.cos(angle), s = Math.sin(angle);
        path(graphics, [[c * radius * 0.6 - s * radius * 0.25, s * radius * 0.6 + c * radius * 0.25],
          [c * radius * 0.5, s * radius * 0.5],
          [c * radius * 0.6 + s * radius * 0.25, s * radius * 0.6 - c * radius * 0.25]]);
      }
      break;
    case `lightning`:
      path(graphics, [[radius * 0.2, -radius * 1.9], [-radius * 0.3, -radius * 0.65],
        [radius * 0.2, -radius * 0.65], [-radius * 0.35, radius * 0.2]]);
      radial(graphics, radius * 0.65, 5, 0.3, true);
      break;
    case `summon`:
    case `seal`:
      path(graphics, Array.from({ length: 6 }, (_, index) => [Math.cos(index * Math.PI / 3) * radius,
        Math.sin(index * Math.PI / 3) * radius * 0.6]), true);
      radial(graphics, radius * 0.7, profile.kind === `summon` ? 3 : 4, Math.PI / 2);
      if (profile.kind === `summon`) path(graphics, [[0, 0], [0, -radius * 1.3], [-radius * 0.2, -radius]]);
      break;
    case `charm`:
      arc(graphics, -radius * 0.32, -radius * 0.25, radius * 0.4, Math.PI, Math.PI * 2);
      arc(graphics, radius * 0.32, -radius * 0.25, radius * 0.4, Math.PI, Math.PI * 2);
      path(graphics, [[-radius * 0.72, -radius * 0.25], [0, radius * 0.7], [radius * 0.72, -radius * 0.25]]);
      break;
    case `soul`:
      arc(graphics, 0, -radius * 0.4, radius * 0.5, Math.PI, Math.PI * 2);
      path(graphics, [[-radius * 0.5, -radius * 0.4], [-radius * 0.5, radius * 0.5], [0, radius * 0.25],
        [radius * 0.3, radius * 0.55], [radius * 0.5, -radius * 0.4]]);
      break;
    case `water`:
      for (const offset of [-0.4, 0, 0.4]) arc(graphics, 0, radius * offset, radius * 0.75, Math.PI * 1.1, Math.PI * 1.9);
      graphics.setRotation(layout.dir + Math.PI / 2);
      break;
    case `roar`:
      for (const scale of [0.45, 0.75, 1]) arc(graphics, 0, 0, radius * scale, -Math.PI * 0.65, Math.PI * 0.65);
      graphics.setRotation(layout.dir);
      break;
    case `wind`:
      for (const offset of [-0.25, 0.25]) arc(graphics, radius * offset, 0, radius * 0.75, -Math.PI * 0.65, Math.PI * 0.65);
      graphics.setRotation(layout.dir);
      break;
    case `sweep`:
      arc(graphics, 0, 0, radius, -Math.PI * 0.7, Math.PI * 0.7);
      arc(graphics, radius * 0.15, 0, radius * 0.7, -Math.PI * 0.6, Math.PI * 0.6);
      graphics.setRotation(layout.dir);
      break;
    default: // A blade has a pointed silhouette, never a filled damage shape.
      graphics.setRotation(layout.dir);
      path(graphics, [[-radius, -radius * 0.1], [radius * 0.65, -radius * 0.2], [radius, 0],
        [radius * 0.65, radius * 0.2], [-radius, radius * 0.1]], true);
  }
  fx.s.tweens.add({ targets: graphics, alpha: 0, duration: 540,
    y: graphics.y - (UPRIGHT.has(profile.kind) ? radius * 0.22 : 0),
    ease: `Cubic.easeOut`, onComplete: () => graphics.destroy() });
  return graphics;
}

export function playMonsterSkillVisual(fx, event, profile, detailed = true) {
  if (!profile) return false;
  const layout = monsterSkillLayout(event, profile);
  if (!layout) return false;
  const now = fx.s.time.now;
  const live = (liveSkills.get(fx) ?? []).filter((until) => until > now);
  // The authoritative warning remains visible even in a very crowded fight.
  // Bound simultaneous art/graphics so boss phases cannot flood the scene.
  if (live.length >= 12) return true;
  detailed &&= live.length < 6 && !fx.lite;
  live.push(now + 900), liveSkills.set(fx, live);
  const points = detailed ? layout.points : layout.points.slice(0, 1);
  const loaded = detailed && profile.anim && fx.has(profile.anim);
  if (loaded && layout.directional && !layout.ring) {
    const rendered = fx.hgLine(profile.anim, { x: layout.x - Math.cos(layout.dir) * 8, y: layout.y, bodyH: 0 },
      layout.dir, layout.span * TILE, { fps: 24, alpha: 0.92 });
    if (!rendered) fallback(fx, profile, layout, points[0], detailed);
  } else {
    for (const point of points) {
      const rendered = loaded && fx.anim(profile.anim, point.x, point.y + (layout.upright ? 6 : 0), {
        size: Math.min(420, layout.size * (layout.upright ? 1.2 : 1)),
        oy: layout.upright ? 0.85 : 0.5, fps: 24, depth: point.y + 5,
        ghost: 0, alpha: 0.92,
      });
      if (!rendered) fallback(fx, profile, layout, point, detailed);
    }
  }
  if (detailed) {
    const point = layout.points[0];
    fx.burst(point.x, point.y - 4, profile.tint, 7, Math.min(110, layout.size * 0.45),
      520, profile.part ?? `spark`, 8, { gravity: profile.kind === `root` ? -50 : 90, spin: true });
  }
  return true;
}
