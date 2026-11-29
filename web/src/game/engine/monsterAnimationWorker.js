import { MONSTER_CLIPS, createMonsterDeformer } from "./monsterRig.js";
import { createMonsterMesh } from "./monsterMesh.js";

const MAX_FRAME_SIZE = 256;
const MAX_ATLAS_SIZE = 2048;

function closeBitmap(bitmap) {
  try { bitmap?.close?.(); } catch { /* Already transferred or closed. */ }
}

export function monsterAtlasLayout(width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 ||
      width > MAX_FRAME_SIZE || height > MAX_FRAME_SIZE) throw Error("Invalid monster frame size");
  const clips = {};
  let frames = 0;
  for (const [name, clip] of Object.entries(MONSTER_CLIPS)) {
    clips[name] = { start: frames, frames: clip.frames };
    frames += clip.frames;
  }
  const columns = Math.min(8, frames, Math.floor(MAX_ATLAS_SIZE / width));
  const rows = Math.ceil(frames / columns);
  if (rows * height > MAX_ATLAS_SIZE) throw Error("Monster atlas is too large");
  return { width, height, columns, rows, frames, clips,
    atlasWidth: columns * width, atlasHeight: rows * height };
}

// Rasterize the deformed mesh directly into a single RGBA buffer. Canvas
// clipped triangles can leave dark hairlines at their shared edges; replacing
// each pixel once also avoids repeated alpha blending along a mesh seam.
// Bilinear samples interpolate premultiplied colors, retaining bright fur and
// transparent wing edges without a dark outline.
export function rasterizeMonsterFrame(source, width, height, deform,
  output = new Uint8ClampedArray(width * height * 4), offsetX = 0, offsetY = 0,
  outputWidth = width) {
  const { columns, rows, vertices } = createMonsterMesh(width, height, deform);

  const triangle = (a, b, c) => {
    const abx = b[0] - a[0], aby = b[1] - a[1];
    const acx = c[0] - a[0], acy = c[1] - a[1];
    const determinant = abx * acy - aby * acx;
    if (Math.abs(determinant) < 1e-8) return;
    const inverse = 1 / determinant;
    const firstX = Math.max(0, Math.ceil(Math.min(a[0], b[0], c[0]) - 0.5));
    const lastX = Math.min(width - 1, Math.floor(Math.max(a[0], b[0], c[0]) - 0.5));
    const firstY = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]) - 0.5));
    const lastY = Math.min(height - 1, Math.floor(Math.max(a[1], b[1], c[1]) - 0.5));
    for (let y = firstY; y <= lastY; y++) {
      const dy = y + 0.5 - a[1];
      for (let x = firstX; x <= lastX; x++) {
        const dx = x + 0.5 - a[0];
        const wb = (dx * acy - dy * acx) * inverse;
        const wc = (abx * dy - aby * dx) * inverse;
        const wa = 1 - wb - wc;
        if (wa < -1e-7 || wb < -1e-7 || wc < -1e-7) continue;
        const sx = Math.max(0, Math.min(width - 1, wa * a[2] + wb * b[2] + wc * c[2] - 0.5));
        const sy = Math.max(0, Math.min(height - 1, wa * a[3] + wb * b[3] + wc * c[3] - 0.5));
        const x0 = Math.floor(sx), y0 = Math.floor(sy);
        const x1 = Math.min(width - 1, x0 + 1), y1 = Math.min(height - 1, y0 + 1);
        const fx = sx - x0, fy = sy - y0;
        const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy);
        const w01 = (1 - fx) * fy, w11 = fx * fy;
        const p00 = (y0 * width + x0) * 4, p10 = (y0 * width + x1) * 4;
        const p01 = (y1 * width + x0) * 4, p11 = (y1 * width + x1) * 4;
        const a00 = source[p00 + 3] * w00, a10 = source[p10 + 3] * w10;
        const a01 = source[p01 + 3] * w01, a11 = source[p11 + 3] * w11;
        const alpha = a00 + a10 + a01 + a11;
        const target = ((offsetY + y) * outputWidth + offsetX + x) * 4;
        if (alpha > 0.0001) {
          for (let channel = 0; channel < 3; channel++) {
            output[target + channel] = (source[p00 + channel] * a00 + source[p10 + channel] * a10 +
              source[p01 + channel] * a01 + source[p11 + channel] * a11) / alpha;
          }
          output[target + 3] = alpha;
        } else output[target] = output[target + 1] = output[target + 2] = output[target + 3] = 0;
      }
    }
  };

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const index = row * (columns + 1) + column;
      const a = vertices[index], b = vertices[index + 1];
      const c = vertices[index + columns + 1], d = vertices[index + columns + 2];
      triangle(a, b, d);
      triangle(a, d, c);
    }
  }
  return output;
}

// All image reads, mesh work and atlas composition remain inside this worker.
// The input bitmap is a clone; closing it never detaches the game's source art.
export function composeMonsterAtlas(bitmap, options, Canvas = globalThis.OffscreenCanvas) {
  let sourceCanvas = null, atlasCanvas = null;
  try {
    const layout = monsterAtlasLayout(options.width, options.height);
    sourceCanvas = new Canvas(layout.width, layout.height);
    const sourceContext = sourceCanvas.getContext("2d", { willReadFrequently: true });
    atlasCanvas = new Canvas(layout.atlasWidth, layout.atlasHeight);
    const atlasContext = atlasCanvas.getContext("2d");
    if (!sourceContext || !atlasContext) throw Error("Monster animation canvas unavailable");
    sourceContext.imageSmoothingEnabled = true;
    sourceContext.imageSmoothingQuality = "high";
    sourceContext.drawImage(bitmap, 0, 0, layout.width, layout.height);
    const source = sourceContext.getImageData(0, 0, layout.width, layout.height).data;
    const atlas = atlasContext.createImageData(layout.atlasWidth, layout.atlasHeight);
    for (const [name, clip] of Object.entries(layout.clips)) {
      const loop = name === "idle" || name === "walk";
      for (let index = 0; index < clip.frames; index++) {
        const frame = clip.start + index;
        const progress = index / Math.max(1, loop ? clip.frames : clip.frames - 1);
        rasterizeMonsterFrame(source, layout.width, layout.height,
          createMonsterDeformer(options.rig, name, progress), atlas.data,
          frame % layout.columns * layout.width,
          Math.floor(frame / layout.columns) * layout.height, layout.atlasWidth);
      }
    }
    atlasContext.putImageData(atlas, 0, 0);
    return { bitmap: atlasCanvas.transferToImageBitmap(), layout };
  } finally {
    closeBitmap(bitmap);
    if (sourceCanvas) sourceCanvas.width = sourceCanvas.height = 0;
    if (atlasCanvas) atlasCanvas.width = atlasCanvas.height = 0;
  }
}

if (typeof self !== "undefined" && typeof document === "undefined") {
  self.onmessage = ({ data }) => {
    let result = null;
    try {
      result = composeMonsterAtlas(data.bitmap, data.options);
      self.postMessage({ id: data.id, ...result }, [result.bitmap]);
    } catch {
      closeBitmap(result?.bitmap);
      self.postMessage({ id: data.id, error: true });
    }
  };
}
