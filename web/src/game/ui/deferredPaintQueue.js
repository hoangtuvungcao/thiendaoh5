// Canvas rasterization and texture uploads share the rendering thread with
// combat. A UI refresh must yield before it consumes the next game frame.
export function flushDeferredPaint({ pending, faces, changedRoots, contains,
  now = () => performance.now(), budgetMs = 4, maxVisits = 128 } = {}) {
  const started = now(), deadline = started + budgetMs;
  const visibility = new Map(), attempted = new Set();
  let visits = 0;

  function drain(queue, until = deadline, accepts, visitLimit = maxVisits) {
    let remaining = queue?.size ?? 0;
    if (!remaining) return true;
    for (const job of queue) {
      // Only visit the jobs present on entry. Retried jobs move to the back,
      // and work queued by a paint callback waits for a subsequent pass/frame.
      if (!remaining--) return true;
      if (visits >= visitLimit || now() >= until) return false;
      visits++;
      if (attempted.has(job) || accepts && !accepts(job)) continue;
      attempted.add(job);
      const complete = job.flushPend(visibility);
      queue.delete(job);
      if (!complete) queue.add(job);
    }
    return true;
  }

  // Reserve most of the budget for images/text as a large window can queue
  // hundreds of body faces. Every kind of paint is covered by the same cap.
  drain(faces, Math.min(deadline, started + 1), null, Math.floor(maxVisits / 4));
  if (changedRoots?.size && drain(pending, Math.min(deadline, started + 2),
    (job) => contains(job, changedRoots), Math.floor(maxVisits / 2))) changedRoots.clear();
  drain(pending);
}
