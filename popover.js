var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// <define:__GWS_BUILD__>
var define_GWS_BUILD_default;
var init_define_GWS_BUILD = __esm({
  "<define:__GWS_BUILD__>"() {
    define_GWS_BUILD_default = { commit: "74deb3c05af21b420f6fb2853f9ebcb7ae1756b2", short: "74deb3c", builtAt: "2026-12-13T19:29:34.802Z" };
  }
});

// node_modules/events/events.js
var require_events = __commonJS({
  "node_modules/events/events.js"(exports, module) {
    "use strict";
    init_define_GWS_BUILD();
    var R = typeof Reflect === "object" ? Reflect : null;
    var ReflectApply = R && typeof R.apply === "function" ? R.apply : function ReflectApply2(target, receiver, args) {
      return Function.prototype.apply.call(target, receiver, args);
    };
    var ReflectOwnKeys;
    if (R && typeof R.ownKeys === "function") {
      ReflectOwnKeys = R.ownKeys;
    } else if (Object.getOwnPropertySymbols) {
      ReflectOwnKeys = function ReflectOwnKeys2(target) {
        return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
      };
    } else {
      ReflectOwnKeys = function ReflectOwnKeys2(target) {
        return Object.getOwnPropertyNames(target);
      };
    }
    function ProcessEmitWarning(warning) {
      if (console && console.warn) console.warn(warning);
    }
    var NumberIsNaN = Number.isNaN || function NumberIsNaN2(value) {
      return value !== value;
    };
    function EventEmitter2() {
      EventEmitter2.init.call(this);
    }
    module.exports = EventEmitter2;
    module.exports.once = once;
    EventEmitter2.EventEmitter = EventEmitter2;
    EventEmitter2.prototype._events = void 0;
    EventEmitter2.prototype._eventsCount = 0;
    EventEmitter2.prototype._maxListeners = void 0;
    var defaultMaxListeners = 10;
    function checkListener(listener) {
      if (typeof listener !== "function") {
        throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
      }
    }
    Object.defineProperty(EventEmitter2, "defaultMaxListeners", {
      enumerable: true,
      get: function() {
        return defaultMaxListeners;
      },
      set: function(arg) {
        if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) {
          throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + ".");
        }
        defaultMaxListeners = arg;
      }
    });
    EventEmitter2.init = function() {
      if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
      }
      this._maxListeners = this._maxListeners || void 0;
    };
    EventEmitter2.prototype.setMaxListeners = function setMaxListeners(n) {
      if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) {
        throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + ".");
      }
      this._maxListeners = n;
      return this;
    };
    function _getMaxListeners(that) {
      if (that._maxListeners === void 0)
        return EventEmitter2.defaultMaxListeners;
      return that._maxListeners;
    }
    EventEmitter2.prototype.getMaxListeners = function getMaxListeners() {
      return _getMaxListeners(this);
    };
    EventEmitter2.prototype.emit = function emit(type) {
      var args = [];
      for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
      var doError = type === "error";
      var events = this._events;
      if (events !== void 0)
        doError = doError && events.error === void 0;
      else if (!doError)
        return false;
      if (doError) {
        var er;
        if (args.length > 0)
          er = args[0];
        if (er instanceof Error) {
          throw er;
        }
        var err = new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
        err.context = er;
        throw err;
      }
      var handler = events[type];
      if (handler === void 0)
        return false;
      if (typeof handler === "function") {
        ReflectApply(handler, this, args);
      } else {
        var len = handler.length;
        var listeners3 = arrayClone(handler, len);
        for (var i = 0; i < len; ++i)
          ReflectApply(listeners3[i], this, args);
      }
      return true;
    };
    function _addListener(target, type, listener, prepend) {
      var m;
      var events;
      var existing;
      checkListener(listener);
      events = target._events;
      if (events === void 0) {
        events = target._events = /* @__PURE__ */ Object.create(null);
        target._eventsCount = 0;
      } else {
        if (events.newListener !== void 0) {
          target.emit(
            "newListener",
            type,
            listener.listener ? listener.listener : listener
          );
          events = target._events;
        }
        existing = events[type];
      }
      if (existing === void 0) {
        existing = events[type] = listener;
        ++target._eventsCount;
      } else {
        if (typeof existing === "function") {
          existing = events[type] = prepend ? [listener, existing] : [existing, listener];
        } else if (prepend) {
          existing.unshift(listener);
        } else {
          existing.push(listener);
        }
        m = _getMaxListeners(target);
        if (m > 0 && existing.length > m && !existing.warned) {
          existing.warned = true;
          var w = new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
          w.name = "MaxListenersExceededWarning";
          w.emitter = target;
          w.type = type;
          w.count = existing.length;
          ProcessEmitWarning(w);
        }
      }
      return target;
    }
    EventEmitter2.prototype.addListener = function addListener(type, listener) {
      return _addListener(this, type, listener, false);
    };
    EventEmitter2.prototype.on = EventEmitter2.prototype.addListener;
    EventEmitter2.prototype.prependListener = function prependListener(type, listener) {
      return _addListener(this, type, listener, true);
    };
    function onceWrapper() {
      if (!this.fired) {
        this.target.removeListener(this.type, this.wrapFn);
        this.fired = true;
        if (arguments.length === 0)
          return this.listener.call(this.target);
        return this.listener.apply(this.target, arguments);
      }
    }
    function _onceWrap(target, type, listener) {
      var state = { fired: false, wrapFn: void 0, target, type, listener };
      var wrapped = onceWrapper.bind(state);
      wrapped.listener = listener;
      state.wrapFn = wrapped;
      return wrapped;
    }
    EventEmitter2.prototype.once = function once2(type, listener) {
      checkListener(listener);
      this.on(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter2.prototype.prependOnceListener = function prependOnceListener(type, listener) {
      checkListener(listener);
      this.prependListener(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter2.prototype.removeListener = function removeListener(type, listener) {
      var list, events, position, i, originalListener;
      checkListener(listener);
      events = this._events;
      if (events === void 0)
        return this;
      list = events[type];
      if (list === void 0)
        return this;
      if (list === listener || list.listener === listener) {
        if (--this._eventsCount === 0)
          this._events = /* @__PURE__ */ Object.create(null);
        else {
          delete events[type];
          if (events.removeListener)
            this.emit("removeListener", type, list.listener || listener);
        }
      } else if (typeof list !== "function") {
        position = -1;
        for (i = list.length - 1; i >= 0; i--) {
          if (list[i] === listener || list[i].listener === listener) {
            originalListener = list[i].listener;
            position = i;
            break;
          }
        }
        if (position < 0)
          return this;
        if (position === 0)
          list.shift();
        else {
          spliceOne(list, position);
        }
        if (list.length === 1)
          events[type] = list[0];
        if (events.removeListener !== void 0)
          this.emit("removeListener", type, originalListener || listener);
      }
      return this;
    };
    EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
    EventEmitter2.prototype.removeAllListeners = function removeAllListeners(type) {
      var listeners3, events, i;
      events = this._events;
      if (events === void 0)
        return this;
      if (events.removeListener === void 0) {
        if (arguments.length === 0) {
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
        } else if (events[type] !== void 0) {
          if (--this._eventsCount === 0)
            this._events = /* @__PURE__ */ Object.create(null);
          else
            delete events[type];
        }
        return this;
      }
      if (arguments.length === 0) {
        var keys = Object.keys(events);
        var key;
        for (i = 0; i < keys.length; ++i) {
          key = keys[i];
          if (key === "removeListener") continue;
          this.removeAllListeners(key);
        }
        this.removeAllListeners("removeListener");
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
        return this;
      }
      listeners3 = events[type];
      if (typeof listeners3 === "function") {
        this.removeListener(type, listeners3);
      } else if (listeners3 !== void 0) {
        for (i = listeners3.length - 1; i >= 0; i--) {
          this.removeListener(type, listeners3[i]);
        }
      }
      return this;
    };
    function _listeners(target, type, unwrap) {
      var events = target._events;
      if (events === void 0)
        return [];
      var evlistener = events[type];
      if (evlistener === void 0)
        return [];
      if (typeof evlistener === "function")
        return unwrap ? [evlistener.listener || evlistener] : [evlistener];
      return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
    }
    EventEmitter2.prototype.listeners = function listeners3(type) {
      return _listeners(this, type, true);
    };
    EventEmitter2.prototype.rawListeners = function rawListeners(type) {
      return _listeners(this, type, false);
    };
    EventEmitter2.listenerCount = function(emitter, type) {
      if (typeof emitter.listenerCount === "function") {
        return emitter.listenerCount(type);
      } else {
        return listenerCount.call(emitter, type);
      }
    };
    EventEmitter2.prototype.listenerCount = listenerCount;
    function listenerCount(type) {
      var events = this._events;
      if (events !== void 0) {
        var evlistener = events[type];
        if (typeof evlistener === "function") {
          return 1;
        } else if (evlistener !== void 0) {
          return evlistener.length;
        }
      }
      return 0;
    }
    EventEmitter2.prototype.eventNames = function eventNames() {
      return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
    };
    function arrayClone(arr, n) {
      var copy = new Array(n);
      for (var i = 0; i < n; ++i)
        copy[i] = arr[i];
      return copy;
    }
    function spliceOne(list, index) {
      for (; index + 1 < list.length; index++)
        list[index] = list[index + 1];
      list.pop();
    }
    function unwrapListeners(arr) {
      var ret = new Array(arr.length);
      for (var i = 0; i < ret.length; ++i) {
        ret[i] = arr[i].listener || arr[i];
      }
      return ret;
    }
    function once(emitter, name) {
      return new Promise(function(resolve, reject) {
        function errorListener(err) {
          emitter.removeListener(name, resolver);
          reject(err);
        }
        function resolver() {
          if (typeof emitter.removeListener === "function") {
            emitter.removeListener("error", errorListener);
          }
          resolve([].slice.call(arguments));
        }
        ;
        eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
        if (name !== "error") {
          addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
        }
      });
    }
    function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
      if (typeof emitter.on === "function") {
        eventTargetAgnosticAddListener(emitter, "error", handler, flags);
      }
    }
    function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
      if (typeof emitter.on === "function") {
        if (flags.once) {
          emitter.once(name, listener);
        } else {
          emitter.on(name, listener);
        }
      } else if (typeof emitter.addEventListener === "function") {
        emitter.addEventListener(name, function wrapListener(arg) {
          if (flags.once) {
            emitter.removeEventListener(name, wrapListener);
          }
          listener(arg);
        });
      } else {
        throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
      }
    }
  }
});

// owlbear-extension/src/popover.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/index.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/api/PlayerApi.js
init_define_GWS_BUILD();
var __awaiter = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var PlayerApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  get id() {
    if (!this.messageBus.userId) {
      throw Error("Unable to get user ID: not ready");
    }
    return this.messageBus.userId;
  }
  getSelection() {
    return __awaiter(this, void 0, void 0, function* () {
      const { selection } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_SELECTION", {});
      return selection;
    });
  }
  select(items, replace) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SELECT", { items, replace });
    });
  }
  deselect(items) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_DESELECT", { items });
    });
  }
  getName() {
    return __awaiter(this, void 0, void 0, function* () {
      const { name } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_NAME", {});
      return name;
    });
  }
  setName(name) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SET_NAME", { name });
    });
  }
  getColor() {
    return __awaiter(this, void 0, void 0, function* () {
      const { color } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_COLOR", {});
      return color;
    });
  }
  setColor(color) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SET_COLOR", { color });
    });
  }
  getSyncView() {
    return __awaiter(this, void 0, void 0, function* () {
      const { syncView } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_SYNC_VIEW", {});
      return syncView;
    });
  }
  setSyncView(syncView) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SET_SYNC_VIEW", { syncView });
    });
  }
  getId() {
    return __awaiter(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_ID", {});
      return id;
    });
  }
  getRole() {
    return __awaiter(this, void 0, void 0, function* () {
      const { role } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_ROLE", {});
      return role;
    });
  }
  getMetadata() {
    return __awaiter(this, void 0, void 0, function* () {
      const { metadata } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_METADATA", {});
      return metadata;
    });
  }
  setMetadata(update) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SET_METADATA", { update });
    });
  }
  hasPermission(permission) {
    return __awaiter(this, void 0, void 0, function* () {
      const role = yield this.getRole();
      if (role === "GM") {
        return true;
      }
      const { permissions } = yield this.messageBus.sendAsync("OBR_ROOM_GET_PERMISSIONS", {});
      return permissions.indexOf(permission) > -1;
    });
  }
  getConnectionId() {
    return __awaiter(this, void 0, void 0, function* () {
      const { connectionId } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_CONNECTION_ID", {});
      return connectionId;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.player);
    };
    this.messageBus.send("OBR_PLAYER_SUBSCRIBE", {});
    this.messageBus.on("OBR_PLAYER_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_PLAYER_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_PLAYER_EVENT_CHANGE", handleChange);
    };
  }
};
var PlayerApi_default = PlayerApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ViewportApi.js
init_define_GWS_BUILD();
var __awaiter2 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ViewportApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  reset() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { transform } = yield this.messageBus.sendAsync("OBR_VIEWPORT_RESET", {});
      return transform;
    });
  }
  animateTo(transform) {
    return __awaiter2(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_VIEWPORT_ANIMATE_TO", { transform });
    });
  }
  animateToBounds(bounds) {
    return __awaiter2(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_VIEWPORT_ANIMATE_TO_BOUNDS", {
        bounds
      });
    });
  }
  getPosition() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { position } = yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_POSITION", {});
      return position;
    });
  }
  setPosition(position) {
    return __awaiter2(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_VIEWPORT_SET_POSITION", { position });
    });
  }
  getScale() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { scale } = yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_SCALE", {});
      return scale;
    });
  }
  setScale(scale) {
    return __awaiter2(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_VIEWPORT_SET_SCALE", { scale });
    });
  }
  getWidth() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { width } = yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_WIDTH", {});
      return width;
    });
  }
  getHeight() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { height } = yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_HEIGHT", {});
      return height;
    });
  }
  transformPoint(point) {
    return __awaiter2(this, void 0, void 0, function* () {
      const { point: transformed } = yield this.messageBus.sendAsync("OBR_VIEWPORT_TRANSFORM_POINT", { point });
      return transformed;
    });
  }
  inverseTransformPoint(point) {
    return __awaiter2(this, void 0, void 0, function* () {
      const { point: transformed } = yield this.messageBus.sendAsync("OBR_VIEWPORT_INVERSE_TRANSFORM_POINT", { point });
      return transformed;
    });
  }
};
var ViewportApi_default = ViewportApi;

// node_modules/@owlbear-rodeo/sdk/lib/messages/MessageBus.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/messages/Message.js
init_define_GWS_BUILD();
function isMessage(message) {
  return typeof message.id === "string";
}

// node_modules/@owlbear-rodeo/sdk/lib/messages/MessageBus.js
var import_events = __toESM(require_events());

// node_modules/uuid/dist/esm-browser/index.js
init_define_GWS_BUILD();

// node_modules/uuid/dist/esm-browser/rng.js
init_define_GWS_BUILD();
var getRandomValues;
var rnds8 = new Uint8Array(16);
function rng() {
  if (!getRandomValues) {
    getRandomValues = typeof crypto !== "undefined" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto);
    if (!getRandomValues) {
      throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    }
  }
  return getRandomValues(rnds8);
}

// node_modules/uuid/dist/esm-browser/stringify.js
init_define_GWS_BUILD();
var byteToHex = [];
for (let i = 0; i < 256; ++i) {
  byteToHex.push((i + 256).toString(16).slice(1));
}
function unsafeStringify(arr, offset = 0) {
  return byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]];
}

// node_modules/uuid/dist/esm-browser/v4.js
init_define_GWS_BUILD();

// node_modules/uuid/dist/esm-browser/native.js
init_define_GWS_BUILD();
var randomUUID = typeof crypto !== "undefined" && crypto.randomUUID && crypto.randomUUID.bind(crypto);
var native_default = {
  randomUUID
};

// node_modules/uuid/dist/esm-browser/v4.js
function v4(options, buf, offset) {
  if (native_default.randomUUID && !buf && !options) {
    return native_default.randomUUID();
  }
  options = options || {};
  const rnds = options.random || (options.rng || rng)();
  rnds[6] = rnds[6] & 15 | 64;
  rnds[8] = rnds[8] & 63 | 128;
  if (buf) {
    offset = offset || 0;
    for (let i = 0; i < 16; ++i) {
      buf[offset + i] = rnds[i];
    }
    return buf;
  }
  return unsafeStringify(rnds);
}
var v4_default = v4;

// node_modules/@owlbear-rodeo/sdk/lib/messages/MessageBus.js
var MessageBus = class extends import_events.EventEmitter {
  constructor(origin, roomId) {
    super();
    this.ready = false;
    this.userId = null;
    this.ref = null;
    this.handleMessage = (event) => {
      const message = event.data;
      if (event.origin === this.targetOrigin && isMessage(message)) {
        if (message.id === "OBR_READY") {
          this.ready = true;
          const data = message.data;
          this.ref = data.ref;
          this.userId = data.userId;
        }
        this.emit(message.id, message.data);
      }
    };
    this.send = (id, data, nonce) => {
      var _a;
      if (!this.ref) {
        throw Error("Unable to send message: not ready");
      }
      (_a = window.parent) === null || _a === void 0 ? void 0 : _a.postMessage({
        id,
        data,
        ref: this.ref,
        nonce
      }, this.targetOrigin);
    };
    this.sendAsync = (id, data, timeout = 5e3) => {
      const nonce = `_${v4_default()}`;
      this.send(id, data, nonce);
      return Promise.race([
        new Promise((resolve, reject) => {
          const self = this;
          function onResponse(value) {
            self.off(`${id}_RESPONSE${nonce}`, onResponse);
            self.off(`${id}_ERROR${nonce}`, onError);
            resolve(value);
          }
          function onError(error) {
            self.off(`${id}_RESPONSE${nonce}`, onResponse);
            self.off(`${id}_ERROR${nonce}`, onError);
            reject(error);
          }
          this.on(`${id}_RESPONSE${nonce}`, onResponse);
          this.on(`${id}_ERROR${nonce}`, onError);
        }),
        ...timeout > 0 ? [
          new Promise((_, reject) => window.setTimeout(() => reject(new Error(`Message ${id} took longer than ${timeout}ms to get a result`)), timeout))
        ] : []
      ]);
    };
    this.roomId = roomId;
    this.targetOrigin = origin;
    window.addEventListener("message", this.handleMessage);
    this.setMaxListeners(100);
  }
  destroy() {
    window.removeEventListener("message", this.handleMessage);
  }
};
var MessageBus_default = MessageBus;

// node_modules/@owlbear-rodeo/sdk/lib/api/NotificationApi.js
init_define_GWS_BUILD();
var __awaiter3 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var NotificationApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  show(message, variant) {
    return __awaiter3(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_NOTIFICATION_SHOW", { message, variant });
      return id;
    });
  }
  close(id) {
    return __awaiter3(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_NOTIFICATION_CLOSE", { id });
    });
  }
};
var NotificationApi_default = NotificationApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneApi.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneFogApi.js
init_define_GWS_BUILD();
var __awaiter4 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var SceneFogApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getColor() {
    return __awaiter4(this, void 0, void 0, function* () {
      const { color } = yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_COLOR", {});
      return color;
    });
  }
  setColor(color) {
    return __awaiter4(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_COLOR", { color });
    });
  }
  getStrokeWidth() {
    return __awaiter4(this, void 0, void 0, function* () {
      const { strokeWidth } = yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_STROKE_WIDTH", {});
      return strokeWidth;
    });
  }
  setStrokeWidth(strokeWidth) {
    return __awaiter4(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_STROKE_WIDTH", {
        strokeWidth
      });
    });
  }
  getFilled() {
    return __awaiter4(this, void 0, void 0, function* () {
      const { filled } = yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_FILLED", {});
      return filled;
    });
  }
  setFilled(filled) {
    return __awaiter4(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_FILLED", { filled });
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.fog);
    };
    this.messageBus.send("OBR_SCENE_FOG_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_FOG_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_FOG_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_FOG_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneFogApi_default = SceneFogApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneGridApi.js
init_define_GWS_BUILD();
var __awaiter5 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var SceneGridApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getDpi() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { dpi } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_DPI", {});
      return dpi;
    });
  }
  getScale() {
    return __awaiter5(this, void 0, void 0, function* () {
      const scale = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_SCALE", {});
      return scale;
    });
  }
  setScale(scale) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_SCALE", { scale });
    });
  }
  getColor() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { color } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_COLOR", {});
      return color;
    });
  }
  setColor(color) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_COLOR", { color });
    });
  }
  getOpacity() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { opacity } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_OPACITY", {});
      return opacity;
    });
  }
  setOpacity(opacity) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_OPACITY", { opacity });
    });
  }
  getType() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { type } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_TYPE", {});
      return type;
    });
  }
  setType(type) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_TYPE", { type });
    });
  }
  getLineType() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { lineType } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_LINE_TYPE", {});
      return lineType;
    });
  }
  setLineType(lineType) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_LINE_TYPE", {
        lineType
      });
    });
  }
  getMeasurement() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { measurement } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_MEASUREMENT", {});
      return measurement;
    });
  }
  setMeasurement(measurement) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_MEASUREMENT", {
        measurement
      });
    });
  }
  getLineWidth() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { lineWidth } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_LINE_WIDTH", {});
      return lineWidth;
    });
  }
  setLineWidth(lineWidth) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_LINE_WIDTH", {
        lineWidth
      });
    });
  }
  snapPosition(position, snappingSensitivity, useCorners, useCenter) {
    return __awaiter5(this, void 0, void 0, function* () {
      const { position: snapped } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_SNAP_POSITION", {
        position,
        snappingSensitivity,
        useCorners,
        useCenter
      });
      return snapped;
    });
  }
  getDistance(from, to) {
    return __awaiter5(this, void 0, void 0, function* () {
      const { distance } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_DISTANCE", { from, to });
      return distance;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.grid);
    };
    this.messageBus.send("OBR_SCENE_GRID_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_GRID_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_GRID_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_GRID_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneGridApi_default = SceneGridApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneHistoryApi.js
init_define_GWS_BUILD();
var __awaiter6 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var SceneHistoryApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  undo() {
    return __awaiter6(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_UNDO", {});
    });
  }
  redo() {
    return __awaiter6(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_REDO", {});
    });
  }
  canUndo() {
    return __awaiter6(this, void 0, void 0, function* () {
      const { canUndo } = yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_CAN_UNDO", {});
      return canUndo;
    });
  }
  canRedo() {
    return __awaiter6(this, void 0, void 0, function* () {
      const { canRedo } = yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_CAN_REDO", {});
      return canRedo;
    });
  }
};
var SceneHistoryApi_default = SceneHistoryApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneItemsApi.js
init_define_GWS_BUILD();

