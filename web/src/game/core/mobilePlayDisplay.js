// Browser display APIs must be called from the play button's event stack. Keep
// this controller independent of rendering/authentication so a rejected browser
// request can never prevent a player from entering the game.
export function preferredMobileOrientation(saved, { touch = false, legacyPortrait = false } = {}) {
  if (saved === `land` || saved === `port`) return saved;
  return legacyPortrait ? `port` : touch ? `land` : void 0;
}

export function createMobilePlayDisplay({
  host = globalThis,
  isMobile = () => false,
  isNative = () => false,
  getOrientation = () => `land`,
  onFullscreenChange = () => {},
  onChange = () => {},
} = {}) {
  const doc = host.document;
  let active = false;
  let wantsFullscreen = true;
  let dismissed = false;
  let pending = null;
  let lockPending = null;
  let mounted = false;
  let lastFullscreen;
  let lastState = ``;

  const standalone = () => !!(host.navigator?.standalone || host.matchMedia?.(`(display-mode: fullscreen), (display-mode: standalone)`).matches);
  const fullscreen = () => !!(isNative() || doc?.fullscreenElement || doc?.webkitFullscreenElement || standalone());
  const canFullscreen = () => !!(doc?.documentElement && (
    typeof doc.documentElement.requestFullscreen === `function` && doc.fullscreenEnabled !== false ||
    typeof doc.documentElement.webkitRequestFullscreen === `function` && doc.webkitFullscreenEnabled !== false
  ));
  // The native Android activity uses sensorLandscape. Keep a saved browser
  // portrait preference intact, but never offer an impossible native rotation.
  const orientation = () => !isNative() && getOrientation() === `port` ? `port` : `land`;
  const portrait = () => {
    const type = host.screen?.orientation?.type;
    if (type?.startsWith(`portrait`)) return true;
    if (type?.startsWith(`landscape`)) return false;
    return (host.innerWidth ?? host.screen?.width ?? 1) < (host.innerHeight ?? host.screen?.height ?? 1);
  };

  function getState() {
    const mobile = isMobile();
    const inFullscreen = fullscreen();
    const desiredOrientation = orientation();
    const editing = !!doc?.activeElement?.matches?.(`input, textarea, [contenteditable="true"]`);
    const needsRotation = mobile && active && !editing && (desiredOrientation === `land` ? portrait() : !portrait());
    const needsFullscreen = mobile && active && wantsFullscreen && !inFullscreen && canFullscreen();
    return { mobile, active, fullscreen: inFullscreen, orientation: desiredOrientation, needsRotation, needsFullscreen, visible: !dismissed && !editing && (needsRotation || needsFullscreen) };
  }

  function refresh() {
    const state = getState();
    if (lastFullscreen !== state.fullscreen) {
      lastFullscreen = state.fullscreen;
      onFullscreenChange(state.fullscreen);
    }
    const key = JSON.stringify(state);
    if (lastState !== key) {
      lastState = key;
      onChange(state);
    }
    return state;
  }

  function applyOrientation() {
    if (!isMobile()) return Promise.resolve(false);
    // Android's activity owns orientation in the native shell; it does not ship
    // the optional Capacitor ScreenOrientation plugin.
    if (isNative()) return Promise.resolve(true);
    const api = host.screen?.orientation;
    if (typeof api?.lock !== `function`) return Promise.resolve(false);
    if (lockPending) return lockPending;
    try {
      lockPending = Promise.resolve(api.lock(orientation() === `port` ? `portrait` : `landscape`))
        .then(() => true, () => false)
        .finally(() => { lockPending = null; refresh(); });
      return lockPending;
    } catch {
      return Promise.resolve(false);
    }
  }

  function requestPlay() {
    if (!isMobile()) return Promise.resolve(false);
    wantsFullscreen = true;
    dismissed = false;
    if (pending) return pending;
    // Auth/social callbacks may reach entry again after the original gesture
    // has expired. Leave recovery to a fresh play/recovery tap in that case.
    if (!fullscreen() && host.navigator?.userActivation?.isActive === false) {
      refresh();
      return Promise.resolve(false);
    }
    let requested;
    try {
      // Deliberately invoke before any await/Promise callback. Browsers consume
      // transient user activation at the first asynchronous login operation.
      if (fullscreen()) requested = true;
      else if (typeof doc?.documentElement?.requestFullscreen === `function` && doc.fullscreenEnabled !== false) requested = doc.documentElement.requestFullscreen({ navigationUI: `hide` });
      else if (typeof doc?.documentElement?.webkitRequestFullscreen === `function` && doc.webkitFullscreenEnabled !== false) requested = doc.documentElement.webkitRequestFullscreen();
      else requested = false;
    } catch {
      requested = false;
    }
    pending = Promise.resolve(requested)
      .then(() => fullscreen(), () => false)
      .then(async (entered) => { await applyOrientation(); return entered; })
      .finally(() => { pending = null; refresh(); });
    refresh();
    return pending;
  }

  function setActive(value) {
    if (value && !active) dismissed = false;
    active = value;
    refresh();
  }

  function setFullscreen(value) {
    wantsFullscreen = value;
    if (value) return requestPlay();
    let result;
    try {
      if (doc?.fullscreenElement) result = doc.exitFullscreen?.();
      else if (doc?.webkitFullscreenElement) result = doc.webkitExitFullscreen?.();
    } catch {}
    return Promise.resolve(result).catch(() => {}).finally(refresh);
  }

  function mount() {
    if (mounted) return () => {};
    mounted = true;
    const changed = () => {
      const state = refresh();
      // Reapply a lock only once fullscreen has actually been granted. Never
      // request fullscreen from resize/focus/orientation events.
      if (state.fullscreen && state.needsRotation && wantsFullscreen) void applyOrientation();
    };
    const listeners = [[doc, `fullscreenchange`], [doc, `webkitfullscreenchange`], [host, `resize`], [host, `orientationchange`], [doc, `visibilitychange`], [doc, `focusin`], [doc, `focusout`], [host.screen?.orientation, `change`]];
    for (const [target, event] of listeners) target?.addEventListener?.(event, changed);
    refresh();
    return () => {
      mounted = false;
      for (const [target, event] of listeners) target?.removeEventListener?.(event, changed);
    };
  }

  return {
    requestPlay, applyOrientation, setFullscreen, setActive, mount, refresh, getState, canFullscreen,
    dismiss() { dismissed = true; refresh(); },
  };
}
