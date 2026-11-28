// Capacity driver navigation follows the authoritative native tile catalog.
// Server collision remains authoritative; this only chooses legitimate inputs.
import { buildRouteGeometry, eligibleEnemy, segmentClear as clearCircles, routeCircles } from '../../../tutienpixel/scripts/probe-pixel-scale2-safe-route-lib.mjs';
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export function buildFinalRouteGeometry(world) {
  const geometry = buildRouteGeometry(world), map = geometry.map;
  // Native portals require an explicit enter command. This driver never sends
  // enter during measurement, so proximity alone is not a movement obstacle.
  geometry.circles = geometry.circles.filter(circle => circle.kind !== 'portal');
  const blockedProps = [...(map.decorations ?? []), ...(map.props ?? []).filter(p => !p.seedTask)].filter(p => p.block === true);
  geometry.walkable = p => {
    // Native bottom-centre 16x12 player hitbox. A small margin avoids relying
    // on the server's client-coordinate rounding tolerance at tile boundaries.
    if (![p.x, p.y].every(Number.isFinite) || p.x < 8.1 || p.y < 12.1 || p.x > geometry.width - 8.1 || p.y > geometry.height - .1) return false;
    const left = Math.floor((p.x - 8.1) / 32), right = Math.floor((p.x + 8.1) / 32), top = Math.floor((p.y - 12.1) / 32), bottom = Math.floor((p.y + .1) / 32);
    for (let ty = top; ty <= bottom; ty++) for (let tx = left; tx <= right; tx++) {
      const symbol = map.ground?.[ty]?.[tx], tile = map.legend?.[symbol];
      if (!tile || tile.block === true || blockedProps.some(prop => prop.tx === tx && prop.ty === ty)) return false;
    }
    return true;
  };
  geometry.clearTerrain = (a, b) => {
    const steps = Math.max(1, Math.ceil(distance(a, b)));
    for (let i = 0; i <= steps; i++) if (!geometry.walkable({ x: a.x + (b.x - a.x) * i / steps, y: a.y + (b.y - a.y) * i / steps })) return false;
    return true;
  };
  const nodes = [];
  for (let ty = 0; ty < map.height; ty++) for (let tx = 0; tx < map.width; tx++) {
    const node = { tx, ty, x: tx * 32 + 16, y: ty * 32 + 16, neighbors: [] };
    if (geometry.walkable(node) && geometry.circles.every(circle => distance(node, circle) >= circle.r)) nodes.push(node);
  }
  const indices = new Map(nodes.map((node, i) => [`${node.tx}:${node.ty}`, i]));
  for (const node of nodes) {
    node.neighbors = [];
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const id = indices.get(`${node.tx + dx}:${node.ty + dy}`);
      if (id !== undefined && geometry.clearTerrain(node, nodes[id]) && clearCircles(node, nodes[id], geometry.circles)) node.neighbors.push(id);
    }
  }
  if (!nodes.length) throw new Error('The authoritative combat map has no traversable safe route nodes.');
  geometry.nodes = nodes;
  return geometry;
}
export function chooseFinalIntent(enemies, current, allowedTypes, geometry, index, now) {
  const circles = routeCircles(geometry, enemies, allowedTypes), clear = (a, b) => geometry.clearTerrain(a, b) && clearCircles(a, b, circles, true);
  const safe = p => geometry.walkable(p) && circles.every(c => distance(p, c) >= c.r - .001);
  const candidates = enemies.filter(e => eligibleEnemy(e, allowedTypes) && safe(e)).sort((a, b) => distance(current, a) - distance(current, b));
  for (const enemy of candidates) if (clear(current, enemy)) return { enemy, waypoint: enemy, approachingEnemy: true, avoidingHazard: false };
  let start = -1, best = Infinity;
  for (let i = 0; i < geometry.nodes.length; i++) { const node = geometry.nodes[i], d = distance(current, node); if (d < best && safe(node) && clear(current, node)) { start = i; best = d; } }
  if (start < 0) return { waypoint: current, blocked: true };
  const nodes = geometry.nodes, previous = new Int32Array(nodes.length).fill(-1), queue = [start]; previous[start] = start;
  for (let cursor = 0; cursor < queue.length; cursor++) for (const next of nodes[queue[cursor]].neighbors) if (previous[next] < 0 && safe(nodes[next]) && clearCircles(nodes[queue[cursor]], nodes[next], circles)) { previous[next] = queue[cursor]; queue.push(next); }
  const waypoint = goal => {
    if (clear(current, goal)) return goal;
    let selected = -1, nearest = Infinity;
    for (const id of queue) { const d = distance(nodes[id], goal); if (d < nearest && clear(nodes[id], goal)) { selected = id; nearest = d; } }
    if (selected < 0) return null;
    while (previous[selected] !== start && selected !== start) selected = previous[selected];
    return distance(current, nodes[start]) > 4 ? nodes[start] : nodes[selected];
  };
  for (const enemy of candidates) { const next = waypoint(enemy); if (next) return { enemy, waypoint: next, approachingEnemy: next === enemy, avoidingHazard: next !== enemy }; }
  const offset = (index * 17 + Math.floor(now / 4000) * 29) % queue.length;
  for (let n = 0; n < queue.length; n++) { const goal = nodes[queue[(offset + n) % queue.length]]; if (distance(current, goal) < 24) continue; const next = waypoint(goal); if (next) return { waypoint: next, approachingEnemy: false, avoidingHazard: true }; }
  return { waypoint: current, blocked: true };
}
export function advanceFinalMove(current, target, maximumStep, stopDistance, geometry, enemies, allowedTypes) {
  const length = distance(current, target), step = Math.min(maximumStep, Math.max(0, length - stopDistance));
  const next = length ? { x: current.x + (target.x - current.x) / length * step, y: current.y + (target.y - current.y) / length * step } : { ...current };
  if (!geometry.clearTerrain(current, next) || !clearCircles(current, next, routeCircles(geometry, enemies, allowedTypes), true)) return { ...current, step: 0, blocked: true };
  return { ...next, step, blocked: false };
}
