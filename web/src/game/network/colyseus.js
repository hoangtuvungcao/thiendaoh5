// Thiên Kiếp Lục — src/game/network/colyseus.js
class MatchMakeError extends Error {
  constructor(message, code = 0) {
    super(message);
    this.name = "MatchMakeError";
    this.code = code;
  }
}
class SchemaMap extends Map {
  constructor(entries) {
    super(entries);
    this._onAdd = /* @__PURE__ */ new Set();
    this._onRemove = /* @__PURE__ */ new Set();
    this._onChange = /* @__PURE__ */ new Set();
  }
  onAdd(cb, triggerAll = true) {
    this._onAdd.add(cb);
    if (triggerAll) {
      for (const [k, v] of this.entries()) {
        try {
          cb(v, k);
        } catch (e) {
          console.error(e);
        }
      }
    }
    return () => this._onAdd.delete(cb);
  }
  onRemove(cb) {
    this._onRemove.add(cb);
    return () => this._onRemove.delete(cb);
  }
  onChange(cb) {
    this._onChange.add(cb);
    return () => this._onChange.delete(cb);
  }
  clone() {
    return new SchemaMap(this.entries());
  }
  toJSON() {
    const out = {};
    for (const [k, v] of this.entries()) out[k] = v;
    return out;
  }
}
function createSignal() {
  const listeners = /* @__PURE__ */ new Set();
  const fn = (cb) => {
    if (typeof cb === "function") listeners.add(cb);
    return () => listeners.delete(cb);
  };
  fn.once = (cb) => {
    const wrap = (...args) => {
      listeners.delete(wrap);
      cb(...args);
    };
    listeners.add(wrap);
    return () => listeners.delete(wrap);
  };
  fn.remove = (cb) => {
    listeners.delete(cb);
  };
  fn.clear = () => {
    listeners.clear();
  };
  fn.invoke = (...args) => {
    for (const cb of [...listeners]) {
      try {
        cb(...args);
      } catch (err) {
        console.error("[Colyseus Signal]", err);
      }
    }
  };
  return fn;
}
function hydrateEffects(rawEffects) {
  const map = new SchemaMap();
  if (!rawEffects) return map;
  if (Array.isArray(rawEffects)) {
    for (const eff of rawEffects) {
      if (eff && eff.id) {
        map.set(eff.id, {
          id: eff.id,
          until: Number(eff.until ?? eff.ends ?? 0),
          ends: Number(eff.ends ?? eff.until ?? 0),
          stacks: Number(eff.stacks ?? 1)
        });
      }
    }
  } else if (typeof rawEffects === "object") {
    for (const [k, eff] of Object.entries(rawEffects)) {
      if (eff && typeof eff === "object") {
        map.set(k, {
          id: eff.id ?? k,
          until: Number(eff.until ?? eff.ends ?? 0),
          ends: Number(eff.ends ?? eff.until ?? 0),
          stacks: Number(eff.stacks ?? 1)
        });
      }
    }
  }
  return map;
}
function hydratePlayer(raw, existing) {
  const target = existing || {};
  target.ws = Number(raw.ws ?? target.ws ?? 0);
  target.gem = String(raw.gem ?? target.gem ?? "");
  target.grk = Number(raw.grk ?? target.grk ?? 0);
  target.vip = Number(raw.vip ?? target.vip ?? 0);
  target.side = raw.side === null ? 0 : Number(raw.side ?? target.side ?? 0);
  target.wr = raw.wr === null ? 0 : Number(raw.wr ?? target.wr ?? 0);
  target.n = Number(raw.n ?? target.n ?? 1);
  target.name = String(raw.name ?? target.name ?? "");
  target.x = Number(raw.x ?? target.x ?? 11.5);
  target.y = Number(raw.y ?? target.y ?? 16.5);
  target.sect = String(raw.sect ?? target.sect ?? "thaiHu");
  target.realm = Number(raw.realm ?? target.realm ?? 0);
  target.layer = Number(raw.layer ?? target.layer ?? 1);
  target.hp = Number(raw.hp ?? target.hp ?? 249);
  target.maxHp = Number(raw.maxHp ?? target.maxHp ?? 249);
  target.mp = Number(raw.mp ?? target.mp ?? 90);
  target.maxMp = Number(raw.maxMp ?? target.maxMp ?? 90);
  target.action = String(raw.action ?? target.action ?? "");
  target.gender = String(raw.gender ?? target.gender ?? "nam");
  target.guild = String(raw.guild ?? target.guild ?? "");
  target.look = String(raw.look ?? target.look ?? "nam.0.0.0");
  target.avatar = String(raw.avatar ?? target.avatar ?? "");
  target.frame = String(raw.frame ?? target.frame ?? "");
  target.outfit = String(raw.outfit ?? target.outfit ?? "");
  target.bg = String(raw.bg ?? target.bg ?? "");
  target.back = String(raw.back ?? target.back ?? "");
  target.spirit = String(raw.spirit ?? target.spirit ?? "");
  target.fxs = String(raw.fxs ?? target.fxs ?? "");
  target.ride = String(raw.ride ?? target.ride ?? "");
  target.pet = String(raw.pet ?? target.pet ?? "");
  target.ally = String(raw.ally ?? target.ally ?? "");
  target.title = String(raw.title ?? target.title ?? "");
  target.puppets = String(raw.puppets ?? target.puppets ?? "");
  target.color = Number(raw.color ?? target.color ?? 0);
  target.pk = Number(raw.pk ?? target.pk ?? 0);
  target.guildRank = Number(raw.guildRank ?? target.guildRank ?? 0);
  if (Object.prototype.hasOwnProperty.call(raw, "effects") || !target.effects) {
    target.effects = hydrateEffects(raw.effects);
  }
  return target;
}
function hydrateMonster(raw, existing) {
  const target = existing || {};
  target.kind = String(raw.kind ?? target.kind ?? "");
  target.x = Number(raw.x ?? target.x ?? 0);
  target.y = Number(raw.y ?? target.y ?? 0);
  target.hp = Number(raw.hp ?? target.hp ?? 100);
  target.maxHp = Number(raw.maxHp ?? target.maxHp ?? 100);
  target.action = String(raw.action ?? target.action ?? "");
  if (Object.prototype.hasOwnProperty.call(raw, "effects") || !target.effects) {
    target.effects = hydrateEffects(raw.effects);
  }
  return target;
}
function hydrateZone(raw, existing) {
  const target = existing || {};
  target.x = Number(raw.x ?? target.x ?? 0);
  target.y = Number(raw.y ?? target.y ?? 0);
  target.r = Number(raw.r ?? target.r ?? 1);
  target.fx = String(raw.fx ?? target.fx ?? "");
  target.owner = String(raw.owner ?? target.owner ?? "");
  target.ends = Number(raw.ends ?? target.ends ?? 0);
  return target;
}
class Room {
  constructor(name) {
    this.name = name;
    this.sessionId = "";
    this.roomId = "";
    this.id = "";
    this.capabilities = { moveAck: false };
    this.state = {
      players: new SchemaMap(),
      monsters: new SchemaMap(),
      zones: new SchemaMap()
    };
    this.onStateChange = createSignal();
    this.onError = createSignal();
    this.onLeave = createSignal();
    this.onDrop = createSignal();
    this.onReconnect = createSignal();
    this.reconnection = { minUptime: 0, maxDelay: 3e3, maxRetries: 20 };
    this.serializer = {
      id: "schema",
      decoder: {
        root: { types: {} },
        context: { types: {} }
      }
    };
    this._handlers = /* @__PURE__ */ new Map();
    this._wildcardHandlers = /* @__PURE__ */ new Set();
    this._pendingMessages = [];
    this._pendingPings = new Map();
    this._pingTag = `room:${Math.random().toString(36).slice(2)}`;
    this._pingSequence = 0;
    this._ws = null;
    this._left = false;
    this.transportStats = { movementDeferred: 0, maxBufferedBytes: 0 };
    this.connection = {
      isOpen: false,
      transport: { ws: null },
      close: (code = 1e3, reason = "") => {
        try {
          this._ws?.close(code, reason);
        } catch {
        }
      },
      send: (data) => {
        try {
          this._ws?.send(data);
        } catch {
        }
      }
    };
  }
  _applyState(payload, isFull = false) {
    if (!payload) return;
    if (isFull) {
      if (payload.players) this.state.players.clear();
      if (payload.monsters) this.state.monsters.clear();
      if (payload.zones) this.state.zones.clear();
    }
    if (payload.players && typeof payload.players === "object") {
      for (const [sid, p] of Object.entries(payload.players)) {
        if (p === null) {
          this.state.players.delete(sid);
        } else {
          this.state.players.set(sid, hydratePlayer(p, this.state.players.get(sid)));
        }
      }
    }
    if (Array.isArray(payload.removedPlayers)) {
      for (const sid of payload.removedPlayers) this.state.players.delete(sid);
    }
    if (payload.monsters && typeof payload.monsters === "object") {
      for (const [mid, m] of Object.entries(payload.monsters)) {
        if (m === null) {
          this.state.monsters.delete(mid);
        } else {
          this.state.monsters.set(mid, hydrateMonster(m, this.state.monsters.get(mid)));
        }
      }
    }
    if (Array.isArray(payload.removedMonsters)) {
      for (const mid of payload.removedMonsters) this.state.monsters.delete(mid);
    }
    if (payload.zones && typeof payload.zones === "object") {
      for (const [zid, z] of Object.entries(payload.zones)) {
        if (z === null) {
          this.state.zones.delete(zid);
        } else {
          this.state.zones.set(zid, hydrateZone(z, this.state.zones.get(zid)));
        }
      }
    }
    if (Array.isArray(payload.removedZones)) {
      for (const zid of payload.removedZones) this.state.zones.delete(zid);
    }
    this.onStateChange.invoke(this.state);
  }
  _dispatchMessage(type, data) {
    const set = this._handlers.get(type);
    let handled = type === "pong" && this._resolvePing(data);
    if (set && set.size > 0) {
      handled = true;
      for (const cb of [...set]) {
        try {
          cb(data);
        } catch (err) {
          console.error(`[Room onMessage ${type}]`, err);
        }
      }
    }
    if (this._wildcardHandlers.size > 0) {
      for (const cb of [...this._wildcardHandlers]) {
        try {
          cb(type, data);
        } catch (err) {
          console.error("[Room onMessage *]", err);
        }
      }
    }
    if (!handled) {
      this._pendingMessages.push({ type, data });
      if (this._pendingMessages.length > 200) this._pendingMessages.shift();
    }
  }
  onMessage(type, callback) {
    if (type === "*") {
      this._wildcardHandlers.add(callback);
      return () => this._wildcardHandlers.delete(callback);
    }
    let set = this._handlers.get(type);
    if (!set) {
      set = /* @__PURE__ */ new Set();
      this._handlers.set(type, set);
    }
    set.add(callback);
    if (this._pendingMessages.length > 0) {
      const remaining = [];
      const toReplay = [];
      for (const item of this._pendingMessages) {
        if (item.type === type) {
          toReplay.push(item.data);
        } else {
          remaining.push(item);
        }
      }
      this._pendingMessages = remaining;
      if (toReplay.length > 0) {
        queueMicrotask(() => {
          for (const data of toReplay) {
            try {
              callback(data);
            } catch (err) {
              console.error(`[Room replay ${type}]`, err);
            }
          }
        });
      }
    }
    return () => set.delete(callback);
  }
  send(type, message, options) {
    if (this._ws && this._ws.readyState === WebSocket.OPEN) {
      const buffered = Number(this._ws.bufferedAmount) || 0;
      this.transportStats.maxBufferedBytes = Math.max(this.transportStats.maxBufferedBytes, buffered);
      // The controller retains its last successful send sample on false and
      // retries the newest position. Never queue stale positions across travel.
      // A forced position immediately preceding portal/combat remains ordered.
      if (type === "pos" && !options?.reliable && buffered >= 65536) {
        this.transportStats.movementDeferred++;
        return false;
      }
      try {
        this._ws.send(JSON.stringify({ _op: "msg", type, data: message ?? {} }));
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }
  ping(callback) {
    if (typeof callback !== "function" || !this.connection.isOpen || this._ws?.readyState !== WebSocket.OPEN) return;
    const seq = ++this._pingSequence;
    const pending = { at: performance.now(), callback, timer: null };
    pending.timer = setTimeout(() => this._pendingPings.delete(seq), 3e3);
    this._pendingPings.set(seq, pending);
    if (!this.send("ping", { localPing: this._pingTag, seq })) {
      clearTimeout(pending.timer);
      this._pendingPings.delete(seq);
    }
  }
  _resolvePing(data) {
    if (!data || data.localPing !== this._pingTag) return false;
    const pending = this._pendingPings.get(data.seq);
    if (!pending) return true;
    this._pendingPings.delete(data.seq);
    clearTimeout(pending.timer);
    try {
      pending.callback(Math.max(0, Math.round(performance.now() - pending.at)));
    } catch (err) {
      console.error("[Room ping]", err);
    }
    return true;
  }
  _clearPings() {
    for (const pending of this._pendingPings.values()) clearTimeout(pending.timer);
    this._pendingPings.clear();
  }
  sendBytes(type, bytes) {
    if (this._ws && this._ws.readyState === WebSocket.OPEN) {
      this._ws.send(JSON.stringify({ _op: "msg", type, data: Array.from(bytes || []) }));
    }
  }
  async leave(consented = true) {
    this._left = true;
    this._clearPings();
    if (this._ws) {
      try {
        if (this._ws.readyState === WebSocket.OPEN) {
          this._ws.send(JSON.stringify({ _op: "leave", consented }));
        }
        this._ws.close(1e3, "client_leave");
      } catch {
      }
    }
  }
}
class Client {
  constructor(endpoint) {
    const raw = endpoint || (typeof location !== "undefined" ? location.origin : "http://127.0.0.1:3000");
    this.endpoint = raw.replace(/^http/, "ws").replace(/\/+$/, "");
  }
  joinOrCreate(roomName, options = {}) {
    return new Promise((resolve, reject) => {
      const room = new Room(roomName);
      const wsUrl = `${this.endpoint}/ws/${encodeURIComponent(roomName)}`;
      const ws = new WebSocket(wsUrl);
      room._ws = ws;
      room.connection.transport.ws = ws;
      let welcomed = false;
      let closed = false;
      ws.addEventListener("open", () => {
        room.connection.isOpen = true;
        ws.send(JSON.stringify({ _op: "join", room: roomName, options }));
      });
      ws.addEventListener("message", (event) => {
        let packet;
        try {
          packet = JSON.parse(typeof event.data === "string" ? event.data : new TextDecoder().decode(event.data));
        } catch (err) {
          console.error("[Colyseus WS parse error]", err);
          return;
        }
        if (!packet || typeof packet !== "object") return;
        if (packet._op === "welcome") {
          room.sessionId = String(packet.sessionId || "s_1");
          room.roomId = String(packet.roomId || "map_vanKhe_1");
          room.id = room.roomId;
          room.capabilities.moveAck = packet.capabilities?.moveAck === true;
          if (packet.state) {
            room._applyState(packet.state, true);
          }
          if (Array.isArray(packet.messages)) {
            for (const m of packet.messages) {
              room._dispatchMessage(m.type, m.data);
            }
          }
          if (!welcomed) {
            welcomed = true;
            resolve(room);
            queueMicrotask(() => {
              room.onStateChange.invoke(room.state);
            });
          }
          return;
        }
        if (packet._op === "state" || packet._op === "patch") {
          room._applyState(packet.state || packet, packet._op === "state");
          return;
        }
        if (packet._op === "msg") {
          room._dispatchMessage(packet.type, packet.data);
          return;
        }
        if (packet._op === "error") {
          const code = Number(packet.code || 4e3);
          const message = String(packet.message || "Server error");
          if (!welcomed) {
            welcomed = true;
            reject(new MatchMakeError(message, code));
            try {
              ws.close();
            } catch {
            }
          } else {
            room.onError.invoke(code, message);
          }
        }
      });
      ws.addEventListener("error", () => {
        if (!welcomed) {
          welcomed = true;
          reject(new MatchMakeError("WebSocket connection error", 0));
        }
      });
      ws.addEventListener("close", (ev) => {
        if (closed) return;
        closed = true;
        room.connection.isOpen = false;
        room._clearPings();
        const code = ev.code || 1e3;
        const reason = ev.reason || "";
        if (!welcomed) {
          welcomed = true;
          reject(new MatchMakeError(reason || "Connection closed", code));
          return;
        }
        // The JSON server creates a new session on every join. Signal the drop,
        // then delegate retries to net.js, which refreshes and binds that session.
        // Retrying inside this adapter would race its existing rejoin loop.
        if (!room._left && [1001, 1002, 1003, 1005, 1006, 1011, 1012, 1013, 4010].includes(code)) room.onDrop.invoke(code, reason);
        room.onLeave.invoke(code, reason);
      });
    });
  }
}
export { MatchMakeError as n, Client as t };