// node_modules/immer/dist/immer.mjs
init_define_GWS_BUILD();
var NOTHING = Symbol.for("immer-nothing");
var DRAFTABLE = Symbol.for("immer-draftable");
var DRAFT_STATE = Symbol.for("immer-state");
var errors = true ? [
  // All error codes, starting by 0:
  function(plugin) {
    return `The plugin for '${plugin}' has not been loaded into Immer. To enable the plugin, import and call \`enable${plugin}()\` when initializing your application.`;
  },
  function(thing) {
    return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${thing}'`;
  },
  "This object has been frozen and should not be mutated",
  function(data) {
    return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + data;
  },
  "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
  "Immer forbids circular references",
  "The first or second argument to `produce` must be a function",
  "The third argument to `produce` must be a function or undefined",
  "First argument to `createDraft` must be a plain object, an array, or an immerable object",
  "First argument to `finishDraft` must be a draft returned by `createDraft`",
  function(thing) {
    return `'current' expects a draft, got: ${thing}`;
  },
  "Object.defineProperty() cannot be used on an Immer draft",
  "Object.setPrototypeOf() cannot be used on an Immer draft",
  "Immer only supports deleting array indices",
  "Immer only supports setting array indices and the 'length' property",
  function(thing) {
    return `'original' expects a draft, got: ${thing}`;
  }
  // Note: if more errors are added, the errorOffset in Patches.ts should be increased
  // See Patches.ts for additional errors
] : [];
function die(error, ...args) {
  if (true) {
    const e = errors[error];
    const msg = typeof e === "function" ? e.apply(null, args) : e;
    throw new Error(`[Immer] ${msg}`);
  }
  throw new Error(
    `[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`
  );
}
var getPrototypeOf = Object.getPrototypeOf;
function isDraft(value) {
  return !!value && !!value[DRAFT_STATE];
}
function isDraftable(value) {
  if (!value)
    return false;
  return isPlainObject(value) || Array.isArray(value) || !!value[DRAFTABLE] || !!value.constructor?.[DRAFTABLE] || isMap(value) || isSet(value);
}
var objectCtorString = Object.prototype.constructor.toString();
var cachedCtorStrings = /* @__PURE__ */ new WeakMap();
function isPlainObject(value) {
  if (!value || typeof value !== "object")
    return false;
  const proto = Object.getPrototypeOf(value);
  if (proto === null || proto === Object.prototype)
    return true;
  const Ctor = Object.hasOwnProperty.call(proto, "constructor") && proto.constructor;
  if (Ctor === Object)
    return true;
  if (typeof Ctor !== "function")
    return false;
  let ctorString = cachedCtorStrings.get(Ctor);
  if (ctorString === void 0) {
    ctorString = Function.toString.call(Ctor);
    cachedCtorStrings.set(Ctor, ctorString);
  }
  return ctorString === objectCtorString;
}
function each(obj, iter, strict = true) {
  if (getArchtype(obj) === 0) {
    const keys = strict ? Reflect.ownKeys(obj) : Object.keys(obj);
    keys.forEach((key) => {
      iter(key, obj[key], obj);
    });
  } else {
    obj.forEach((entry, index) => iter(index, entry, obj));
  }
}
function getArchtype(thing) {
  const state = thing[DRAFT_STATE];
  return state ? state.type_ : Array.isArray(thing) ? 1 : isMap(thing) ? 2 : isSet(thing) ? 3 : 0;
}
function has(thing, prop) {
  return getArchtype(thing) === 2 ? thing.has(prop) : Object.prototype.hasOwnProperty.call(thing, prop);
}
function get(thing, prop) {
  return getArchtype(thing) === 2 ? thing.get(prop) : thing[prop];
}
function set(thing, propOrOldValue, value) {
  const t = getArchtype(thing);
  if (t === 2)
    thing.set(propOrOldValue, value);
  else if (t === 3) {
    thing.add(value);
  } else
    thing[propOrOldValue] = value;
}
function is(x, y) {
  if (x === y) {
    return x !== 0 || 1 / x === 1 / y;
  } else {
    return x !== x && y !== y;
  }
}
function isMap(target) {
  return target instanceof Map;
}
function isSet(target) {
  return target instanceof Set;
}
function latest(state) {
  return state.copy_ || state.base_;
}
function shallowCopy(base, strict) {
  if (isMap(base)) {
    return new Map(base);
  }
  if (isSet(base)) {
    return new Set(base);
  }
  if (Array.isArray(base))
    return Array.prototype.slice.call(base);
  const isPlain = isPlainObject(base);
  if (strict === true || strict === "class_only" && !isPlain) {
    const descriptors = Object.getOwnPropertyDescriptors(base);
    delete descriptors[DRAFT_STATE];
    let keys = Reflect.ownKeys(descriptors);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const desc = descriptors[key];
      if (desc.writable === false) {
        desc.writable = true;
        desc.configurable = true;
      }
      if (desc.get || desc.set)
        descriptors[key] = {
          configurable: true,
          writable: true,
          // could live with !!desc.set as well here...
          enumerable: desc.enumerable,
          value: base[key]
        };
    }
    return Object.create(getPrototypeOf(base), descriptors);
  } else {
    const proto = getPrototypeOf(base);
    if (proto !== null && isPlain) {
      return { ...base };
    }
    const obj = Object.create(proto);
    return Object.assign(obj, base);
  }
}
function freeze(obj, deep = false) {
  if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj))
    return obj;
  if (getArchtype(obj) > 1) {
    Object.defineProperties(obj, {
      set: dontMutateMethodOverride,
      add: dontMutateMethodOverride,
      clear: dontMutateMethodOverride,
      delete: dontMutateMethodOverride
    });
  }
  Object.freeze(obj);
  if (deep)
    Object.values(obj).forEach((value) => freeze(value, true));
  return obj;
}
function dontMutateFrozenCollections() {
  die(2);
}
var dontMutateMethodOverride = {
  value: dontMutateFrozenCollections
};
function isFrozen(obj) {
  if (obj === null || typeof obj !== "object")
    return true;
  return Object.isFrozen(obj);
}
var plugins = {};
function getPlugin(pluginKey) {
  const plugin = plugins[pluginKey];
  if (!plugin) {
    die(0, pluginKey);
  }
  return plugin;
}
function loadPlugin(pluginKey, implementation) {
  if (!plugins[pluginKey])
    plugins[pluginKey] = implementation;
}
var currentScope;
function getCurrentScope() {
  return currentScope;
}
function createScope(parent_, immer_) {
  return {
    drafts_: [],
    parent_,
    immer_,
    // Whenever the modified draft contains a draft from another scope, we
    // need to prevent auto-freezing so the unowned draft can be finalized.
    canAutoFreeze_: true,
    unfinalizedDrafts_: 0
  };
}
function usePatchesInScope(scope, patchListener) {
  if (patchListener) {
    getPlugin("Patches");
    scope.patches_ = [];
    scope.inversePatches_ = [];
    scope.patchListener_ = patchListener;
  }
}
function revokeScope(scope) {
  leaveScope(scope);
  scope.drafts_.forEach(revokeDraft);
  scope.drafts_ = null;
}
function leaveScope(scope) {
  if (scope === currentScope) {
    currentScope = scope.parent_;
  }
}
function enterScope(immer2) {
  return currentScope = createScope(currentScope, immer2);
}
function revokeDraft(draft) {
  const state = draft[DRAFT_STATE];
  if (state.type_ === 0 || state.type_ === 1)
    state.revoke_();
  else
    state.revoked_ = true;
}
function processResult(result, scope) {
  scope.unfinalizedDrafts_ = scope.drafts_.length;
  const baseDraft = scope.drafts_[0];
  const isReplaced = result !== void 0 && result !== baseDraft;
  if (isReplaced) {
    if (baseDraft[DRAFT_STATE].modified_) {
      revokeScope(scope);
      die(4);
    }
    if (isDraftable(result)) {
      result = finalize(scope, result);
      if (!scope.parent_)
        maybeFreeze(scope, result);
    }
    if (scope.patches_) {
      getPlugin("Patches").generateReplacementPatches_(
        baseDraft[DRAFT_STATE].base_,
        result,
        scope.patches_,
        scope.inversePatches_
      );
    }
  } else {
    result = finalize(scope, baseDraft, []);
  }
  revokeScope(scope);
  if (scope.patches_) {
    scope.patchListener_(scope.patches_, scope.inversePatches_);
  }
  return result !== NOTHING ? result : void 0;
}
function finalize(rootScope, value, path) {
  if (isFrozen(value))
    return value;
  const useStrictIteration = rootScope.immer_.shouldUseStrictIteration();
  const state = value[DRAFT_STATE];
  if (!state) {
    each(
      value,
      (key, childValue) => finalizeProperty(rootScope, state, value, key, childValue, path),
      useStrictIteration
    );
    return value;
  }
  if (state.scope_ !== rootScope)
    return value;
  if (!state.modified_) {
    maybeFreeze(rootScope, state.base_, true);
    return state.base_;
  }
  if (!state.finalized_) {
    state.finalized_ = true;
    state.scope_.unfinalizedDrafts_--;
    const result = state.copy_;
    let resultEach = result;
    let isSet2 = false;
    if (state.type_ === 3) {
      resultEach = new Set(result);
      result.clear();
      isSet2 = true;
    }
    each(
      resultEach,
      (key, childValue) => finalizeProperty(
        rootScope,
        state,
        result,
        key,
        childValue,
        path,
        isSet2
      ),
      useStrictIteration
    );
    maybeFreeze(rootScope, result, false);
    if (path && rootScope.patches_) {
      getPlugin("Patches").generatePatches_(
        state,
        path,
        rootScope.patches_,
        rootScope.inversePatches_
      );
    }
  }
  return state.copy_;
}
function finalizeProperty(rootScope, parentState, targetObject, prop, childValue, rootPath, targetIsSet) {
  if (childValue == null) {
    return;
  }
  if (typeof childValue !== "object" && !targetIsSet) {
    return;
  }
  const childIsFrozen = isFrozen(childValue);
  if (childIsFrozen && !targetIsSet) {
    return;
  }
  if (childValue === targetObject)
    die(5);
  if (isDraft(childValue)) {
    const path = rootPath && parentState && parentState.type_ !== 3 && // Set objects are atomic since they have no keys.
    !has(parentState.assigned_, prop) ? rootPath.concat(prop) : void 0;
    const res = finalize(rootScope, childValue, path);
    set(targetObject, prop, res);
    if (isDraft(res)) {
      rootScope.canAutoFreeze_ = false;
    } else
      return;
  } else if (targetIsSet) {
    targetObject.add(childValue);
  }
  if (isDraftable(childValue) && !childIsFrozen) {
    if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
      return;
    }
    if (parentState && parentState.base_ && parentState.base_[prop] === childValue && childIsFrozen) {
      return;
    }
    finalize(rootScope, childValue);
    if ((!parentState || !parentState.scope_.parent_) && typeof prop !== "symbol" && (isMap(targetObject) ? targetObject.has(prop) : Object.prototype.propertyIsEnumerable.call(targetObject, prop)))
      maybeFreeze(rootScope, childValue);
  }
}
function maybeFreeze(scope, value, deep = false) {
  if (!scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_) {
    freeze(value, deep);
  }
}
function createProxyProxy(base, parent) {
  const isArray = Array.isArray(base);
  const state = {
    type_: isArray ? 1 : 0,
    // Track which produce call this is associated with.
    scope_: parent ? parent.scope_ : getCurrentScope(),
    // True for both shallow and deep changes.
    modified_: false,
    // Used during finalization.
    finalized_: false,
    // Track which properties have been assigned (true) or deleted (false).
    assigned_: {},
    // The parent draft state.
    parent_: parent,
    // The base state.
    base_: base,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: false
  };
  let target = state;
  let traps = objectTraps;
  if (isArray) {
    target = [state];
    traps = arrayTraps;
  }
  const { revoke, proxy } = Proxy.revocable(target, traps);
  state.draft_ = proxy;
  state.revoke_ = revoke;
  return proxy;
}
var objectTraps = {
  get(state, prop) {
    if (prop === DRAFT_STATE)
      return state;
    const source = latest(state);
    if (!has(source, prop)) {
      return readPropFromProto(state, source, prop);
    }
    const value = source[prop];
    if (state.finalized_ || !isDraftable(value)) {
      return value;
    }
    if (value === peek(state.base_, prop)) {
      prepareCopy(state);
      return state.copy_[prop] = createProxy(value, state);
    }
    return value;
  },
  has(state, prop) {
    return prop in latest(state);
  },
  ownKeys(state) {
    return Reflect.ownKeys(latest(state));
  },
  set(state, prop, value) {
    const desc = getDescriptorFromProto(latest(state), prop);
    if (desc?.set) {
      desc.set.call(state.draft_, value);
      return true;
    }
    if (!state.modified_) {
      const current2 = peek(latest(state), prop);
      const currentState = current2?.[DRAFT_STATE];
      if (currentState && currentState.base_ === value) {
        state.copy_[prop] = value;
        state.assigned_[prop] = false;
        return true;
      }
      if (is(value, current2) && (value !== void 0 || has(state.base_, prop)))
        return true;
      prepareCopy(state);
      markChanged(state);
    }
    if (state.copy_[prop] === value && // special case: handle new props with value 'undefined'
    (value !== void 0 || prop in state.copy_) || // special case: NaN
    Number.isNaN(value) && Number.isNaN(state.copy_[prop]))
      return true;
    state.copy_[prop] = value;
    state.assigned_[prop] = true;
    return true;
  },
  deleteProperty(state, prop) {
    if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
      state.assigned_[prop] = false;
      prepareCopy(state);
      markChanged(state);
    } else {
      delete state.assigned_[prop];
    }
    if (state.copy_) {
      delete state.copy_[prop];
    }
    return true;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(state, prop) {
    const owner = latest(state);
    const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
    if (!desc)
      return desc;
    return {
      writable: true,
      configurable: state.type_ !== 1 || prop !== "length",
      enumerable: desc.enumerable,
      value: owner[prop]
    };
  },
  defineProperty() {
    die(11);
  },
  getPrototypeOf(state) {
    return getPrototypeOf(state.base_);
  },
  setPrototypeOf() {
    die(12);
  }
};
var arrayTraps = {};
each(objectTraps, (key, fn) => {
  arrayTraps[key] = function() {
    arguments[0] = arguments[0][0];
    return fn.apply(this, arguments);
  };
});
arrayTraps.deleteProperty = function(state, prop) {
  if (isNaN(parseInt(prop)))
    die(13);
  return arrayTraps.set.call(this, state, prop, void 0);
};
arrayTraps.set = function(state, prop, value) {
  if (prop !== "length" && isNaN(parseInt(prop)))
    die(14);
  return objectTraps.set.call(this, state[0], prop, value, state[0]);
};
function peek(draft, prop) {
  const state = draft[DRAFT_STATE];
  const source = state ? latest(state) : draft;
  return source[prop];
}
function readPropFromProto(state, source, prop) {
  const desc = getDescriptorFromProto(source, prop);
  return desc ? `value` in desc ? desc.value : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    desc.get?.call(state.draft_)
  ) : void 0;
}
function getDescriptorFromProto(source, prop) {
  if (!(prop in source))
    return void 0;
  let proto = getPrototypeOf(source);
  while (proto) {
    const desc = Object.getOwnPropertyDescriptor(proto, prop);
    if (desc)
      return desc;
    proto = getPrototypeOf(proto);
  }
  return void 0;
}
function markChanged(state) {
  if (!state.modified_) {
    state.modified_ = true;
    if (state.parent_) {
      markChanged(state.parent_);
    }
  }
}
function prepareCopy(state) {
  if (!state.copy_) {
    state.copy_ = shallowCopy(
      state.base_,
      state.scope_.immer_.useStrictShallowCopy_
    );
  }
}
var Immer2 = class {
  constructor(config) {
    this.autoFreeze_ = true;
    this.useStrictShallowCopy_ = false;
    this.useStrictIteration_ = true;
    this.produce = (base, recipe, patchListener) => {
      if (typeof base === "function" && typeof recipe !== "function") {
        const defaultBase = recipe;
        recipe = base;
        const self = this;
        return function curriedProduce(base2 = defaultBase, ...args) {
          return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
        };
      }
      if (typeof recipe !== "function")
        die(6);
      if (patchListener !== void 0 && typeof patchListener !== "function")
        die(7);
      let result;
      if (isDraftable(base)) {
        const scope = enterScope(this);
        const proxy = createProxy(base, void 0);
        let hasError = true;
        try {
          result = recipe(proxy);
          hasError = false;
        } finally {
          if (hasError)
            revokeScope(scope);
          else
            leaveScope(scope);
        }
        usePatchesInScope(scope, patchListener);
        return processResult(result, scope);
      } else if (!base || typeof base !== "object") {
        result = recipe(base);
        if (result === void 0)
          result = base;
        if (result === NOTHING)
          result = void 0;
        if (this.autoFreeze_)
          freeze(result, true);
        if (patchListener) {
          const p = [];
          const ip = [];
          getPlugin("Patches").generateReplacementPatches_(base, result, p, ip);
          patchListener(p, ip);
        }
        return result;
      } else
        die(1, base);
    };
    this.produceWithPatches = (base, recipe) => {
      if (typeof base === "function") {
        return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
      }
      let patches, inversePatches;
      const result = this.produce(base, recipe, (p, ip) => {
        patches = p;
        inversePatches = ip;
      });
      return [result, patches, inversePatches];
    };
    if (typeof config?.autoFreeze === "boolean")
      this.setAutoFreeze(config.autoFreeze);
    if (typeof config?.useStrictShallowCopy === "boolean")
      this.setUseStrictShallowCopy(config.useStrictShallowCopy);
    if (typeof config?.useStrictIteration === "boolean")
      this.setUseStrictIteration(config.useStrictIteration);
  }
  createDraft(base) {
    if (!isDraftable(base))
      die(8);
    if (isDraft(base))
      base = current(base);
    const scope = enterScope(this);
    const proxy = createProxy(base, void 0);
    proxy[DRAFT_STATE].isManual_ = true;
    leaveScope(scope);
    return proxy;
  }
  finishDraft(draft, patchListener) {
    const state = draft && draft[DRAFT_STATE];
    if (!state || !state.isManual_)
      die(9);
    const { scope_: scope } = state;
    usePatchesInScope(scope, patchListener);
    return processResult(void 0, scope);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(value) {
    this.autoFreeze_ = value;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(value) {
    this.useStrictShallowCopy_ = value;
  }
  /**
   * Pass false to use faster iteration that skips non-enumerable properties
   * but still handles symbols for compatibility.
   *
   * By default, strict iteration is enabled (includes all own properties).
   */
  setUseStrictIteration(value) {
    this.useStrictIteration_ = value;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(base, patches) {
    let i;
    for (i = patches.length - 1; i >= 0; i--) {
      const patch = patches[i];
      if (patch.path.length === 0 && patch.op === "replace") {
        base = patch.value;
        break;
      }
    }
    if (i > -1) {
      patches = patches.slice(i + 1);
    }
    const applyPatchesImpl = getPlugin("Patches").applyPatches_;
    if (isDraft(base)) {
      return applyPatchesImpl(base, patches);
    }
    return this.produce(
      base,
      (draft) => applyPatchesImpl(draft, patches)
    );
  }
};
function createProxy(value, parent) {
  const draft = isMap(value) ? getPlugin("MapSet").proxyMap_(value, parent) : isSet(value) ? getPlugin("MapSet").proxySet_(value, parent) : createProxyProxy(value, parent);
  const scope = parent ? parent.scope_ : getCurrentScope();
  scope.drafts_.push(draft);
  return draft;
}
function current(value) {
  if (!isDraft(value))
    die(10, value);
  return currentImpl(value);
}
function currentImpl(value) {
  if (!isDraftable(value) || isFrozen(value))
    return value;
  const state = value[DRAFT_STATE];
  let copy;
  let strict = true;
  if (state) {
    if (!state.modified_)
      return state.base_;
    state.finalized_ = true;
    copy = shallowCopy(value, state.scope_.immer_.useStrictShallowCopy_);
    strict = state.scope_.immer_.shouldUseStrictIteration();
  } else {
    copy = shallowCopy(value, true);
  }
  each(
    copy,
    (key, childValue) => {
      set(copy, key, currentImpl(childValue));
    },
    strict
  );
  if (state) {
    state.finalized_ = false;
  }
  return copy;
}
function enablePatches() {
  const errorOffset = 16;
  if (true) {
    errors.push(
      'Sets cannot have "replace" patches.',
      function(op) {
        return "Unsupported patch operation: " + op;
      },
      function(path) {
        return "Cannot apply patch, path doesn't resolve: " + path;
      },
      "Patching reserved attributes like __proto__, prototype and constructor is not allowed"
    );
  }
  const REPLACE = "replace";
  const ADD = "add";
  const REMOVE = "remove";
  function generatePatches_(state, basePath, patches, inversePatches) {
    switch (state.type_) {
      case 0:
      case 2:
        return generatePatchesFromAssigned(
          state,
          basePath,
          patches,
          inversePatches
        );
      case 1:
        return generateArrayPatches(state, basePath, patches, inversePatches);
      case 3:
        return generateSetPatches(
          state,
          basePath,
          patches,
          inversePatches
        );
    }
  }
  function generateArrayPatches(state, basePath, patches, inversePatches) {
    let { base_, assigned_ } = state;
    let copy_ = state.copy_;
    if (copy_.length < base_.length) {
      ;
      [base_, copy_] = [copy_, base_];
      [patches, inversePatches] = [inversePatches, patches];
    }
    for (let i = 0; i < base_.length; i++) {
      if (assigned_[i] && copy_[i] !== base_[i]) {
        const path = basePath.concat([i]);
        patches.push({
          op: REPLACE,
          path,
          // Need to maybe clone it, as it can in fact be the original value
          // due to the base/copy inversion at the start of this function
          value: clonePatchValueIfNeeded(copy_[i])
        });
        inversePatches.push({
          op: REPLACE,
          path,
          value: clonePatchValueIfNeeded(base_[i])
        });
      }
    }
    for (let i = base_.length; i < copy_.length; i++) {
      const path = basePath.concat([i]);
      patches.push({
        op: ADD,
        path,
        // Need to maybe clone it, as it can in fact be the original value
        // due to the base/copy inversion at the start of this function
        value: clonePatchValueIfNeeded(copy_[i])
      });
    }
    for (let i = copy_.length - 1; base_.length <= i; --i) {
      const path = basePath.concat([i]);
      inversePatches.push({
        op: REMOVE,
        path
      });
    }
  }
  function generatePatchesFromAssigned(state, basePath, patches, inversePatches) {
    const { base_, copy_ } = state;
    each(state.assigned_, (key, assignedValue) => {
      const origValue = get(base_, key);
      const value = get(copy_, key);
      const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
      if (origValue === value && op === REPLACE)
        return;
      const path = basePath.concat(key);
      patches.push(op === REMOVE ? { op, path } : { op, path, value });
      inversePatches.push(
        op === ADD ? { op: REMOVE, path } : op === REMOVE ? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) } : { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) }
      );
    });
  }
  function generateSetPatches(state, basePath, patches, inversePatches) {
    let { base_, copy_ } = state;
    let i = 0;
    base_.forEach((value) => {
      if (!copy_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: REMOVE,
          path,
          value
        });
        inversePatches.unshift({
          op: ADD,
          path,
          value
        });
      }
      i++;
    });
    i = 0;
    copy_.forEach((value) => {
      if (!base_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: ADD,
          path,
          value
        });
        inversePatches.unshift({
          op: REMOVE,
          path,
          value
        });
      }
      i++;
    });
  }
  function generateReplacementPatches_(baseValue, replacement, patches, inversePatches) {
    patches.push({
      op: REPLACE,
      path: [],
      value: replacement === NOTHING ? void 0 : replacement
    });
    inversePatches.push({
      op: REPLACE,
      path: [],
      value: baseValue
    });
  }
  function applyPatches_(draft, patches) {
    patches.forEach((patch) => {
      const { path, op } = patch;
      let base = draft;
      for (let i = 0; i < path.length - 1; i++) {
        const parentType = getArchtype(base);
        let p = path[i];
        if (typeof p !== "string" && typeof p !== "number") {
          p = "" + p;
        }
        if ((parentType === 0 || parentType === 1) && (p === "__proto__" || p === "constructor"))
          die(errorOffset + 3);
        if (typeof base === "function" && p === "prototype")
          die(errorOffset + 3);
        base = get(base, p);
        if (typeof base !== "object")
          die(errorOffset + 2, path.join("/"));
      }
      const type = getArchtype(base);
      const value = deepClonePatchValue(patch.value);
      const key = path[path.length - 1];
      switch (op) {
        case REPLACE:
          switch (type) {
            case 2:
              return base.set(key, value);
            case 3:
              die(errorOffset);
            default:
              return base[key] = value;
          }
        case ADD:
          switch (type) {
            case 1:
              return key === "-" ? base.push(value) : base.splice(key, 0, value);
            case 2:
              return base.set(key, value);
            case 3:
              return base.add(value);
            default:
              return base[key] = value;
          }
        case REMOVE:
          switch (type) {
            case 1:
              return base.splice(key, 1);
            case 2:
              return base.delete(key);
            case 3:
              return base.delete(patch.value);
            default:
              return delete base[key];
          }
        default:
          die(errorOffset + 1, op);
      }
    });
    return draft;
  }
  function deepClonePatchValue(obj) {
    if (!isDraftable(obj))
      return obj;
    if (Array.isArray(obj))
      return obj.map(deepClonePatchValue);
    if (isMap(obj))
      return new Map(
        Array.from(obj.entries()).map(([k, v]) => [k, deepClonePatchValue(v)])
      );
    if (isSet(obj))
      return new Set(Array.from(obj).map(deepClonePatchValue));
    const cloned = Object.create(getPrototypeOf(obj));
    for (const key in obj)
      cloned[key] = deepClonePatchValue(obj[key]);
    if (has(obj, DRAFTABLE))
      cloned[DRAFTABLE] = obj[DRAFTABLE];
    return cloned;
  }
  function clonePatchValueIfNeeded(obj) {
    if (isDraft(obj)) {
      return deepClonePatchValue(obj);
    } else
      return obj;
  }
  loadPlugin("Patches", {
    applyPatches_,
    generatePatches_,
    generateReplacementPatches_
  });
}
var immer = new Immer2();
var produce = immer.produce;
var produceWithPatches = /* @__PURE__ */ immer.produceWithPatches.bind(
  immer
);

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneItemsApi.js
var __awaiter7 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
enablePatches();
var SceneItemsApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getItems(filter) {
    return __awaiter7(this, void 0, void 0, function* () {
      if (Array.isArray(filter)) {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEMS", { ids: filter });
        return items;
      } else if (filter) {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ALL_ITEMS", {});
        return items.filter(filter);
      } else {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ALL_ITEMS", {});
        return items;
      }
    });
  }
  isItemArray(value) {
    return Array.isArray(value) && value.every((item) => typeof item !== "string");
  }
  updateItems(filterOrItems, update) {
    return __awaiter7(this, void 0, void 0, function* () {
      let items;
      if (this.isItemArray(filterOrItems)) {
        items = filterOrItems;
      } else {
        items = yield this.getItems(filterOrItems);
      }
      const [nextState, patches] = produceWithPatches(items, update);
      const nextUpdates = nextState.map((item) => ({
        id: item.id,
        type: item.type
      }));
      for (const patch of patches) {
        const [index, key] = patch.path;
        if (typeof index === "number" && typeof key === "string") {
          nextUpdates[index][key] = nextState[index][key];
        }
      }
      const updates = nextUpdates.filter(
        // Ensure that there are updates besides the default ID and type
        (update2) => Object.keys(update2).length > 2
      );
      if (updates.length === 0) {
        return;
      }
      yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_UPDATE_ITEMS", {
        updates
      });
    });
  }
  addItems(items) {
    return __awaiter7(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_ADD_ITEMS", {
        items
      });
    });
  }
  deleteItems(ids) {
    return __awaiter7(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_DELETE_ITEMS", {
        ids
      });
    });
  }
  getItemAttachments(ids) {
    return __awaiter7(this, void 0, void 0, function* () {
      const { items } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEM_ATTACHMENTS", { ids });
      return items;
    });
  }
  getItemBounds(ids) {
    return __awaiter7(this, void 0, void 0, function* () {
      const { bounds } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEM_BOUNDS", { ids });
      return bounds;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.items);
    };
    this.messageBus.send("OBR_SCENE_ITEMS_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_ITEMS_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_ITEMS_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_ITEMS_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneItemsApi_default = SceneItemsApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneLocalApi.js
init_define_GWS_BUILD();
var __awaiter8 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
enablePatches();
var SceneLocalApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getItems(filter) {
    return __awaiter8(this, void 0, void 0, function* () {
      if (Array.isArray(filter)) {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEMS", { ids: filter });
        return items;
      } else if (filter) {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ALL_ITEMS", {});
        return items.filter(filter);
      } else {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ALL_ITEMS", {});
        return items;
      }
    });
  }
  isItemArray(value) {
    return Array.isArray(value) && value.every((item) => typeof item !== "string");
  }
  updateItems(filterOrItems, update, fastUpdate) {
    return __awaiter8(this, void 0, void 0, function* () {
      let items;
      if (this.isItemArray(filterOrItems)) {
        items = filterOrItems;
      } else {
        items = yield this.getItems(filterOrItems);
      }
      const [nextState, patches] = produceWithPatches(items, update);
      const nextUpdates = nextState.map((item) => ({
        id: item.id,
        type: item.type
      }));
      for (const patch of patches) {
        const [index, key] = patch.path;
        if (typeof index === "number" && typeof key === "string") {
          nextUpdates[index][key] = nextState[index][key];
        }
      }
      const updates = nextUpdates.filter(
        // Ensure that there are updates besides the default ID and type
        (update2) => Object.keys(update2).length > 2
      );
      if (updates.length === 0) {
        return;
      }
      yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_UPDATE_ITEMS", {
        updates,
        fastUpdate
      });
    });
  }
  addItems(items) {
    return __awaiter8(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_ADD_ITEMS", {
        items
      });
    });
  }
  deleteItems(ids) {
    return __awaiter8(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_DELETE_ITEMS", {
        ids
      });
    });
  }
  getItemAttachments(ids) {
    return __awaiter8(this, void 0, void 0, function* () {
      const { items } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEM_ATTACHMENTS", { ids });
      return items;
    });
  }
  getItemBounds(ids) {
    return __awaiter8(this, void 0, void 0, function* () {
      const { bounds } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEM_BOUNDS", { ids });
      return bounds;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.items);
    };
    this.messageBus.send("OBR_SCENE_LOCAL_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_LOCAL_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_LOCAL_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_LOCAL_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneLocalApi_default = SceneLocalApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneApi.js
var __awaiter9 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var SceneApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
    this.grid = new SceneGridApi_default(messageBus2);
    this.fog = new SceneFogApi_default(messageBus2);
    this.history = new SceneHistoryApi_default(messageBus2);
    this.items = new SceneItemsApi_default(messageBus2);
    this.local = new SceneLocalApi_default(messageBus2);
  }
  isReady() {
    return __awaiter9(this, void 0, void 0, function* () {
      const { ready } = yield this.messageBus.sendAsync("OBR_SCENE_IS_READY", {});
      return ready;
    });
  }
  onReadyChange(callback) {
    const handleChange = (data) => {
      callback(data.ready);
    };
    this.messageBus.send("OBR_SCENE_READY_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_EVENT_READY_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_READY_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_EVENT_READY_CHANGE", handleChange);
    };
  }
  getMetadata() {
    return __awaiter9(this, void 0, void 0, function* () {
      const { metadata } = yield this.messageBus.sendAsync("OBR_SCENE_GET_METADATA", {});
      return metadata;
    });
  }
  setMetadata(update) {
    return __awaiter9(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_SET_METADATA", { update });
    });
  }
  onMetadataChange(callback) {
    const handleChange = (data) => {
      callback(data.metadata);
    };
    this.messageBus.send("OBR_SCENE_METADATA_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_METADATA_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_METADATA_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_METADATA_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneApi_default = SceneApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ContextMenuApi.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/common/normalize.js
init_define_GWS_BUILD();
function normalizeUrl(url) {
  return url.startsWith("http") ? url : `${window.location.origin}${url}`;
}
function normalizeIconPaths(icons) {
  return icons.map((base) => Object.assign(Object.assign({}, base), { icon: normalizeUrl(base.icon) }));
}
function normalizeUrlObject(urlObject) {
  return Object.assign(Object.assign({}, urlObject), { url: normalizeUrl(urlObject.url) });
}

// node_modules/@owlbear-rodeo/sdk/lib/api/ContextMenuApi.js
var __awaiter10 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ContextMenuApi = class {
  constructor(messageBus2) {
    this.contextMenus = {};
    this.handleClick = (event) => {
      var _a;
      const menu = this.contextMenus[event.id];
      if (menu) {
        (_a = menu.onClick) === null || _a === void 0 ? void 0 : _a.call(menu, event.context, event.elementId);
      }
    };
    this.messageBus = messageBus2;
    messageBus2.on("OBR_CONTEXT_MENU_EVENT_CLICK", this.handleClick);
  }
  create(contextMenu) {
    return __awaiter10(this, void 0, void 0, function* () {
      this.messageBus.sendAsync("OBR_CONTEXT_MENU_CREATE", {
        id: contextMenu.id,
        shortcut: contextMenu.shortcut,
        icons: normalizeIconPaths(contextMenu.icons),
        embed: contextMenu.embed && normalizeUrlObject(contextMenu.embed)
      });
      this.contextMenus[contextMenu.id] = contextMenu;
    });
  }
  remove(id) {
    return __awaiter10(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_CONTEXT_MENU_REMOVE", { id });
      delete this.contextMenus[id];
    });
  }
};
var ContextMenuApi_default = ContextMenuApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ToolApi.js
init_define_GWS_BUILD();
var __awaiter11 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ToolApi = class {
  constructor(messageBus2) {
    this.tools = {};
    this.toolActions = {};
    this.toolModes = {};
    this.handleToolClick = (event) => {
      const tool = this.tools[event.id];
      if (tool) {
        if (tool.onClick) {
          const result = tool.onClick(event.context, event.elementId);
          Promise.resolve(result).then((activate) => {
            if (activate) {
              this.messageBus.send("OBR_TOOL_ACTIVATE", {
                id: event.id
              });
            }
          });
        } else {
          this.messageBus.send("OBR_TOOL_ACTIVATE", {
            id: event.id
          });
        }
      }
    };
    this.handleToolActionClick = (event) => {
      var _a;
      const action = this.toolActions[event.id];
      if (action) {
        (_a = action.onClick) === null || _a === void 0 ? void 0 : _a.call(action, event.context, event.elementId);
      }
    };
    this.handleToolModeClick = (event) => {
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        if (mode2.onClick) {
          const result = mode2.onClick(event.context, event.elementId);
          Promise.resolve(result).then((activate) => {
            if (activate) {
              this.messageBus.send("OBR_TOOL_MODE_ACTIVATE", {
                toolId: event.context.activeTool,
                modeId: event.id
              });
            }
          });
        } else {
          this.messageBus.send("OBR_TOOL_MODE_ACTIVATE", {
            toolId: event.context.activeTool,
            modeId: event.id
          });
        }
      }
    };
    this.handleToolModeToolClick = (event) => {
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        if (mode2.onToolClick) {
          const result = mode2.onToolClick(event.context, event.event);
          Promise.resolve(result).then((select) => {
            if (select && event.event.target && !event.event.target.locked) {
              this.messageBus.sendAsync("OBR_PLAYER_SELECT", {
                items: [event.event.target.id]
              });
            }
          });
        } else {
          if (event.event.target && !event.event.target.locked) {
            this.messageBus.sendAsync("OBR_PLAYER_SELECT", {
              items: [event.event.target.id]
            });
          }
        }
      }
    };
    this.handleToolModeToolDoubleClick = (event) => {
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        if (mode2.onToolDoubleClick) {
          const result = mode2.onToolDoubleClick(event.context, event.event);
          Promise.resolve(result).then((select) => {
            if (select && event.event.target) {
              this.messageBus.sendAsync("OBR_PLAYER_SELECT", {
                items: [event.event.target.id]
              });
            }
          });
        } else {
          if (event.event.target) {
            this.messageBus.sendAsync("OBR_PLAYER_SELECT", {
              items: [event.event.target.id]
            });
          }
        }
      }
    };
    this.handleToolModeToolDown = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onToolDown) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeToolMove = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onToolMove) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeToolUp = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onToolUp) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeToolDragStart = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onToolDragStart) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeToolDragMove = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onToolDragMove) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeToolDragEnd = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onToolDragEnd) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeToolDragCancel = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onToolDragCancel) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeKeyDown = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onKeyDown) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeKeyUp = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onKeyUp) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context, event.event);
      }
    };
    this.handleToolModeActivate = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onActivate) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context);
      }
    };
    this.handleToolModeDeactivate = (event) => {
      var _a;
      const mode2 = this.toolModes[event.id];
      if (mode2) {
        (_a = mode2.onDeactivate) === null || _a === void 0 ? void 0 : _a.call(mode2, event.context);
      }
    };
    this.messageBus = messageBus2;
    messageBus2.on("OBR_TOOL_EVENT_CLICK", this.handleToolClick);
    messageBus2.on("OBR_TOOL_ACTION_EVENT_CLICK", this.handleToolActionClick);
    messageBus2.on("OBR_TOOL_MODE_EVENT_CLICK", this.handleToolModeClick);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_CLICK", this.handleToolModeToolClick);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DOUBLE_CLICK", this.handleToolModeToolDoubleClick);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DOWN", this.handleToolModeToolDown);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_MOVE", this.handleToolModeToolMove);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_UP", this.handleToolModeToolUp);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_START", this.handleToolModeToolDragStart);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_MOVE", this.handleToolModeToolDragMove);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_END", this.handleToolModeToolDragEnd);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_CANCEL", this.handleToolModeToolDragCancel);
    messageBus2.on("OBR_TOOL_MODE_EVENT_KEY_DOWN", this.handleToolModeKeyDown);
    messageBus2.on("OBR_TOOL_MODE_EVENT_KEY_UP", this.handleToolModeKeyUp);
    messageBus2.on("OBR_TOOL_MODE_EVENT_ACTIVATE", this.handleToolModeActivate);
    messageBus2.on("OBR_TOOL_MODE_EVENT_DEACTIVATE", this.handleToolModeDeactivate);
  }
  create(tool) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_CREATE", {
        id: tool.id,
        shortcut: tool.shortcut,
        defaultMode: tool.defaultMode,
        defaultMetadata: tool.defaultMetadata,
        icons: normalizeIconPaths(tool.icons),
        disabled: tool.disabled
      });
      this.tools[tool.id] = tool;
    });
  }
  remove(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_REMOVE", { id });
      delete this.tools[id];
    });
  }
  activateTool(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_ACTIVATE", { id });
    });
  }
  getActiveTool() {
    return __awaiter11(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_TOOL_GET_ACTIVE", {});
      return id;
    });
  }
  onToolChange(callback) {
    const handleChange = (data) => {
      callback(data.id);
    };
    this.messageBus.send("OBR_TOOL_ACTIVE_SUBSCRIBE", {});
    this.messageBus.on("OBR_TOOL_ACTIVE_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_TOOL_ACTIVE_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_TOOL_ACTIVE_EVENT_CHANGE", handleChange);
    };
  }
  getMetadata(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      const { metadata } = yield this.messageBus.sendAsync("OBR_TOOL_GET_METADATA", { id });
      return metadata;
    });
  }
  setMetadata(toolId, update) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_SET_METADATA", {
        toolId,
        update
      });
    });
  }
  createAction(action) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_ACTION_CREATE", {
        id: action.id,
        shortcut: action.shortcut,
        icons: normalizeIconPaths(action.icons),
        disabled: action.disabled
      });
      this.toolActions[action.id] = action;
    });
  }
  removeAction(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_ACTION_REMOVE", { id });
      delete this.tools[id];
    });
  }
  createMode(mode2) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_MODE_CREATE", {
        id: mode2.id,
        shortcut: mode2.shortcut,
        icons: normalizeIconPaths(mode2.icons),
        preventDrag: mode2.preventDrag,
        disabled: mode2.disabled,
        cursors: mode2.cursors
      });
      this.toolModes[mode2.id] = mode2;
    });
  }
  removeMode(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_MODE_REMOVE", { id });
      delete this.tools[id];
    });
  }
  activateMode(toolId, modeId) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_MODE_ACTIVATE", {
        toolId,
        modeId
      });
    });
  }
  getActiveToolMode() {
    return __awaiter11(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_TOOL_MODE_GET_ACTIVE", {});
      return id;
    });
  }
  onToolModeChange(callback) {
    const handleChange = (data) => {
      callback(data.id);
    };
    this.messageBus.send("OBR_TOOL_MODE_ACTIVE_SUBSCRIBE", {});
    this.messageBus.on("OBR_TOOL_MODE_ACTIVE_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_TOOL_MODE_ACTIVE_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_TOOL_MODE_ACTIVE_EVENT_CHANGE", handleChange);
    };
  }
};
var ToolApi_default = ToolApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/PopoverApi.js
init_define_GWS_BUILD();
var __awaiter12 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var PopoverApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  open(popover) {
    return __awaiter12(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_POPOVER_OPEN", Object.assign({}, normalizeUrlObject(popover)));
    });
  }
  close(id) {
    return __awaiter12(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_POPOVER_CLOSE", { id });
    });
  }
  getWidth(id) {
    return __awaiter12(this, void 0, void 0, function* () {
      const { width } = yield this.messageBus.sendAsync("OBR_POPOVER_GET_WIDTH", { id });
      return width;
    });
  }
  setWidth(id, width) {
    return __awaiter12(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_POPOVER_SET_WIDTH", { id, width });
    });
  }
  getHeight(id) {
    return __awaiter12(this, void 0, void 0, function* () {
      const { height } = yield this.messageBus.sendAsync("OBR_POPOVER_GET_HEIGHT", { id });
      return height;
    });
  }
  setHeight(id, height) {
    return __awaiter12(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_POPOVER_SET_HEIGHT", { id, height });
    });
  }
};
var PopoverApi_default = PopoverApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ModalApi.js
init_define_GWS_BUILD();
var __awaiter13 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ModalApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  open(modal) {
    return __awaiter13(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_MODAL_OPEN", Object.assign({}, normalizeUrlObject(modal)));
    });
  }
  close(id) {
    return __awaiter13(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_MODAL_CLOSE", { id });
    });
  }
};
var ModalApi_default = ModalApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ActionApi.js
init_define_GWS_BUILD();
var __awaiter14 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ActionApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getWidth() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { width } = yield this.messageBus.sendAsync("OBR_ACTION_GET_WIDTH", {});
      return width;
    });
  }
  setWidth(width) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_WIDTH", { width });
    });
  }
  getHeight() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { height } = yield this.messageBus.sendAsync("OBR_ACTION_GET_HEIGHT", {});
      return height;
    });
  }
  setHeight(height) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_HEIGHT", { height });
    });
  }
  getBadgeText() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { badgeText } = yield this.messageBus.sendAsync("OBR_ACTION_GET_BADGE_TEXT", {});
      return badgeText;
    });
  }
  setBadgeText(badgeText) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_BADGE_TEXT", { badgeText });
    });
  }
  getBadgeBackgroundColor() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { badgeBackgroundColor } = yield this.messageBus.sendAsync("OBR_ACTION_GET_BADGE_BACKGROUND_COLOR", {});
      return badgeBackgroundColor;
    });
  }
  setBadgeBackgroundColor(badgeBackgroundColor) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_BADGE_BACKGROUND_COLOR", {
        badgeBackgroundColor
      });
    });
  }
  getIcon() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { icon } = yield this.messageBus.sendAsync("OBR_ACTION_GET_ICON", {});
      return icon;
    });
  }
  setIcon(icon) {
    return __awaiter14(this, void 0, void 0, function* () {
      const data = normalizeIconPaths([{ icon }]);
      yield this.messageBus.sendAsync("OBR_ACTION_SET_ICON", {
        icon: data[0].icon
      });
    });
  }
  getTitle() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { title } = yield this.messageBus.sendAsync("OBR_ACTION_GET_TITLE", {});
      return title;
    });
  }
  setTitle(title) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_TITLE", { title });
    });
  }
  isOpen() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { isOpen } = yield this.messageBus.sendAsync("OBR_ACTION_GET_IS_OPEN", {});
      return isOpen;
    });
  }
  open() {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_OPEN", {});
    });
  }
  close() {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_CLOSE", {});
    });
  }
  onOpenChange(callback) {
    const handleChange = (data) => {
      callback(data.isOpen);
    };
    this.messageBus.send("OBR_ACTION_IS_OPEN_SUBSCRIBE", {});
    this.messageBus.on("OBR_ACTION_IS_OPEN_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_IS_OPEN_ACTION_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_ACTION_IS_OPEN_EVENT_CHANGE", handleChange);
    };
  }
};
var ActionApi_default = ActionApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/InteractionApi.js
init_define_GWS_BUILD();
var __awaiter15 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
enablePatches();
var InteractionApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  startItemInteraction(baseState) {
    return __awaiter15(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_INTERACTION_START_ITEM_INTERACTION", { baseState });
      let prev = baseState;
      const dispatcher = (update) => {
        const [next, patches] = produceWithPatches(prev, update);
        prev = next;
        this.messageBus.send("OBR_INTERACTION_UPDATE_ITEM_INTERACTION", {
          id,
          patches
        });
        return next;
      };
      const stop = () => {
        this.messageBus.send("OBR_INTERACTION_STOP_ITEM_INTERACTION", { id });
      };
      return [dispatcher, stop];
    });
  }
};
var InteractionApi_default = InteractionApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/PartyApi.js
init_define_GWS_BUILD();
var __awaiter16 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var PartyApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getPlayers() {
    return __awaiter16(this, void 0, void 0, function* () {
      const { players } = yield this.messageBus.sendAsync("OBR_PARTY_GET_PLAYERS", {});
      return players;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.players);
    };
    this.messageBus.send("OBR_PARTY_SUBSCRIBE", {});
    this.messageBus.on("OBR_PARTY_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_PARTY_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_PARTY_EVENT_CHANGE", handleChange);
    };
  }
};
var PartyApi_default = PartyApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/RoomApi.js
init_define_GWS_BUILD();
var __awaiter17 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var RoomApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  get id() {
    return this.messageBus.roomId;
  }
  getPermissions() {
    return __awaiter17(this, void 0, void 0, function* () {
      const { permissions } = yield this.messageBus.sendAsync("OBR_ROOM_GET_PERMISSIONS", {});
      return permissions;
    });
  }
  getMetadata() {
    return __awaiter17(this, void 0, void 0, function* () {
      const { metadata } = yield this.messageBus.sendAsync("OBR_ROOM_GET_METADATA", {});
      return metadata;
    });
  }
  setMetadata(update) {
    return __awaiter17(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ROOM_SET_METADATA", { update });
    });
  }
  onMetadataChange(callback) {
    const handleChange = (data) => {
      callback(data.metadata);
    };
    this.messageBus.send("OBR_ROOM_METADATA_SUBSCRIBE", {});
    this.messageBus.on("OBR_ROOM_METADATA_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_METADATA_ROOM_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_ROOM_METADATA_EVENT_CHANGE", handleChange);
    };
  }
  onPermissionsChange(callback) {
    const handleChange = (data) => {
      callback(data.permissions);
    };
    this.messageBus.send("OBR_ROOM_PERMISSIONS_SUBSCRIBE", {});
    this.messageBus.on("OBR_ROOM_PERMISSIONS_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_PERMISSIONS_ROOM_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_ROOM_PERMISSIONS_EVENT_CHANGE", handleChange);
    };
  }
};
var RoomApi_default = RoomApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ThemeApi.js
init_define_GWS_BUILD();
var __awaiter18 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ThemeApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getTheme() {
    return __awaiter18(this, void 0, void 0, function* () {
      const { theme } = yield this.messageBus.sendAsync("OBR_THEME_GET_THEME", {});
      return theme;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.theme);
    };
    this.messageBus.send("OBR_THEME_SUBSCRIBE", {});
    this.messageBus.on("OBR_THEME_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_THEME_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_THEME_EVENT_CHANGE", handleChange);
    };
  }
};
var ThemeApi_default = ThemeApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/AssetsApi.js
init_define_GWS_BUILD();
var __awaiter19 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var AssetsApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  uploadImages(images, typeHint) {
    return __awaiter19(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ASSETS_UPLOAD_IMAGES", {
        images,
        typeHint
      });
    });
  }
  uploadScenes(scenes, disableShowScenes) {
    return __awaiter19(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ASSETS_UPLOAD_SCENES", {
        scenes,
        disableShowScenes
      });
    });
  }
  downloadImages(multiple, defaultSearch, typeHint) {
    return __awaiter19(this, void 0, void 0, function* () {
      const { images } = yield this.messageBus.sendAsync("OBR_ASSETS_DOWNLOAD_IMAGES", { multiple, defaultSearch, typeHint }, -1);
      return images;
    });
  }
  downloadScenes(multiple, defaultSearch) {
    return __awaiter19(this, void 0, void 0, function* () {
      const { scenes } = yield this.messageBus.sendAsync("OBR_ASSETS_DOWNLOAD_SCENES", { multiple, defaultSearch }, -1);
      return scenes;
    });
  }
};
var AssetsApi_default = AssetsApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/BroadcastApi.js
init_define_GWS_BUILD();
var __awaiter20 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var BroadcastApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  sendMessage(channel, data, options) {
    return __awaiter20(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_BROADCAST_SEND_MESSAGE", {
        channel,
        data,
        options
      });
    });
  }
  onMessage(channel, callback) {
    this.messageBus.send("OBR_BROADCAST_SUBSCRIBE", { channel });
    this.messageBus.on(`OBR_BROADCAST_MESSAGE_${channel}`, callback);
    return () => {
      this.messageBus.send("OBR_BROADCAST_UNSUBSCRIBE", { channel });
      this.messageBus.off(`OBR_BROADCAST_MESSAGE_${channel}`, callback);
    };
  }
};
var BroadcastApi_default = BroadcastApi;

