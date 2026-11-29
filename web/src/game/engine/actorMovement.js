// Actor bodies use map coordinates at their feet. Sprite size, weapons and
// cosmetic wings must never make an actor block a wider piece of the map.
export const PLAYER_BODY_RADIUS = 0.3;
export const MONSTER_BODY_RADIUS = 0.3;
export const BOSS_BODY_RADIUS = 0.6;

export function actorBodyRadius(boss = false) {
  return boss ? BOSS_BODY_RADIUS : MONSTER_BODY_RADIUS;
}

const EPSILON = 1e-9;
const CONTACT_GAP = 1e-4;
const MAX_CONTACTS = 3;

function validBody(body) {
  return body && Number.isFinite(body.x) && Number.isFinite(body.y)
    && Number.isFinite(body.radius) && body.radius >= 0;
}

// A cached center grid keeps per-frame local prediction independent of the
// total room population. Bodies may carry an id for excluding the mover.
export class ActorBodyIndex {
  constructor(bodies = [], cellSize = 2) {
    this.cellSize = Number.isFinite(cellSize) && cellSize >= 0.25 ? cellSize : 2;
    this.rebuild(bodies);
  }

  rebuild(bodies) {
    this.bodies = Array.from(bodies || []);
    this.cells = new Map();
    this.bodyCells = [];
    this.maxRadius = 0;
    this.bodies.forEach((body, index) => this.insert(index, body));
    return this;
  }

  insert(index, body) {
    if (!validBody(body)) {
      this.bodyCells[index] = null;
      return;
    }
    const key = `${Math.floor(body.x / this.cellSize)},${Math.floor(body.y / this.cellSize)}`;
    let cell = this.cells.get(key);
    if (!cell) this.cells.set(key, cell = []);
    cell.push(index);
    this.bodyCells[index] = key;
    this.maxRadius = Math.max(this.maxRadius, body.radius);
  }

  update(index, body) {
    if (!Number.isInteger(index) || index < 0 || index >= this.bodies.length) return;
    const oldKey = this.bodyCells[index];
    const oldCell = this.cells.get(oldKey);
    if (oldCell) {
      const at = oldCell.indexOf(index);
      if (at >= 0) oldCell.splice(at, 1);
      if (!oldCell.length) this.cells.delete(oldKey);
    }
    this.bodies[index] = body;
    this.insert(index, body);
  }

  nearby(fromX, fromY, toX, toY, radius, excludeId = null) {
    if (![fromX, fromY, toX, toY, radius].every(Number.isFinite)) return [];
    radius = Math.max(0, radius);
    // Sliding can leave the original segment's rectangle. Query the complete
    // movement budget around the start so those secondary contacts stay solid.
    const travel = Math.hypot(toX - fromX, toY - fromY);
    const padding = travel + radius + this.maxRadius + CONTACT_GAP;
    const minX = fromX - padding;
    const minY = fromY - padding;
    const maxX = fromX + padding;
    const maxY = fromY + padding;
    const cellMinX = Math.floor(minX / this.cellSize);
    const cellMinY = Math.floor(minY / this.cellSize);
    const cellMaxX = Math.floor(maxX / this.cellSize);
    const cellMaxY = Math.floor(maxY / this.cellSize);
    const result = [];
    const collect = (index) => {
      const body = this.bodies[index];
      if (!validBody(body) || (excludeId != null && body.id === excludeId)) return;
      const reach = travel + radius + body.radius + CONTACT_GAP;
      if (body.x >= fromX - reach && body.x <= fromX + reach
        && body.y >= fromY - reach && body.y <= fromY + reach) {
        result.push(body);
      }
    };
    // A malformed/teleport-sized query must not walk unbounded grid cells.
    const count = (cellMaxX - cellMinX + 1) * (cellMaxY - cellMinY + 1);
    if (!Number.isFinite(count) || count > 4096
      || ![cellMinX, cellMinY, cellMaxX, cellMaxY].every(Number.isSafeInteger)) {
      this.bodies.forEach((_, index) => collect(index));
    } else {
      for (let x = cellMinX; x <= cellMaxX; x++) {
        for (let y = cellMinY; y <= cellMaxY; y++) {
          const cell = this.cells.get(`${x},${y}`);
          if (cell) cell.forEach(collect);
        }
      }
    }
    return result;
  }
}

// Move only this body: sweep to the first contact, then spend the remaining
// movement along its tangent. Existing spawn overlaps may separate freely,
// but cannot be made deeper. Callers exclude dead actors and the mover itself.
// canOccupy is an optional static-map guard for every accepted position.
export function resolveActorMovement({
  fromX, fromY, toX, toY, radius = PLAYER_BODY_RADIUS, bodies = [], canOccupy = null,
}) {
  if (![fromX, fromY, toX, toY].every(Number.isFinite)) return { x: fromX, y: fromY };
  radius = Number.isFinite(radius) ? Math.max(0, radius) : PLAYER_BODY_RADIUS;
  let x = fromX;
  let y = fromY;
  let dx = toX - fromX;
  let dy = toY - fromY;
  for (let iteration = 0; iteration < MAX_CONTACTS; iteration++) {
    const lengthSquared = dx * dx + dy * dy;
    if (!Number.isFinite(lengthSquared)) break;
    if (lengthSquared <= EPSILON * EPSILON) break;
    let fraction = 1;
    let normalX = 0;
    let normalY = 0;
    let collided = false;
    let contactBody = null;
    for (const body of bodies) {
      if (!validBody(body)) continue;
      const offsetX = x - body.x;
      const offsetY = y - body.y;
      const separationSquared = offsetX * offsetX + offsetY * offsetY;
      const reach = radius + body.radius + CONTACT_GAP;
      const outside = separationSquared - reach * reach;
      const inward = offsetX * dx + offsetY * dy;
      // This also permits any direction from exactly coincident spawn feet.
      if (inward >= -EPSILON) continue;
      let hit = 0;
      if (outside > EPSILON) {
        const discriminant = inward * inward - lengthSquared * outside;
        if (discriminant < 0) continue;
        hit = (-inward - Math.sqrt(discriminant)) / lengthSquared;
        if (hit < 0 || hit > fraction) continue;
      }
      if (hit > fraction) continue;
      if (collided && hit === fraction
        && (body.x > contactBody.x || (body.x === contactBody.x
          && (body.y > contactBody.y || (body.y === contactBody.y && body.radius >= contactBody.radius))))) continue;
      const hitX = offsetX + dx * hit;
      const hitY = offsetY + dy * hit;
      const normalLength = Math.hypot(hitX, hitY);
      if (normalLength <= EPSILON) continue;
      fraction = hit;
      normalX = hitX / normalLength;
      normalY = hitY / normalLength;
      collided = true;
      contactBody = body;
    }
    const nextX = x + dx * fraction;
    const nextY = y + dy * fraction;
    if (canOccupy && !canOccupy(nextX, nextY)) break;
    x = nextX;
    y = nextY;
    if (!collided) break;
    dx *= 1 - fraction;
    dy *= 1 - fraction;
    const intoBody = Math.min(0, dx * normalX + dy * normalY);
    dx -= normalX * intoBody;
    dy -= normalY * intoBody;
  }
  return { x, y };
}
