const GRID_COLUMNS = 12;
const GRID_ROWS = 16;
const MIN_AREA_RATIO = 0.12;
const GAIN_STEPS = 8;

// Sample a pose once, then reduce its displacement if a small mesh cell would
// turn inside out. Every joint retains its direction and the source footprint.
export function createMonsterMesh(width, height, deform) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
    throw Error("Invalid monster mesh size");
  }
  const columns = Math.min(GRID_COLUMNS, width), rows = Math.min(GRID_ROWS, height);
  const vertices = [];
  for (let row = 0; row <= rows; row++) {
    for (let column = 0; column <= columns; column++) {
      const u = column / columns, v = row / rows;
      const result = deform(u, v);
      const x = Number(result?.[0]), y = Number(result?.[1]);
      vertices.push([Number.isFinite(x) ? x * width : u * width,
        Number.isFinite(y) ? y * height : v * height, u * width, v * height]);
    }
  }

  const sourceArea = width / columns * height / rows;
  const safeTriangle = (a, b, c, gain) => {
    const abx = b[2] - a[2] + ((b[0] - b[2]) - (a[0] - a[2])) * gain;
    const aby = b[3] - a[3] + ((b[1] - b[3]) - (a[1] - a[3])) * gain;
    const acx = c[2] - a[2] + ((c[0] - c[2]) - (a[0] - a[2])) * gain;
    const acy = c[3] - a[3] + ((c[1] - c[3]) - (a[1] - a[3])) * gain;
    return abx * acy - aby * acx >= sourceArea * MIN_AREA_RATIO;
  };
  const safe = (gain) => {
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const index = row * (columns + 1) + column;
        const a = vertices[index], b = vertices[index + 1];
        const c = vertices[index + columns + 1], d = vertices[index + columns + 2];
        if (!safeTriangle(a, b, d, gain) || !safeTriangle(a, d, c, gain)) return false;
      }
    }
    return true;
  };

  let gain = 1;
  if (!safe(gain)) {
    let low = 0, high = 1;
    for (let step = 0; step < GAIN_STEPS; step++) {
      const middle = (low + high) / 2;
      if (safe(middle)) low = middle;
      else high = middle;
    }
    gain = low;
    for (const vertex of vertices) {
      vertex[0] = vertex[2] + (vertex[0] - vertex[2]) * gain;
      vertex[1] = vertex[3] + (vertex[1] - vertex[3]) * gain;
    }
  }
  return { vertices, columns, rows, gain };
}
