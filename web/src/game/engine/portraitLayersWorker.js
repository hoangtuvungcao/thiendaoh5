function closeBitmap(bitmap) {
  try { bitmap?.close?.(); } catch { /* Already closed or transferred. */ }
}

function glowColor(color) {
  // Sect accent colors are hexadecimal. Avoid changing the source opacity:
  // only the shadow should have 45% alpha, exactly as the existing portrait.
  const match = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(color);
  if (!match) throw Error("Unsupported portrait accent color");
  const hex = match[1].length === 3 ? [...match[1]].map((c) => c + c).join("") : match[1];
  const value = parseInt(hex, 16);
  return `rgba(${value >> 16 & 255}, ${value >> 8 & 255}, ${value & 255}, 0.45)`;
}

// Exported separately so the drawing and resource lifecycle can be checked
// without starting a browser worker. All canvases stay inside this worker.
export function composePortraitLayers(bitmap, options, Canvas = globalThis.OffscreenCanvas) {
  const canvases = [];
  let front = null, back = null;
  const make = (w, h) => {
    const canvas = new Canvas(w, h);
    canvases.push(canvas);
    const context = canvas.getContext("2d");
    if (!context) throw Error("Portrait 2D context unavailable");
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    return { canvas, context };
  };
  try {
    const { width, height, padding, glow, offsetY, accent, shadow } = options;
    const outerWidth = width + padding * 2, outerHeight = height + padding * 2;
    const face = make(width, height), glowing = make(outerWidth, outerHeight);
    const output = make(outerWidth, outerHeight);
    face.context.drawImage(bitmap, 0, 0, width, height);
    face.context.globalCompositeOperation = "destination-in";
    const fade = face.context.createLinearGradient(0, 0, 0, height);
    fade.addColorStop(0.92, "#000");
    fade.addColorStop(1, "rgba(0,0,0,0)");
    face.context.fillStyle = fade;
    face.context.fillRect(0, 0, width, height);

    glowing.context.shadowColor = glowColor(accent);
    glowing.context.shadowBlur = glow;
    glowing.context.drawImage(face.canvas, padding, padding);
    output.context.shadowColor = shadow;
    output.context.shadowOffsetY = offsetY;
    output.context.drawImage(glowing.canvas, 0, 0);
    front = output.canvas.transferToImageBitmap();

    // transferToImageBitmap supplies a fresh transparent backing store while
    // preserving context state, so one output canvas can produce both layers.
    output.context.drawImage(face.canvas, padding, padding);
    back = output.canvas.transferToImageBitmap();
    return { front, back };
  } catch (error) {
    closeBitmap(front);
    closeBitmap(back);
    throw error;
  } finally {
    closeBitmap(bitmap);
    for (const canvas of canvases) canvas.width = canvas.height = 0;
  }
}

if (typeof self !== "undefined" && typeof document === "undefined") {
  self.onmessage = ({ data }) => {
    let layers = null;
    try {
      layers = composePortraitLayers(data.bitmap, data.options);
      self.postMessage({ id: data.id, ...layers }, [layers.front, layers.back]);
    } catch {
      closeBitmap(layers?.front);
      closeBitmap(layers?.back);
      self.postMessage({ id: data.id, error: true });
    }
  };
}
