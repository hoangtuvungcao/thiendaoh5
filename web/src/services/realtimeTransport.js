// main.jsx installs the existing game sender before exposing window.TKL_REACT.
// Keeping this bridge dependency-free lets the boot screen load independently
// of the network/world modules while preserving synchronous service calls.
let sendPacket;
let readContext = () => ({});

export function configureRealtimeTransport(sender, contextGetter = () => ({})) {
  if (typeof sender !== "function") throw new TypeError("Realtime transport must be a function");
  if (typeof contextGetter !== "function") throw new TypeError("Realtime context must be a function");
  sendPacket = sender;
  readContext = contextGetter;
}

export function getRealtimeContext() {
  return readContext() || {};
}

export function sendRealtimeTransport(actionType, payload) {
  if (!sendPacket) throw new Error("React realtime transport has not been initialized");
  return sendPacket(actionType, payload);
}