// node_modules/@owlbear-rodeo/sdk/lib/builders/CurveBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/GenericItemBuilder.js
init_define_GWS_BUILD();
var GenericItemBuilder = class {
  constructor(player) {
    this._item = {
      createdUserId: player.id,
      id: v4_default(),
      name: "Item",
      zIndex: Date.now(),
      lastModified: (/* @__PURE__ */ new Date()).toISOString(),
      lastModifiedUserId: player.id,
      locked: false,
      metadata: {},
      position: { x: 0, y: 0 },
      rotation: 0,
      scale: { x: 1, y: 1 },
      type: "ITEM",
      visible: true,
      layer: "POPOVER"
    };
  }
  createdUserId(createdUserId) {
    this._item.createdUserId = createdUserId;
    return this.self();
  }
  id(id) {
    this._item.id = id;
    return this.self();
  }
  name(name) {
    this._item.name = name;
    return this.self();
  }
  description(description) {
    this._item.description = description;
    return this.self();
  }
  lastModified(lastModified) {
    this._item.lastModified = lastModified;
    return this.self();
  }
  zIndex(zIndex) {
    this._item.zIndex = zIndex;
    return this.self();
  }
  lastModifiedUserId(lastModifiedUserId) {
    this._item.lastModifiedUserId = lastModifiedUserId;
    return this.self();
  }
  locked(locked) {
    this._item.locked = locked;
    return this.self();
  }
  metadata(metadata) {
    this._item.metadata = metadata;
    return this.self();
  }
  position(position) {
    this._item.position = position;
    return this.self();
  }
  rotation(rotation) {
    this._item.rotation = rotation;
    return this.self();
  }
  scale(scale) {
    this._item.scale = scale;
    return this.self();
  }
  visible(visible) {
    this._item.visible = visible;
    return this.self();
  }
  attachedTo(attachedTo) {
    this._item.attachedTo = attachedTo;
    return this.self();
  }
  layer(layer) {
    this._item.layer = layer;
    return this.self();
  }
  disableHit(disable) {
    this._item.disableHit = disable;
    return this.self();
  }
  disableAutoZIndex(disable) {
    this._item.disableAutoZIndex = disable;
    return this.self();
  }
  disableAttachmentBehavior(disable) {
    this._item.disableAttachmentBehavior = disable;
    return this.self();
  }
  self() {
    return this;
  }
};

// node_modules/@owlbear-rodeo/sdk/lib/builders/CurveBuilder.js
var CurveBuilder = class extends GenericItemBuilder {
  constructor(player) {
    super(player);
    this._points = [];
    this._style = {
      fillColor: "black",
      fillOpacity: 1,
      strokeColor: "white",
      strokeOpacity: 1,
      strokeWidth: 5,
      strokeDash: [],
      tension: 0.5
    };
    this._item.name = "Curve";
    this._item.layer = "DRAWING";
  }
  points(points) {
    this._points = points;
    return this.self();
  }
  style(style) {
    this._style = style;
    return this.self();
  }
  fillColor(fillColor) {
    this._style.fillColor = fillColor;
    return this.self();
  }
  fillOpacity(fillOpacity) {
    this._style.fillOpacity = fillOpacity;
    return this.self();
  }
  strokeColor(strokeColor) {
    this._style.strokeColor = strokeColor;
    return this.self();
  }
  strokeOpacity(strokeOpacity) {
    this._style.strokeOpacity = strokeOpacity;
    return this.self();
  }
  strokeWidth(strokeWidth) {
    this._style.strokeWidth = strokeWidth;
    return this.self();
  }
  strokeDash(strokeDash) {
    this._style.strokeDash = strokeDash;
    return this.self();
  }
  tension(tension) {
    this._style.tension = tension;
    return this.self();
  }
  closed(closed) {
    this._style.closed = closed;
    return this.self();
  }
  build() {
    return Object.assign(Object.assign({}, this._item), { type: "CURVE", points: this._points, style: this._style });
  }
};

// node_modules/@owlbear-rodeo/sdk/lib/builders/ImageBuilder.js
init_define_GWS_BUILD();
var ImageBuilder = class extends GenericItemBuilder {
  constructor(player, image, grid) {
    super(player);
    this._image = image;
    this._grid = grid;
    this._item.name = "Image";
    this._text = {
      richText: [
        {
          type: "paragraph",
          children: [{ text: "" }]
        }
      ],
      plainText: "",
      style: {
        padding: 8,
        fontFamily: "Roboto",
        fontSize: 24,
        fontWeight: 400,
        textAlign: "CENTER",
        textAlignVertical: "BOTTOM",
        fillColor: "white",
        fillOpacity: 1,
        strokeColor: "white",
        strokeOpacity: 1,
        strokeWidth: 0,
        lineHeight: 1.5
      },
      type: "PLAIN",
      width: "AUTO",
      height: "AUTO"
    };
    this._textItemType = "LABEL";
  }
  text(text) {
    this._text = text;
    return this.self();
  }
  textItemType(textItemType) {
    this._textItemType = textItemType;
    return this.self();
  }
  textWidth(width) {
    this._text.width = width;
    return this.self();
  }
  textHeight(height) {
    this._text.height = height;
    return this.self();
  }
  richText(richText) {
    this._text.richText = richText;
    return this.self();
  }
  plainText(plainText) {
    this._text.plainText = plainText;
    return this.self();
  }
  textType(textType) {
    this._text.type = textType;
    return this.self();
  }
  textPadding(padding) {
    this._text.style.padding = padding;
    return this.self();
  }
  fontFamily(fontFamily) {
    this._text.style.fontFamily = fontFamily;
    return this.self();
  }
  fontSize(fontSize) {
    this._text.style.fontSize = fontSize;
    return this.self();
  }
  fontWeight(fontWeight) {
    this._text.style.fontWeight = fontWeight;
    return this.self();
  }
  textAlign(textAlign) {
    this._text.style.textAlign = textAlign;
    return this.self();
  }
  textAlignVertical(textAlignVertical) {
    this._text.style.textAlignVertical = textAlignVertical;
    return this.self();
  }
  textFillColor(fillColor) {
    this._text.style.fillColor = fillColor;
    return this.self();
  }
  textFillOpacity(fillOpacity) {
    this._text.style.fillOpacity = fillOpacity;
    return this.self();
  }
  textStrokeColor(strokeColor) {
    this._text.style.strokeColor = strokeColor;
    return this.self();
  }
  textStrokeOpacity(strokeOpacity) {
    this._text.style.strokeOpacity = strokeOpacity;
    return this.self();
  }
  textStrokeWidth(strokeWidth) {
    this._text.style.strokeWidth = strokeWidth;
    return this.self();
  }
  textLineHeight(lineHeight) {
    this._text.style.lineHeight = lineHeight;
    return this.self();
  }
  build() {
    return Object.assign(Object.assign({}, this._item), { type: "IMAGE", image: this._image, grid: this._grid, text: this._text, textItemType: this._textItemType });
  }
};

// node_modules/@owlbear-rodeo/sdk/lib/builders/LabelBuilder.js
init_define_GWS_BUILD();
var LabelBuilder = class extends GenericItemBuilder {
  constructor(player) {
    super(player);
    this._text = {
      richText: [
        {
          type: "paragraph",
          children: [{ text: "" }]
        }
      ],
      plainText: "",
      style: {
        padding: 8,
        fontFamily: "Roboto",
        fontSize: 16,
        fontWeight: 400,
        textAlign: "CENTER",
        textAlignVertical: "MIDDLE",
        fillColor: "white",
        fillOpacity: 1,
        strokeColor: "white",
        strokeOpacity: 1,
        strokeWidth: 0,
        lineHeight: 1.5
      },
      type: "PLAIN",
      width: "AUTO",
      height: "AUTO"
    };
    this._style = {
      backgroundColor: "#3D4051",
      backgroundOpacity: 1,
      cornerRadius: 8,
      pointerDirection: "DOWN",
      pointerWidth: 4,
      pointerHeight: 4
    };
    this._item.layer = "TEXT";
    this._item.name = "Label";
  }
  text(text) {
    this._text = text;
    return this.self();
  }
  width(width) {
    this._text.width = width;
    return this.self();
  }
  height(height) {
    this._text.height = height;
    return this.self();
  }
  plainText(plainText) {
    this._text.plainText = plainText;
    return this.self();
  }
  padding(padding) {
    this._text.style.padding = padding;
    return this.self();
  }
  fontFamily(fontFamily) {
    this._text.style.fontFamily = fontFamily;
    return this.self();
  }
  fontSize(fontSize) {
    this._text.style.fontSize = fontSize;
    return this.self();
  }
  fontWeight(fontWeight) {
    this._text.style.fontWeight = fontWeight;
    return this.self();
  }
  textAlign(textAlign) {
    this._text.style.textAlign = textAlign;
    return this.self();
  }
  textAlignVertical(textAlignVertical) {
    this._text.style.textAlignVertical = textAlignVertical;
    return this.self();
  }
  fillColor(fillColor) {
    this._text.style.fillColor = fillColor;
    return this.self();
  }
  fillOpacity(fillOpacity) {
    this._text.style.fillOpacity = fillOpacity;
    return this.self();
  }
  strokeColor(strokeColor) {
    this._text.style.strokeColor = strokeColor;
    return this.self();
  }
  strokeOpacity(strokeOpacity) {
    this._text.style.strokeOpacity = strokeOpacity;
    return this.self();
  }
  strokeWidth(strokeWidth) {
    this._text.style.strokeWidth = strokeWidth;
    return this.self();
  }
  lineHeight(lineHeight) {
    this._text.style.lineHeight = lineHeight;
    return this.self();
  }
  style(style) {
    this._style = style;
    return this.self();
  }
  backgroundColor(backgroundColor) {
    this._style.backgroundColor = backgroundColor;
    return this.self();
  }
  backgroundOpacity(backgroundOpacity) {
    this._style.backgroundOpacity = backgroundOpacity;
    return this.self();
  }
  cornerRadius(cornerRadius) {
    this._style.cornerRadius = cornerRadius;
    return this.self();
  }
  pointerWidth(pointerWidth) {
    this._style.pointerWidth = pointerWidth;
    return this.self();
  }
  pointerHeight(pointerHeight) {
    this._style.pointerHeight = pointerHeight;
    return this.self();
  }
  pointerDirection(pointerDirection) {
    this._style.pointerDirection = pointerDirection;
    return this.self();
  }
  maxViewScale(maxViewScale) {
    this._style.maxViewScale = maxViewScale;
    return this.self();
  }
  minViewScale(minViewScale) {
    this._style.minViewScale = minViewScale;
    return this.self();
  }
  build() {
    return Object.assign(Object.assign({}, this._item), { type: "LABEL", text: this._text, style: this._style });
  }
};

// node_modules/@owlbear-rodeo/sdk/lib/builders/LineBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/PointerBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/RulerBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/ShapeBuilder.js
init_define_GWS_BUILD();
var ShapeBuilder = class extends GenericItemBuilder {
  constructor(player) {
    super(player);
    this._width = 0;
    this._height = 0;
    this._shapeType = "RECTANGLE";
    this._style = {
      fillColor: "black",
      fillOpacity: 1,
      strokeColor: "white",
      strokeOpacity: 1,
      strokeWidth: 5,
      strokeDash: []
    };
    this._item.layer = "DRAWING";
    this._item.name = "Shape";
  }
  width(width) {
    this._width = width;
    return this.self();
  }
  height(height) {
    this._height = height;
    return this.self();
  }
  shapeType(shapeType) {
    this._shapeType = shapeType;
    return this.self();
  }
  style(style) {
    this._style = style;
    return this.self();
  }
  fillColor(fillColor) {
    this._style.fillColor = fillColor;
    return this.self();
  }
  fillOpacity(fillOpacity) {
    this._style.fillOpacity = fillOpacity;
    return this.self();
  }
  strokeColor(strokeColor) {
    this._style.strokeColor = strokeColor;
    return this.self();
  }
  strokeOpacity(strokeOpacity) {
    this._style.strokeOpacity = strokeOpacity;
    return this.self();
  }
  strokeWidth(strokeWidth) {
    this._style.strokeWidth = strokeWidth;
    return this.self();
  }
  strokeDash(strokeDash) {
    this._style.strokeDash = strokeDash;
    return this.self();
  }
  build() {
    return Object.assign(Object.assign({}, this._item), { type: "SHAPE", width: this._width, height: this._height, shapeType: this._shapeType, style: this._style });
  }
};

