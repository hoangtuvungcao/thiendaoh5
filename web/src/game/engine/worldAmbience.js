// Scene decoration is independent of actor movement and authoritative positions.
const TAU = Math.PI * 2;
const CELL = 256;
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const fract = value => value - Math.floor(value);

function noise(x, y, salt = 0) {
  let value = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(salt | 0, 2246822519);
  value = Math.imul(value ^ value >>> 13, 1274126177);
  return ((value ^ value >>> 16) >>> 0) / 4294967296;
}

/** Only flexible scenery receives wind; architecture, rock and ice stay still. */
export function ambienceProfile(key = '') {
  key = key.replace(/^prop\//, '');
  if (/^(?:tree[12]|pine[12]|rockPine|skyPine|snowPine|paleTree|peachTree|osmanthusTree|blossom|ancientTree|banyan|mangrove|mossTree|ghostWillow|bamboo)$/.test(key)) {
    return { wind: key === 'bamboo' ? 0.011 : 0.006, leaf: /snow|ghost|mossTree/.test(key) ? null : /blossom|peach/.test(key) ? 0xffb8c8 : 0xb9ce72 };
  }
  if (/^(?:shrub|bush|fern|fernSmall|bigleaf|reeds|tuft|sunflowers|stormGrass|wildflower|flowers|flowerClump[ABC]|alpineClump|reedClump|starGrassClump|starFlowerClump|pinkGrassClump|lilyClump)$/.test(key)) {
    return { wind: 0.022 };
  }
  if (/^(?:bannerRed|bannerBlue|goldBanner|tribalBanner|nvDemonBanner|sealedDemonBanner)$/.test(key)) return { wind: 0.014 };
  if (/^(?:waterfall|fountain)$/.test(key)) return { source: key };
  if (/^(?:mirrorPool|veinPool|bloodPool)$/.test(key)) return { source: 'pool', color: key === 'bloodPool' ? 0xffa1ac : 0xc1f5ff };
  if (/^(?:campfire|bonfire|foxFire|\w*Brazier)$/.test(key)) {
    const color = /soul|fox|jade/i.test(key) ? 0x8ef5d6 : /purple|TuLa/i.test(key) ? 0xdcb6ff : 0xffbf69;
    return { source: 'fire', color, campfire: /campfire|bonfire/.test(key), smoke: !/soul|fox/i.test(key) };
  }
  if (key === 'incense') return { source: 'incense' };
  if (/^(?:lantern|lanternString|twinLantern|redLanternPost|mossLantern|moonLantern|frostLantern|soulLantern|ghostLamp|lampPost|smTinhLienLantern|smUMinhLantern)$/.test(key)) {
    return { source: 'light', color: /ghost|soul|frost|UMinh/i.test(key) ? 0xafe3ff : /moon|TinhLien/i.test(key) ? 0xe4d3ff : 0xffdc91 };
  }
  return null;
}

/** The terrain kit can turn WATER into ice or cloud: those are not ponds. */
export function createLiquidMarkers(layout, kit = {}, tileKinds = { WATER: 4, MARSH: 13 }) {
  if (!layout?.tiles || !(layout.w > 0) || !(layout.h > 0)) return [];
  const markers = [];
  for (let y = 0; y < layout.h; y++) for (let x = 0; x < layout.w; x++) {
    const tile = layout.tiles[y * layout.w + x];
    const material = tile === tileKinds.WATER ? 'water' : tile === tileKinds.MARSH ? 'marsh' : null;
    if (!material || noise(x, y, 71) > 0.42) continue;
    const ground = kit.ground?.[material] ?? material;
    if (/ice|cloud|void|lava|moon|star|jadeCloud/i.test(ground)) continue;
    const seed = noise(x, y, 23);
    markers.push({
      type: 'liquid', x: (x + 0.5) * 32, y: (y + 0.5) * 32,
      left: x * 32, top: y * 32, right: (x + 1) * 32, bottom: (y + 1) * 32,
      seed, color: material === 'marsh' ? 0xb5ded5 : 0xc2f3ff,
    });
  }
  return markers;
}

/** A deterministic pose stays smooth across low frame rates and camera culling. */
export function sceneryWind(time, x, y, seed = 0) {
  const seconds = time / 1000;
  const gust = Math.sin(seconds * 0.78 + x * 0.002 + y * 0.0013);
  return gust * 0.72 + Math.sin(seconds * 1.65 + seed * TAU) * 0.22;
}

class SceneryIndex {
  constructor(records) {
    this.cells = new Map();
    for (const record of records) {
      for (let y = Math.floor(record.top / CELL); y <= Math.floor(record.bottom / CELL); y++) {
        for (let x = Math.floor(record.left / CELL); x <= Math.floor(record.right / CELL); x++) {
          const key = `${x},${y}`;
          const cell = this.cells.get(key);
          if (cell) cell.push(record);
          else this.cells.set(key, [record]);
        }
      }
    }
  }
  query(rect) {
    const found = new Set();
    for (let y = Math.floor(rect.top / CELL); y <= Math.floor(rect.bottom / CELL); y++) {
      for (let x = Math.floor(rect.left / CELL); x <= Math.floor(rect.right / CELL); x++) {
        for (const record of this.cells.get(`${x},${y}`) ?? []) {
          if (record.left <= rect.right && record.right >= rect.left && record.top <= rect.bottom && record.bottom >= rect.top) found.add(record);
        }
      }
    }
    return [...found];
  }
}

function point(record, u, v) {
  if (record.object.flipX) u = 1 - u;
  return [record.left + u * record.width, record.top + v * record.height];
}

function halo(graphics, x, y, radius, color, alpha) {
  graphics.fillStyle(color, alpha * 0.22).fillEllipse(x, y, radius * 3, radius * 2);
  graphics.fillStyle(color, alpha * 0.35).fillEllipse(x, y, radius * 1.8, radius * 1.25);
  graphics.fillStyle(color, alpha).fillEllipse(x, y, radius * 0.7, radius * 0.7);
}

export class WorldAmbience {
  constructor(scene, { layout, definition = {}, kit = {}, props = [], tileKinds, settings = () => ({}) } = {}) {
    this.scene = scene;
    this.settings = settings;
    this.alive = true;
    this.nextDraw = -Infinity;
    this.visibleKey = '';
    this.activeWind = [];
    this.sources = [];
    this.liquids = [];
    this.drawings = new Map();
    this.allWind = [];
    const records = createLiquidMarkers(layout, kit, tileKinds);
    for (const object of props) {
      const key = object.texture?.key;
      const profile = key?.startsWith('prop/') && ambienceProfile(key);
      if (!profile || object.active === false || !object.getBounds || object.blendMode && object.blendMode !== 0) continue;
      const bounds = object.getBounds();
      if (!(bounds.width > 0 && bounds.height > 0)) continue;
      const record = {
        type: profile.wind ? 'wind' : 'source', object, profile,
        key: key.slice(5), x: object.x, y: object.y,
        left: bounds.x, top: bounds.y, right: bounds.right ?? bounds.x + bounds.width,
        bottom: bounds.bottom ?? bounds.y + bounds.height, width: bounds.width, height: bounds.height,
        baseRotation: object.rotation ?? 0, seed: noise(Math.round(object.x), Math.round(object.y), 44),
      };
      records.push(record);
      if (profile.wind) this.allWind.push(record);
    }
    this.index = new SceneryIndex(records);
    this.water = scene.add.graphics().setDepth(-35);
    this.leaves = scene.add.graphics().setDepth(1e5 - 1);
    this.biome = definition.biome;
    this.update = this.update.bind(this);
    this.destroy = this.destroy.bind(this);
    scene.events.on('update', this.update);
    scene.events.once('shutdown', this.destroy);
    scene.events.once('destroy', this.destroy);
  }

  selectVisible(lite) {
    const camera = this.scene.cameras.main;
    const view = camera.worldView;
    const width = view?.width || this.scene.scale.width / camera.zoom;
    const height = view?.height || this.scene.scale.height / camera.zoom;
    const left = view?.width ? view.x : camera.scrollX || 0;
    const top = view?.height ? view.y : camera.scrollY || 0;
    const key = `${Math.floor(left / 64)},${Math.floor(top / 64)},${Math.ceil(width / 64)},${Math.ceil(height / 64)},${lite}`;
    if (key === this.visibleKey) return;
    this.visibleKey = key;
    const cx = left + width / 2, cy = top + height / 2;
    const records = this.index.query({ left: left - 96, top: top - 96, right: left + width + 96, bottom: top + height + 96 });
    records.sort((a, b) => (a.x - cx) ** 2 + (a.y - cy) ** 2 - (b.x - cx) ** 2 - (b.y - cy) ** 2);
    const wind = records.filter(record => record.type === 'wind').slice(0, lite ? 56 : 144);
    const keep = new Set(wind);
    for (const record of this.activeWind) if (!keep.has(record) && record.object.active !== false) record.object.rotation = record.baseRotation;
    for (const graphics of this.drawings.values()) graphics.setVisible(false);
    this.activeWind = wind;
    this.sources = records.filter(record => record.type === 'source').slice(0, lite ? 8 : 20);
    this.liquids = records.filter(record => record.type === 'liquid').slice(0, lite ? 28 : 88);
  }

  update(time) {
    if (!this.alive || !Number.isFinite(time)) return;
    const settings = this.settings() ?? {};
    if (settings.calm) {
      if (!this.calm) this.clearMotion();
      this.calm = true;
      return;
    }
    if (this.calm) {
      this.calm = false;
      this.visibleKey = '';
      this.nextDraw = -Infinity;
    }
    const lite = !!settings.lite;
    this.selectVisible(lite);
    // Flexible scenery is cheap enough to follow the display frame rate.
    for (const record of this.activeWind) {
      if (record.object.active === false) continue;
      record.object.rotation = record.baseRotation + sceneryWind(time, record.x, record.y, record.seed) * record.profile.wind * (lite ? 0.7 : 1);
    }
    // Reuse graphics and bound vector redraws, including on 120/144 Hz screens.
    if (time < this.nextDraw && time >= this.nextDraw - 1000) return;
    this.nextDraw = time + (lite ? 1000 / 18 : 1000 / 30);
    this.drawWater(time);
    this.drawLeaves(time, lite);
    for (const record of this.sources) this.drawSource(record, time, lite);
  }

  drawWater(time) {
    const graphics = this.water.clear().setVisible(this.liquids.length > 0);
    for (const record of this.liquids) {
      const phase = fract(time / (2700 + record.seed * 1600) + record.seed);
      const fade = Math.sin(phase * Math.PI);
      const width = 7 + phase * 15;
      const x = record.x + Math.sin(time / 2300 + record.seed * TAU) * 2;
      const y = record.y + (record.seed - 0.5) * 9;
      graphics.lineStyle(0.85, record.color, fade * 0.35).strokeEllipse(x, y, width, width * 0.25);
      graphics.lineStyle(0.65, record.color, fade * 0.19).lineBetween(x - width * 0.35, y + 5, x + width * 0.2, y + 5);
    }
  }

  drawLeaves(time, lite) {
    const graphics = this.leaves.clear().setVisible(true);
    let budget = lite ? 5 : 16;
    for (const record of this.activeWind) {
      if (!record.profile.leaf || record.object.active === false || record.object.visible === false) continue;
      const phase = fract(time / (7000 + record.seed * 3000) + record.seed);
      // Each tree releases one leaf per cycle; it appears inside its canopy.
      if (phase < 0.18 || phase > 0.94) continue;
      const travel = (phase - 0.18) / 0.76;
      const x = record.x + (record.seed - 0.5) * record.width * 0.45 + Math.sin(travel * 7 + record.seed * TAU) * 7 + travel * 12;
      const y = record.top + record.height * (0.3 + travel * 0.64);
      const alpha = Math.sin(travel * Math.PI) * 0.72;
      const span = 1.8 + Math.sin(travel * 10) * 0.75;
      graphics.fillStyle(record.profile.leaf, alpha).fillTriangle(x - span, y, x + span, y + 1, x + 0.6, y + 3);
      if (--budget <= 0) break;
    }
  }

  drawSource(record, time, lite) {
    const object = record.object;
    if (object.active === false || object.visible === false) {
      this.drawings.get(record)?.setVisible(false);
      return;
    }
    let graphics = this.drawings.get(record);
    if (!graphics) {
      graphics = this.scene.add.graphics().setDepth(object.depth + 0.2);
      this.drawings.set(record, graphics);
    }
    graphics.clear().setVisible(true).setAlpha(clamp(object.alpha ?? 1, 0, 1));
    const seconds = time / 1000;
    const { source, color = 0xffd98a } = record.profile;
    const phase = seconds + record.seed * TAU;
    if (source === 'waterfall' || source === 'fountain') {
      const waterfall = source === 'waterfall';
      for (let i = 0; i < (lite ? 2 : 4); i++) {
        const fall = fract(seconds * (waterfall ? 0.85 : 1.2) + i * 0.27 + record.seed);
        const [x, y] = point(record, (waterfall ? 0.54 : 0.46) - fall * (waterfall ? 0.05 : 0.06) + Math.sin(i * 3) * 0.035, (waterfall ? 0.31 : 0.32) + fall * (waterfall ? 0.43 : 0.29));
        graphics.lineStyle(Math.max(0.7, record.width * 0.009), 0xe1fcff, Math.sin(fall * Math.PI) * 0.65).lineBetween(x, y, x - 0.7, y + record.height * 0.065);
      }
      const [x, y] = point(record, waterfall ? 0.51 : 0.4, waterfall ? 0.82 : 0.63);
      const ripple = fract(seconds * 0.8 + record.seed);
      graphics.lineStyle(0.9, 0xd7fcff, (1 - ripple) * 0.65).strokeEllipse(x, y, record.width * (0.15 + ripple * 0.29), record.height * (0.025 + ripple * 0.06));
      for (let i = 0; i < (lite ? 2 : 4); i++) {
        const splash = fract(seconds * 1.3 + i * 0.27);
        graphics.fillStyle(0xe6fcff, Math.sin(splash * Math.PI) * 0.65).fillCircle(x + (i % 2 ? 1 : -1) * splash * record.width * 0.13, y - Math.sin(splash * Math.PI) * record.height * 0.09, 0.6 + (1 - splash) * 0.65);
      }
      return;
    }
    if (source === 'pool') {
      const [x, y] = point(record, 0.5, 0.56);
      const ripple = fract(seconds * 0.36 + record.seed);
      graphics.lineStyle(0.9, color, Math.sin(ripple * Math.PI) * 0.4).strokeEllipse(x, y, record.width * (0.18 + ripple * 0.35), record.height * (0.04 + ripple * 0.15));
      return;
    }
    if (source === 'light') {
      const anchors = record.key === 'lanternString' ? [[0.25, 0.4], [0.5, 0.47], [0.75, 0.4]] : record.key === 'twinLantern' ? [[0.19, 0.42], [0.8, 0.44]] : [[record.key === 'redLanternPost' ? 0.67 : 0.5, 0.4]];
      for (const [u, v] of anchors) {
        const [x, y] = point(record, u, v);
        halo(graphics, x, y, Math.min(12, record.width * 0.13), color, 0.15 + Math.sin(phase * 1.7 + u * 3) * 0.04);
      }
      return;
    }
    const isFire = source === 'fire';
    const [x, y] = point(record, 0.5, isFire ? record.profile.campfire ? 0.7 : 0.32 : 0.28);
    if (isFire) {
      const radius = clamp(record.width * 0.11, 3, 13);
      const flicker = 0.85 + Math.sin(phase * 6.1) * 0.1 + Math.sin(phase * 10.3) * 0.05;
      halo(graphics, x, y, radius * 1.7, color, 0.16 * flicker);
      for (let i = 0; i < 3; i++) {
        const sway = Math.sin(phase * 3.7 + i * 2.1) * radius * 0.15;
        const dx = (i - 1) * radius * 0.45;
        graphics.fillStyle(color, i === 1 ? 0.52 : 0.32).fillTriangle(x + dx - radius * 0.28, y + radius * 0.2, x + dx + radius * 0.3, y + radius * 0.2, x + dx + sway, y - radius * (0.6 + flicker * 0.65));
      }
      for (let i = 0; i < (lite ? 2 : 4); i++) {
        const rise = fract(seconds * 0.55 + i * 0.27 + record.seed);
        graphics.fillStyle(color, (1 - rise) * 0.75).fillCircle(x + Math.sin(rise * 6 + i * 2) * radius * 0.65, y - rise * radius * 4, 0.65);
      }
    }
    if (!isFire || record.profile.smoke) {
      for (let i = 0; i < (lite ? 2 : 4); i++) {
        const rise = fract(seconds * 0.26 + i * 0.28 + record.seed);
        const radius = 1.5 + rise * Math.min(8, record.width * 0.09);
        graphics.fillStyle(0xd9e2ec, Math.sin(rise * Math.PI) * (isFire ? 0.13 : 0.22)).fillEllipse(x + Math.sin(phase * 0.7 + rise * 4) * rise * 8, y - rise * Math.min(40, record.height * 0.48), radius * 1.5, radius);
      }
    }
  }

  clearMotion() {
    for (const record of this.allWind) if (record.object.active !== false) record.object.rotation = record.baseRotation;
    this.water.clear().setVisible(false);
    this.leaves.clear().setVisible(false);
    for (const graphics of this.drawings.values()) graphics.clear().setVisible(false);
    this.visibleKey = '';
  }

  destroy() {
    if (!this.alive) return;
    this.alive = false;
    this.clearMotion();
    this.scene.events.off('update', this.update);
    this.scene.events.off('shutdown', this.destroy);
    this.scene.events.off('destroy', this.destroy);
    this.water.destroy();
    this.leaves.destroy();
    for (const graphics of this.drawings.values()) graphics.destroy();
    this.drawings.clear();
    this.activeWind = [];
    this.sources = [];
    this.liquids = [];
    this.allWind = [];
    this.index.cells.clear();
  }
}
