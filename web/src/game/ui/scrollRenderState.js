// Recompute the frame every tick so parent tweens and nested scroll cameras
// stay in sync, but only invoke Phaser setters when their values change.
export function placeScrollCamera(scroller, transform, clip, area) {
  const camera = scroller.cam, content = scroller.content.c;
  const visible = transform.shown && clip.w >= 1 && clip.h >= 1 && transform.alpha > 0.01;
  const alpha = Math.min(1, transform.alpha);
  const x = Math.round(clip.x), y = Math.round(clip.y);
  const width = Math.max(1, Math.round(clip.w)), height = Math.max(1, Math.round(clip.h));
  const zoom = Math.max(0.01, transform.s);
  const scrollX = (scroller.axis === "x" ? scroller.pos * scroller.k : 0) + (x - area.x) / zoom;
  const scrollY = (scroller.axis === "y" ? scroller.pos * scroller.k : 0) + (y - area.y) / zoom;
  if (camera.visible !== visible) camera.setVisible(visible);
  if (content.alpha !== alpha) content.setAlpha(alpha);
  if (camera.x !== x || camera.y !== y || camera.width !== width || camera.height !== height) camera.setViewport(x, y, width, height);
  if (camera.zoomX !== zoom || camera.zoomY !== zoom) camera.setZoom(zoom);
  if (camera.scrollX !== scrollX || camera.scrollY !== scrollY) camera.setScroll(scrollX, scrollY);
}

export function placeScrollBarSlice(slice, x, y, width, height, angle, visible) {
  if (slice.visible !== visible) slice.setVisible(visible);
  if (slice.x !== x || slice.y !== y) slice.setPosition(x, y);
  if (slice.angle !== angle) slice.setAngle(angle);
  // NineSlice clamps to its borders and rebuilds all vertices even when a
  // setter receives its existing size. Compare the resulting size first.
  width = Math.max(width, slice.leftWidth + slice.rightWidth);
  height = slice.is3Slice ? slice.height : Math.max(height, slice.topHeight + slice.bottomHeight);
  if (slice.width !== width || slice.height !== height) slice.setSize(width, height);
}