// node_modules/@owlbear-rodeo/sdk/lib/builders/TextBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/PathBuilder.js
init_define_GWS_BUILD();
var PathBuilder = class extends GenericItemBuilder {
  constructor(player) {
    super(player);
    this._commands = [];
    this._fillRule = "nonzero";
    this._style = {
      fillColor: "black",
      fillOpacity: 1,
      strokeColor: "white",
      strokeOpacity: 1,
      strokeWidth: 5,
      strokeDash: []
    };
    this._item.name = "Path";
    this._item.layer = "DRAWING";
  }
  commands(commands) {
    this._commands = commands;
    return this.self();
  }
  fillRule(fillRule) {
    this._fillRule = fillRule;
    return this.self();
  }
  style(style) {
    this._style = style;
    return this.self();
  }
  fillColor(fillColor) {
    this._style.fillColor = fillColor;
    return this.self();
  }
  fillOpacity(fillOpacity) {
    this._style.fillOpacity = fillOpacity;
    return this.self();
  }
  strokeColor(strokeColor) {
    this._style.strokeColor = strokeColor;
    return this.self();
  }
  strokeOpacity(strokeOpacity) {
    this._style.strokeOpacity = strokeOpacity;
    return this.self();
  }
  strokeWidth(strokeWidth) {
    this._style.strokeWidth = strokeWidth;
    return this.self();
  }
  strokeDash(strokeDash) {
    this._style.strokeDash = strokeDash;
    return this.self();
  }
  build() {
    return Object.assign(Object.assign({}, this._item), { type: "PATH", commands: this._commands, fillRule: this._fillRule, style: this._style });
  }
};

// node_modules/@owlbear-rodeo/sdk/lib/builders/ImageUploadBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/SceneUploadBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/common/getDetails.js
init_define_GWS_BUILD();

// node_modules/js-base64/base64.mjs
init_define_GWS_BUILD();
var _TD = typeof TextDecoder === "function" ? new TextDecoder("utf-8", { ignoreBOM: true }) : void 0;
var _TE = typeof TextEncoder === "function" ? new TextEncoder() : void 0;
var b64ch = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
var b64chs = Array.prototype.slice.call(b64ch);
var b64tab = ((a) => {
  let tab = {};
  a.forEach((c, i) => tab[c] = i);
  return tab;
})(b64chs);
var b64re = /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/;
var _fromCC = String.fromCharCode.bind(String);
var _tidyB64 = (s) => s.replace(/[^A-Za-z0-9\+\/]/g, "");
var btoaPolyfill = (bin) => {
  let u32, c0, c1, c2, asc = "";
  const pad = bin.length % 3;
  for (let i = 0; i < bin.length; ) {
    if ((c0 = bin.charCodeAt(i++)) > 255 || (c1 = bin.charCodeAt(i++)) > 255 || (c2 = bin.charCodeAt(i++)) > 255)
      throw new TypeError("invalid character found");
    u32 = c0 << 16 | c1 << 8 | c2;
    asc += b64chs[u32 >> 18 & 63] + b64chs[u32 >> 12 & 63] + b64chs[u32 >> 6 & 63] + b64chs[u32 & 63];
  }
  return pad ? asc.slice(0, pad - 3) + "===".substring(pad) : asc;
};
var _btoa = typeof btoa === "function" ? (bin) => btoa(bin) : btoaPolyfill;
var _fromUint8Array = typeof Uint8Array.prototype.toBase64 === "function" ? Function.prototype.call.bind(Uint8Array.prototype.toBase64) : (u8a) => {
  const maxargs = 4096;
  let strs = [];
  for (let i = 0, l = u8a.length; i < l; i += maxargs) {
    strs.push(_fromCC.apply(null, u8a.subarray(i, i + maxargs)));
  }
  return _btoa(strs.join(""));
};
var re_btou = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g;
var cb_btou = (cccc) => {
  switch (cccc.length) {
    case 4:
      var cp = (7 & cccc.charCodeAt(0)) << 18 | (63 & cccc.charCodeAt(1)) << 12 | (63 & cccc.charCodeAt(2)) << 6 | 63 & cccc.charCodeAt(3), offset = cp - 65536;
      return _fromCC((offset >>> 10) + 55296) + _fromCC((offset & 1023) + 56320);
    case 3:
      return _fromCC((15 & cccc.charCodeAt(0)) << 12 | (63 & cccc.charCodeAt(1)) << 6 | 63 & cccc.charCodeAt(2));
    default:
      return _fromCC((31 & cccc.charCodeAt(0)) << 6 | 63 & cccc.charCodeAt(1));
  }
};
var btou = (b) => b.replace(re_btou, cb_btou);
var atobPolyfill = (asc) => {
  asc = asc.replace(/\s+/g, "");
  if (!b64re.test(asc))
    throw new TypeError("malformed base64.");
  asc += "==".slice(2 - (asc.length & 3));
  let u24, r1, r2;
  let binArray = [];
  for (let i = 0; i < asc.length; ) {
    u24 = b64tab[asc.charAt(i++)] << 18 | b64tab[asc.charAt(i++)] << 12 | (r1 = b64tab[asc.charAt(i++)]) << 6 | (r2 = b64tab[asc.charAt(i++)]);
    if (r1 === 64) {
      binArray.push(_fromCC(u24 >> 16 & 255));
    } else if (r2 === 64) {
      binArray.push(_fromCC(u24 >> 16 & 255, u24 >> 8 & 255));
    } else {
      binArray.push(_fromCC(u24 >> 16 & 255, u24 >> 8 & 255, u24 & 255));
    }
  }
  return binArray.join("");
};
var _atob = typeof atob === "function" ? (asc) => atob(_tidyB64(asc)) : atobPolyfill;
var _toUint8Array = typeof Uint8Array.fromBase64 === "function" ? (a) => Uint8Array.fromBase64(a) : (a) => {
  const bin = _atob(a), l = bin.length, u8a = new Uint8Array(l);
  for (let i = 0; i < l; i++)
    u8a[i] = bin.charCodeAt(i);
  return u8a;
};
var _decode = _TD ? (a) => _TD.decode(_toUint8Array(a)) : (a) => btou(_atob(a));
var _unURI = (a) => _tidyB64(a.replace(/[-_]/g, (m0) => m0 == "-" ? "+" : "/"));
var decode = (src) => _decode(_unURI(src));

// node_modules/@owlbear-rodeo/sdk/lib/common/getDetails.js
function getDetails() {
  const urlSearchParams = new URLSearchParams(window.location.search);
  const ref = urlSearchParams.get("obrref");
  let origin = "";
  let roomId = "";
  if (ref) {
    const decodedRef = decode(ref);
    const parts = decodedRef.split(" ");
    if (parts.length === 2) {
      origin = parts[0];
      roomId = parts[1];
    }
  }
  return { origin, roomId };
}

// node_modules/@owlbear-rodeo/sdk/lib/builders/BillboardBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/EffectBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/LightBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/builders/WallBuilder.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/index.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Billboard.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Curve.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Effect.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Image.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/ImageContent.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/ImageGrid.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Item.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Label.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Light.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Line.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Path.js
init_define_GWS_BUILD();
var Command;
(function(Command2) {
  Command2[Command2["MOVE"] = 0] = "MOVE";
  Command2[Command2["LINE"] = 1] = "LINE";
  Command2[Command2["QUAD"] = 2] = "QUAD";
  Command2[Command2["CONIC"] = 3] = "CONIC";
  Command2[Command2["CUBIC"] = 4] = "CUBIC";
  Command2[Command2["CLOSE"] = 5] = "CLOSE";
})(Command || (Command = {}));

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Pointer.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Ruler.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Shape.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Text.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/TextContent.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Wall.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/BoundingBox.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/ContextMenu.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Fog.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Grid.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/ItemFilter.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/KeyFilter.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Metadata.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Permission.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Popover.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Tool.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Vector2.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/ViewportTransform.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Interaction.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/ObjectOrArray.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Player.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Theme.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Matrix.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/types/Assets.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/math/index.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/math/Math2.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/common/number.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/math/MathM.js
init_define_GWS_BUILD();

// node_modules/@owlbear-rodeo/sdk/lib/index.js
var details = getDetails();
var messageBus = new MessageBus_default(details.origin, details.roomId);
var viewportApi = new ViewportApi_default(messageBus);
var playerApi = new PlayerApi_default(messageBus);
var partyApi = new PartyApi_default(messageBus);
var notificationApi = new NotificationApi_default(messageBus);
var sceneApi = new SceneApi_default(messageBus);
var contextMenuApi = new ContextMenuApi_default(messageBus);
var toolApi = new ToolApi_default(messageBus);
var popoverApi = new PopoverApi_default(messageBus);
var modalApi = new ModalApi_default(messageBus);
var actionApi = new ActionApi_default(messageBus);
var interactionApi = new InteractionApi_default(messageBus);
var roomApi = new RoomApi_default(messageBus);
var themeApi = new ThemeApi_default(messageBus);
var assetsApi = new AssetsApi_default(messageBus);
var broadcastApi = new BroadcastApi_default(messageBus);
var OBR = {
  onReady: (callback) => {
    if (messageBus.ready) {
      callback();
    } else {
      messageBus.once("OBR_READY", () => callback());
    }
  },
  get isReady() {
    return messageBus.ready;
  },
  viewport: viewportApi,
  player: playerApi,
  party: partyApi,
  notification: notificationApi,
  scene: sceneApi,
  contextMenu: contextMenuApi,
  tool: toolApi,
  popover: popoverApi,
  modal: modalApi,
  action: actionApi,
  interaction: interactionApi,
  room: roomApi,
  theme: themeApi,
  assets: assetsApi,
  broadcast: broadcastApi,
  /** True if the current site is embedded in an instance of Owlbear Rodeo */
  isAvailable: Boolean(details.origin)
};
function buildCurve() {
  return new CurveBuilder(playerApi);
}
function buildImage(image, grid) {
  return new ImageBuilder(playerApi, image, grid);
}
function buildLabel() {
  return new LabelBuilder(playerApi);
}
function buildShape() {
  return new ShapeBuilder(playerApi);
}
function buildPath() {
  return new PathBuilder(playerApi);
}
var lib_default = OBR;

// owlbear-extension/src/client.js
init_define_GWS_BUILD();

// owlbear-extension/src/turn.js
init_define_GWS_BUILD();

// owlbear-extension/src/coalesce.js
init_define_GWS_BUILD();
function coalesce(fn, ms = 150) {
  let last = 0, timer = null;
  return (...a) => {
    const wait = last + ms - Date.now();
    if (wait <= 0) {
      last = Date.now();
      fn(...a);
      return;
    }
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      last = Date.now();
      fn(...a);
    }, wait);
  };
}

// owlbear-extension/src/attackRelay.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/actions.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/wounds.js
init_define_GWS_BUILD();
function woundState(hp, max) {
  if (!Number.isFinite(hp) || !Number.isFinite(max) || max <= 0) return null;
  if (hp < 1) return "mortally";
  if (hp < Math.ceil(max / 2)) return "seriously";
  if (hp < max) return "lightly";
  return "healthy";
}
function woundPenalties(state) {
  if (state === "seriously") return { checks: -2, move: 0 };
  if (state === "mortally") return { checks: -4, move: -6 };
  return { checks: 0, move: 0 };
}

// owlbear-extension/src/rules/actions.js
var ACTIONS = {
  attack: { label: "Attack", cost: "action", needsTarget: true, rof: "weapon", src: "C p.168" },
  aimed: { label: "Aimed Shot", cost: "action", needsTarget: true, rof: 1, mod: -8, src: "C p.170" },
  autofire: { label: "Autofire", cost: "action", needsTarget: true, bullets: 10, rof: 1, src: "C p.173; E p.173" },
  suppress: { label: "Suppressive Fire", cost: "action", needsTarget: false, bullets: 10, src: "C p.174" },
  shell: { label: "Shotgun Shell", cost: "action", needsTarget: false, dv: 13, src: "C p.174" },
  grenade: { label: "Throw explosive", cost: "action", needsTarget: false, src: "C p.174, p.177" },
  melee: { label: "Melee / Brawling", cost: "action", needsTarget: true, rof: 2, src: "C p.176" },
  grab: { label: "Grab", cost: "action", needsTarget: true, src: "C p.177" },
  choke: { label: "Choke", cost: "action", needsTarget: true, requires: "attackerInGrapple", src: "C p.177" },
  throwPerson: { label: "Throw (grappled)", cost: "action", needsTarget: true, requires: "attackerInGrapple", src: "C p.177" },
  throwObject: { label: "Throw object", cost: "action", needsTarget: true, src: "C p.177" },
  humanShield: { label: "Human Shield", cost: "action", needsTarget: true, requires: "attackerInGrapple", src: "C p.168; V ground-combat.md" },
  shield: { label: "Equip / drop shield", cost: "action", needsTarget: false, src: "C p.183" },
  hold: { label: "Hold Action", cost: "action", needsTarget: false, src: "C p.169" },
  run: { label: "Run", cost: "action", needsTarget: false, requires: "moveAvailable", src: "C p.169" },
  getUp: { label: "Get Up", cost: "move", needsTarget: false, requires: "prone", src: "C p.169" },
  reload: { label: "Reload", cost: "action", needsTarget: false, src: "C p.170" },
  stow: { label: "Stow weapon", cost: "action", needsTarget: false, src: "C p.170" },
  draw: { label: "Draw / drop weapon", cost: "free", needsTarget: false, src: "C p.170" },
  stabilize: { label: "Stabilize", cost: "action", needsTarget: true, src: "C p.222" },
  martial: { label: "Martial Arts special move", cost: "action", needsTarget: true, src: "V martial-arts.md" },
  // Role and gear. The spec (point costs, Quickhack tiers) arrives from the GM's tracker at runtime.
  soloAlloc: { label: "Combat Awareness", cost: "action", needsTarget: false, requires: "roleSolo", src: "V role-abilities.md" },
  interfaceRoll: { label: "Interface check", cost: "action", needsTarget: false, requires: "roleNetrunner", src: "V role-abilities.md" },
  useGadget: { label: "Use gear", cost: "action", needsTarget: false, requires: "gadget", src: "V gadgetKinds" }
};
function actionAllowed(actionId, ctx = {}) {
  const a = ACTIONS[actionId];
  if (!a) return { ok: false, reason: "Unknown action." };
  const { prone = false, movedThisTurn = false, grappling = false, weaponType = null, bullets = null, wound = null, role = null, gadgets = 0 } = ctx;
  if (a.requires === "roleSolo" && role !== "solo") return { ok: false, reason: "Only a Solo has Combat Awareness." };
  if (a.requires === "roleNetrunner" && role !== "netrunner") return { ok: false, reason: "Only a Netrunner has Interface." };
  if (a.requires === "gadget" && !(gadgets > 0)) return { ok: false, reason: "No consumable gear to use." };
  if (a.requires === "prone" && !prone) return { ok: false, reason: "You are not Prone." };
  if (a.requires === "moveAvailable" && !movedThisTurn) return { ok: false, reason: "Run needs a Move Action already taken this Turn." };
  if (a.requires === "attackerInGrapple" && !grappling) return { ok: false, reason: "You must be the Attacker in a Grapple." };
  if (a.bullets && bullets !== null && bullets < a.bullets) return { ok: false, reason: `Needs ${a.bullets} bullets in the clip.` };
  if (actionId === "autofire" && !["smg", "assault_rifle", "heavy_smg", "rifle"].includes(weaponType)) return { ok: false, reason: "Only SMGs and assault rifles fire Autofire." };
  if (actionId === "suppress" && !["smg", "assault_rifle", "heavy_smg", "rifle"].includes(weaponType)) return { ok: false, reason: "Suppressive Fire needs an SMG or assault rifle." };
  if (actionId === "shell" && weaponType !== "shotgun") return { ok: false, reason: "Shotgun Shells need a shotgun." };
  if (actionId === "aimed" && ["autofire", "shell"].includes(ctx.mode)) return { ok: false, reason: "No Aimed Shot with Autofire or Shotgun Shells." };
  if (wound === "mortally" && actionId === "run") {
  }
  return { ok: true };
}
var AIMED_PENALTY = -8;
var AIMED_AREAS = {
  head: "Damage that gets through head armour is doubled (tripled with Cracked Skull).",
  heldItem: "Any damage through body armour makes the target drop one held item of your choice.",
  leg: "Any damage through body armour gives Broken Leg, if they have an unbroken leg left."
};
var GRAPPLE_PENALTY = -2;
var THROW_MAX_M = 25;
var THROW_ROLL = { stat: "REF", skill: "Athletics" };
function thrownObjectDv(meters) {
  if (!(meters >= 0) || meters > THROW_MAX_M) return null;
  return meters <= 6 ? 16 : 15;
}
var STABILIZE_DV = { lightly: 10, seriously: 13, mortally: 15 };
var stabilizeDv = (wound) => STABILIZE_DV[wound] ?? null;
var HOLD_BLOCKED = ["move", "run", "net"];
var canHold = (innerActionId) => !HOLD_BLOCKED.includes(innerActionId) && !!ACTIONS[innerActionId] && ACTIONS[innerActionId].cost !== "move";
function rollModifiers({ wound = null, grappling = false, aimed = false, concealed = false }) {
  const mods = [];
  const w = woundPenalties(wound).checks;
  if (w) mods.push({ label: wound === "mortally" ? "Mortally Wounded" : "Seriously Wounded", value: w });
  if (grappling) mods.push({ label: "Grappling", value: GRAPPLE_PENALTY });
  if (aimed) mods.push({ label: "Aimed Shot", value: AIMED_PENALTY });
  if (concealed) mods.push({ label: "Smoke / darkness / fog on target", value: -4 });
  return { mods, total: mods.reduce((s, m) => s + m.value, 0) };
}

// owlbear-extension/src/attackRelay.js
var HELLO_CHANNEL = "codelock.atk/hello";
var LOADOUT_CHANNEL = "codelock.atk/loadouts";
var DECLARE_CHANNEL = "codelock.atk/declare";
var RESULT_CHANNEL = "codelock.atk/result";
var BEAT_CHANNEL = "codelock.atk/beat";
var BEAT_EVERY_MS = 5e3;
var BEAT_STALE_MS = 13e3;
function rollD10Detailed(rng2 = Math.random) {
  const d = () => Math.floor(rng2() * 10) + 1;
  const first = d();
  const dice = [first];
  if (first === 10) {
    let n = d();
    dice.push(n);
    while (n === 10) {
      n = d();
      dice.push(n);
    }
    return { total: dice.reduce((a, b) => a + b, 0), dice, kind: "explode" };
  }
  if (first === 1) {
    let n = d();
    dice.push(n);
    while (n === 1) {
      n = d();
      dice.push(n);
    }
    return { total: first - dice.slice(1).reduce((a, b) => a + b, 0), dice, kind: "fumble" };
  }
  return { total: first, dice, kind: null };
}
function parseRollInput(text) {
  const t = String(text ?? "").trim();
  if (/^-?\d{1,3}$/.test(t)) return { total: Number(t), dice: null, kind: null };
  const parts = t.split(/[\s,+]+/).filter(Boolean);
  if (parts.length < 2 || parts.length > 12 || !parts.every((x) => /^\d{1,2}$/.test(x))) return null;
  const dice = parts.map(Number);
  if (dice.some((n) => n < 1 || n > 10)) return null;
  if (dice[0] === 10) return { total: dice.reduce((a, b) => a + b, 0), dice, kind: "explode" };
  if (dice[0] === 1) return { total: 1 - dice.slice(1).reduce((a, b) => a + b, 0), dice, kind: "fumble" };
  return { total: dice.reduce((a, b) => a + b, 0), dice, kind: null };
}
function parseDamageInput(text, notation) {
  const t = String(text ?? "").trim();
  if (/^\d{1,3}$/.test(t)) return { total: Number(t), dice: null, crit: null };
  const parts = t.split(/[\s,+]+/).filter(Boolean);
  if (parts.length < 2 || parts.length > 20 || !parts.every((x) => /^\d{1,3}$/.test(x))) return null;
  const dice = parts.map(Number);
  const m = /^\s*\d+\s*d\s*(\d+)\s*([+-]\s*\d+)?\s*$/i.exec(String(notation ?? ""));
  const bonus = m?.[2] ? Number(m[2].replace(/\s+/g, "")) : 0;
  const sides = m ? Number(m[1]) : null;
  return { total: dice.reduce((a, b) => a + b, 0) + bonus, dice, crit: sides === 6 ? dice.filter((x) => x === 6).length >= 2 : false };
}
function rollNotation(text, rng2 = Math.random) {
  const m = /^\s*(\d{1,2})\s*d\s*(\d{1,3})\s*([+-]\s*\d{1,3})?\s*$/i.exec(String(text ?? ""));
  if (!m) return null;
  const n = +m[1], sides = +m[2], bonus = m[3] ? +m[3].replace(/\s+/g, "") : 0;
  if (n < 1 || n > 20 || sides < 2) return null;
  const dice = Array.from({ length: n }, () => Math.floor(rng2() * sides) + 1);
  return { dice, total: dice.reduce((a, b) => a + b, 0) + bonus, hasCrit: sides === 6 && dice.filter((x) => x === 6).length >= 2 };
}
var str = (v, max) => typeof v === "string" && v.length > 0 && v.length < max;
var num = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
var WEAPON_ACTIONS = ["attack", "aimed", "autofire", "suppress", "shell", "melee", "reload", "stow", "draw"];
var TARGET_ACTIONS = ["attack", "aimed", "autofire", "melee", "grab", "choke", "throwPerson", "throwObject", "humanShield", "stabilize", "martial"];
var ACTION_IDS = [...Object.keys(ACTIONS), "other"];
var needsWeapon = (id) => WEAPON_ACTIONS.includes(id);
var needsTarget = (id) => TARGET_ACTIONS.includes(id);
function cleanDeclaration(d) {
  if (!d || typeof d !== "object") return null;
  const action = d.action ?? "attack";
  if (!ACTION_IDS.includes(action) || !str(d.fromItemId, 100) || !str(d.declId, 100)) return null;
  const out = { declId: d.declId, action, fromItemId: d.fromItemId };
  if (action === "other") {
    if (typeof d.note === "string" && d.note.length < 200) out.note = d.note;
    return out;
  }
  if (needsWeapon(action)) {
    if (!Number.isInteger(d.weaponIdx) || d.weaponIdx < 0 || d.weaponIdx > 7) return null;
    out.weaponIdx = d.weaponIdx;
  }
  if (needsTarget(action)) {
    if (!str(d.toItemId, 100) || d.toItemId === d.fromItemId) return null;
    out.toItemId = d.toItemId;
  }
  if (d.roll !== void 0) {
    if (!num(d.roll, -30, 60)) return null;
    out.roll = d.roll;
  }
  if (d.dmgTotal !== void 0) {
    if (!num(d.dmgTotal, 0, 300)) return null;
    out.dmgTotal = d.dmgTotal;
  }
  if (d.dmgCrit !== void 0) out.dmgCrit = d.dmgCrit === true;
  if (d.typed === true) out.typed = true;
  const diceOk = (v, hi, max) => Array.isArray(v) && v.length >= 1 && v.length <= max && v.every((n) => Number.isInteger(n) && n >= 1 && n <= hi);
  if (d.rollDice !== void 0 && diceOk(d.rollDice, 10, 12)) out.rollDice = d.rollDice;
  if (d.dmgDice !== void 0 && diceOk(d.dmgDice, 100, 20)) out.dmgDice = d.dmgDice;
  if (action === "aimed") {
    if (!Object.keys(AIMED_AREAS).includes(d.area)) return null;
    out.area = d.area;
  }
  if (action === "hold" && d.inner !== void 0) {
    if (!ACTIONS[d.inner]) return null;
    out.inner = d.inner;
  }
  if (action === "martial") {
    if (!/^[a-z_.]{1,60}$/.test(d.move ?? "")) return null;
    out.move = d.move;
  }
  if (action === "soloAlloc") {
    const e = d.alloc && typeof d.alloc === "object" && !Array.isArray(d.alloc) ? Object.entries(d.alloc) : null;
    if (!e || e.length > 8 || !e.every(([k, v]) => /^[a-zA-Z]{1,30}$/.test(k) && Number.isInteger(v) && v >= 0 && v <= 40)) return null;
    out.alloc = Object.fromEntries(e);
  }
  if (action === "useGadget") {
    if (!Number.isInteger(d.gadgetIdx) || d.gadgetIdx < 0 || d.gadgetIdx > 40) return null;
    out.gadgetIdx = d.gadgetIdx;
    if (typeof d.gadgetName === "string" && d.gadgetName.length <= 40) out.gadgetName = d.gadgetName;
  }
  if (action === "interfaceRoll" && d.dv !== void 0) {
    if (!num(d.dv, 0, 40)) return null;
    out.dv = d.dv;
  }
  if (typeof d.note === "string" && d.note.length < 200) out.note = d.note;
  return out;
}

// owlbear-extension/src/turnPlan.js
init_define_GWS_BUILD();
var TURN_GM_KEY = "codelock.turn.gm";
var TURN_PUBLIC_KEY = "codelock.turn.public";
var names = (list) => list.length > 6 ? `${list.slice(0, 6).join(", ")} +${list.length - 6} more` : list.join(", ");
function turnSummary(s, { gm = false } = {}) {
  if (!s) return { line: "No turn tracker yet. Start the round in the tracker.", waiting: [] };
  const team = s.activeTeam;
  if (!team) return { line: `Round ${s.round}: the tracker has not set who goes first.`, waiting: [] };
  const c = s.counts?.[team] ?? { total: 0, acted: 0 };
  const label = team === "player" ? "Player team" : "Enemy team";
  const waiting = (s.rows ?? []).filter((r) => r.team === team && !r.acted).map((r) => r.name);
  const hidden = team === "enemy" && !gm;
  const left = c.total - c.acted;
  const tail = left <= 0 ? " All have acted." : hidden ? "" : waiting.length ? ` Waiting: ${names(waiting)}.` : "";
  return { line: `Round ${s.round} \xB7 ${label} is up \xB7 ${c.acted} of ${c.total} acted.${tail}`, waiting: hidden ? [] : waiting };
}

// owlbear-extension/src/theme.js
init_define_GWS_BUILD();
var THEME = {
  bg: "#0a0a0f",
  card: "#12121a",
  border: "#1e1e2e",
  green: "#00ff9f",
  cyan: "#00cfff",
  amber: "#ffaa00",
  danger: "#ff3b3b",
  magenta: "#ff2d78",
  text: "#e6e6f0",
  dim: "#8a8aa0"
};

// owlbear-extension/src/turn.js
var gmSet = null;
var setTurnFromTracker = (msg) => {
  gmSet?.(msg);
};

