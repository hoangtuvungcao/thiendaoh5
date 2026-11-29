// Bound background fetch/decode work while keeping requested resources first.
export function createResourceLoadQueue({ load, onLoad, concurrency = 2, retryDelayMs = 30_000, now = () => performance.now() }) {
  const entries = new Map();
  const waiting = [];
  let active = 0;

  function drain() {
    while (active < concurrency && waiting.length) {
      const urgent = waiting.findIndex((entry) => entry.urgent);
      const entry = waiting.splice(urgent < 0 ? 0 : urgent, 1)[0];
      entry.state = "running";
      active++;
      void run(entry);
    }
  }

  async function run(entry) {
    try {
      const value = await load(entry.key, entry.context, entry.urgent);
      onLoad(entry.key, value);
      entry.state = "loaded";
      entry.resolve(value);
    } catch {
      entry.state = "failed";
      entry.retryAt = now() + retryDelayMs;
      entry.resolve(null);
    } finally {
      active--;
      drain();
    }
  }

  return {
    request(key, context, urgent = true) {
      const existing = entries.get(key);
      if (existing && (existing.state !== "failed" || now() < existing.retryAt)) {
        if (urgent) existing.urgent = true;
        return existing.promise;
      }
      const entry = { key, context, urgent, state: "queued", resolve: null };
      entry.promise = new Promise((resolve) => { entry.resolve = resolve; });
      entries.set(key, entry);
      waiting.push(entry);
      drain();
      return entry.promise;
    },
    delete(key) {
      return entries.delete(key);
    },
  };
}