// owlbear-extension/src/handlers.js
init_define_GWS_BUILD();
var HP_KEY = "com.codelock.gm/hp";
var SCENE_KEY = "com.codelock.gm/scene";
var WEAPON_META = "com.codelock.gm/weapon-type";
var CONDITIONS_META = "com.codelock.gm/conditions";
var MOVE_META = "com.codelock.gm/move-squares";
function writeTokenMetadata(metadata, extra = {}) {
  metadata[HP_KEY] = { linked: true, writtenAt: Date.now() };
  delete metadata[MOVE_META];
  delete metadata[WEAPON_META];
  if (Array.isArray(extra.conditions)) {
    if (extra.conditions.length) metadata[CONDITIONS_META] = extra.conditions;
    else delete metadata[CONDITIONS_META];
  }
  return metadata;
}
var GENERIC_NAME = /^(token[\s_-]*\d*|image[\s_-]*\d*|.+\.(png|jpe?g|webp|gif|svg))$/i;
function givenName(item, labels = []) {
  const clean = (s) => typeof s === "string" ? s.trim().slice(0, 60) : "";
  const text = clean(item?.text?.plainText);
  if (text) return text;
  const attached = labels.find((l) => l?.attachedTo === item?.id && clean(l?.text?.plainText));
  if (attached) return clean(attached.text.plainText);
  const name = clean(item?.name);
  return name && !GENERIC_NAME.test(name) ? name : "";
}
function summarise(item) {
  const meta = item.metadata?.[HP_KEY];
  return { id: item.id, name: item.name ?? "", hp: Number.isInteger(meta?.hp) ? meta.hp : null };
}
function createHandlers(obr) {
  async function selectedItems() {
    if (!await obr.sceneReady()) throw new Error("No scene is open in this room.");
    const ids = await obr.getSelection() ?? [];
    return ids.length ? obr.getItems(ids) : [];
  }
  async function handle(msg) {
    const id = msg?.id;
    try {
      switch (msg?.type) {
        case "ping":
          return {
            type: "pong",
            id,
            role: await obr.getRole(),
            sceneReady: await obr.sceneReady()
          };
        case "read-selection": {
          const items = await selectedItems();
          return { type: "selection", id, items: items.map(summarise) };
        }
        case "set-hp": {
          if (!Number.isInteger(msg.hp) || msg.hp < 0 || msg.hp > 999) {
            return { type: "error", id, error: "HP must be a whole number from 0 to 999." };
          }
          if (await obr.getRole() !== "GM") {
            return { type: "error", id, error: "Only the GM writes HP." };
          }
          let items;
          if (Array.isArray(msg.itemIds)) {
            if (!await obr.sceneReady()) return { type: "error", id, error: "No scene is open in this room." };
            items = await obr.getItems(msg.itemIds);
            if (!items.length) return { type: "error", id, error: "Linked token not found in this scene.", missing: msg.itemIds };
          } else {
            items = await selectedItems();
            if (!items.length) return { type: "error", id, error: "Select a token on the map first." };
          }
          await obr.setHp(items.map((i) => i.id), msg.hp, { hpMax: msg.hpMax, moveSquares: msg.moveSquares, weaponType: msg.weaponType, conditions: msg.conditions, team: msg.team, down: msg.down });
          const after = await obr.getItems(items.map((i) => i.id));
          return { type: "ack", id, items: after.map(summarise) };
        }
        case "set-labels": {
          if (await obr.getRole() !== "GM") return { type: "error", id, error: "Only the GM renames tokens." };
          if (!await obr.sceneReady()) return { type: "error", id, error: "No scene is open in this room." };
          await obr.setLabels(msg.labels);
          return { type: "ack", id, items: [] };
        }
        case "place-tokens": {
          if (await obr.getRole() !== "GM") return { type: "error", id, error: "Only the GM places tokens." };
          if (!await obr.sceneReady()) return { type: "error", id, error: "No scene is open in this room." };
          const placements = await obr.placeTokens(msg.tokens);
          return { type: "placed", id, placements };
        }
        case "combatant-state":
          return null;
        default:
          return { type: "error", id, error: `Unknown command: ${String(msg?.type)}` };
      }
    } catch (err) {
      return { type: "error", id, error: err?.message ?? String(err) };
    }
  }
  return { handle };
}
function createChangeFilter() {
  let last = "";
  return function filter(items) {
    const tracked = items.filter((i) => i.metadata && HP_KEY in i.metadata).map(summarise);
    const key = JSON.stringify(tracked);
    if (key === last) return null;
    last = key;
    return { type: "items-changed", items: tracked };
  };
}
function ensureSceneRecord(metadata, makeId) {
  const existing = metadata?.[SCENE_KEY];
  if (existing && typeof existing.id === "string" && existing.id) return { id: existing.id, stamp: null };
  const id = makeId();
  return { id, stamp: { [SCENE_KEY]: { id, stampedAt: Date.now() } } };
}

// owlbear-extension/src/gmStats.js
init_define_GWS_BUILD();
var KEY = "codelock.gmstats";
var stats = {};
var listeners = /* @__PURE__ */ new Set();
try {
  stats = JSON.parse(localStorage.getItem(KEY) ?? "{}") || {};
} catch {
  stats = {};
}
var save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(stats));
  } catch {
  }
};
if (typeof window !== "undefined") window.addEventListener("storage", (e) => {
  if (e.key !== KEY && e.key !== null) return;
  try {
    stats = JSON.parse(localStorage.getItem(KEY) ?? "{}") || {};
  } catch {
    return;
  }
  for (const fn of listeners) fn();
});
function setStats(ids, patch) {
  for (const id of ids) stats[id] = { ...stats[id], ...Object.fromEntries(Object.entries(patch).filter(([, v]) => v !== void 0)) };
  save();
  for (const fn of listeners) fn();
}
var allStats = () => stats;
var onStats = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
function alliesOnly(stats2) {
  const out = {};
  for (const [id, s] of Object.entries(stats2)) if (s.team === "player" && Number.isInteger(s.hp) && Number.isInteger(s.hpMax)) out[id] = { hp: s.hp, hpMax: s.hpMax };
  return out;
}
function woundsOf(stats2) {
  const out = {};
  for (const [id, s] of Object.entries(stats2)) {
    const w = s.down ? "down" : woundState(s.hp, s.hpMax);
    if (w) out[id] = w;
  }
  return out;
}

// owlbear-extension/src/hpShare.js
init_define_GWS_BUILD();
var HP_CHANNEL = "codelock.hp/allies";
var WOUND_CHANNEL = "codelock.hp/wounds";
function startHpShare() {
  lib_default.onReady(async () => {
    if (await lib_default.player.getRole() !== "GM") return;
    let timer = null, lastJson = "", lastWounds = "";
    const send = (force = false) => {
      const allies = alliesOnly(allStats());
      const j = JSON.stringify(allies);
      if (force || j !== lastJson) {
        lastJson = j;
        lib_default.broadcast.sendMessage(HP_CHANNEL, { allies }, { destination: "REMOTE" }).catch(() => {
        });
      }
      const wounds = woundsOf(allStats()), w = JSON.stringify(wounds);
      if (force || w !== lastWounds) {
        lastWounds = w;
        lib_default.broadcast.sendMessage(WOUND_CHANNEL, { wounds }, { destination: "REMOTE" }).catch(() => {
        });
      }
    };
    onStats(() => {
      clearTimeout(timer);
      timer = setTimeout(() => send(), 150);
    });
    lib_default.broadcast.onMessage(HELLO_CHANNEL, () => send(true));
    send(true);
  });
}

// owlbear-extension/src/cells.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/overlayPlan.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/scale.js
init_define_GWS_BUILD();
var METERS_PER_SQUARE = 2;
var squaresToMeters = (squares) => squares * METERS_PER_SQUARE;

// owlbear-extension/src/rules/ranges.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/area.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/overlayPlan.js
var cellOf = (pos, dpi) => ({ x: Math.floor(pos.x / dpi), y: Math.floor(pos.y / dpi) });
var cellDistance = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
function rangeReadout(posA, posB, dpi, bands = null) {
  const squares = cellDistance(cellOf(posA, dpi), cellOf(posB, dpi));
  const meters = squaresToMeters(squares);
  const i = bands ? bands.findIndex((b) => meters <= b.max) : -1;
  return { squares, meters, band: i < 0 ? null : bands[i].id };
}

// owlbear-extension/src/cells.js
function cellsMessage(items, dpi) {
  const cells = (items ?? []).filter((i) => i.metadata && HP_KEY in i.metadata && i.position && dpi > 0).slice(0, 100).map((i) => {
    const c = cellOf(i.position, dpi);
    return { id: i.id, x: c.x, y: c.y };
  });
  return { type: "token-cells", cells };
}

// owlbear-extension/src/placement.js
init_define_GWS_BUILD();
var FILL = { enemy: THEME.danger, player: THEME.green };
var BODY = "#12121a";
function planGrid(count, centre2, dpi, perRow = 5) {
  const cols = Math.min(Math.max(1, perRow), Math.max(1, count));
  const rows = Math.ceil(count / cols);
  const snap = (v) => Math.floor(v / dpi) * dpi + dpi / 2;
  const x0 = snap(centre2.x) - Math.floor(cols / 2) * 2 * dpi;
  const y0 = snap(centre2.y) - Math.floor(rows / 2) * 2 * dpi;
  return Array.from({ length: count }, (_, i) => ({
    x: x0 + i % cols * 2 * dpi,
    y: y0 + Math.floor(i / cols) * 2 * dpi
  }));
}
function validImage(im) {
  if (!im || typeof im.url !== "string" || !/^https?:\/\//.test(im.url)) return null;
  if (!Number.isInteger(im.width) || !Number.isInteger(im.height) || im.width < 1 || im.height < 1) return null;
  return { url: im.url, mime: typeof im.mime === "string" ? im.mime : "image/png", width: im.width, height: im.height };
}
function planTokens(rows, centre2, dpi) {
  const pos = planGrid(rows.length, centre2, dpi);
  return rows.map((r, i) => ({
    combatantId: r.combatantId,
    name: String(r.name ?? "Unknown").slice(0, 60),
    fill: BODY,
    ring: FILL[r.type] ?? FILL.enemy,
    hp: Number.isInteger(r.hp) ? r.hp : null,
    hpMax: Number.isInteger(r.hpMax) ? r.hpMax : null,
    position: pos[i],
    size: dpi,
    image: validImage(r.image)
  }));
}

// owlbear-extension/src/rulesShare.js
init_define_GWS_BUILD();

// owlbear-extension/src/overlay.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/index.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/movement.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/initiative.js
init_define_GWS_BUILD();

// owlbear-extension/src/rules/tips.js
init_define_GWS_BUILD();
var TIPS = {
  // ── Overlays
  "overlay.range": {
    title: "Range readout",
    text: "Distance between the two selected tokens in squares and metres (1 square = 2 m). Diagonals count as one square. The band sets the attack DV.",
    source: "core p.172; vault ground-combat.md; diagonals: Justin ruling 2026-12-06"
  },
  "overlay.move": {
    title: "Move reach",
    text: "One Move Action covers MOVE squares and may go diagonally. You cannot stop between squares. Mortally Wounded: MOVE -6, minimum 1.",
    source: "core p.169 (Move Action); vault ground-combat.md (Wound States)"
  },
  "overlay.suppress": {
    title: "Suppressive fire zone",
    text: "Costs an Action and 10 bullets. Everyone on foot, out of cover, in line of sight within 25 m (12 squares here) rolls WILL + Concentration against your REF + Autofire. A loser must spend their next Move getting into cover.",
    source: "core p.174; vault ground-combat.md; 12-square limit: Justin ruling 2026-12-06"
  },
  "overlay.blast": {
    title: "Explosive blast",
    text: "Hits everything in a 10 m by 10 m area (5 by 5 squares) centred on the target square. Damage is rolled once for all. A miss lets the GM shift where it lands. REF 8+ targets may dodge out of the area.",
    source: "core p.174; vault ground-combat-reference.md (Explosives & Area Effects)"
  },
  // ── Range bands and DV
  "dv.single": {
    title: "Range DV",
    text: "The DV to hit depends on weapon type and distance band. A defender with REF 8+ may dodge (DEX + Evasion + 1d10) instead. Ties go to the defender.",
    source: "core p.172; vault _system/config/tables/land-dv-table.md"
  },
  "dv.autofire": {
    title: "Autofire",
    text: "One Action and 10 bullets, using the Autofire skill and its own range table. Damage is 2d6 times how much you beat the DV, capped at x3 (SMG) or x4 (assault rifle). Cannot be an Aimed Shot. Autofire has no DV past 100 m.",
    source: "core p.173 with errata p.173; vault ground-combat.md"
  },
  "dv.thrown": {
    title: "Thrown weapons",
    text: "Always ROF 1, REF + Athletics vs a range DV, max 25 m. The printed DV is 16 at 0-6 m and 15 at 7-25 m (possible misprint, kept as printed).",
    source: "vault cemk-humanity-crits-thrown-weapon-types.md (CEMK p.11)"
  },
  "attack.aimed": {
    title: "Aimed shot",
    text: "-8 to the attack, ROF 1, uses the whole Other Action. Head hits do double damage after armour; a leg hit that gets through armour breaks the leg; a held-item hit makes them drop it.",
    source: "vault ground-combat.md (Aimed Shots)"
  },
  // ── Wound states
  "wound.lightly": {
    title: "Lightly Wounded",
    text: "Below full HP. No penalty.",
    source: "vault ground-combat.md (Wound States)"
  },
  "wound.seriously": {
    title: "Seriously Wounded",
    text: "HP below half of max (rounded up). -2 to all Actions and Checks.",
    source: "vault ground-combat.md (Wound States)"
  },
  "wound.mortally": {
    title: "Mortally Wounded",
    text: "HP below 1. -4 to all Actions and Checks, MOVE -6 (minimum 1), and a Death Save at the start of each Turn.",
    source: "vault ground-combat.md (Wound States)"
  },
  "wound.deathsave": {
    title: "Death Save",
    text: "Roll 1d10 plus your Death Save Penalty. Below BODY lives; BODY or higher, or a natural 10, dies. The penalty rises by 1 each save. Stabilising clears the roll-based increase.",
    source: "vault ground-combat.md (Death Saves)"
  },
  "wound.stabilize": {
    title: "Stabilisation",
    text: "TECH + First Aid or Paramedic + 1d10, one Action. DV 10 Lightly, 13 Seriously, 15 Mortally Wounded.",
    source: "vault ground-combat.md (Stabilization)"
  },
  // ── Cover
  "cover.binary": {
    title: "Cover is all or nothing",
    text: "You are in cover only if fully behind something that stops bullets. If an enemy has line of sight to you, you are not in cover. Enemies can move to get line of sight.",
    source: "vault _system/config/cover-rules (1).md; core p.182"
  },
  "cover.hp": {
    title: "Cover HP",
    text: "Material and thickness set how much damage cover takes before it is destroyed. Thin plaster, foam or plastic is not cover. Exact values are in the rules tables.",
    source: "core p.182; vault cover-rules (1).md"
  },
  "cover.explosive": {
    title: "Explosives vs cover",
    text: "Normal shots lose their excess damage when they break cover. If an explosive breaks the cover, the target takes the full damage.",
    source: "vault cover-rules (1).md; ground-combat-reference.md"
  },
  "cover.concealment": {
    title: "Concealment",
    text: "Smoke, darkness and fog give -4 to attacks against you but do not stop bullets.",
    source: "vault cover-rules (1).md; ground-combat.md (Stealth Infiltration)"
  },
  // ── Turn structure
  "turn.economy": {
    title: "A Turn",
    text: "One Move Action plus one other Action. ROF 2 weapons can split two attacks around the move; ROF 1 uses the whole Action.",
    source: "vault ground-combat.md (Action Economy)"
  },
  "turn.initiative": {
    title: "Initiative",
    text: "REF + 1d10, highest first. Ties re-roll. The order repeats each Round (3 seconds).",
    source: "vault ground-combat.md (Initiative)"
  },
  "turn.ambush": {
    title: "Ambush",
    text: "Every attacker must beat every defender (DEX + Stealth vs INT + Perception). One defender winning blows it and everyone rolls Initiative. If it works, attackers get one free ROF 1 attack each, and melee auto-hits.",
    source: "vault ground-combat.md (Combat Scenarios); CEMK p.11"
  },
  // ── Actions
  "action.shell": {
    title: "Shotgun shell",
    text: "One attack against DV13. If it hits, every target you can see in a 3 by 3 square directly in front of you takes 3d6, rolled once. REF 8+ targets can dodge individually. No Aimed Shot.",
    source: "core p.174; vault ground-combat-reference.md"
  },
  "action.grab": {
    title: "Grab",
    text: "DEX + Brawling, opposed. Win to grab the person or take an item from their hands. Both of you take -2 to all Actions while grappling. The grabbed one cannot Move and is dragged along. Only the grabber can let go for free.",
    source: "core p.177; vault ground-combat.md"
  },
  "action.choke": {
    title: "Choke",
    text: "Needs you as the grappler. Deals your BODY straight to HP, ignoring armour, but cannot take a target above 1 HP below 0 (they drop to 1 HP, Unconscious). Three Rounds in a row knocks them out regardless of HP.",
    source: "core p.177; vault ground-combat.md"
  },
  "action.throw": {
    title: "Throw",
    text: "A grappled person: your BODY straight to HP, armour ignored, grapple ends, they are Prone. Thrown weapons and grenades use REF + Athletics against DV16 (0-6 m) or DV15 (7-25 m), ROF 1, max 25 m. Melee weapons keep their damage but do not halve SP.",
    source: "core p.177 (person); CEMK p.11 via vault cemk-humanity-crits-thrown-weapon-types.md (objects; CEMK overrides Core)"
  },
  "action.hold": {
    title: "Hold Action",
    text: "Pick one Action and a trigger (an event or an initiative number). It cannot carry past the Round, the trigger cannot change, and you may choose not to act. Move and NET Actions cannot be held.",
    source: "core p.169"
  },
  "action.run": {
    title: "Run",
    text: "Spend your Action for a second Move Action. Only possible if you have already used your Move this Turn.",
    source: "core p.169"
  },
  "action.reload": {
    title: "Reload",
    text: "One Action to fully reload with a single ammo type; you cannot mix types in a magazine. Bows and crossbows never need reloading.",
    source: "core p.170"
  },
  "action.stabilize": {
    title: "Stabilize",
    text: "TECH + First Aid or Paramedic + 1d10 against DV10, 13 or 15 by wound state. A Mortally Wounded success returns them to 1 HP and Unconscious for a minute. You can do it to yourself.",
    source: "core p.186, p.222"
  },
  "action.martial": {
    title: "Martial Arts special moves",
    text: "Each form is its own skill. A special move has a requirement and a DV, and rolls like a normal attack. Some need WILL 8+ and use the whole Action. Full list is in the rules tables.",
    source: "vault martial-arts.md"
  },
  // ── Space and zero-G
  "zerog.move": {
    title: "Zero-G movement",
    text: "No normal Move Action. Push off an adjacent surface to travel at half ground speed, and keep drifting that way each turn until you anchor, push off again, or use thrust.",
    source: "vault zero-g-mechanics.md"
  }
};
var tip = (id) => TIPS[id] ?? null;
var woundTipId = (state) => ["lightly", "seriously", "mortally"].includes(state) ? `wound.${state}` : null;

// owlbear-extension/src/rules/tablesClient.js
init_define_GWS_BUILD();
var REQUEST_CHANNEL = "codelock.rules/request";
var TABLES_CHANNEL = "codelock.rules/tables";
var CHUNK_CHARS = 6e3;
function toChunks(payload, id = String(Date.now())) {
  const json = JSON.stringify(payload);
  const of = Math.max(1, Math.ceil(json.length / CHUNK_CHARS));
  return Array.from({ length: of }, (_, part) => ({
    id,
    part,
    of,
    chunk: json.slice(part * CHUNK_CHARS, (part + 1) * CHUNK_CHARS)
  }));
}
function createAssembler() {
  let id = null, parts = /* @__PURE__ */ new Map(), of = 0;
  return function add(msg) {
    if (!msg || typeof msg.id !== "string" || !Number.isInteger(msg.part) || !Number.isInteger(msg.of) || msg.of < 1 || msg.of > 20 || msg.part < 0 || msg.part >= msg.of || typeof msg.chunk !== "string") return null;
    if (msg.id !== id) {
      id = msg.id;
      parts = /* @__PURE__ */ new Map();
      of = msg.of;
    }
    parts.set(msg.part, msg.chunk);
    if (parts.size < of) return null;
    try {
      const out = JSON.parse(Array.from({ length: of }, (_, i) => parts.get(i)).join(""));
      return out && Array.isArray(out.tables) ? out : null;
    } catch {
      return null;
    }
  };
}
function searchTables(payload, query) {
  const q = String(query ?? "").trim().toLowerCase();
  if (!payload) return [];
  return payload.tables.flatMap((t) => {
    if (!q || t.title.toLowerCase().includes(q)) return [t];
    const rows = t.rows.filter((r) => r.label.toLowerCase().includes(q));
    return rows.length ? [{ ...t, rows }] : [];
  });
}
var WEAPON_ALIAS = { sniper: "sniper_rifle", shotgun: "shotgun_slug", rocket: "rocket_launcher" };
function dvFromPayload(payload, weaponType, meters) {
  if (!payload || !Array.isArray(payload.bands) || typeof weaponType !== "string") return null;
  const table = payload.tables?.find((t) => t.id === "dv.single");
  const id = WEAPON_ALIAS[weaponType] ?? weaponType;
  const row = table?.rows.find((r) => r.id === id);
  const i = payload.bands.findIndex((b) => meters <= b.max);
  const dv = row && i >= 0 ? row.cells[i] : null;
  return Number.isInteger(dv) ? { dv, label: row.label } : null;
}

// owlbear-extension/src/rules/shellAim.js
init_define_GWS_BUILD();
var SHELL_EMPTY = { shooter: null, aim: null };
function shellTap(state, { targetId = null, shift = false, pos = null } = {}) {
  const st = state ?? SHELL_EMPTY;
  if (!st.shooter || shift) return targetId ? { shooter: targetId, aim: null } : st;
  if (targetId && targetId === st.shooter) return { shooter: targetId, aim: null };
  return pos ? { shooter: st.shooter, aim: { x: pos.x, y: pos.y } } : st;
}
var shellPhase = (st) => !st?.shooter ? "pick" : !st.aim ? "aim" : "ready";

// owlbear-extension/src/rules/moveTrack.js
init_define_GWS_BUILD();

// owlbear-extension/src/overlay.js
var MODE_KEY = "codelock.overlay.mode";
var rulesPayload = null;
function setRulesPayload(p) {
  rulesPayload = p;
  window.dispatchEvent(new Event("storage"));
}
var blastCentre = null;
function setBlastCentre(pos) {
  blastCentre = pos ? { x: pos.x, y: pos.y } : null;
  window.dispatchEvent(new Event("storage"));
}
var shell = SHELL_EMPTY;
var poke = () => window.dispatchEvent(new Event("storage"));
async function shellClick(ev) {
  const before = shellPhase(shell);
  shell = shellTap(shell, { targetId: ev.target?.id ?? null, shift: !!ev.shiftKey, pos: ev.pointerPosition });
  if (shell.shooter && ev.target?.id === shell.shooter) {
    try {
      await lib_default.player.select([shell.shooter]);
    } catch {
    }
  }
  if (before === "pick" && shellPhase(shell) === "pick") lib_default.notification.show("GWS shotgun: tap the shooter token first.", "WARNING").catch(() => {
  });
  poke();
}

// owlbear-extension/src/rulesShare.js
function startRulesShare() {
  let payload = null;
  const push = async () => {
    if (!payload) return;
    const id = String(Date.now());
    for (const c of toChunks(payload, id)) {
      await lib_default.broadcast.sendMessage(TABLES_CHANNEL, c, { destination: "REMOTE" });
    }
  };
  lib_default.onReady(() => {
    lib_default.broadcast.onMessage(REQUEST_CHANNEL, () => {
      push();
    });
  });
  return { set: (p) => {
    payload = p;
    setRulesPayload(p);
    if (lib_default.isReady) push();
  } };
}

// owlbear-extension/src/toolbar.js
init_define_GWS_BUILD();
var TOOL = "com.codelock.gm/tool";
var MODES = [
  ["range", "Range readout (tap two tokens)", "https://justinbatieste1234-droid.github.io/gws-tactical/tool-range.svg"],
  ["suppress", "Suppressive fire zone", "https://justinbatieste1234-droid.github.io/gws-tactical/tool-suppress.svg"],
  ["blast", "Blast area", "https://justinbatieste1234-droid.github.io/gws-tactical/tool-blast.svg"],
  ["shell", "Shotgun shell (pick shooter, tap aim)", "https://justinbatieste1234-droid.github.io/gws-tactical/tool-shell.svg"]
];
var GM = { roles: ["GM"] };
var setMode = (mode2) => {
  localStorage.setItem(MODE_KEY, mode2);
  window.dispatchEvent(new Event("storage"));
};
var lastPicked = [];
var selectOnClick = async (_ctx, ev) => {
  if (!ev.target) return;
  lastPicked = [ev.target.id];
  await lib_default.player.select([ev.target.id], !ev.shiftKey);
};
var rangeClick = async (_ctx, ev) => {
  if (!ev.target) return;
  const sel = await lib_default.player.getSelection() ?? [];
  lastPicked = [ev.target.id];
  if (sel.length === 1 && sel[0] !== ev.target.id) await lib_default.player.select([sel[0], ev.target.id], true);
  else if (ev.shiftKey) await lib_default.player.select([ev.target.id], false);
  else await lib_default.player.select([ev.target.id], true);
};
var TOOLBAR_STATUS_KEY = "codelock.toolbar.status";
function startToolbar(bridge) {
  lib_default.onReady(async () => {
    try {
      if (await lib_default.player.getRole() !== "GM") {
        localStorage.setItem(TOOLBAR_STATUS_KEY, "Side toolbar: not GM");
        return;
      }
      await lib_default.tool.create({
        id: TOOL,
        icons: [{ icon: "https://justinbatieste1234-droid.github.io/gws-tactical/tool-tool.svg", label: "GWS Tactical", filter: GM }]
      });
      for (const [id, label, icon] of MODES) {
        await lib_default.tool.createMode({
          id: `com.codelock.gm/mode-${id}`,
          icons: [{ icon, label, filter: { ...GM, activeTools: [TOOL] } }],
          // Blast: a grenade lands on a square, so any click places it. Other modes select tokens.
          onToolClick: id === "blast" ? (_ctx, ev) => {
            setBlastCentre(ev.pointerPosition);
          } : id === "shell" ? (_ctx, ev) => shellClick(ev) : id === "range" ? rangeClick : selectOnClick,
          onActivate: () => setMode(id),
          onDeactivate: () => setMode("off")
        });
      }
      if (!bridge) {
        localStorage.setItem(TOOLBAR_STATUS_KEY, "Side toolbar: registered (no tracker)");
        return;
      }
      for (const [id, label, ally, icon] of [
        ["gen-enemy", "Generate enemy from selection", false, "https://justinbatieste1234-droid.github.io/gws-tactical/tool-enemy.svg"],
        ["gen-ally", "Generate ally from selection", true, "https://justinbatieste1234-droid.github.io/gws-tactical/tool-ally.svg"]
      ]) {
        await lib_default.tool.createAction({
          id: `com.codelock.gm/${id}`,
          icons: [{ icon, label, filter: { ...GM, activeTools: [TOOL] } }],
          onClick: async () => {
            let ids = await lib_default.player.getSelection() ?? [];
            if (!ids.length) ids = lastPicked;
            if (!ids.length) {
              lib_default.notification.show("GWS: select a token first, then press this.", "WARNING");
              return;
            }
            const items = await lib_default.scene.items.getItems(ids);
            bridge.send({ type: "generate-request", ally, items: items.slice(0, 50).map((i) => ({ id: i.id, name: i.name ?? "" })) });
            lib_default.notification.show(`GWS: sent ${items.length} token(s) to the tracker to generate ${ally ? "allies" : "enemies"}. Check the tracker.`, "SUCCESS");
          }
        });
      }
      localStorage.setItem(TOOLBAR_STATUS_KEY, "Side toolbar: registered");
    } catch (err) {
      console.error("[GWS] toolbar failed", err);
      localStorage.setItem(TOOLBAR_STATUS_KEY, `Side toolbar failed: ${String(err?.message ?? err).slice(0, 120)}`);
    }
  });
}

// owlbear-extension/src/fx.js
init_define_GWS_BUILD();

// owlbear-extension/src/condfx/driver.js
init_define_GWS_BUILD();

// owlbear-extension/src/gmConditions.js
init_define_GWS_BUILD();
var GM_CONDS_KEY = "codelock.gmconds";
var latest2 = {};
var listeners2 = /* @__PURE__ */ new Set();
function setGmConditions(map) {
  latest2 = map && typeof map === "object" ? map : {};
  try {
    localStorage.setItem(GM_CONDS_KEY, JSON.stringify(latest2));
    window.dispatchEvent(new Event("storage"));
  } catch {
  }
  for (const fn of listeners2) {
    try {
      fn(latest2);
    } catch {
    }
  }
}

// owlbear-extension/src/condfx/art.js
init_define_GWS_BUILD();
var { green, cyan, amber, danger, magenta } = THEME;
var PURPLE = "#b86bff";
var GREY = "#9a9ab0";
var WHITE = "#f4f4ff";
var TOXIC = "#9dff3b";
var ORANGE = "#ff6a00";
var YELLOW = "#ffe14d";
var TAU = Math.PI * 2;
var dot = (x, y, r, c, a = 1) => ({ k: "dot", x, y, r, c, a });
var ring = (x, y, r, c, a = 1, w = 0.08) => ({ k: "ring", x, y, r, c, a, w });
var seg = (x1, y1, x2, y2, c, a = 1, w = 0.07) => ({ k: "seg", x1, y1, x2, y2, c, a, w });
var frac = (v) => v - Math.floor(v);
var wave = (t, hz = 1, ph = 0) => 0.5 + 0.5 * Math.sin(TAU * (t * hz + ph));
var hash = (n) => frac(Math.sin(n * 127.1 + 311.7) * 43758.5453);
var loop = (t, hz, ph = 0) => frac(t * hz + ph);
var EFFECTS = {
  // ── body ────────────────────────────────────────────────────────────────
  prone: {
    slots: 3,
    color: amber,
    frame: (t) => [-1, 0, 1].map((i) => seg(-0.9 + i * 0.12, 1.15 + i * 0.16, 0.9 - i * 0.12, 1.15 + i * 0.16, amber, 0.35 + 0.4 * wave(t, 0.6, i / 3), 0.09))
  },
  grappled: {
    slots: 4,
    color: magenta,
    frame: (t) => {
      const squeeze = 0.06 * Math.sin(t * 5);
      return [0, 1, 2, 3].map((i) => {
        const a = i / 4 * TAU + 0.5, r = 1.02 - squeeze;
        const p = [Math.cos(a) * r, Math.sin(a) * r], q = [Math.cos(a + 0.9) * r, Math.sin(a + 0.9) * r];
        return seg(p[0], p[1], q[0], q[1], magenta, 0.9, 0.16);
      });
    }
  },
  unconscious: {
    slots: 4,
    color: cyan,
    frame: (t) => [
      ring(0, 0, 1 + 0.08 * Math.sin(t * 1.6), GREY, 0.4 + 0.3 * wave(t, 0.4), 0.07),
      ...[0, 1, 2].map((i) => {
        const k = loop(t, 0.35, i / 3);
        return dot(0.5 + k * 0.5, -0.5 - k * 1.1, 0.14 + 0.08 * k, cyan, Math.sin(k * Math.PI));
      })
    ]
  },
  bleeding: {
    slots: 3,
    color: danger,
    frame: (t) => [0, 1, 2].map((i) => {
      const k = loop(t, 0.9, i / 3);
      return dot(-0.5 + i * 0.5, 0.7 + k * 1.1, 0.17 * (1 - k * 0.5), danger, 1 - k * k * k);
    })
  },
  bleeding_out: {
    slots: 5,
    color: danger,
    frame: (t) => {
      const beat = Math.pow(wave(t, 1.3), 6);
      return [
        dot(0, 0.95, 0.55 + 0.1 * beat, danger, 0.28 + 0.2 * beat),
        ring(0, 0, 1 + 0.25 * beat, danger, 0.35 + 0.55 * beat, 0.09),
        ...[0, 1, 2].map((i) => {
          const k = loop(t, 1.3, i / 3);
          return dot(-0.5 + i * 0.5, 0.5 + k * 0.9, 0.13, danger, 1 - k);
        })
      ];
    }
  },
  on_fire: {
    slots: 9,
    color: ORANGE,
    frame: (t) => {
      const out = [dot(0, -0.35, 1.25 + 0.12 * Math.sin(t * 11), ORANGE, 0.16 + 0.08 * Math.sin(t * 7) ** 2)];
      for (let i = 0; i < 7; i++) {
        const k = loop(t, 1.5 + hash(i) * 0.9, hash(i + 9)), x = (hash(i + 3) - 0.5) * 1.5 * (1 - k * 0.6) + 0.2 * Math.sin(t * 8 + i * 2);
        const col = k < 0.3 ? YELLOW : k < 0.65 ? ORANGE : danger;
        out.push(dot(x, 0.45 - k * 2, (0.42 - 0.34 * k) * (0.8 + 0.4 * hash(i + 1)), col, 0.95 * (1 - k * k)));
      }
      out.push(ring(0, 0, 1.02, ORANGE, 0.4 + 0.3 * Math.sin(t * 17) ** 2, 0.1));
      return out;
    }
  },
  blinded: {
    slots: 5,
    color: WHITE,
    frame: (t) => {
      const out = [dot(0, 0, 0.95, WHITE, 0.18 + 0.12 * wave(t, 3))];
      for (let i = 0; i < 4; i++) {
        const n = Math.floor(t * 8) + i * 7, y = (hash(n) - 0.5) * 1.8;
        out.push(seg(-1.1, y, 1.1, y, hash(n + 1) > 0.5 ? WHITE : cyan, hash(n + 2) > 0.35 ? 0.85 : 0, 0.1));
      }
      return out;
    }
  },
  deafened: {
    slots: 5,
    color: GREY,
    frame: (t) => {
      const out = [];
      for (const s of [-1, 1]) for (let i = 0; i < 2; i++) {
        const k = loop(t, 0.8, i / 2 + (s > 0 ? 0 : 0.25));
        out.push(ring(s * (1.15 + k * 0.5), 0, 0.3 + k * 0.3, GREY, (1 - k) * 0.7, 0.06));
      }
      out.push(seg(-0.8, 0.8, 0.8, -0.8, danger, 0.85, 0.09));
      return out;
    }
  },
  suppressed: {
    slots: 5,
    color: amber,
    frame: (t) => {
      const k = loop(t, 1.1);
      return [
        ring(0, 0, 1.25 - 0.3 * k, amber, 0.2 + 0.7 * (1 - k), 0.07),
        ...[-0.55, 0, 0.55].flatMap((x, i) => {
          const d = loop(t, 1.4, i / 3);
          return [seg(x - 0.22, -1.55 + d * 0.8, x, -1.25 + d * 0.8, amber, 1 - d, 0.09), seg(x + 0.22, -1.55 + d * 0.8, x, -1.25 + d * 0.8, amber, 1 - d, 0.09)];
        }).slice(0, 4)
      ];
    }
  },
  intoxicated: {
    slots: 3,
    color: green,
    frame: (t) => [
      ring(0.22 * Math.sin(t * 3), 0.1 * Math.cos(t * 2.3), 1, green, 0.55, 0.07),
      ring(-0.22 * Math.sin(t * 3), -0.1 * Math.cos(t * 2.3), 1, magenta, 0.5, 0.07),
      dot(0.5 * Math.sin(t * 1.4), -1.25 + 0.1 * Math.sin(t * 4), 0.12, YELLOW, 0.8)
    ]
  },
  poisoned: {
    slots: 5,
    color: TOXIC,
    frame: (t) => [
      ring(0, 0, 1, TOXIC, 0.3 + 0.35 * wave(t, 0.9), 0.1),
      ...[0, 1, 2, 3].map((i) => {
        const k = loop(t, 0.6 + hash(i) * 0.4, hash(i + 4));
        return dot((hash(i + 2) - 0.5) * 1.4 + 0.15 * Math.sin(t * 3 + i), 0.8 - k * 1.8, 0.1 + 0.1 * hash(i), TOXIC, Math.sin(k * Math.PI) * 0.9);
      })
    ]
  },
  off_kilter: {
    slots: 3,
    color: YELLOW,
    frame: (t) => [0, 1, 2].map((i) => {
      const a = t * 3 + i / 3 * TAU;
      return dot(Math.cos(a) * 0.7, -1.15 + Math.sin(a) * 0.18, 0.11, YELLOW, 0.95);
    })
  },
  // ── net and cyber ───────────────────────────────────────────────────────
  hacked: {
    gmOnly: true,
    slots: 5,
    color: magenta,
    frame: (t) => {
      const n = Math.floor(t * 7), scan = loop(t, 0.9);
      return [
        ring(0, 0, 1.05, magenta, 0.5 + 0.4 * (hash(n) > 0.7 ? 1 : 0), 0.07),
        seg(-1.1, -1 + scan * 2, 1.1, -1 + scan * 2, magenta, 0.8, 0.07),
        seg(-0.6 + hash(n + 1) * 0.5, -0.5 + hash(n + 2), 0.7, -0.5 + hash(n + 2), cyan, hash(n + 3) > 0.45 ? 0.9 : 0, 0.12),
        seg(-0.2, 0.2 + hash(n + 4) * 0.5, 1, 0.2 + hash(n + 4) * 0.5, magenta, hash(n + 5) > 0.5 ? 0.9 : 0, 0.1),
        dot(0, 0, 0.12, magenta, 0.5 + 0.5 * wave(t, 2))
      ];
    }
  },
  jacked_in: {
    gmOnly: true,
    slots: 6,
    color: cyan,
    frame: (t) => [0, 1, 2, 3, 4, 5].map((i) => {
      const a = t * 1.6 + i / 6 * TAU;
      return seg(Math.cos(a) * 1, Math.sin(a) * 1, Math.cos(a + 0.35) * 1, Math.sin(a + 0.35) * 1, cyan, i % 2 ? 0.45 : 1, 0.1);
    })
  },
  puppeted: {
    gmOnly: true,
    slots: 6,
    color: magenta,
    frame: (t) => {
      const sway = 0.18 * Math.sin(t * 2);
      return [
        seg(-0.7 + sway, -2, 0.7 + sway, -2, magenta, 0.9, 0.09),
        ...[-0.55, -0.18, 0.18, 0.55].map((x) => seg(x * 1.2 + sway, -2, x * 0.7, -0.4, magenta, 0.75, 0.04)),
        dot(0, -0.1, 0.1, magenta, 0.6 + 0.4 * wave(t, 3))
      ];
    }
  },
  lured: {
    gmOnly: true,
    slots: 3,
    color: PURPLE,
    frame: (t) => [0, 1, 2].map((i) => {
      const k = loop(t, 0.7, i / 3);
      return ring(0, 0, 1.9 - k * 1, PURPLE, Math.sin(k * Math.PI) * 0.85, 0.07);
    })
  },
  slowed: {
    slots: 5,
    color: amber,
    frame: (t) => [
      ring(0, 0, 1, amber, 0.55, 0.12),
      ...[0, 1, 2, 3].map((i) => {
        const a = -t * 0.5 + i / 4 * TAU;
        return seg(Math.cos(a) * 0.82, Math.sin(a) * 0.82, Math.cos(a) * 1.2, Math.sin(a) * 1.2, amber, 0.9, 0.1);
      })
    ]
  },
  impaired_movement: {
    slots: 3,
    color: amber,
    frame: (t) => [0, 1, 2].map((i) => {
      const k = loop(t, 0.8, i / 3);
      return seg(-0.3 - k * 1, -0.4 + i * 0.4, -0.9 - k * 1, -0.4 + i * 0.4, amber, (1 - k) * 0.85, 0.09);
    })
  },
  sonic_shocked: {
    slots: 3,
    color: cyan,
    frame: (t) => {
      const sh = 0.08 * Math.sin(t * 40);
      return [0, 1, 2].map((i) => ring(sh, 0, 0.7 + loop(t, 1.4, i / 3) * 0.9, cyan, 0.8 * (1 - loop(t, 1.4, i / 3)), 0.07));
    }
  },
  short_circuited: {
    gmOnly: true,
    slots: 4,
    color: cyan,
    frame: (t) => {
      const n = Math.floor(t * 8);
      return [0, 1, 2, 3].map((i) => {
        const a = hash(n * 4 + i) * TAU, b = a + (hash(n + i * 5) - 0.5) * 1.6;
        return seg(Math.cos(a) * 0.7, Math.sin(a) * 0.7, Math.cos(b) * 1.35, Math.sin(b) * 1.35, hash(n + i) > 0.5 ? cyan : WHITE, hash(n + i * 3) > 0.35 ? 0.95 : 0, 0.07);
      });
    }
  },
  cyberware_malfunction: {
    gmOnly: true,
    slots: 4,
    color: danger,
    frame: (t) => {
      const n = Math.floor(t * 6);
      return [
        ring(0, 0, 1, danger, hash(n) > 0.4 ? 0.8 : 0.2, 0.08),
        ...[0, 1, 2].map((i) => seg(-0.8 + hash(n + i) * 0.5, -0.6 + i * 0.6, 0.2 + hash(n + i + 8) * 0.8, -0.6 + i * 0.6, hash(n + i + 3) > 0.5 ? danger : cyan, hash(n + i + 5) > 0.4 ? 0.9 : 0, 0.1))
      ];
    }
  },
  shard_ejected: {
    gmOnly: true,
    slots: 2,
    color: cyan,
    frame: (t) => [dot(1.5, -0.8, 0.22, cyan, hash(Math.floor(t * 5)) > 0.25 ? 0.95 : 0.3), ring(1.5, -0.8, 0.3 + 0.1 * wave(t, 2), cyan, 0.6, 0.05)]
  },
  emp_stunned: {
    slots: 4,
    color: cyan,
    frame: (t) => {
      const k = loop(t, 0.9), n = Math.floor(t * 12);
      return [
        ring(0, 0, 0.6 + k * 0.7, cyan, (1 - k) * 0.9, 0.1),
        ring(0, 0, 1, cyan, hash(n) > 0.5 ? 0.6 : 0.15, 0.06),
        seg(-0.9, (hash(n + 1) - 0.5) * 1.6, 0.9, (hash(n + 1) - 0.5) * 1.6, WHITE, hash(n + 2) > 0.5 ? 0.6 : 0, 0.05),
        seg(-0.9, (hash(n + 3) - 0.5) * 1.6, 0.9, (hash(n + 3) - 0.5) * 1.6, cyan, hash(n + 4) > 0.5 ? 0.6 : 0, 0.05)
      ];
    }
  }
};
var PUBLIC_CONDITIONS = Object.keys(EFFECTS).filter((id) => !EFFECTS[id].gmOnly);
var GM_ONLY_CONDITIONS = Object.keys(EFFECTS).filter((id) => EFFECTS[id].gmOnly);

// owlbear-extension/src/condfx/driver.js
var TAG = "com.codelock.gm/condfx";
var K = 0.5523;
function circlePath(cx, cy, r) {
  const k = r * K;
  return [
    [Command.MOVE, cx + r, cy],
    [Command.CUBIC, cx + r, cy + k, cx + k, cy + r, cx, cy + r],
    [Command.CUBIC, cx - k, cy + r, cx - r, cy + k, cx - r, cy],
    [Command.CUBIC, cx - r, cy - k, cx - k, cy - r, cx, cy - r],
    [Command.CUBIC, cx + k, cy - r, cx + r, cy - k, cx + r, cy],
    [Command.CLOSE]
  ];
}
function makeItem(spec) {
  if (spec === "seg") {
    return buildCurve().points([{ x: 0, y: 0 }, { x: 1, y: 0 }]).strokeColor("#ffffff").strokeOpacity(0).strokeWidth(2).fillOpacity(0).layer("ATTACHMENT").locked(true).disableHit(true).metadata({ [TAG]: true }).build();
  }
  return buildPath().position({ x: 0, y: 0 }).commands(circlePath(0, 0, 1)).fillColor("#ffffff").fillOpacity(0).strokeColor("#ffffff").strokeOpacity(0).strokeWidth(2).layer("ATTACHMENT").locked(true).disableHit(true).metadata({ [TAG]: true }).build();
}
function applyPrimitive(d, p, cx, cy, u) {
  if (p.k === "seg") {
    d.points = [{ x: cx + p.x1 * u, y: cy + p.y1 * u }, { x: cx + p.x2 * u, y: cy + p.y2 * u }];
    d.style.strokeColor = p.c;
    d.style.strokeOpacity = p.a;
    d.style.strokeWidth = Math.max(1, p.w * u);
    return;
  }
  const r = Math.max(0.5, p.r * u);
  d.commands = circlePath(cx + p.x * u, cy + p.y * u, r);
  if (p.k === "dot") {
    d.style.fillColor = p.c;
    d.style.fillOpacity = p.a;
    d.style.strokeOpacity = 0;
  } else {
    d.style.fillOpacity = 0;
    d.style.strokeColor = p.c;
    d.style.strokeOpacity = p.a;
    d.style.strokeWidth = Math.max(1, p.w * u);
  }
}

// owlbear-extension/src/fx.js
var FX_CHANNEL = "codelock.fx/attack";
var FRAME_MS = 40;
var MAX_ACTIVE = 6;
var active = 0;
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var centre = (b) => ({ x: b.min.x + b.width / 2, y: b.min.y + b.height / 2 });
async function boundsOf(id) {
  try {
    const b = await lib_default.scene.items.getItemBounds([id]);
    return b && Number.isFinite(b.min?.x) ? b : null;
  } catch {
    return null;
  }
}
function valid(fx) {
  const ok = (v) => typeof v === "string" && v.length > 0 && v.length < 100;
  return fx && ok(fx.fromId) && ok(fx.toId) && (fx.kind === "melee" || fx.kind === "ranged") && (fx.hit === null || typeof fx.hit === "boolean") && (fx.crit === void 0 || typeof fx.crit === "boolean") && (fx.dmg === void 0 || Number.isInteger(fx.dmg) && fx.dmg >= 0 && fx.dmg <= 999);
}
var clamp01 = (v) => Math.max(0, Math.min(1, v));
var ease = (k) => 1 - (1 - k) * (1 - k);
var WHITE2 = "#f4f4ff";
var YELLOW2 = "#ffe14d";
var GREY2 = "#8a8aa0";
var prim = {
  dot: (x, y, r, c, a) => ({ k: "dot", x, y, r, c, a }),
  ring: (x, y, r, c, a, w) => ({ k: "ring", x, y, r, c, a, w }),
  seg: (x1, y1, x2, y2, c, a, w) => ({ k: "seg", x1, y1, x2, y2, c, a, w })
};
async function timeline(kinds, frame, ms) {
  const items = kinds.map((k) => makeItem(k === "seg" ? "seg" : "shape"));
  const ids = items.map((i) => i.id);
  await lib_default.scene.local.addItems(items);
  try {
    const steps = Math.max(2, Math.round(ms / FRAME_MS));
    for (let n = 1; n <= steps; n++) {
      await sleep(FRAME_MS);
      const prims = frame(n / steps);
      await lib_default.scene.local.updateItems(ids, (drafts) => {
        drafts.forEach((d, i) => prims[i] && applyPrimitive(d, prims[i], 0, 0, 1));
      });
    }
  } finally {
    await lib_default.scene.local.deleteItems(ids);
  }
}
function rangedFrames(from, to, ra, rt, hit, crit) {
  const dx = to.x - from.x, dy = to.y - from.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
  const hitC = hit === false ? GREY2 : THEME.danger, big = crit ? 1.6 : 1;
  const kinds = ["dot", "ring", "dot", "seg", "seg", "seg", "seg", "ring", "ring", "dot", "dot", "dot", "dot", "dot", "dot", "dot", "dot", "seg"];
  const frame = (k) => {
    const f = clamp01(k / 0.12);
    const fly = clamp01((k - 0.06) / 0.4), head = ease(fly);
    const hx = from.x + dx * head, hy = from.y + dy * head;
    const imp = clamp01((k - 0.46) / 0.54);
    const out = [];
    out.push(prim.dot(from.x + ux * ra * 0.8, from.y + uy * ra * 0.8, ra * 0.45 * (1 - f * 0.4), YELLOW2, k < 0.14 ? 1 - f * 0.7 : 0));
    out.push(prim.ring(from.x + ux * ra * 0.8, from.y + uy * ra * 0.8, ra * (0.3 + f * 0.7), THEME.amber, k < 0.14 ? 1 - f : 0, ra * 0.12));
    out.push(prim.dot(hx, hy, Math.max(3, rt * 0.14), WHITE2, fly > 0 && fly < 1 ? 1 : 0));
    for (let i = 0; i < 4; i++) {
      const back = (i + 1) * 0.07, p0 = Math.max(0, head - back + 0.07), p1 = Math.max(0, head - back);
      out.push(prim.seg(from.x + dx * p0, from.y + dy * p0, from.x + dx * p1, from.y + dy * p1, i < 2 ? THEME.amber : THEME.cyan, fly > 0 && fly < 1 ? 0.85 - i * 0.2 : 0, Math.max(2, rt * (0.16 - i * 0.03))));
    }
    const e = ease(imp);
    out.push(prim.ring(to.x, to.y, rt * (0.3 + 1.2 * big * e), hitC, imp > 0 ? 1 - imp : 0, Math.max(2, rt * 0.14)));
    out.push(prim.ring(to.x, to.y, rt * (0.2 + 0.7 * big * e), crit && hit !== false ? WHITE2 : hitC, imp > 0 && (crit || hit !== false) ? (1 - imp) * 0.8 : 0, Math.max(2, rt * 0.08)));
    out.push(prim.dot(to.x, to.y, rt * 0.5 * big * (1 - imp), hit === false ? GREY2 : WHITE2, imp > 0 && imp < 0.45 ? 0.9 * (1 - imp / 0.45) : 0));
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2 + 0.4, d = rt * (0.3 + 1.1 * big * e) * (0.7 + 0.3 * (i * 37 % 5) / 4);
      out.push(prim.dot(to.x + Math.cos(a) * d, to.y + Math.sin(a) * d, Math.max(2, rt * 0.09 * (1 - imp)), i % 2 ? YELLOW2 : hitC, imp > 0 ? (hit === false ? 0.5 : 1) * (1 - imp) : 0));
    }
    const ang = Math.atan2(uy, ux) + 0.35, rl = rt * 2.2 * ease(imp);
    out.push(prim.seg(to.x, to.y, to.x + Math.cos(ang) * rl, to.y + Math.sin(ang) * rl, THEME.amber, hit === false && imp > 0 ? 0.9 * (1 - imp) : 0, Math.max(2, rt * 0.1)));
    return out;
  };
  return { kinds, frame, ms: 760 };
}
function meleeFrames(to, rt, hit, crit) {
  const c = hit === false ? GREY2 : THEME.danger, w = rt * (crit ? 1.9 : 1.5);
  const kinds = [];
  for (let i = 0; i < 3; i++) kinds.push("seg", "seg", "seg", "seg");
  kinds.push("ring", "dot");
  const frame = (k) => {
    const out = [];
    for (let i = 0; i < 3; i++) {
      const head = clamp01((k - i * 0.16) / 0.24), fade = 1 - clamp01((k - i * 0.16 - 0.24) / 0.5);
      const dir = i === 1 ? -1 : 1, off = (i - 1) * rt * 0.55;
      const pt = (s) => ({
        // a curved diagonal slash
        x: to.x + (s - 0.5) * 2 * w * dir * 0.8 + off * 0.6 + Math.sin(s * Math.PI) * w * 0.28 * dir,
        y: to.y + (s - 0.5) * 2 * w * 0.9 + off * 0.2 - Math.sin(s * Math.PI) * w * 0.12
      });
      for (let j = 0; j < 4; j++) {
        const s0 = j / 4, s1 = Math.min((j + 1) / 4, head), p = pt(s0), q = pt(Math.max(s0, s1));
        const on = head > s0 ? fade : 0;
        out.push(prim.seg(p.x, p.y, q.x, q.y, i === 1 ? WHITE2 : c, on * (hit === false ? 0.55 : 1), Math.max(3, rt * (0.2 - j * 0.02) * (i === 1 ? 0.6 : 1))));
      }
    }
    const imp = clamp01((k - 0.3) / 0.7);
    out.push(prim.ring(to.x, to.y, rt * (0.3 + 1 * ease(imp) * (crit ? 1.5 : 1)), c, hit === false || imp <= 0 ? 0 : 1 - imp, Math.max(2, rt * 0.12)));
    out.push(prim.dot(to.x, to.y, rt * 0.45 * (1 - imp), WHITE2, hit !== false && imp > 0 && imp < 0.4 ? 0.9 * (1 - imp / 0.4) : 0));
    return out;
  };
  return { kinds, frame, ms: 620 };
}
async function floatNumber(at, rt, fx) {
  const text = fx.hit === false ? "MISS" : Number.isInteger(fx.dmg) ? fx.crit ? `CRIT \u2212${fx.dmg}` : `\u2212${fx.dmg}` : null;
  if (!text) return;
  const colour = fx.hit === false ? GREY2 : fx.crit ? YELLOW2 : THEME.danger;
  const item = buildLabel().plainText(text).fontSize(Math.round(Math.max(22, Math.min(40, rt * 0.7)) * (fx.crit ? 1.3 : 1))).padding(2).fillColor(colour).backgroundOpacity(0).pointerHeight(0).position({ x: at.x, y: at.y - rt }).layer("TEXT").locked(true).disableHit(true).build();
  await lib_default.scene.local.addItems([item]);
  try {
    const steps = Math.round(1500 / FRAME_MS);
    for (let n = 1; n <= steps; n++) {
      await sleep(FRAME_MS);
      const k = n / steps;
      await lib_default.scene.local.updateItems([item.id], (d) => {
        d[0].position.y = at.y - rt - ease(k) * rt * 1.4;
        d[0].text.style.fillOpacity = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
      });
    }
  } finally {
    await lib_default.scene.local.deleteItems([item.id]);
  }
}
async function playAttack(fx) {
  if (!valid(fx) || active >= MAX_ACTIVE) return;
  if (!await lib_default.scene.isReady()) return;
  const [a, t] = await Promise.all([boundsOf(fx.fromId), boundsOf(fx.toId)]);
  if (!a || !t) return;
  active++;
  try {
    const crit = fx.crit === true;
    const rt = Math.max(8, Math.min(t.width, t.height) / 2), ra = Math.max(8, Math.min(a.width, a.height) / 2);
    const tl = fx.kind === "ranged" ? rangedFrames(centre(a), centre(t), ra, rt, fx.hit, crit) : meleeFrames(centre(t), rt, fx.hit, crit);
    await Promise.all([timeline(tl.kinds, tl.frame, tl.ms), sleep(Math.round(tl.ms * 0.45)).then(() => floatNumber(centre(t), rt, fx))]);
  } catch {
  } finally {
    active--;
  }
}
async function announceAttack(fx) {
  if (!valid(fx)) return;
  playAttack(fx);
  try {
    await lib_default.broadcast.sendMessage(FX_CHANNEL, { fromId: fx.fromId, toId: fx.toId, kind: fx.kind, hit: fx.hit, ...fx.crit === true ? { crit: true } : {}, ...Number.isInteger(fx.dmg) ? { dmg: fx.dmg } : {} }, { destination: "REMOTE" });
  } catch {
  }
}

// owlbear-extension/src/attacks.js
init_define_GWS_BUILD();

// owlbear-extension/src/rollLog.js
init_define_GWS_BUILD();

// owlbear-extension/src/rollPlan.js
init_define_GWS_BUILD();

// owlbear-extension/src/rollLog.js
var ROLL_CHANNEL = "codelock.roll/log";
var ROLL_LOG_KEY = "codelock.rolllog";
function readLog() {
  try {
    return JSON.parse(localStorage.getItem(ROLL_LOG_KEY) ?? "[]");
  } catch {
    return [];
  }
}

// owlbear-extension/src/attacks.js
function startAttacks(bridge) {
  let pcs = [];
  const lastFrom = /* @__PURE__ */ new Map();
  const shareLoadouts = () => lib_default.broadcast.sendMessage(LOADOUT_CHANNEL, { pcs }, { destination: "REMOTE" }).catch(() => {
  });
  const shareRoster = async () => {
    try {
      const ps = await lib_default.party.getPlayers();
      bridge.send({ type: "players", players: ps.filter((p) => p.role === "PLAYER").slice(0, 30).map((p) => ({ id: p.id, name: String(p.name ?? "?").slice(0, 60) })) });
    } catch {
    }
  };
  const tell = (playerId, declId, text, stage) => lib_default.broadcast.sendMessage(RESULT_CHANNEL, { declId, playerId, text, ...stage ? { stage } : {} }, { destination: "REMOTE" }).catch(() => {
  });
  const beat = () => lib_default.broadcast.sendMessage(BEAT_CHANNEL, { at: Date.now() }, { destination: "REMOTE" }).catch(() => {
  });
  lib_default.onReady(() => {
    shareRoster();
    lib_default.party.onChange(shareRoster);
    beat();
    setInterval(beat, BEAT_EVERY_MS);
    lib_default.broadcast.onMessage(HELLO_CHANNEL, () => {
      shareLoadouts();
      beat();
    });
    lib_default.broadcast.onMessage(DECLARE_CHANNEL, async (ev) => {
      try {
        const d = cleanDeclaration(ev.data);
        if (!d) {
          if (ev.data?.declId) {
            const p = (await lib_default.party.getPlayers()).find((x) => x.connectionId === ev.connectionId);
            if (p) tell(p.id, String(ev.data.declId).slice(0, 100), "The GM could not read that action. Check the fields and try again.");
          }
          return;
        }
        const players = await lib_default.party.getPlayers();
        const sender = players.find((p) => p.connectionId === ev.connectionId);
        if (!sender) return;
        const now = Date.now();
        if (now - (lastFrom.get(sender.id) ?? 0) < 1500) {
          tell(sender.id, d.declId, "Too fast: wait a second and send again.");
          return;
        }
        const ids = [d.fromItemId, ...d.toItemId ? [d.toItemId] : []];
        const items = await lib_default.scene.items.getItems(ids);
        const from = items.find((i) => i.id === d.fromItemId), to = items.find((i) => i.id === d.toItemId);
        const pc = pcs.find((p) => p.itemId === d.fromItemId);
        if (!pc) {
          tell(sender.id, d.declId, "That token is not a linked player character.");
          return;
        }
        const msg = {
          type: "attack-declared",
          declId: d.declId,
          action: d.action,
          fromItemId: d.fromItemId,
          playerId: sender.id,
          playerName: String(sender.name ?? "").slice(0, 100)
        };
        if (d.action === "other") {
          if (d.note) msg.note = d.note;
        } else {
          for (const k of ["weaponIdx", "roll", "dmgTotal", "dmgCrit", "typed", "rollDice", "dmgDice", "area", "inner", "move", "note", "alloc", "gadgetIdx", "gadgetName", "dv"]) if (d[k] !== void 0) msg[k] = d[k];
          if (d.toItemId) {
            if (!to || !from) {
              tell(sender.id, d.declId, "That token is no longer on the map. Pick the target again.");
              return;
            }
            const dpi = await lib_default.scene.grid.getDpi();
            msg.toItemId = d.toItemId;
            msg.meters = rangeReadout(from.position, to.position, dpi).meters;
          }
        }
        lastFrom.set(sender.id, now);
        bridge.send(msg);
        tell(sender.id, d.declId, "Delivered. Waiting for the GM to confirm\u2026", "delivered");
        if (d.roll !== void 0) {
          lib_default.broadcast.sendMessage(
            ROLL_CHANNEL,
            { who: pc.name, label: ACTIONS[d.action]?.label ?? d.action, roll: d.roll, rollDice: d.rollDice, dmgTotal: d.dmgTotal, dmgDice: d.dmgDice, dmgCrit: d.dmgCrit, typed: d.typed },
            { destination: "ALL" }
          ).catch(() => {
          });
        }
      } catch {
      }
    });
  });
  return {
    handle(msg) {
      if (msg?.type === "loadouts") {
        pcs = msg.pcs;
        shareLoadouts();
        return true;
      }
      if (msg?.type === "declared-result") {
        lib_default.broadcast.sendMessage(RESULT_CHANNEL, { declId: msg.declId, playerId: msg.playerId, text: msg.text, ...msg.outcome ? { outcome: msg.outcome } : {} }, { destination: "REMOTE" }).catch(() => {
        });
        return true;
      }
      return false;
    }
  };
}

// owlbear-extension/src/client.js
var sdkFacade = {
  getRole: () => lib_default.player.getRole(),
  sceneReady: () => lib_default.scene.isReady(),
  getSelection: () => lib_default.player.getSelection(),
  getItems: (ids) => lib_default.scene.items.getItems(ids),
  // HP, MOVE and weapon type stay on the GM's client (gmStats.js); metadata is public.
  /** Sets the text label under each token: edits an attached LABEL or the item's own text, else adds a label. */
  setLabels: async (labels) => {
    const ids = labels.map((l) => l.itemId);
    const attached = await lib_default.scene.items.getItems((it) => it.type === "LABEL" && ids.includes(it.attachedTo));
    const toAdd = [];
    const edits = /* @__PURE__ */ new Map();
    for (const l of labels) {
      const lab = attached.find((a) => a.attachedTo === l.itemId);
      if (lab) {
        edits.set(lab.id, l.name);
        continue;
      }
      const [tok] = await lib_default.scene.items.getItems([l.itemId]);
      if (!tok) continue;
      if (tok.text && typeof tok.text.plainText === "string" && tok.text.plainText.trim()) {
        edits.set(tok.id, l.name);
        continue;
      }
      toAdd.push(buildLabel().plainText(l.name).fontSize(16).padding(4).position({ x: tok.position.x, y: tok.position.y + 60 }).attachedTo(tok.id).layer("TEXT").disableHit(true).build());
    }
    if (edits.size) await lib_default.scene.items.updateItems([...edits.keys()], (items) => {
      for (const it of items) {
        if (it.text) it.text.plainText = edits.get(it.id);
      }
    });
    if (toAdd.length) await lib_default.scene.items.addItems(toAdd);
  },
  setHp: async (ids, hp, extra = {}) => {
    setStats(ids, { hp, hpMax: extra.hpMax, team: extra.team, down: typeof extra.down === "boolean" ? extra.down : void 0, moveSquares: Number.isInteger(extra.moveSquares) ? extra.moveSquares : void 0, weaponType: typeof extra.weaponType === "string" ? extra.weaponType : void 0 });
    await lib_default.scene.items.updateItems(ids, (drafts) => {
      for (const d of drafts) writeTokenMetadata(d.metadata, extra);
    });
  },
  // Plain discs for now: one grid cell, named, carrying HP metadata. They sit
  // on the CHARACTER layer so the Generate / Edit menu entries apply to them.
  placeTokens: async (rows) => {
    const [dpi, vp] = await Promise.all([lib_default.scene.grid.getDpi(), Promise.all([
      lib_default.viewport.getPosition(),
      lib_default.viewport.getScale(),
      lib_default.viewport.getWidth(),
      lib_default.viewport.getHeight()
    ])]);
    const [pos, scale, w, h] = vp;
    const centre2 = { x: (w / 2 - pos.x) / scale, y: (h / 2 - pos.y) / scale };
    const specs = planTokens(rows, centre2, dpi);
    const items = specs.map((sp) => sp.image ? buildImage(
      { url: sp.image.url, mime: sp.image.mime, width: sp.image.width, height: sp.image.height },
      { dpi: sp.image.width, offset: { x: sp.image.width / 2, y: sp.image.height / 2 } }
    ).position(sp.position).layer("CHARACTER").name(sp.name).metadata(sp.hp != null ? { [HP_KEY]: { linked: true, writtenAt: Date.now() } } : {}).build() : buildShape().shapeType("CIRCLE").width(sp.size).height(sp.size).position({ x: sp.position.x - sp.size / 2, y: sp.position.y - sp.size / 2 }).fillColor(sp.fill).fillOpacity(0.92).strokeColor(sp.ring).strokeWidth(6).layer("CHARACTER").name(sp.name).metadata(sp.hp != null ? { [HP_KEY]: { linked: true, writtenAt: Date.now() } } : {}).build());
    const labels = items.map((it, i) => buildLabel().plainText(specs[i].name).fontSize(16).padding(4).position({ x: specs[i].position.x, y: specs[i].position.y + specs[i].size * 0.6 }).attachedTo(it.id).layer("TEXT").disableHit(true).build());
    await lib_default.scene.items.addItems([...items, ...labels]);
    return items.map((it, i) => ({ combatantId: specs[i].combatantId, itemId: it.id }));
  }
};
async function namedItems(items) {
  const ids = items.map((i) => i.id);
  const labels = await lib_default.scene.items.getItems((it) => it.type === "LABEL" && ids.includes(it.attachedTo));
  return items.map((i) => ({ id: i.id, name: givenName(i, labels) }));
}
function startClient(role, onStatus = () => {
}) {
  const bridge = window.codeLockBridge;
  if (!bridge) {
    onStatus("no-bridge");
    return;
  }
  lib_default.onReady(async () => {
    const { handle } = createHandlers(sdkFacade);
    const rules = role === "background" ? startRulesShare() : null;
    const attacks = role === "background" ? startAttacks(bridge) : null;
    bridge.onMessage(async (msg) => {
      if (msg?.type === "set-rules-tables") {
        rules?.set(msg.payload);
        return;
      }
      if (msg?.type === "attack-fx") {
        announceAttack(msg);
        return;
      }
      if (attacks?.handle(msg)) return;
      if (msg?.type === "turn-state") {
        setTurnFromTracker(msg);
        return;
      }
      if (msg?.type === "gm-conditions") {
        setGmConditions(msg.map);
        return;
      }
      const reply = await handle(msg);
      if (reply) bridge.send(reply);
    });
    let lastSelection = "";
    lib_default.player.onChange(async (player) => {
      const ids = player.selection ?? [];
      const key = ids.join(",");
      if (key === lastSelection) return;
      lastSelection = key;
      const reply = await handle({ type: "read-selection" });
      bridge.send(reply.type === "selection" ? reply : { type: "selection", items: [] });
    });
    const filter = createChangeFilter();
    let lastCells = "";
    const sendCells = coalesce(async (items) => {
      try {
        const m = cellsMessage(items, await lib_default.scene.grid.getDpi());
        const key = JSON.stringify(m.cells);
        if (key !== lastCells) {
          lastCells = key;
          bridge.send(m);
        }
      } catch {
      }
    }, 250);
    const watchScene = () => lib_default.scene.items.onChange((items) => {
      const event = filter(items);
      if (event) bridge.send(event);
      if (role === "background") sendCells(items);
    });
    let unwatch = await lib_default.scene.isReady() ? watchScene() : null;
    lib_default.scene.onReadyChange((ready) => {
      if (unwatch) {
        unwatch();
        unwatch = null;
      }
      if (ready) unwatch = watchScene();
    });
    if (role === "background") {
      startToolbar(bridge);
      startHpShare();
      lib_default.contextMenu.create({
        id: "com.codelock.gm/mark-recurring",
        icons: [{
          icon: "https://justinbatieste1234-droid.github.io/gws-tactical/icon.svg",
          label: "GWS: Mark as recurring character",
          filter: { every: [{ key: "layer", value: "CHARACTER" }], permissions: ["UPDATE"], roles: ["GM"] }
        }],
        onClick: async (context) => {
          bridge.send({ type: "mark-recurring", items: await namedItems(context.items) });
        }
      });
      lib_default.contextMenu.create({
        id: "com.codelock.gm/edit",
        icons: [{
          icon: "https://justinbatieste1234-droid.github.io/gws-tactical/icon.svg",
          label: "GWS: Edit combatant",
          filter: { every: [{ key: "layer", value: "CHARACTER" }], max: 1, permissions: ["UPDATE"], roles: ["GM"] }
        }],
        onClick: (context) => {
          const item = context.items[0];
          lib_default.popover.open({
            id: "com.codelock.gm/edit-panel",
            url: `https://justinbatieste1234-droid.github.io/gws-tactical/panel.html?item=${encodeURIComponent(item.id)}`,
            width: 320,
            height: 640,
            anchorElementId: item.id
          });
        }
      });
      for (const [id, label, ally, player] of [
        ["generate-enemy", "GWS: Generate enemy", false, false],
        ["generate-ally", "GWS: Generate ally", true, false],
        ["generate-player", "GWS: Generate player", true, true]
      ]) {
        lib_default.contextMenu.create({
          id: `com.codelock.gm/${id}`,
          icons: [{
            icon: "https://justinbatieste1234-droid.github.io/gws-tactical/icon.svg",
            label,
            filter: { every: [{ key: "layer", value: "CHARACTER" }], permissions: ["UPDATE"], roles: ["GM"] }
          }],
          onClick: async (context) => {
            const items = await namedItems(context.items);
            bridge.send({ type: "generate-request", ally, ...player ? { player: true } : {}, items });
          }
        });
      }
    }
    if (role === "background") {
      const announceScene = async () => {
        if (!await lib_default.scene.isReady()) return;
        const gm = await lib_default.player.getRole() === "GM";
        const { id, stamp } = ensureSceneRecord(await lib_default.scene.getMetadata(), () => `scn_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`);
        if (stamp && gm) await lib_default.scene.setMetadata(stamp);
        else if (stamp) return;
        bridge.send({ type: "scene", sceneId: id });
      };
      lib_default.scene.onReadyChange((ready) => {
        if (ready) announceScene();
      });
      announceScene();
    }
    bridge.send({ type: "hello", role });
    onStatus("bridge");
  });
}

// owlbear-extension/src/rulesPanel.js
init_define_GWS_BUILD();
function startRulesPanel(root, onPayload = () => {
}) {
  root.innerHTML = '<input id="q" type="search" placeholder="Search tables\u2026" aria-label="Search rules tables"><div id="status" class="sub">Asking the GM\u2026</div><div id="out"></div>';
  const q = root.querySelector("#q"), status = root.querySelector("#status"), out = root.querySelector("#out");
  const add = createAssembler();
  let payload = null;
  const esc2 = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const tipHits = () => {
    const needle = q.value.trim().toLowerCase();
    return Object.values(TIPS).filter((t) => !needle || `${t.title} ${t.text}`.toLowerCase().includes(needle));
  };
  const renderTips = () => tipHits().map((t) => `<div class="tip"><b>${esc2(t.title)}</b><br>${esc2(t.text)}<br><small>${esc2(t.source)}</small></div>`).join("");
  const render = () => {
    const hits = payload ? searchTables(payload, q.value) : [];
    const tips = tipHits();
    status.textContent = hits.length || tips.length ? payload ? "" : status.textContent : "No match.";
    out.innerHTML = (tips.length ? `<div class="label">Rules</div>${renderTips()}` : "") + hits.map((t) => `<div class="label">${esc2(t.title)} <small>${esc2(t.source)}</small></div>
      <table><tr><th></th>${t.columns.map((c) => `<th>${esc2(c)}</th>`).join("")}</tr>
      ${t.rows.map((r) => `<tr><th>${esc2(r.label)}</th>${r.cells.map((c) => `<td>${esc2(c)}</td>`).join("")}</tr>`).join("")}</table>`).join("");
  };
  render();
  q.oninput = render;
  lib_default.onReady(() => {
    lib_default.broadcast.onMessage(TABLES_CHANNEL, (ev) => {
      const p = add(ev.data);
      if (p) {
        payload = p;
        onPayload(p);
        render();
      }
    });
    const ask = () => lib_default.broadcast.sendMessage(REQUEST_CHANNEL, {}, { destination: "REMOTE" });
    ask();
    let tries = 0;
    const t = setInterval(() => {
      if (payload || ++tries > 4) {
        clearInterval(t);
        if (!payload) status.textContent = "The GM has not shared tables (is the GM in the room?).";
        return;
      }
      ask();
    }, 3e3);
  });
}

// owlbear-extension/src/playerPanel.js
init_define_GWS_BUILD();

// owlbear-extension/src/card.js
init_define_GWS_BUILD();
var CARD_ID = "com.codelock.gm/player-card";
var SIDE_KEY = "codelock.card.side";
var cardSide = () => localStorage.getItem(SIDE_KEY) === "left" ? "left" : "right";
var flipCardSide = () => {
  localStorage.setItem(SIDE_KEY, cardSide() === "left" ? "right" : "left");
  return cardSide();
};
async function openCard(itemId = "") {
  const [vw, vh] = await Promise.all([lib_default.viewport.getWidth(), lib_default.viewport.getHeight()]);
  if (vw < 640) {
    await lib_default.popover.open({
      id: CARD_ID,
      url: `https://justinbatieste1234-droid.github.io/gws-tactical/popover.html?item=${encodeURIComponent(itemId)}`,
      width: vw,
      height: Math.min(520, Math.round(vh * 0.78)),
      disableClickAway: true,
      marginThreshold: 0,
      anchorReference: "POSITION",
      anchorPosition: { left: Math.round(vw / 2), top: vh },
      anchorOrigin: { horizontal: "CENTER", vertical: "BOTTOM" },
      transformOrigin: { horizontal: "CENTER", vertical: "BOTTOM" }
    });
    return;
  }
  const side = cardSide();
  const horizontal = side === "left" ? "LEFT" : "RIGHT";
  await lib_default.popover.open({
    id: CARD_ID,
    url: `https://justinbatieste1234-droid.github.io/gws-tactical/popover.html?item=${encodeURIComponent(itemId)}`,
    width: Math.max(260, Math.min(440, vw - 24)),
    height: Math.max(300, Math.min(560, vh - 90)),
    disableClickAway: true,
    anchorReference: "POSITION",
    anchorPosition: { left: side === "left" ? 12 : vw - 84, top: 64 },
    anchorOrigin: { horizontal, vertical: "TOP" },
    transformOrigin: { horizontal, vertical: "TOP" }
  });
}
var full = 560;
var collapsed = false;
async function toggleCollapse() {
  const [vw, vh] = await Promise.all([lib_default.viewport.getWidth(), lib_default.viewport.getHeight()]);
  if (!collapsed) full = Math.max(300, Math.min(vw < 640 ? 520 : 560, vw < 640 ? Math.round(vh * 0.78) : vh - 90));
  collapsed = !collapsed;
  try {
    await lib_default.popover.setHeight(CARD_ID, collapsed ? 58 : full);
  } catch {
  }
  return collapsed;
}
async function closeCard() {
  try {
    localStorage.removeItem("codelock.acting");
    window.dispatchEvent(new Event("storage"));
  } catch {
  }
  try {
    await lib_default.popover.close(CARD_ID);
  } catch {
  }
  try {
    await lib_default.action.close();
  } catch {
  }
}

// owlbear-extension/src/playerPanel.js
var esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
function startPlayerPanel(root) {
  let pcs = [], mine = [], payload = null, me = null, curId = null;
  let action = "attack", pcIdx = 0, wIdx = 0, target = null, meters = null;
  let area = "head", inner = "run", moveId = "", moved = false, prone = false;
  let alloc = {}, gadgetPick = 0, hackDv = null;
  let roll = "", dmg = "", crit = false, note = "", status = "", cands = [], manual = false;
  const sent = /* @__PURE__ */ new Set();
  const phoneSent = /* @__PURE__ */ new Set();
  const PHONE_ACTIONS = ["attack", "aimed", "melee"];
  const phoneMode = () => !!mine[pcIdx]?.phone && PHONE_ACTIONS.includes(action);
  const delivered = /* @__PURE__ */ new Set();
  let lastBeat = 0, pending = null, pendingTimer = null;
  const gmUp = () => Date.now() - lastBeat < BEAT_STALE_MS;
  const lock = () => {
    pending = null;
    clearTimeout(pendingTimer);
  };
  const pinned = new URLSearchParams(location.search).has("item");
  const TIP_FOR = {
    attack: "dv.single",
    aimed: "attack.aimed",
    autofire: "dv.autofire",
    suppress: "overlay.suppress",
    shell: "action.shell",
    grenade: "dv.thrown",
    throwObject: "dv.thrown",
    grab: "action.grab",
    choke: "action.choke",
    throwPerson: "action.throw",
    hold: "action.hold",
    run: "action.run",
    reload: "action.reload",
    stabilize: "action.stabilize",
    martial: "action.martial"
  };
  const AUTO = ["attack", "aimed", "autofire", "reload"];
  const ROLLS = {
    attack: "d10 roll",
    aimed: "d10 roll",
    autofire: "d10 roll",
    melee: "d10 roll",
    grab: "Grab roll (d10)",
    throwObject: "Throw roll (d10)",
    martial: "Martial Arts roll (d10)",
    stabilize: "Medical Tech roll (d10)",
    suppress: "Autofire roll (d10)",
    grenade: "Throw roll (d10)",
    interfaceRoll: "Interface roll (d10)"
  };
  const DMG_FOR = (a) => a === "autofire" ? "2d6" : ["attack", "aimed", "melee"].includes(a) ? "weapon" : null;
  const rowOf = (id) => payload?.tables?.find((t) => t.id === id);
  const martialMoves = () => rowOf("ma.core")?.rows ?? [];
  const autofireDv = (typeId, m) => {
    const t = rowOf("dv.autofire"), i = payload?.bands?.findIndex((b) => m <= b.max);
    const row = t?.rows?.find((r) => typeId === "smg" ? r.label === "SMG" : r.label === "Assault Rifle");
    const v = row && i >= 0 ? row.cells[i] : null;
    return Number.isInteger(v) ? v : null;
  };
  const ctxFor = (pc, w) => ({
    prone,
    movedThisTurn: moved,
    grappling: !!pc?.grappling,
    weaponType: w?.typeId ?? null,
    wound: pc?.wound ?? null,
    bullets: w?.ammo ? parseInt(String(w.ammo).split("/")[0], 10) : null,
    mode: action,
    role: pc?.role?.id ?? null,
    gadgets: pc?.gadgets?.length ?? 0
  });
  const calc = () => {
    const pc = mine[pcIdx], w = pc?.weapons?.[wIdx];
    const a = ACTIONS[action];
    const mods = rollModifiers({ wound: pc?.wound ?? null, grappling: !!pc?.grappling, aimed: action === "aimed" });
    const rp = parseRollInput(roll);
    const rollN = rp ? rp.total : null;
    const total = w && Number.isFinite(rollN) && Number.isFinite(w.cn) ? w.cn + rollN + mods.total : null;
    let dv = null;
    if (w && meters != null && !w.melee) dv = action === "autofire" ? autofireDv(w.typeId, meters) : ["attack", "aimed"].includes(action) ? dvFromPayload(payload, w.typeId, meters)?.dv ?? null : null;
    const hit = total != null && dv != null ? total > dv : null;
    const modTxt = mods.mods.length ? ` (${mods.mods.map((m) => `${m.label} ${m.value}`).join(", ")})` : "";
    let preview = "";
    if (["attack", "aimed", "autofire"].includes(action) && w) {
      preview = w.melee ? total != null ? `CN ${w.cn} + ${rollN}${modTxt} = ${total} (the defender rolls Evasion)` : "" : total != null ? `CN ${w.cn} + ${rollN}${modTxt} = ${total}${dv != null ? ` vs DV ${dv} \u2192 ${hit ? action === "autofire" ? `HIT, x${Math.max(1, Math.min(total - dv, w.typeId === "smg" ? 3 : 4))}` : "HIT" : "MISS"}` : " (range DV unknown; the GM will check)"}` : "";
    } else if (action === "melee" && w && total != null) preview = `CN ${w.cn} + ${rollN}${modTxt} = ${total} (the defender rolls Evasion)`;
    else if (action === "throwObject" || action === "grenade") {
      const dvT = meters != null ? thrownObjectDv(meters) : null;
      preview = `${THROW_ROLL.stat} + ${THROW_ROLL.skill} + d10 vs ${action === "throwObject" && meters != null ? dvT != null ? `DV ${dvT} (${meters} m)` : `out of range (${meters} m, max 25)` : "DV 16 at 0-6 m, DV 15 at 7-25 m"}`;
    } else if (action === "interfaceRoll" && pc?.role?.id === "netrunner") {
      const tI = Number.isFinite(rollN) ? pc.role.rank + rollN : null;
      preview = tI != null ? `Interface ${pc.role.rank} + ${rollN} = ${tI}${hackDv != null ? ` vs DV ${hackDv} \u2192 ${tI > hackDv ? "HIT" : "MISS"}` : " (pick a DV, or the GM sets it)"}` : `Interface ${pc.role.rank} + d10 (no STAT). ${pc.role.nets} NET Actions per Turn.`;
    } else if (action === "stabilize") preview = `DV ${stabilizeDv("lightly")} Lightly, ${stabilizeDv("seriously")} Seriously, ${stabilizeDv("mortally")} Mortally Wounded target.`;
    const allowed = a ? actionAllowed(action, ctxFor(pc, w)) : { ok: true };
    const showDmg = !!DMG_FOR(action) && !!w && (action === "autofire" ? hit !== false : w.melee || hit !== false);
    return { pc, w, a, preview, showDmg, allowed, dmgNotation: action === "autofire" ? "2d6" : w?.dmg };
  };
  const rollDetail = () => {
    const rp = parseRollInput(roll);
    if (roll.trim() !== "" && !rp) return "Type the total, or each die with spaces (10 7).";
    if (!rp?.dice) return "";
    const sign = rp.kind === "fumble" ? " \u2212 " : " + ";
    const eq = rp.kind === "fumble" ? `${rp.dice[0]} \u2212 ${rp.dice.slice(1).join(" \u2212 ")}` : rp.dice.join(" + ");
    return `${eq} = ${rp.total}${rp.kind === "explode" ? " \xB7 exploded" : rp.kind === "fumble" ? " \xB7 fumble" : ""}`;
  };
  const dmgDetail = () => {
    const dp = parseDamageInput(dmg, calc().dmgNotation);
    if (dmg.trim() !== "" && !dp) return "Type the total, or each die with spaces (4 6 6).";
    if (!dp?.dice) return "";
    return `${dp.dice.join(" + ")} = ${dp.total}${dp.crit ? " \xB7 CRITICAL (two or more 6s)" : ""}`;
  };
  let shownDmg = false;
  const QUICK = ["attack", "aimed", "autofire", "reload"];
  const GROUPS = [
    ["Action", ["suppress", "shell", "grenade", "melee", "hold", "stow", "shield"]],
    ["Move", ["getUp", "run"]],
    ["Free", ["draw"]],
    ["Grapple", ["grab", "choke", "throwPerson", "humanShield", "throwObject"]],
    ["Medical", ["stabilize"]],
    ["Martial arts", ["martial"]],
    ["Role and gear", ["soloAlloc", "interfaceRoll", "useGadget"]]
  ];
  let moreOpen = false, needPick = false, rollTyped = false;
  let phase = "compose", phaseText = "";
  const ownCount = () => mine.filter((p) => p.own).length;
  const chipHtml = (rp, six) => rp?.dice ? `<div class="chiprow">${rp.dice.map((n, i) => `${i ? `<span class="op">${rp.kind === "fumble" ? "\u2212" : "+"}</span>` : ""}<span class="chip ${six && n === 6 ? "hot" : ""}">${n}</span>`).join("")}<span class="op">= ${rp.total}</span>${rp.kind === "explode" ? '<span class="tagc">exploded</span>' : rp.kind === "fumble" ? '<span class="tagc">fumble</span>' : ""}</div>` : "";
  const steps = (needT, rollOk, dmgOk) => {
    const list = [["Action", true], ...needT ? [["Target", !!target]] : [], ["Roll", rollOk && dmgOk], ["Send", phase !== "compose"]];
    let cur = list.findIndex((x) => !x[1]);
    if (cur < 0) cur = list.length - 1;
    return `<div class="steps">${list.map(([n, done], i) => `<span class="${done ? "done" : i === cur ? "cur" : ""}">${i + 1} ${n}${done ? " \u2713" : ""}</span>`).join("")}</div>`;
  };
  const render = () => {
    const { pc, w, a, preview, showDmg, allowed, dmgNotation } = calc();
    shownDmg = showDmg;
    document.getElementById("dot")?.classList.toggle("on", gmUp());
    if (!pc) {
      root.innerHTML = '<div class="sub">No player characters are linked yet. The GM links tokens in the tracker.</div>';
      return;
    }
    const needT = needsTarget(action);
    const opt = (v, label, sel) => `<option value="${esc(v)}" ${sel ? "selected" : ""}>${esc(label)}</option>`;
    const mm = martialMoves().find((r) => r.id === moveId) ?? martialMoves()[0];
    if (action === "martial" && mm && moveId !== mm.id) moveId = mm.id;
    const rp = parseRollInput(roll), dp = parseDamageInput(dmg, dmgNotation);
    const rpd = rp?.dice ? rp : rp && !rollTyped && rp.total >= 1 && rp.total <= 10 ? { dice: [rp.total], total: rp.total, kind: null } : null;
    const rollOk = phoneMode() || !ROLLS[action] || !!rp, dmgOk = phoneMode() || !showDmg || dmg.trim() === "" || !!dp;
    const picker = mine.length > 1 ? `<div class="label">${needPick ? "Who is acting next?" : "Acting as"}</div><div class="chips">${mine.map((p, i) => `<button type="button" data-pc="${i}" class="pcchip ${!needPick && i === pcIdx ? "sel" : ""}">${!needPick && i === pcIdx ? "\u25CF " : ""}${esc(p.name)}${p.own ? " (you)" : ""}</button>`).join("")}</div>` : "";
    const act = (id) => {
      const x = ACTIONS[id];
      if (!x) return "";
      const ok = actionAllowed(id, ctxFor(pc, id === action ? w : pc.weapons?.[0])).ok;
      return !ok && id !== action ? "" : `<button type="button" data-act="${id}" class="actbtn ${id === action ? "action" : ""}">${esc(x.label)}${x.cost === "move" ? " \xB7 Move" : x.cost === "free" ? " \xB7 free" : ""}</button>`;
    };
    const inQuick = QUICK.includes(action);
    const banner = phase === "confirmed" ? `<div class="state ok">CONFIRMED \u2713 ${esc(phaseText)}</div>` : phase === "rejected" ? `<div class="state bad">REJECTED \xB7 ${esc(phaseText)}</div>` : "";
    if (needPick) {
      root.innerHTML = banner + picker + '<div class="sub">Pick your character to start your next action.</div>';
      bindPick();
      return;
    }
    const lockedUI = phase === "sending" || phase === "delivered";
    const resultBanner = phase === "confirmed" ? `<div class="state ok">CONFIRMED \u2713 ${esc(phaseText)}</div>` : phase === "rejected" ? `<div class="state bad">REJECTED \xB7 ${esc(phaseText)}</div>` : phase === "timeout" ? `<div class="state bad">NOT DELIVERED \xB7 ${esc(phaseText)}</div>` : phase === "cancelled" ? `<div class="state">CANCELLED HERE \xB7 ${esc(phaseText)}</div>` : "";
    root.innerHTML = `
      <div class="who"><b>${esc(pc.name)}</b>${pc.wound ? `<span class="woundtag" title="${esc(tip(woundTipId(pc.wound))?.text ?? "")}">${esc(pc.wound[0].toUpperCase() + pc.wound.slice(1))} wounded</span>` : ""}${pc.grappling ? '<span class="woundtag">Grappling</span>' : ""}</div>
      ${picker}
      ${resultBanner}
      ${steps(needT, rollOk, dmgOk)}
      <div class="quick">${QUICK.map((id) => `<button type="button" data-act="${id}" class="actbtn ${id === action ? "action" : ""}">${esc(ACTIONS[id].label.toUpperCase())}${id === "aimed" ? " \u22128" : ""}</button>`).join("")}</div>
      <button type="button" id="more" class="morebtn ${inQuick ? "" : "sel"}">${inQuick ? "More actions" : esc(ACTIONS[action]?.label ?? "Something else")} ${moreOpen ? "\u25B4" : "\u25BE"}<small>Move \xB7 Free \xB7 Grapple \xB7 Medical</small></button>
      ${moreOpen ? `<div class="morepanel">
        <label class="crit"><input type="checkbox" id="prone" ${prone ? "checked" : ""}> I am Prone</label>
        <label class="crit"><input type="checkbox" id="moved" ${moved ? "checked" : ""}> I already moved this Turn</label>
        ${GROUPS.map(([g, ids]) => {
      const btns = ids.map(act).join("");
      return btns ? `<div class="label">${g}</div><div class="grid">${btns}</div>` : "";
    }).join("")}
        <div class="grid"><button type="button" data-act="other" class="actbtn ${action === "other" ? "action" : ""}">Something else\u2026</button></div></div>` : ""}
      ${!allowed.ok ? `<div class="sub warn">${esc(allowed.reason)}</div>` : ""}
      ${a && a.src ? `<div class="sub">${esc(a.src)}${AUTO.includes(action) ? "" : " \xB7 the GM applies the result"}</div>` : ""}
      ${tip(TIP_FOR[action]) ? `<details class="tipbox"><summary>? How this works</summary><div class="sub">${esc(tip(TIP_FOR[action]).text)}</div><div class="sub"><small>${esc(tip(TIP_FOR[action]).source)}</small></div></details>` : ""}
      ${needsWeapon(action) ? `<select id="weapon" aria-label="Weapon">${pc.weapons.map((x, i) => opt(i, `${x.name} \xB7 ${x.dmg}${x.ammo ? " \xB7 " + x.ammo : ""}`, i === wIdx)).join("")}</select>` : ""}
      ${action === "aimed" ? `<select id="area" aria-label="Aim at">${Object.keys(AIMED_AREAS).map((k) => opt(k, k === "heldItem" ? "Held item" : k[0].toUpperCase() + k.slice(1), k === area)).join("")}</select><div class="sub">${esc(AIMED_AREAS[area])}</div>` : ""}
      ${action === "hold" ? `<select id="inner" aria-label="Held action">${Object.entries(ACTIONS).filter(([id]) => canHold(id) && id !== "hold").map(([id, x]) => opt(id, x.label, id === inner)).join("")}</select>` : ""}
      ${action === "martial" ? martialMoves().length ? `<select id="move" aria-label="Move">${martialMoves().map((r) => opt(r.id, `${r.label} \xB7 DV ${r.cells[0]}`, r.id === moveId)).join("")}</select>
        <div class="sub">${esc(mm?.cells?.[1] ?? "")}</div><div class="sub">${esc(mm?.cells?.[2] ?? "")}</div>` : '<div class="sub">The martial arts list comes from your GM. Open the rules panel once to load it.</div>' : ""}
      ${roleBlock(pc)}
      ${needT ? `<div class="label">Target${target && meters != null ? ` \xB7 ${meters} m` : ""}</div><div class="chips tgts">${cands.length ? cands.map((c) => `<button type="button" data-tgt="${esc(c.id)}" class="pcchip ${target?.id === c.id ? "sel" : ""}">${esc(c.name)} \xB7 ${c.meters} m</button>`).join("") : '<span class="sub">No other tokens on the map.</span>'}</div>` : ""}
      ${phoneMode() ? `<div class="sub" id="phonenote"><b>Finish on your phone.</b> Tap Send, then pick your weapon and ammo and roll your d10 in the companion app.</div>` : ROLLS[action] ? `<div class="prow"><input id="roll" type="text" inputmode="text" autocomplete="off" placeholder="${esc(ROLLS[action])}: total, or dice (10 7)" value="${esc(roll)}" aria-label="${esc(ROLLS[action])}" ${lockedUI ? "disabled" : ""}>
          <button type="button" id="rollbtn" ${lockedUI ? "disabled" : ""}>Roll d10</button></div><div id="rolldetail">${rpd ? chipHtml(rpd, false) : `<div class="sub dice">${esc(rollDetail())}</div>`}${rp && rollTyped ? '<span class="tagc typed">typed \u270E</span>' : ""}</div>` : ""}
      ${preview ? `<div class="preview ${/HIT/.test(preview) ? "hit" : /MISS/.test(preview) ? "miss" : ""}" id="preview">${esc(preview)}</div>` : '<div id="preview"></div>'}
      ${showDmg && !phoneMode() ? `<div class="prow"><input id="dmg" type="text" inputmode="text" autocomplete="off" placeholder="${action === "autofire" ? "base 2d6" : "damage"}: total, or dice (4 6 6)" value="${esc(dmg)}" aria-label="Damage" ${lockedUI ? "disabled" : ""}>
          <button type="button" id="dmgbtn" ${lockedUI ? "disabled" : ""}>Roll ${esc(dmgNotation ?? "")}</button></div><div id="dmgdetail">${dp?.dice ? chipHtml({ dice: dp.dice, total: dp.total }, true) + (dp.crit ? '<span class="tagc hot">critical: two or more 6s</span>' : "") : `<div class="sub dice">${esc(dmgDetail())}</div>`}</div>
          ${dp?.dice ? "" : `<label class="crit"><input type="checkbox" id="crit" ${crit ? "checked" : ""}> two or more 6s (critical)</label>`}` : ""}
      <div class="sub ${gmUp() ? "" : "warn"}" id="gmstate">${gmUp() ? "GM tracker connected." : "The GM's tracker is not connected. You cannot send until it is."}</div>
      ${phase === "sending" ? '<button type="button" class="state wide" disabled>SENDING\u2026</button>' : phase === "delivered" ? `<button type="button" class="state ok wide" disabled>DELIVERED \u2713 \xB7 WAITING FOR ${phoneSent.has(pending) ? "YOUR PHONE" : "THE GM"}</button>` : `<button type="button" id="send" class="action wide" ${allowed.ok && gmUp() ? "" : "disabled"}>${phase === "timeout" || phase === "rejected" ? "Send again" : phoneMode() ? "Send to my phone" : "Send to GM"}</button>`}
      ${lockedUI ? '<div class="sub lockrow"><span>Send is locked until the GM answers</span><button type="button" id="cancel" class="linkbtn">Cancel</button></div>' : ""}
      ${pinned ? "" : '<button type="button" id="pin" class="wide" title="Keeps this card open while you tap your target on the map">Keep open while I pick a target</button>'}
      <div class="sub" id="pstatus">${esc(status)}</div>`;
    const $ = (id) => root.querySelector("#" + id);
    bindPick();
    root.querySelectorAll("[data-tgt]").forEach((b) => {
      b.onclick = () => {
        manual = true;
        const c = cands.find((x) => x.id === b.dataset.tgt);
        if (c) {
          target = { id: c.id, name: c.name };
          meters = c.meters;
        }
        render();
      };
    });
    root.querySelectorAll("[data-act]").forEach((b) => {
      b.onclick = () => {
        action = b.dataset.act;
        status = "";
        roll = "";
        dmg = "";
        wIdx = Math.max(0, (mine[pcIdx]?.weapons ?? []).findIndex((x) => !!x.melee === (action === "melee")));
        rollTyped = false;
        if (action === "soloAlloc") alloc = { ...mine[pcIdx]?.role?.ca ?? {} };
        if (action === "interfaceRoll") hackDv = null;
        if (!QUICK.includes(action)) moreOpen = false;
        if (phase !== "sending" && phase !== "delivered") {
          phase = "compose";
          phaseText = "";
        }
        refreshTarget();
      };
    });
    root.querySelectorAll("[data-ca]").forEach((b) => {
      b.onclick = () => {
        const x = mine[pcIdx]?.role?.spec?.find((y) => y.id === b.dataset.ca);
        if (!x) return;
        alloc[x.id] = Math.max(0, (alloc[x.id] ?? 0) + +b.dataset.d * x.step);
        render();
      };
    });
    root.querySelectorAll("[data-dv]").forEach((b) => {
      b.onclick = () => {
        hackDv = +b.dataset.dv;
        render();
      };
    });
    if ($("gadget")) $("gadget").onchange = (e) => {
      gadgetPick = +e.target.value;
    };
    if ($("more")) $("more").onclick = () => {
      moreOpen = !moreOpen;
      render();
    };
    if ($("weapon")) $("weapon").onchange = (e) => {
      wIdx = +e.target.value;
      render();
    };
    if ($("area")) $("area").onchange = (e) => {
      area = e.target.value;
      render();
    };
    if ($("inner")) $("inner").onchange = (e) => {
      inner = e.target.value;
    };
    if ($("move")) $("move").onchange = (e) => {
      moveId = e.target.value;
      render();
    };
    if ($("moved")) $("moved").onchange = (e) => {
      moved = e.target.checked;
      render();
    };
    if ($("prone")) $("prone").onchange = (e) => {
      prone = e.target.checked;
      render();
    };
    if ($("roll")) $("roll").oninput = (e) => {
      roll = e.target.value;
      rollTyped = true;
      const c = calc();
      if (c.showDmg !== shownDmg) {
        render();
        const r = root.querySelector("#roll");
        r?.focus();
      } else {
        $("preview").textContent = c.preview;
        $("rolldetail").innerHTML = parseRollInput(roll)?.dice ? chipHtml(parseRollInput(roll), false) + '<span class="tagc typed">typed \u270E</span>' : `<div class="sub dice">${esc(rollDetail())}</div>` + (parseRollInput(roll) ? '<span class="tagc typed">typed \u270E</span>' : "");
      }
    };
    if ($("rollbtn")) $("rollbtn").onclick = () => {
      const r = rollD10Detailed();
      roll = r.dice.join(" ");
      rollTyped = false;
      const c = calc();
      if (c.showDmg && dmg.trim() === "") {
        const d = rollNotation(c.dmgNotation);
        if (d) {
          dmg = d.dice.join(" ");
          crit = d.hasCrit;
        }
      }
      render();
    };
    if ($("dmg")) $("dmg").oninput = (e) => {
      const had = !!parseDamageInput(dmg, dmgNotation)?.dice;
      dmg = e.target.value;
      if (had !== !!parseDamageInput(dmg, dmgNotation)?.dice) {
        render();
        root.querySelector("#dmg")?.focus();
      } else $("dmgdetail").innerHTML = `<div class="sub dice">${esc(dmgDetail())}</div>`;
    };
    if ($("dmgbtn")) $("dmgbtn").onclick = () => {
      const r = rollNotation(dmgNotation);
      if (r) {
        dmg = r.dice.join(" ");
        crit = r.hasCrit;
        render();
      } else status = `Type the damage: ${dmgNotation} is not a dice roll.`;
    };
    if ($("crit")) $("crit").onchange = (e) => {
      crit = e.target.checked;
    };
    if ($("send")) $("send").onclick = send;
    if ($("cancel")) $("cancel").onclick = () => {
      lock();
      phase = "cancelled";
      phaseText = "The GM may still see it.";
      render();
    };
    if ($("pin")) $("pin").onclick = () => openCard(mine[pcIdx]?.itemId ?? "");
  };
  const caSpent = (pc) => (pc.role?.spec ?? []).reduce((n, x) => n + (alloc[x.id] ?? 0), 0);
  function roleBlock(pc) {
    if (action === "soloAlloc" && pc.role?.id === "solo") {
      const left = pc.role.rank - caSpent(pc);
      return `<div class="label">Combat Awareness \xB7 ${left} of ${pc.role.rank} points left</div>` + pc.role.spec.map((x) => {
        const n = alloc[x.id] ?? 0;
        return `<div class="prow"><span>${esc(x.label)} <small>${esc(x.note ?? "")}</small></span><button type="button" data-ca="${esc(x.id)}" data-d="-1" ${n <= 0 ? "disabled" : ""}>\u2212</button><b>${n}</b><button type="button" data-ca="${esc(x.id)}" data-d="1" ${left < x.step || x.max != null && n + x.step > x.max ? "disabled" : ""}>+${x.step}</button></div>`;
      }).join("") + '<div class="sub">Free before Initiative is rolled; after that it costs an Action. The GM confirms.</div>';
    }
    if (action === "interfaceRoll" && pc.role?.id === "netrunner") {
      return `<div class="label">Quickhack difficulty \xB7 ${pc.role.nets} NET Actions per Turn</div><div class="chips">${pc.role.tiers.map((t) => `<button type="button" data-dv="${t.dv}" class="pcchip ${hackDv === t.dv ? "sel" : ""}">${esc(t.label)} \xB7 DV ${t.dv}</button>`).join("")}</div>`;
    }
    if (action === "useGadget" && pc.gadgets?.length) {
      if (gadgetPick >= pc.gadgets.length) gadgetPick = 0;
      return `<select id="gadget" aria-label="Gear">${pc.gadgets.map((g, i) => `<option value="${i}" ${i === gadgetPick ? "selected" : ""}>${esc(g.name)}</option>`).join("")}</select><div class="sub">One-shot gear comes off your list when the GM confirms.</div>`;
    }
    return "";
  }
  function bindPick() {
    root.querySelectorAll("[data-pc]").forEach((b) => {
      b.onclick = () => {
        pcIdx = +b.dataset.pc;
        curId = mine[pcIdx]?.itemId;
        needPick = false;
        manual = false;
        wIdx = 0;
        status = "";
        roll = "";
        dmg = "";
        refreshTarget();
      };
    });
  }
  const send = async () => {
    const pc = mine[pcIdx], w = pc?.weapons?.[wIdx];
    if (!pc) return;
    if (!calc().allowed.ok || !gmUp() || pending) return;
    const declId = `d_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
    if (phoneMode()) phoneSent.add(declId);
    const msg = { declId, action, fromItemId: pc.itemId };
    if (rollTyped && ROLLS[action] && !phoneMode()) msg.typed = true;
    if (action === "other") {
    } else {
      if (needsWeapon(action)) msg.weaponIdx = wIdx;
      if (needsTarget(action)) {
        if (!target) {
          status = "Select a target token first.";
          return render();
        }
        msg.toItemId = target.id;
      }
      if (ROLLS[action] && !phoneMode()) {
        const rp = parseRollInput(roll);
        if (!rp) {
          status = "Roll or type your d10 first.";
          return render();
        }
        msg.roll = rp.total;
        if (rp.dice) msg.rollDice = rp.dice;
      }
      if (DMG_FOR(action) && dmg.trim() !== "" && !phoneMode()) {
        const dp = parseDamageInput(dmg, calc().dmgNotation);
        if (!dp) {
          status = "Check the damage: type the total, or each die with spaces.";
          return render();
        }
        msg.dmgTotal = dp.total;
        msg.dmgCrit = dp.dice ? dp.crit : crit;
        if (dp.dice) msg.dmgDice = dp.dice;
      }
      if (action === "aimed") msg.area = area;
      if (action === "soloAlloc") {
        if (caSpent(pc) > pc.role.rank) {
          status = "Too many points.";
          return render();
        }
        msg.alloc = { ...alloc };
      }
      if (action === "useGadget") {
        const g = pc.gadgets?.[gadgetPick];
        if (!g) {
          status = "Pick an item first.";
          return render();
        }
        msg.gadgetIdx = g.i;
        msg.gadgetName = g.name;
      }
      if (action === "interfaceRoll" && hackDv != null) msg.dv = hackDv;
      if (action === "hold") msg.inner = inner;
      if (action === "martial") {
        if (!moveId) {
          status = "Pick a move first.";
          return render();
        }
        msg.move = moveId;
      }
    }
    await lib_default.broadcast.sendMessage(DECLARE_CHANNEL, msg, { destination: "REMOTE" });
    sent.add(declId);
    manual = false;
    roll = "";
    dmg = "";
    crit = false;
    note = "";
    pending = declId;
    phase = "sending";
    phaseText = "";
    status = "";
    rollTyped = false;
    clearTimeout(pendingTimer);
    pendingTimer = setTimeout(() => {
      if (pending === declId && !delivered.has(declId)) {
        lock();
        phase = "timeout";
        phaseText = "The GM's tracker did not answer. Try again.";
        render();
      }
    }, 6e3);
    render();
  };
  async function refresh() {
    me = me ?? await lib_default.player.getId();
    if (!pcs.length) {
      mine = [];
      return render();
    }
    const items = await lib_default.scene.items.getItems(pcs.map((p) => p.itemId));
    const ownIds = new Set(items.filter((i) => i.createdUserId === me).map((i) => i.id));
    const all = pcs.map((p) => ({ ...p, own: p.playerId ? p.playerId === me : ownIds.has(p.itemId) }));
    mine = [...all.filter((p) => p.own), ...all.filter((p) => !p.own)];
    const want = new URLSearchParams(location.search).get("item");
    let at = curId ? mine.findIndex((p) => p.itemId === curId) : -1;
    if (at < 0 && want) at = mine.findIndex((p) => p.itemId === want);
    pcIdx = at >= 0 ? at : 0;
    curId = mine[pcIdx]?.itemId ?? null;
    await refreshTarget();
  }
  async function refreshTarget() {
    const pc = mine[pcIdx];
    cands = [];
    try {
      pc ? localStorage.setItem("codelock.acting", pc.itemId) : localStorage.removeItem("codelock.acting");
    } catch {
    }
    if (!pc) {
      target = null;
      meters = null;
      return render();
    }
    const [all, dpi, sel] = await Promise.all([lib_default.scene.items.getItems((i) => i.metadata?.["com.codelock.gm/hp"]?.linked), lib_default.scene.grid.getDpi(), lib_default.player.getSelection()]);
    const from = all.find((i) => i.id === pc.itemId);
    if (from) cands = all.filter((i) => i.id !== pc.itemId).map((i) => ({ id: i.id, name: i.name || "token", meters: rangeReadout(from.position, i.position, dpi).meters })).sort((a, b) => a.meters - b.meters).slice(0, 8);
    const picked = (sel ?? []).find((i) => i !== pc.itemId);
    const keep = manual && target && cands.find((c) => c.id === target.id);
    const pick = picked && cands.find((c) => c.id === picked) || keep || (needsTarget(action) ? (action === "stabilize" ? cands.find((c) => pcs.some((p) => p.itemId === c.id)) : cands.find((c) => !pcs.some((p) => p.itemId === c.id))) ?? cands[0] : null) || null;
    target = pick ? { id: pick.id, name: pick.name } : null;
    meters = pick ? pick.meters : null;
    render();
  }
  lib_default.onReady(() => {
    lib_default.broadcast.onMessage(LOADOUT_CHANNEL, (ev) => {
      if (Array.isArray(ev.data?.pcs)) {
        pcs = ev.data.pcs;
        refresh();
      }
    });
    lib_default.broadcast.onMessage(RESULT_CHANNEL, async (ev) => {
      const d = ev.data;
      if (!d || !sent.has(d.declId) || d.playerId !== (me ?? await lib_default.player.getId())) return;
      const text = String(d.text ?? "").slice(0, 600);
      if (d.stage === "delivered") {
        delivered.add(d.declId);
        phase = "delivered";
        phaseText = "";
        clearTimeout(pendingTimer);
        pendingTimer = setTimeout(() => {
          if (pending === d.declId) {
            lock();
            phase = "timeout";
            phaseText = phoneSent.has(d.declId) ? "Nothing came back from your phone. You can send again." : "The GM has not confirmed yet. You can send again.";
            render();
          }
        }, phoneSent.has(d.declId) ? 15e4 : 9e4);
      } else {
        if (pending === d.declId) lock();
        phase = d.outcome === "confirmed" ? "confirmed" : "rejected";
        phaseText = text;
        if (ownCount() > 1 && (phase === "confirmed" || phase === "rejected")) needPick = true;
      }
      render();
    });
    lib_default.broadcast.onMessage(BEAT_CHANNEL, () => {
      const was = gmUp();
      lastBeat = Date.now();
      if (!was) render();
    });
    setInterval(() => {
      const el2 = root.querySelector("#gmstate");
      if (el2 && el2.classList.contains("warn") === gmUp()) render();
    }, 3e3);
    lib_default.player.onChange(() => {
      refreshTarget();
    });
    lib_default.scene.items.onChange(() => {
      refresh();
    });
    lib_default.broadcast.sendMessage(HELLO_CHANNEL, {}, { destination: "REMOTE" });
    render();
  });
  render();
  return { setPayload: (p) => {
    payload = p;
    render();
  } };
}

// src/utils/buildStamp.js
init_define_GWS_BUILD();
var BUILD = typeof define_GWS_BUILD_default !== "undefined" ? define_GWS_BUILD_default : null;
var stampText = (b) => b ? `build ${b.short} \xB7 ${String(b.builtAt).slice(0, 16).replace("T", " ")} UTC` : "dev build (no stamp)";
async function checkStale(url, build = BUILD, fetchImpl = globalThis.fetch) {
  if (!build || !fetchImpl) return { stale: false, live: null };
  try {
    const res = await fetchImpl(`${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return { stale: false, live: null };
    const live = await res.json();
    return { stale: !!live.commit && live.commit !== build.commit, live };
  } catch {
    return { stale: false, live: null };
  }
}
async function showBuildStamp(el2, versionUrl) {
  if (!el2) return;
  el2.textContent = stampText(BUILD);
  const r = await checkStale(versionUrl);
  if (r.stale) el2.textContent = `${stampText(BUILD)} \xB7 NEWER VERSION PUBLISHED (${r.live.short}): reload this page`;
  if (r.stale) el2.classList.add("stale");
}

// owlbear-extension/src/popover.js
showBuildStamp(document.getElementById("build"), new URL("version.json", location.href).href);
var closeBtn = document.getElementById("close");
var flipBtn = document.getElementById("flip");
var cardItem = new URLSearchParams(location.search).get("item");
closeBtn.onclick = () => closeCard();
if (cardItem !== null) {
  const col = document.getElementById("collapse");
  col.hidden = false;
  col.onclick = async () => {
    col.textContent = await toggleCollapse() ? "\u2304" : "\u2303";
  };
  flipBtn.hidden = false;
  flipBtn.onclick = () => {
    flipCardSide();
    openCard(cardItem);
  };
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCard();
});
var el = document.getElementById("status");
startClient("popover", (status) => {
  document.getElementById("dot").classList.toggle("on", status === "bridge");
  el.textContent = status === "bridge" ? "Connected to the GWS tracker." : "Rules lookup (tables come from your GM).";
  if (status !== "bridge") {
    document.getElementById("gm").hidden = true;
    document.getElementById("player").hidden = false;
    document.getElementById("rules").hidden = false;
    const player = startPlayerPanel(document.getElementById("player"));
    startRulesPanel(document.getElementById("rules"), (p) => player.setPayload(p));
  }
});
var tb = document.createElement("div");
tb.className = "sub";
tb.textContent = localStorage.getItem(TOOLBAR_STATUS_KEY) || "Side toolbar: not started yet";
document.getElementById("gm").appendChild(tb);
var mode = document.getElementById("mode");
if (localStorage.getItem(MODE_KEY) === "move") localStorage.setItem(MODE_KEY, "off");
mode.value = localStorage.getItem(MODE_KEY) || "off";
mode.onchange = () => localStorage.setItem(MODE_KEY, mode.value);
document.getElementById("addtokens").onclick = async () => {
  const bridge = window.codeLockBridge;
  if (!bridge) {
    el.textContent = "No tracker here.";
    return;
  }
  const picked = await lib_default.assets.downloadImages(true, void 0, "CHARACTER");
  const images = picked.map((p) => ({
    name: p.name,
    url: p.image.url,
    mime: p.image.mime,
    width: p.image.width,
    height: p.image.height
  })).filter((i) => /^https?:\/\//.test(i.url));
  if (images.length) bridge.send({ type: "library-add", images: images.slice(0, 100) });
  el.textContent = `Sent ${images.length} image(s) to the tracker.`;
};
async function selectedTokens() {
  const ids = await lib_default.player.getSelection() ?? [];
  if (!ids.length) {
    el.textContent = "Select a token first.";
    return [];
  }
  return namedItems(await lib_default.scene.items.getItems(ids));
}
var gmBridge = () => {
  const b = window.codeLockBridge;
  if (!b) el.textContent = "No tracker here.";
  return b;
};
var onSel = (id, fn) => {
  document.getElementById(id).onclick = async () => {
    const b = gmBridge();
    if (!b) return;
    const items = await selectedTokens();
    if (items.length) fn(b, items);
  };
};
var toastTimer = null;
var toast = (text, bad) => {
  el.textContent = text;
  el.classList.toggle("warn", !!bad);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("warn");
    el.textContent = "Connected to the GWS tracker.";
  }, 5e3);
};
onSel("genenemy", (b, items) => {
  b.send({ type: "generate-request", ally: false, items });
  toast(`Generating ${items.length} enemy token${items.length === 1 ? "" : "s"}\u2026`);
});
onSel("genally", (b, items) => {
  b.send({ type: "generate-request", ally: true, items });
  toast(`Generating ${items.length} ally token${items.length === 1 ? "" : "s"}\u2026`);
});
onSel("genplayer", (b, items) => {
  b.send({ type: "generate-request", ally: true, player: true, items });
  toast(`Generating ${items.length} player token${items.length === 1 ? "" : "s"} from sheets\u2026`);
});
onSel("recsel", (b, items) => {
  b.send({ type: "mark-recurring", items });
  toast("Marked as recurring (named tokens only).");
});
var selBtns = ["genenemy", "genally", "genplayer", "editsel", "recsel"].map((id) => document.getElementById(id));
var baseLabels = selBtns.map((b) => b.textContent);
var selLabel = document.getElementById("sellabel");
var paintSel = async () => {
  const n = (await lib_default.player.getSelection() ?? []).length;
  if (selLabel) selLabel.textContent = n ? `${n} token${n === 1 ? "" : "s"} selected` : "Select tokens on the map first";
  selBtns.forEach((b, i) => {
    b.disabled = !n;
    b.textContent = n && i < 2 ? `${baseLabels[i]} (${n})` : baseLabels[i];
  });
};
lib_default.onReady(() => {
  lib_default.player.onChange(paintSel);
  paintSel();
});
onSel("editsel", (_b, items) => lib_default.popover.open({ id: "com.codelock.gm/edit-panel", url: `https://justinbatieste1234-droid.github.io/gws-tactical/panel.html?item=${encodeURIComponent(items[0].id)}`, width: 320, height: 640 }));
var turnEl = document.getElementById("turn");
var renderTurn = () => {
  const gm = !!window.codeLockBridge;
  let s = null;
  try {
    s = JSON.parse(localStorage.getItem(gm ? TURN_GM_KEY : TURN_PUBLIC_KEY) ?? "null");
  } catch {
  }
  if (!s) {
    turnEl.hidden = true;
    return;
  }
  turnEl.hidden = false;
  turnEl.textContent = turnSummary(s, { gm }).line;
};
window.addEventListener("storage", renderTurn);
renderTurn();
var logEl = document.getElementById("rolllog");
var renderLog = () => {
  const l = readLog();
  logEl.hidden = !l.length;
  logEl.innerHTML = l.slice(-6).reverse().map((t) => `<div>${t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])}</div>`).join("");
};
window.addEventListener("storage", (e) => {
  if (!e.key || e.key === ROLL_LOG_KEY) renderLog();
});
renderLog();
