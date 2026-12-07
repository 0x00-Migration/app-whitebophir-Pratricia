(() => {
  var __create = Object.create;
  var __getProtoOf = Object.getPrototypeOf;
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  function __accessProp(key) {
    return this[key];
  }
  var __toESMCache_node;
  var __toESMCache_esm;
  var __toESM = (mod, isNodeMode, target) => {
    var canCache = mod != null && typeof mod === "object";
    if (canCache) {
      var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
      var cached = cache.get(mod);
      if (cached)
        return cached;
    }
    target = mod != null ? __create(__getProtoOf(mod)) : {};
    const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
    if (mod && typeof mod === "object" || typeof mod === "function") {
      for (let key of __getOwnPropNames(mod))
        if (!__hasOwnProp.call(to, key))
          __defProp(to, key, {
            get: __accessProp.bind(mod, key),
            enumerable: true
          });
    }
    if (canCache)
      cache.set(mod, to);
    return to;
  };
  var __toCommonJS = (from) => {
    var entry = (__moduleCache ??= new WeakMap).get(from), desc;
    if (entry)
      return entry;
    entry = __defProp({}, "__esModule", { value: true });
    if (from && typeof from === "object" || typeof from === "function") {
      for (var key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(entry, key))
          __defProp(entry, key, {
            get: __accessProp.bind(from, key),
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
          });
    }
    __moduleCache.set(from, entry);
    return entry;
  };
  var __moduleCache;
  var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);
  var __returnValue = (v) => v;
  function __exportSetter(name, newValue) {
    this[name] = __returnValue.bind(null, newValue);
  }
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, {
        get: all[name],
        enumerable: true,
        configurable: true,
        set: __exportSetter.bind(all, name)
      });
  };
  var __esm = (fn, res, err) => () => {
    if (fn)
      try {
        res = fn(fn = 0);
      } catch (e) {
        err = [e];
      }
    if (err)
      throw err[0];
    return res;
  };

  // node_modules/ms/index.js
  var require_ms = __commonJS(function(exports, module) {
    var s = 1000;
    var m = s * 60;
    var h = m * 60;
    var d = h * 24;
    var w = d * 7;
    var y = d * 365.25;
    module.exports = function(val, options) {
      options = options || {};
      var type = typeof val;
      if (type === "string" && val.length > 0) {
        return parse(val);
      } else if (type === "number" && isFinite(val)) {
        return options.long ? fmtLong(val) : fmtShort(val);
      }
      throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(val));
    };
    function parse(str) {
      str = String(str);
      if (str.length > 100) {
        return;
      }
      var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(str);
      if (!match) {
        return;
      }
      var n = parseFloat(match[1]);
      var type = (match[2] || "ms").toLowerCase();
      switch (type) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return n * y;
        case "weeks":
        case "week":
        case "w":
          return n * w;
        case "days":
        case "day":
        case "d":
          return n * d;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return n * h;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return n * m;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return n * s;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return n;
        default:
          return;
      }
    }
    function fmtShort(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return Math.round(ms / d) + "d";
      }
      if (msAbs >= h) {
        return Math.round(ms / h) + "h";
      }
      if (msAbs >= m) {
        return Math.round(ms / m) + "m";
      }
      if (msAbs >= s) {
        return Math.round(ms / s) + "s";
      }
      return ms + "ms";
    }
    function fmtLong(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return plural(ms, msAbs, d, "day");
      }
      if (msAbs >= h) {
        return plural(ms, msAbs, h, "hour");
      }
      if (msAbs >= m) {
        return plural(ms, msAbs, m, "minute");
      }
      if (msAbs >= s) {
        return plural(ms, msAbs, s, "second");
      }
      return ms + " ms";
    }
    function plural(ms, msAbs, n, name) {
      var isPlural = msAbs >= n * 1.5;
      return Math.round(ms / n) + " " + name + (isPlural ? "s" : "");
    }
  });

  // node_modules/debug/src/common.js
  var require_common = __commonJS(function(exports, module) {
    function setup(env) {
      createDebug.debug = createDebug;
      createDebug.default = createDebug;
      createDebug.coerce = coerce;
      createDebug.disable = disable;
      createDebug.enable = enable;
      createDebug.enabled = enabled;
      createDebug.humanize = require_ms();
      createDebug.destroy = destroy;
      Object.keys(env).forEach((key) => {
        createDebug[key] = env[key];
      });
      createDebug.names = [];
      createDebug.skips = [];
      createDebug.formatters = {};
      function selectColor(namespace) {
        let hash = 0;
        for (let i = 0;i < namespace.length; i++) {
          hash = (hash << 5) - hash + namespace.charCodeAt(i);
          hash |= 0;
        }
        return createDebug.colors[Math.abs(hash) % createDebug.colors.length];
      }
      createDebug.selectColor = selectColor;
      function createDebug(namespace) {
        let prevTime;
        let enableOverride = null;
        let namespacesCache;
        let enabledCache;
        function debug(...args) {
          if (!debug.enabled) {
            return;
          }
          const self2 = debug;
          const curr = Number(new Date);
          const ms = curr - (prevTime || curr);
          self2.diff = ms;
          self2.prev = prevTime;
          self2.curr = curr;
          prevTime = curr;
          args[0] = createDebug.coerce(args[0]);
          if (typeof args[0] !== "string") {
            args.unshift("%O");
          }
          let index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format) => {
            if (match === "%%") {
              return "%";
            }
            index++;
            const formatter = createDebug.formatters[format];
            if (typeof formatter === "function") {
              const val = args[index];
              match = formatter.call(self2, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          createDebug.formatArgs.call(self2, args);
          const logFn = self2.log || createDebug.log;
          logFn.apply(self2, args);
        }
        debug.namespace = namespace;
        debug.useColors = createDebug.useColors();
        debug.color = createDebug.selectColor(namespace);
        debug.extend = extend;
        debug.destroy = createDebug.destroy;
        Object.defineProperty(debug, "enabled", {
          enumerable: true,
          configurable: false,
          get: () => {
            if (enableOverride !== null) {
              return enableOverride;
            }
            if (namespacesCache !== createDebug.namespaces) {
              namespacesCache = createDebug.namespaces;
              enabledCache = createDebug.enabled(namespace);
            }
            return enabledCache;
          },
          set: (v) => {
            enableOverride = v;
          }
        });
        if (typeof createDebug.init === "function") {
          createDebug.init(debug);
        }
        return debug;
      }
      function extend(namespace, delimiter) {
        const newDebug = createDebug(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
        newDebug.log = this.log;
        return newDebug;
      }
      function enable(namespaces) {
        createDebug.save(namespaces);
        createDebug.namespaces = namespaces;
        createDebug.names = [];
        createDebug.skips = [];
        const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
        for (const ns of split) {
          if (ns[0] === "-") {
            createDebug.skips.push(ns.slice(1));
          } else {
            createDebug.names.push(ns);
          }
        }
      }
      function matchesTemplate(search, template) {
        let searchIndex = 0;
        let templateIndex = 0;
        let starIndex = -1;
        let matchIndex = 0;
        while (searchIndex < search.length) {
          if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
            if (template[templateIndex] === "*") {
              starIndex = templateIndex;
              matchIndex = searchIndex;
              templateIndex++;
            } else {
              searchIndex++;
              templateIndex++;
            }
          } else if (starIndex !== -1) {
            templateIndex = starIndex + 1;
            matchIndex++;
            searchIndex = matchIndex;
          } else {
            return false;
          }
        }
        while (templateIndex < template.length && template[templateIndex] === "*") {
          templateIndex++;
        }
        return templateIndex === template.length;
      }
      function disable() {
        const namespaces = [
          ...createDebug.names,
          ...createDebug.skips.map((namespace) => "-" + namespace)
        ].join(",");
        createDebug.enable("");
        return namespaces;
      }
      function enabled(name) {
        for (const skip of createDebug.skips) {
          if (matchesTemplate(name, skip)) {
            return false;
          }
        }
        for (const ns of createDebug.names) {
          if (matchesTemplate(name, ns)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) {
          return val.stack || val.message;
        }
        return val;
      }
      function destroy() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      createDebug.enable(createDebug.load());
      return createDebug;
    }
    module.exports = setup;
  });

  // node_modules/debug/src/browser.js
  var require_browser = __commonJS(function(exports, module) {
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.storage = localstorage();
    exports.destroy = (() => {
      let warned = false;
      return () => {
        if (!warned) {
          warned = true;
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
      };
    })();
    exports.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function useColors() {
      if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
        return true;
      }
      if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
        return false;
      }
      let m;
      return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function formatArgs(args) {
      args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module.exports.humanize(this.diff);
      if (!this.useColors) {
        return;
      }
      const c = "color: " + this.color;
      args.splice(1, 0, c, "color: inherit");
      let index = 0;
      let lastC = 0;
      args[0].replace(/%[a-zA-Z%]/g, (match) => {
        if (match === "%%") {
          return;
        }
        index++;
        if (match === "%c") {
          lastC = index;
        }
      });
      args.splice(lastC, 0, c);
    }
    exports.log = console.debug || console.log || (() => {});
    function save(namespaces) {
      try {
        if (namespaces) {
          exports.storage.setItem("debug", namespaces);
        } else {
          exports.storage.removeItem("debug");
        }
      } catch (error) {}
    }
    function load() {
      let r;
      try {
        r = exports.storage.getItem("debug") || exports.storage.getItem("DEBUG");
      } catch (error) {}
      if (!r && typeof process !== "undefined" && "env" in process) {
        r = process.env.DEBUG;
      }
      return r;
    }
    function localstorage() {
      try {
        return localStorage;
      } catch (error) {}
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.j = function(v) {
      try {
        return JSON.stringify(v);
      } catch (error) {
        return "[UnexpectedJSONParseError]: " + error.message;
      }
    };
  });

  // client-data/js/text_entry_target.js
  function isTextEntryTarget(target) {
    return target instanceof HTMLInputElement && target.type === "text" || target instanceof HTMLTextAreaElement;
  }

  // client-data/js/board_viewport.js
  function finiteOr(value, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }
  function finiteNonNegative(value) {
    return Math.max(0, finiteOr(value, 0));
  }
  function windowDimension(property) {
    return typeof window === "undefined" ? 0 : window[property] || 0;
  }
  function getScaleLimits(limits = {}) {
    const maxBoardSize = finiteOr(limits.maxBoardSize, DEFAULT_MAX_BOARD_SIZE);
    const viewportWidth = finiteOr(limits.viewportWidth, windowDimension("innerWidth"));
    const viewportHeight = finiteOr(limits.viewportHeight, windowDimension("innerHeight"));
    const fullScale = Math.max(viewportWidth, viewportHeight) / maxBoardSize;
    return {
      minScale: Math.max(finiteOr(limits.minScale, MIN_BOARD_SCALE), fullScale),
      maxScale: finiteOr(limits.maxScale, MAX_BOARD_SCALE),
      defaultScale: finiteOr(limits.defaultScale, DEFAULT_BOARD_SCALE)
    };
  }
  function screenToBoard(value, scale) {
    const screenCoordinate = Number(value);
    if (!Number.isFinite(screenCoordinate))
      return 0;
    return screenCoordinate / scale;
  }
  function boardToScroll(boardCoordinate, scale) {
    return boardCoordinate * scale;
  }
  function getScaledBoardLayoutSize(svgWidth, svgHeight, scale, viewportWidth, viewportHeight) {
    const safeScale = Math.max(0, finiteOr(scale, DEFAULT_BOARD_SCALE));
    return {
      width: Math.max(0, finiteOr(viewportWidth, 0), finiteOr(svgWidth, 0) * safeScale),
      height: Math.max(0, finiteOr(viewportHeight, 0), finiteOr(svgHeight, 0) * safeScale)
    };
  }
  function normalizeWheelDelta(event) {
    return normalizeWheelAxisDelta(event, "deltaY");
  }
  function normalizeWheelAxisDelta(event, axis) {
    const multiplier = event.deltaMode === DOM_DELTA_LINE ? WHEEL_LINE_PIXELS : event.deltaMode === DOM_DELTA_PAGE ? WHEEL_PAGE_PIXELS : 1;
    return finiteOr(event[axis], 0) * multiplier;
  }
  function wheelDeltaForStyleWheel(event) {
    const dy = normalizeWheelAxisDelta(event, "deltaY");
    const dx = normalizeWheelAxisDelta(event, "deltaX");
    const absY = Math.abs(dy);
    const absX = Math.abs(dx);
    if (absY >= absX)
      return dy;
    return dx;
  }
  function wheelDeltaToScaleFactor(delta) {
    const cappedDelta = Math.max(-WHEEL_MAX_FRAME_DELTA, Math.min(WHEEL_MAX_FRAME_DELTA, delta));
    return Math.exp(-cappedDelta * WHEEL_ZOOM_SENSITIVITY);
  }
  function zoomAt(viewport, nextScale) {
    const oldScale = viewport.scale;
    const scale = nextScale;
    return {
      left: viewport.scrollLeft + viewport.x * (scale - oldScale),
      top: viewport.scrollTop + viewport.y * (scale - oldScale),
      scale
    };
  }
  function distanceBetween(first, second) {
    const dx = first.clientX - second.clientX;
    const dy = first.clientY - second.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }
  function midpoint(first, second) {
    return {
      clientX: (first.clientX + second.clientX) / 2,
      clientY: (first.clientY + second.clientY) / 2
    };
  }
  function safePreventDefault(event) {
    if (!event.cancelable)
      return false;
    event.preventDefault();
    return true;
  }

  class GestureCoordinator {
    constructor(handlers) {
      this.handlers = handlers;
      this.owner = "none";
      this.eventHandlers = {
        touchstart: (event) => {
          if (!this.acceptCancelableTouchEvent(event))
            return;
          if (event.touches.length >= 2) {
            this.claimViewportGesture(event);
            this.handlers.startPinchPan(event);
          }
        },
        touchmove: (event) => {
          if (!this.acceptCancelableTouchEvent(event))
            return;
          if (this.owner === "browser")
            return;
          if (event.touches.length >= 2) {
            this.claimViewportGesture(event);
            this.handlers.updatePinchPan(event);
            return;
          }
          if (this.owner === "viewport-gesture")
            safePreventDefault(event);
        },
        touchend: (event) => {
          if (!this.acceptCancelableTouchEvent(event))
            return;
          if (this.owner === "viewport-gesture") {
            safePreventDefault(event);
            if (event.touches.length === 0) {
              this.handlers.endPinchPan();
              this.reset();
            }
            return;
          }
          if (event.touches.length === 0)
            this.reset();
        },
        touchcancel: (event) => {
          if (!this.acceptCancelableTouchEvent(event))
            return;
          if (this.owner === "viewport-gesture") {
            safePreventDefault(event);
            this.handlers.cancelPinchPan();
          }
          this.reset();
        }
      };
    }
    reset() {
      this.owner = "none";
    }
    acceptCancelableTouchEvent(event) {
      if (event.cancelable)
        return true;
      if (this.owner === "viewport-gesture")
        this.handlers.cancelPinchPan();
      this.owner = "browser";
      if (event.touches.length === 0)
        this.reset();
      return false;
    }
    claimViewportGesture(event) {
      this.owner = "viewport-gesture";
      safePreventDefault(event);
    }
  }
  function createViewportController(Tools) {
    let scaleTimeout = null;
    let wheelAnimationFrame = null;
    let wheelDelta = 0;
    let wheelPageX = 0;
    let wheelPageY = 0;
    let viewportHashScrollTimeout = null;
    let lastViewportHashStateUpdate = Date.now();
    let installed = false;
    let hashObserversInstalled = false;
    let touchPolicy = "app-gesture";
    let activePan = null;
    let activePinchPan = null;
    let temporaryPanCleanup = null;
    let styleWheelKeysHeld = 0;
    function setStyleWheelKeyHeld(code, held) {
      if (!(code in STYLE_WHEEL_KEY_MASK))
        return;
      const mask = STYLE_WHEEL_KEY_MASK[code];
      if (held)
        styleWheelKeysHeld |= mask;
      else
        styleWheelKeysHeld &= ~mask;
    }
    function currentScaleLimits() {
      return {
        maxBoardSize: Number(Tools.config.serverConfig.MAX_BOARD_SIZE) || undefined,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight
      };
    }
    function currentMaxBoardSize() {
      return Number(Tools.config.serverConfig.MAX_BOARD_SIZE) || DEFAULT_MAX_BOARD_SIZE;
    }
    function extentCoordinate(value) {
      const coordinate = Number(value);
      if (!Number.isFinite(coordinate))
        return null;
      return Math.max(0, Math.min(currentMaxBoardSize(), Math.ceil(coordinate)));
    }
    function panTo(left, top) {
      window.scrollTo(left, top);
      scheduleViewportHashSync();
    }
    function getAttachedDom() {
      return Tools.dom?.status === "attached" ? Tools.dom : null;
    }
    function boardClientOrigin() {
      const dom = getAttachedDom();
      const rect = dom && typeof dom.board.getBoundingClientRect === "function" && dom.board.getBoundingClientRect();
      if (rect && Number.isFinite(rect.left) && Number.isFinite(rect.top)) {
        return { left: rect.left, top: rect.top };
      }
      return {
        left: -(document.documentElement.scrollLeft || 0),
        top: -(document.documentElement.scrollTop || 0)
      };
    }
    function boardCoordinateToLayout(value) {
      return boardToScroll(finiteOr(value, 0), getScale());
    }
    function boardRectToLayoutRect(rect) {
      return {
        left: boardCoordinateToLayout(rect.x),
        top: boardCoordinateToLayout(rect.y),
        width: boardCoordinateToLayout(finiteNonNegative(rect.width)),
        height: boardCoordinateToLayout(finiteNonNegative(rect.height))
      };
    }
    function boardRectToViewportRect(rect) {
      const origin = boardClientOrigin();
      const layoutRect = boardRectToLayoutRect(rect);
      const left = origin.left + layoutRect.left;
      const top = origin.top + layoutRect.top;
      return {
        left,
        top,
        right: left + layoutRect.width,
        bottom: top + layoutRect.height,
        width: layoutRect.width,
        height: layoutRect.height
      };
    }
    function clientRectToLayoutRect(rect) {
      const origin = boardClientOrigin();
      const left = finiteOr(rect.left, 0);
      const top = finiteOr(rect.top, 0);
      const width = Number.isFinite(Number(rect.width)) ? finiteNonNegative(rect.width) : Math.max(0, finiteOr(rect.right, left) - left);
      const height = Number.isFinite(Number(rect.height)) ? finiteNonNegative(rect.height) : Math.max(0, finiteOr(rect.bottom, top) - top);
      return {
        left: left - origin.left,
        top: top - origin.top,
        width,
        height
      };
    }
    function clientRectToBoardRect(rect) {
      const scale = getScale();
      const layoutRect = clientRectToLayoutRect(rect);
      return {
        x: screenToBoard(layoutRect.left, scale),
        y: screenToBoard(layoutRect.top, scale),
        width: screenToBoard(layoutRect.width, scale),
        height: screenToBoard(layoutRect.height, scale)
      };
    }
    function applyTouchPolicy() {
      const dom = getAttachedDom();
      if (!dom)
        return;
      const touchAction = touchPolicy === "native-pan" ? BROWSER_SCROLL_WITHOUT_ZOOM_TOUCH_ACTION : APP_TOOL_TOUCH_ACTION;
      dom.board.style.touchAction = touchAction;
      dom.svg.style.touchAction = touchAction;
    }
    function dispatchViewportLayoutEvent(dom) {
      if (typeof dom.board.dispatchEvent !== "function")
        return;
      dom.board.dispatchEvent(new Event(VIEWPORT_LAYOUT_EVENT));
    }
    function setViewportScalingClass(dom, scaling) {
      if (!dom.board.classList)
        return;
      dom.board.classList.toggle(VIEWPORT_SCALING_CLASS, scaling);
    }
    function syncLayoutSize() {
      const dom = getAttachedDom();
      if (!dom)
        return;
      const size = getScaledBoardLayoutSize(dom.svg.width.baseVal.value, dom.svg.height.baseVal.value, Tools.viewportState.scale, window.innerWidth, window.innerHeight);
      dom.board.style.width = `${size.width}px`;
      dom.board.style.height = `${size.height}px`;
      dom.board.dataset.viewportManaged = "true";
      applyTouchPolicy();
      dispatchViewportLayoutEvent(dom);
    }
    function ensureBoardExtentAtLeast(width, height) {
      const dom = getAttachedDom();
      if (!dom)
        return false;
      const targetWidth = extentCoordinate(width);
      const targetHeight = extentCoordinate(height);
      if (targetWidth === null || targetHeight === null)
        return false;
      let resized = false;
      if (targetWidth > dom.svg.width.baseVal.value) {
        dom.svg.width.baseVal.value = targetWidth;
        resized = true;
      }
      if (targetHeight > dom.svg.height.baseVal.value) {
        dom.svg.height.baseVal.value = targetHeight;
        resized = true;
      }
      if (resized)
        syncLayoutSize();
      return resized;
    }
    function ensureBoardExtentForPoint(x, y) {
      return ensureBoardExtentAtLeast(Number(x) + BOARD_EXTENT_MARGIN, Number(y) + BOARD_EXTENT_MARGIN);
    }
    function ensureBoardExtentForBounds(bounds) {
      if (!bounds)
        return false;
      const dom = getAttachedDom();
      if (!dom)
        return false;
      const width = dom.svg.width.baseVal.value;
      const height = dom.svg.height.baseVal.value;
      const withinWidth = bounds.maxX <= width - BOARD_EXTENT_MARGIN / 2;
      const withinHeight = bounds.maxY <= height - BOARD_EXTENT_MARGIN / 2;
      if (withinWidth && withinHeight)
        return false;
      return ensureBoardExtentAtLeast(withinWidth ? width : bounds.maxX + BOARD_EXTENT_MARGIN, withinHeight ? height : bounds.maxY + BOARD_EXTENT_MARGIN);
    }
    function setScale(scale) {
      const scaleLimits = getScaleLimits(currentScaleLimits());
      const value = finiteOr(scale, scaleLimits.defaultScale);
      const appliedScale = Math.max(scaleLimits.minScale, Math.min(scaleLimits.maxScale, value));
      const dom = getAttachedDom();
      if (!dom) {
        Tools.viewportState.scale = appliedScale;
        return appliedScale;
      }
      dom.svg.style.willChange = "transform";
      setViewportScalingClass(dom, true);
      dom.svg.style.transform = `scale(${appliedScale})`;
      Tools.viewportState.scale = appliedScale;
      const resized = appliedScale <= scaleLimits.minScale && ensureBoardExtentAtLeast(currentMaxBoardSize(), currentMaxBoardSize());
      if (!resized)
        syncLayoutSize();
      if (scaleTimeout !== null)
        clearTimeout(scaleTimeout);
      scaleTimeout = window.setTimeout(() => {
        const timeoutDom = getAttachedDom();
        if (timeoutDom) {
          timeoutDom.svg.style.willChange = "";
          setViewportScalingClass(timeoutDom, false);
        }
      }, SCALE_WILL_CHANGE_TIMEOUT_MS);
      Tools.toolRegistry.syncDrawToolAvailability(false);
      return appliedScale;
    }
    function getScale() {
      return Tools.viewportState.scale;
    }
    function zoomAtBoardPoint(scale, boardX, boardY) {
      const oldScale = getScale();
      const x = Tools.coordinates.toBoardCoordinate(boardX);
      const y = Tools.coordinates.toBoardCoordinate(boardY);
      const scrollLeft = document.documentElement.scrollLeft;
      const scrollTop = document.documentElement.scrollTop;
      const newScale = setScale(scale);
      const nextViewport = zoomAt({
        scrollLeft,
        scrollTop,
        scale: oldScale,
        x,
        y
      }, newScale);
      panTo(nextViewport.left, nextViewport.top);
      return newScale;
    }
    function zoomAtPagePoint(scale, pageX, pageY) {
      const oldScale = getScale();
      return zoomAtBoardPoint(scale, screenToBoard(pageX, oldScale), screenToBoard(pageY, oldScale));
    }
    function flushWheelZoom() {
      wheelAnimationFrame = null;
      const factor = wheelDeltaToScaleFactor(wheelDelta);
      wheelDelta = 0;
      zoomAtPagePoint(getScale() * factor, wheelPageX, wheelPageY);
    }
    function resetStyleWheelModifierKeys() {
      styleWheelKeysHeld = 0;
    }
    function onStyleWheelModifierKeydown(event) {
      if (isTextEntryTarget(event.target))
        return;
      setStyleWheelKeyHeld(event.code, true);
    }
    function onStyleWheelModifierKeyup(event) {
      setStyleWheelKeyHeld(event.code, false);
    }
    function handleStyleShortcutWheelCapture(event) {
      if (event.shiftKey)
        return;
      if (!styleWheelKeysHeld)
        return;
      if (!safePreventDefault(event))
        return;
      const prefDelta = wheelDeltaForStyleWheel(event);
      if (styleWheelKeysHeld & STYLE_WHEEL_KEY_MASK.KeyO) {
        Tools.preferences.setOpacity(Tools.preferences.getOpacity() - prefDelta / STYLE_WHEEL_OPACITY_DIVISOR);
      } else {
        Tools.preferences.setSize(Tools.preferences.getSize() - prefDelta / STYLE_WHEEL_SIZE_FACTOR);
      }
      event.stopImmediatePropagation();
    }
    function handleWheel(event) {
      if (!safePreventDefault(event))
        return;
      if (event.shiftKey && !event.ctrlKey) {
        controller.panBy(normalizeWheelAxisDelta(event, "deltaX"), normalizeWheelAxisDelta(event, "deltaY"));
        return;
      }
      wheelDelta += normalizeWheelDelta(event);
      wheelPageX = event.pageX;
      wheelPageY = event.pageY;
      if (wheelAnimationFrame === null) {
        wheelAnimationFrame = window.requestAnimationFrame(flushWheelZoom);
      }
    }
    function getPinchTouches(event) {
      const first = event.touches[0];
      const second = event.touches[1];
      return first && second ? [first, second] : null;
    }
    function clientPointToBoardPoint(clientX, clientY, scale) {
      return {
        x: screenToBoard(document.documentElement.scrollLeft + clientX, scale),
        y: screenToBoard(document.documentElement.scrollTop + clientY, scale)
      };
    }
    function startPinchPan(event) {
      const touches = getPinchTouches(event);
      if (!touches)
        return;
      const distance = distanceBetween(touches[0], touches[1]);
      if (distance < PINCH_MIN_DISTANCE)
        return;
      clearViewportHashSync();
      const center = midpoint(touches[0], touches[1]);
      const scale = getScale();
      const boardPoint = clientPointToBoardPoint(center.clientX, center.clientY, scale);
      activePinchPan = {
        distance,
        scale,
        boardX: boardPoint.x,
        boardY: boardPoint.y
      };
    }
    function updatePinchPan(event) {
      if (event.touches.length !== 2)
        return;
      const touches = getPinchTouches(event);
      if (!touches)
        return;
      if (!activePinchPan)
        startPinchPan(event);
      if (!activePinchPan)
        return;
      const distance = distanceBetween(touches[0], touches[1]);
      const center = midpoint(touches[0], touches[1]);
      const scale = setScale(activePinchPan.scale * (distance / activePinchPan.distance));
      panTo(activePinchPan.boardX * scale - center.clientX, activePinchPan.boardY * scale - center.clientY);
    }
    function endPinchPan() {
      const wasPinching = !!activePinchPan;
      activePinchPan = null;
      if (wasPinching)
        scheduleViewportHashSync();
    }
    function cancelPinchPan() {
      activePinchPan = null;
    }
    const gestureCoordinator = new GestureCoordinator({
      startPinchPan,
      updatePinchPan,
      endPinchPan,
      cancelPinchPan
    });
    function clearViewportHashSync() {
      if (viewportHashScrollTimeout !== null) {
        window.clearTimeout(viewportHashScrollTimeout);
        viewportHashScrollTimeout = null;
      }
    }
    function currentViewportHash() {
      const scale = getScale();
      const x = document.documentElement.scrollLeft / scale;
      const y = document.documentElement.scrollTop / scale;
      return `#${x | 0},${y | 0},${scale.toFixed(VIEWPORT_HASH_SCALE_DECIMALS)}`;
    }
    function updateViewportHistory() {
      viewportHashScrollTimeout = null;
      const hash = currentViewportHash();
      if (hash === window.location.hash)
        return;
      if (Date.now() - lastViewportHashStateUpdate > VIEWPORT_HASH_PUSH_INTERVAL_MS) {
        window.history.pushState({}, "", hash);
        lastViewportHashStateUpdate = Date.now();
      } else {
        window.history.replaceState({}, "", hash);
      }
    }
    function scheduleViewportHashSync() {
      if (!hashObserversInstalled || activePan || activePinchPan)
        return;
      clearViewportHashSync();
      viewportHashScrollTimeout = window.setTimeout(updateViewportHistory, VIEWPORT_HASH_SYNC_DELAY_MS);
    }
    function syncViewportHashFromScroll() {
      scheduleViewportHashSync();
    }
    const controller = {
      setScale,
      getScale,
      syncLayoutSize,
      setTouchPolicy(policy) {
        touchPolicy = policy === "native-pan" ? "native-pan" : "app-gesture";
        applyTouchPolicy();
      },
      ensureBoardExtentAtLeast,
      ensureBoardExtentForPoint,
      ensureBoardExtentForBounds,
      boardCoordinateToLayout,
      pageCoordinateToBoard(value) {
        return Tools.coordinates.toBoardCoordinate(screenToBoard(value, getScale()));
      },
      boardRectToLayoutRect,
      boardRectToViewportRect,
      clientRectToLayoutRect,
      clientRectToBoardRect,
      panBy(dx, dy) {
        panTo(document.documentElement.scrollLeft + dx, document.documentElement.scrollTop + dy);
      },
      panTo,
      zoomAt: zoomAtPagePoint,
      zoomAtBoardPoint,
      zoomBy(factor, pageX, pageY) {
        return zoomAtPagePoint(getScale() * factor, pageX, pageY);
      },
      beginPan(clientX, clientY) {
        clearViewportHashSync();
        activePan = {
          x: clientX,
          y: clientY,
          scrollLeft: document.documentElement.scrollLeft,
          scrollTop: document.documentElement.scrollTop
        };
      },
      movePan(clientX, clientY) {
        if (!activePan)
          return;
        panTo(activePan.scrollLeft + activePan.x - clientX, activePan.scrollTop + activePan.y - clientY);
      },
      endPan() {
        const wasPanning = !!activePan;
        activePan = null;
        if (wasPanning)
          scheduleViewportHashSync();
      },
      install() {
        const dom = getAttachedDom();
        if (installed || !dom)
          return;
        installed = true;
        window.addEventListener("resize", syncLayoutSize);
        window.addEventListener("keydown", onStyleWheelModifierKeydown, true);
        window.addEventListener("keyup", onStyleWheelModifierKeyup, true);
        window.addEventListener("blur", resetStyleWheelModifierKeys);
        window.addEventListener("wheel", handleStyleShortcutWheelCapture, {
          passive: false,
          capture: true
        });
        dom.board.addEventListener("wheel", handleWheel, {
          passive: false,
          capture: true
        });
        for (const name of TOUCH_EVENT_NAMES) {
          dom.board.addEventListener(name, gestureCoordinator.eventHandlers[name], TOUCH_EVENT_LISTENER_OPTIONS);
        }
      },
      installTemporaryPan() {
        const dom = getAttachedDom();
        if (!dom || temporaryPanCleanup)
          return temporaryPanCleanup || (() => {});
        function handleMouseDown(event) {
          if (event.button !== 0)
            return;
          if (!safePreventDefault(event))
            return;
          controller.beginPan(event.clientX, event.clientY);
        }
        function handleMouseMove(event) {
          controller.movePan(event.clientX, event.clientY);
        }
        function handleMouseUp() {
          controller.endPan();
        }
        dom.board.addEventListener("mousedown", handleMouseDown);
        dom.board.addEventListener("mousemove", handleMouseMove);
        dom.board.addEventListener("mouseup", handleMouseUp);
        dom.board.addEventListener("mouseleave", handleMouseUp);
        temporaryPanCleanup = () => {
          dom.board.removeEventListener("mousedown", handleMouseDown);
          dom.board.removeEventListener("mousemove", handleMouseMove);
          dom.board.removeEventListener("mouseup", handleMouseUp);
          dom.board.removeEventListener("mouseleave", handleMouseUp);
          controller.endPan();
          temporaryPanCleanup = null;
        };
        return temporaryPanCleanup;
      },
      installHashObservers() {
        if (hashObserversInstalled)
          return;
        hashObserversInstalled = true;
        window.addEventListener("scroll", syncViewportHashFromScroll);
        window.addEventListener("hashchange", controller.applyFromHash, false);
        window.addEventListener("popstate", controller.applyFromHash, false);
      },
      applyFromHash() {
        const coords = window.location.hash.slice(1).split(",");
        const x = Tools.coordinates.toBoardCoordinate(coords[0]);
        const y = Tools.coordinates.toBoardCoordinate(coords[1]);
        const scale = Number.parseFloat(coords[2] || "");
        ensureBoardExtentForPoint(x, y);
        const appliedScale = setScale(scale);
        panTo(boardToScroll(x, appliedScale), boardToScroll(y, appliedScale));
      }
    };
    return controller;
  }
  var DEFAULT_BOARD_SCALE = 0.1, MIN_BOARD_SCALE = 0.01, MAX_BOARD_SCALE = 1, VIEWPORT_HASH_SCALE_DECIMALS = 3, VIEWPORT_LAYOUT_EVENT = "wbo:viewport-layout", VIEWPORT_SCALING_CLASS = "wbo-viewport-scaling", DEFAULT_MAX_BOARD_SIZE = 655360, DOM_DELTA_LINE = 1, DOM_DELTA_PAGE = 2, WHEEL_LINE_PIXELS = 30, WHEEL_PAGE_PIXELS = 1000, WHEEL_ZOOM_SENSITIVITY = 0.01, WHEEL_MAX_FRAME_DELTA = 30, SCALE_WILL_CHANGE_TIMEOUT_MS = 1000, VIEWPORT_HASH_SYNC_DELAY_MS = 200, VIEWPORT_HASH_PUSH_INTERVAL_MS = 5000, PINCH_MIN_DISTANCE = 16, BOARD_EXTENT_MARGIN = 20000, STYLE_WHEEL_OPACITY_DIVISOR = 100, STYLE_WHEEL_SIZE_FACTOR = 2, STYLE_WHEEL_KEY_MASK, APP_TOOL_TOUCH_ACTION = "none", BROWSER_SCROLL_WITHOUT_ZOOM_TOUCH_ACTION = "pan-x pan-y", TOUCH_EVENT_LISTENER_OPTIONS, TOUCH_EVENT_NAMES;
  var init_board_viewport = __esm(() => {
    STYLE_WHEEL_KEY_MASK = Object.freeze({
      KeyS: 1,
      KeyO: 2
    });
    TOUCH_EVENT_LISTENER_OPTIONS = {
      passive: false,
      capture: true
    };
    TOUCH_EVENT_NAMES = [
      "touchstart",
      "touchmove",
      "touchend",
      "touchcancel"
    ];
  });

  // client-data/js/message_limits.js
  function toFiniteNumber(value) {
    try {
      const number = Number(value);
      return Number.isFinite(number) ? number : null;
    } catch {
      return null;
    }
  }
  function clamp(number, min, max) {
    return Math.min(Math.max(number, min), max);
  }
  function resolveMaxBoardSize(maxBoardSize) {
    const resolved = toFiniteNumber(maxBoardSize);
    return resolved === null ? LIMITS.DEFAULT_MAX_BOARD_SIZE : resolved;
  }
  function clampSize(size) {
    if (!Number.isFinite(size))
      size = LIMITS.MIN_SIZE;
    return clamp(Math.round(size), LIMITS.MIN_SIZE, LIMITS.MAX_SIZE);
  }
  function clampOpacity(value) {
    let opacity = toFiniteNumber(value);
    if (opacity === null)
      opacity = LIMITS.MAX_OPACITY;
    return clamp(opacity, LIMITS.MIN_OPACITY, LIMITS.MAX_OPACITY);
  }
  function clampCoord(value, maxBoardSize) {
    let coord = toFiniteNumber(value);
    if (coord === null)
      coord = 0;
    const resolvedMaxBoardSize = typeof maxBoardSize === "number" ? maxBoardSize : resolveMaxBoardSize(maxBoardSize);
    const clamped = clamp(coord, 0, resolvedMaxBoardSize);
    return Math.round(clamped);
  }
  function normalizeBoardCoord(value, maxBoardSize) {
    const coord = toFiniteNumber(value);
    if (coord === null || !Number.isInteger(coord))
      return null;
    const resolvedMaxBoardSize = typeof maxBoardSize === "number" ? maxBoardSize : resolveMaxBoardSize(maxBoardSize);
    return coord >= 0 && coord <= resolvedMaxBoardSize ? coord : null;
  }
  var LIMITS;
  var init_message_limits = __esm(() => {
    LIMITS = {
      MIN_SIZE: 10,
      MAX_SIZE: 500,
      MIN_OPACITY: 0.1,
      MAX_OPACITY: 1,
      MIN_DRAW_ZOOM: 0.04,
      GIANT_SHAPE_VIEWPORT_WIDTH: 1280,
      GIANT_SHAPE_VIEWPORT_HEIGHT: 720,
      DEFAULT_MAX_BOARD_SIZE: 655360,
      MAX_TEXT_LENGTH: 280,
      DEFAULT_MAX_CHILDREN: 192,
      MAX_ID_LENGTH: 128
    };
  });

  // client-data/js/board_message_replay.js
  function normalizeSeq(value) {
    const seq = Number(value);
    return Number.isSafeInteger(seq) && seq > 0 ? seq : 0;
  }
  function shouldBufferLiveMessage(message, awaitingBoardSnapshot) {
    if (awaitingBoardSnapshot !== true)
      return false;
    if (isSequencedMutationBroadcast(message))
      return false;
    return true;
  }
  function isSequencedMutationBroadcast(message) {
    return "mutation" in message;
  }
  function isAuthoritativeReplayBatch(message) {
    return "fromSeq" in message;
  }
  function classifySequencedMutationSeq(message, authoritativeSeq) {
    if (!isSequencedMutationBroadcast(message))
      return "unsequenced";
    const seq = normalizeSeq(message.seq);
    const current = normalizeSeq(authoritativeSeq);
    if (seq <= current)
      return "stale";
    if (seq === current + 1)
      return "next";
    return "gap";
  }
  function unwrapSequencedMutationBroadcast(message) {
    return isSequencedMutationBroadcast(message) ? message.mutation : message;
  }
  function filterBufferedMessagesAfterSeqReplay(messages, replayedToSeq) {
    return messages.filter((message) => !isSequencedMutationBroadcast(message) || message.seq > replayedToSeq);
  }

  // client-data/js/board_name.js
  function utf8ByteLength(value) {
    let byteLength = 0;
    for (let index = 0;index < value.length; index += 1) {
      const codePoint = value.codePointAt(index) || 0;
      if (codePoint > 65535)
        index += 1;
      if (codePoint <= 127) {
        byteLength += 1;
      } else if (codePoint <= 2047) {
        byteLength += 2;
      } else if (codePoint <= 65535) {
        byteLength += 3;
      } else {
        byteLength += 4;
      }
    }
    return byteLength;
  }
  function hasValidBoardFilenameByteLength(boardName) {
    return BOARD_SVG_FILENAME_PREFIX.length + utf8ByteLength(boardName) + BOARD_SVG_FILENAME_SUFFIX.length <= MAX_BOARD_SVG_FILENAME_BYTES;
  }
  function canonicalizeBoardName(boardName) {
    if (typeof boardName !== "string")
      return "";
    return boardName.normalize().toLowerCase().replace(BOARD_NAME_INVALID_RUN, "-").replace(BOARD_NAME_REPEATED_DASHES, "-").replace(BOARD_NAME_TRIMMED_DASHES, "");
  }
  function isValidBoardName(boardName) {
    return typeof boardName === "string" && boardName !== "" && canonicalizeBoardName(boardName) === boardName && hasValidBoardFilenameByteLength(boardName);
  }
  var BOARD_NAME_INVALID_RUN, BOARD_NAME_REPEATED_DASHES, BOARD_NAME_TRIMMED_DASHES, BOARD_FILENAME_MAX_BYTES = 255, BOARD_SVG_FILENAME_PREFIX = "board-", BOARD_SVG_FILENAME_SUFFIX = ".svg", BOARD_SVG_BACKUP_SUFFIX = ".bak", BOARD_QUARANTINE_SUFFIX = ".quarantine", BOARD_TEMP_SUFFIX = ".tmp", MAX_SAFE_INTEGER_DECIMAL_DIGITS, MAX_GENERATED_BOARD_FILENAME_SUFFIX_BYTES, MAX_BOARD_SVG_FILENAME_BYTES;
  var init_board_name = __esm(() => {
    BOARD_NAME_INVALID_RUN = /[^\p{L}\p{N}_~()-]+/gu;
    BOARD_NAME_REPEATED_DASHES = /-+/g;
    BOARD_NAME_TRIMMED_DASHES = /^-+|-+$/g;
    MAX_SAFE_INTEGER_DECIMAL_DIGITS = String(Number.MAX_SAFE_INTEGER).length;
    MAX_GENERATED_BOARD_FILENAME_SUFFIX_BYTES = Math.max(1 + MAX_SAFE_INTEGER_DECIMAL_DIGITS + 1 + MAX_SAFE_INTEGER_DECIMAL_DIGITS + BOARD_QUARANTINE_SUFFIX.length, BOARD_SVG_BACKUP_SUFFIX.length + 1 + MAX_SAFE_INTEGER_DECIMAL_DIGITS + 1 + MAX_SAFE_INTEGER_DECIMAL_DIGITS + BOARD_TEMP_SUFFIX.length);
    MAX_BOARD_SVG_FILENAME_BYTES = BOARD_FILENAME_MAX_BYTES - MAX_GENERATED_BOARD_FILENAME_SUFFIX_BYTES;
  });

  // client-data/js/frontend_logging.js
  function getRuntimeTools() {
    if (typeof window === "undefined")
      return null;
    const tools = window.WBOApp;
    if (!tools || typeof tools !== "object")
      return null;
    return tools;
  }
  function errorLogFields(error) {
    if (error instanceof Error) {
      return {
        errorName: error.name,
        errorMessage: error.message
      };
    }
    return {
      errorMessage: String(error)
    };
  }
  function frontendLogFields(fields) {
    const tools = getRuntimeTools();
    return {
      board: typeof tools?.identity?.boardName === "string" ? tools.identity.boardName : null,
      socketId: tools?.connection?.socket?.id || null,
      authoritativeSeq: typeof tools?.replay?.authoritativeSeq === "number" ? tools.replay.authoritativeSeq : null,
      connectionState: typeof tools?.connection?.state === "string" ? tools.connection.state : null,
      pendingProtectedWrites: Array.isArray(tools?.turnstile?.pendingWrites) ? tools.turnstile.pendingWrites.length : null,
      turnstilePending: typeof tools?.turnstile?.pending === "boolean" ? tools.turnstile.pending : null,
      turnstileWidgetId: typeof tools?.turnstile?.widgetId === "string" ? tools.turnstile.widgetId : null,
      ...fields || {}
    };
  }
  function logFrontendEvent(level, event, fields) {
    console[level](FRONTEND_LOG_PREFIX, event, frontendLogFields(fields));
  }
  var FRONTEND_LOG_PREFIX = "[wbo]";

  // client-data/js/board_page_state.js
  function getRequiredElement(elementId) {
    const element = document.getElementById(elementId);
    if (!element)
      throw new Error(`Missing required element: #${elementId}`);
    return element;
  }
  function parseEmbeddedJson(elementId, fallback) {
    const element = document.getElementById(elementId);
    const text = element?.textContent ?? element?.text;
    if (!text)
      return fallback;
    try {
      return JSON.parse(text);
    } catch (error) {
      logFrontendEvent("warn", "boot.embedded_json_invalid", {
        elementId,
        ...errorLogFields(error)
      });
      return fallback;
    }
  }
  function normalizeBoardState(value) {
    if (!value || typeof value !== "object") {
      return DEFAULT_BOARD_STATE;
    }
    const state = value;
    const canEdit = state.canEdit === true || state.canWrite === true;
    const accessRefreshAfterMs = typeof state.accessRefreshAfterMs === "number" && Number.isFinite(state.accessRefreshAfterMs) && state.accessRefreshAfterMs >= 0 ? Math.floor(state.accessRefreshAfterMs) : undefined;
    return {
      readonly: state.readonly === true,
      canEdit,
      canClear: state.canClear === true,
      canBan: state.canBan === true,
      canUnban: state.canUnban === true,
      canGrantTemporaryModerator: state.canGrantTemporaryModerator === true,
      canReport: state.canReport !== false,
      canWrite: canEdit,
      ...state.moderationUnavailable === true ? { moderationUnavailable: true } : {},
      ...accessRefreshAfterMs === undefined ? {} : { accessRefreshAfterMs }
    };
  }
  function resolveBoardName(pathname) {
    const path = pathname.split("/");
    const encodedName = path[path.length - 1] || "";
    return decodeURIComponent(encodedName);
  }
  function normalizeRecentBoards(value) {
    if (!Array.isArray(value))
      return [];
    return value.filter((name) => typeof name === "string" && name !== "" && isValidBoardName(name));
  }
  function updateRecentBoards(storedBoards, boardName) {
    if (boardName.toLowerCase() === "anonymous")
      return normalizeRecentBoards(storedBoards);
    const seen = new Set;
    const recentBoards = normalizeRecentBoards(storedBoards).filter((name) => {
      if (seen.has(name))
        return false;
      seen.add(name);
      return name !== boardName;
    });
    recentBoards.unshift(boardName);
    return recentBoards.slice(0, 20);
  }
  function isBlockedToolName(toolName, blockedTools) {
    if (toolName.includes(",")) {
      throw new Error("Tool Names must not contain a comma");
    }
    return blockedTools.includes(toolName);
  }
  function drainPendingMessages(pendingMessages, toolName) {
    const pending = pendingMessages[toolName];
    if (!pending)
      return [];
    delete pendingMessages[toolName];
    return pending;
  }
  var DEFAULT_BOARD_STATE;
  var init_board_page_state = __esm(() => {
    init_board_name();
    DEFAULT_BOARD_STATE = Object.freeze({
      readonly: false,
      canEdit: true,
      canClear: false,
      canBan: false,
      canUnban: false,
      canGrantTemporaryModerator: false,
      canReport: true,
      canWrite: true
    });
  });

  // client-data/js/performance_metrics.js
  function performanceMetricsEnabled() {
    return typeof document !== "undefined" && document.documentElement?.dataset?.wboPerformance === "true";
  }
  function markPerformance(name) {
    if (!performanceMetricsEnabled())
      return;
    try {
      performance.clearMarks(name);
      performance.mark(name);
    } catch {}
  }
  function measurePerformance(name, options) {
    if (!performanceMetricsEnabled())
      return;
    try {
      performance.clearMeasures(name);
      performance.measure(name, options);
    } catch {}
  }

  // client-data/js/board_access_module.js
  class AccessModule {
    constructor(getTools) {
      this.getTools = getTools;
      this.boardState = DEFAULT_BOARD_STATE;
    }
    get readOnly() {
      return this.boardState.readonly;
    }
    get canEdit() {
      return this.boardState.canEdit;
    }
    get canClear() {
      return this.boardState.canClear;
    }
    get canBan() {
      return this.boardState.canBan === true;
    }
    get canUnban() {
      return this.boardState.canUnban === true;
    }
    get canGrantTemporaryModerator() {
      return this.boardState.canGrantTemporaryModerator === true;
    }
    get canReport() {
      return this.boardState.canReport !== false;
    }
    get canWrite() {
      return this.boardState.canEdit;
    }
    applyBoardState(boardState) {
      const Tools = this.getTools();
      const couldEdit = this.canEdit;
      this.boardState = boardState;
      if (couldEdit !== this.canEdit) {
        Tools.toolRegistry.current?.onEditAccessChange?.();
      }
      Tools.shell.syncBoardNotice(boardState);
      Tools.connection.scheduleAccessRefresh(boardState.accessRefreshAfterMs);
      const hideEditingTools = !this.canEdit;
      const settings = document.getElementById("settings");
      if (settings)
        settings.style.display = hideEditingTools ? "none" : "";
      Tools.toolRegistry.syncRenderedToolAvailability();
      Tools.toolRegistry.syncDrawToolAvailability(true);
      Tools.presence.schedulePresenceRender();
      if (Tools.toolRegistry.current && !Tools.toolRegistry.shouldDisplayTool(Tools.toolRegistry.current.name) && Tools.toolRegistry.mounted.hand) {
        Tools.toolRegistry.change("hand");
      }
    }
  }
  var init_board_access_module = __esm(() => {
    init_board_page_state();
  });

  // client-data/js/board_svg_baseline.js
  function normalizeSeq2(value) {
    const seq = Number(value);
    return Number.isSafeInteger(seq) && seq >= 0 ? seq : 0;
  }
  function buildBoardSvgBaselineUrl(pathname, search) {
    const normalizedPath = typeof pathname === "string" ? pathname : "";
    const normalizedSearch = typeof search === "string" ? search : "";
    return `${normalizedPath}.svg${normalizedSearch}`;
  }
  function parseServedBaselineSvgDocument(doc) {
    const root = doc?.documentElement;
    if (!root || typeof root.getAttribute !== "function") {
      throw new Error("Missing SVG root");
    }
    const drawingArea = typeof root.querySelector === "function" ? root.querySelector("#drawingArea") : typeof doc?.querySelector === "function" ? doc.querySelector("#drawingArea") : null;
    if (!drawingArea) {
      throw new Error("Missing drawing area");
    }
    const metadata = {
      seq: normalizeSeq2(root.getAttribute("data-wbo-seq")),
      readonly: root.getAttribute("data-wbo-readonly") === "true"
    };
    if (typeof SVGElement !== "undefined" && drawingArea instanceof SVGElement) {
      return { ...metadata, drawingArea };
    }
    return {
      ...metadata,
      drawingAreaMarkup: typeof drawingArea.innerHTML === "string" ? drawingArea.innerHTML : ""
    };
  }
  function parseServedBaselineSvgText(svgMarkup, domParser) {
    const doc = domParser.parseFromString(svgMarkup, "image/svg+xml");
    return parseServedBaselineSvgDocument(doc);
  }

  // client-data/js/board_replay_module.js
  function getAuthoritativeBaselineUrl(cacheBust) {
    const url = new URL(buildBoardSvgBaselineUrl(window.location.pathname, window.location.search), window.location.href);
    if (cacheBust !== undefined) {
      url.searchParams.set("baselineRefresh", String(cacheBust));
    }
    return `${url.pathname}${url.search}`;
  }

  class ReplayModule {
    constructor(getTools, logBoardEvent) {
      this.getTools = getTools;
      this.logBoardEvent = logBoardEvent;
      this.awaitingSnapshot = true;
      this.hasAuthoritativeSnapshot = false;
      this.synchronizedAt = null;
      this.refreshBaselineBeforeConnect = false;
      this.authoritativeSeq = 0;
      this.preSnapshotMessages = [];
      this.incomingBroadcastQueue = [];
      this.processingIncomingBroadcast = null;
    }
    applyAuthoritativeBaseline(baseline) {
      const Tools = this.getTools();
      if (Tools.dom.status !== "attached")
        return;
      const dom = Tools.dom;
      for (const name in Tools.toolRegistry.mounted)
        Tools.toolRegistry.mounted[name]?.onSocketDisconnect();
      this.hasAuthoritativeSnapshot = true;
      this.authoritativeSeq = baseline.seq;
      Tools.optimistic.journal.reset();
      dom.svg.setAttribute("data-wbo-seq", String(baseline.seq));
      dom.svg.setAttribute("data-wbo-readonly", baseline.readonly ? "true" : "false");
      if (baseline.drawingArea) {
        const fragment = document.createDocumentFragment();
        while (baseline.drawingArea.firstChild) {
          fragment.appendChild(baseline.drawingArea.firstChild);
        }
        dom.drawingArea.replaceChildren(fragment);
      } else {
        dom.drawingArea.innerHTML = baseline.drawingAreaMarkup;
      }
      Tools.toolRegistry.normalizeServerRenderedElements();
    }
    async refreshAuthoritativeBaseline() {
      const connection = this.getTools().connection;
      const generation = connection.generation;
      const response = await fetch(getAuthoritativeBaselineUrl(Date.now()), {
        cache: "no-store",
        credentials: "same-origin",
        headers: { Accept: "image/svg+xml" }
      });
      if (!response.ok) {
        throw new Error(`Baseline fetch failed with HTTP ${response.status}`);
      }
      const text = await response.text();
      if (generation !== connection.generation)
        return;
      this.applyAuthoritativeBaseline(parseServedBaselineSvgText(text, new DOMParser));
    }
    beginAuthoritativeResync(options) {
      const Tools = this.getTools();
      Tools.connection.generation++;
      this.awaitingSnapshot = true;
      this.refreshBaselineBeforeConnect = true;
      Tools.optimistic.journal.reset();
      this.preSnapshotMessages = [];
      this.incomingBroadcastQueue = [];
      Tools.toolRegistry.pendingMessages = {};
      if (!options?.preserveBufferedWrites) {
        Tools.writes.discardBufferedWrites();
      }
      Tools.turnstile.resetConnection();
      Tools.interaction.releaseAll();
      Tools.presence.clearConnectedUsers();
      Tools.dom.clearBoardCursors();
      Object.values(Tools.toolRegistry.mounted || {}).forEach((tool) => {
        if (tool)
          tool.onSocketDisconnect();
      });
      Tools.toolRegistry.syncActiveToolInputPolicy();
      Tools.status.syncWriteStatusIndicator();
    }
    async processIncomingBroadcast(msg) {
      const Tools = this.getTools();
      const generation = Tools.connection.generation;
      const replay = isAuthoritativeReplayBatch(msg);
      const sequenced = isSequencedMutationBroadcast(msg);
      if (classifySequencedMutationSeq(msg, this.authoritativeSeq) === "stale")
        return false;
      const fromSeq = replay ? msg.fromSeq : this.authoritativeSeq;
      const seq = replay || sequenced ? msg.seq : fromSeq;
      const children = replay ? msg._children : [unwrapSequencedMutationBroadcast(msg)];
      if ((replay || sequenced) && (fromSeq !== this.authoritativeSeq || seq < fromSeq || children.length !== seq - fromSeq)) {
        this.logBoardEvent("warn", replay ? "replay.batch_gap" : "replay.gap", replay ? {
          authoritativeSeq: this.authoritativeSeq,
          fromSeq,
          toSeq: seq,
          childCount: children.length
        } : { authoritativeSeq: this.authoritativeSeq, incomingSeq: seq });
        this.beginAuthoritativeResync();
        Tools.connection.scheduleSocketReconnect();
        return false;
      }
      if (!replay && shouldBufferLiveMessage(msg, this.awaitingSnapshot)) {
        this.preSnapshotMessages.push(msg);
        return false;
      }
      for (const [index, message] of children.entries()) {
        const own = sequenced && message.socket === Tools.connection.socket?.id;
        if (own && message.clientMutationId) {
          Tools.optimistic.journal.promote(message.clientMutationId);
          Tools.writes.resolveBufferedWrite(message.clientMutationId);
        }
        if (sequenced && !own)
          Tools.optimistic.pruneForAuthoritativeMessage(message);
        if (!own) {
          if (message.clientMutationId)
            Tools.writes.resolveBufferedWrite(message.clientMutationId);
          Tools.writes.pruneBufferedWritesForInvalidatingMessage(message);
          try {
            await Tools.messages.messageForTool(message);
          } catch (error) {
            if (generation !== Tools.connection.generation)
              return false;
            Tools.toolRegistry.pendingMessages = {};
            if (!replay && !sequenced)
              return false;
            this.logBoardEvent("error", "replay.apply_failed", {
              seq: fromSeq + index + 1,
              errorMessage: String(error)
            });
            this.awaitingSnapshot = true;
            this.preSnapshotMessages = [];
            this.incomingBroadcastQueue = [];
            Tools.connection.suspendUntilReload();
            return false;
          }
        }
        if (generation !== Tools.connection.generation)
          return false;
        if (replay || sequenced)
          this.authoritativeSeq = fromSeq + index + 1;
      }
      if (replay) {
        this.hasAuthoritativeSnapshot = true;
        this.synchronizedAt = performance.now();
        this.authoritativeSeq = seq;
        this.awaitingSnapshot = false;
        this.refreshBaselineBeforeConnect = false;
        Tools.messages.resetUnknownUnreadCount();
        Tools.writes.pumpBufferedWrites();
        this.incomingBroadcastQueue = filterBufferedMessagesAfterSeqReplay(this.preSnapshotMessages, this.authoritativeSeq).concat(this.incomingBroadcastQueue);
        this.preSnapshotMessages = [];
        Tools.status.syncWriteStatusIndicator();
      }
      return true;
    }
    async drainIncomingBroadcastQueue() {
      const generation = this.getTools().connection.generation;
      if (this.processingIncomingBroadcast === generation)
        return;
      this.processingIncomingBroadcast = generation;
      try {
        while (generation === this.getTools().connection.generation) {
          const msg = this.incomingBroadcastQueue.shift();
          if (!msg)
            return;
          const processed = await this.processIncomingBroadcast(msg);
          if (generation !== this.getTools().connection.generation)
            return;
          const Tools = this.getTools();
          if (processed && !isAuthoritativeReplayBatch(msg)) {
            const message = unwrapSequencedMutationBroadcast(msg);
            Tools.presence.updateConnectedUsersFromActivity(message.userId, message);
          }
          Tools.status.syncWriteStatusIndicator();
        }
      } finally {
        if (this.processingIncomingBroadcast === generation)
          this.processingIncomingBroadcast = null;
        if (this.incomingBroadcastQueue.length > 0) {
          this.drainIncomingBroadcastQueue();
        }
      }
    }
    enqueueIncomingBroadcast(msg) {
      this.incomingBroadcastQueue.push(msg);
      const Tools = this.getTools();
      if (this.processingIncomingBroadcast === Tools.connection.generation)
        return;
      this.drainIncomingBroadcastQueue();
    }
  }
  var init_board_replay_module = () => {};

  // client-data/js/board_transport.js
  function normalizeSocketIOExtraHeaders(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return null;
    }
    const headers = {};
    for (const [key, headerValue] of Object.entries(value)) {
      if (typeof headerValue === "string")
        headers[key] = headerValue;
    }
    return Object.keys(headers).length > 0 ? headers : null;
  }
  function buildSocketParams(pathname, extraHeaders, token, boardName, extraQueryParams) {
    const socketParams = {
      path: `${pathname.split("/boards/")[0]}/socket.io`,
      reconnection: false,
      reconnectionDelay: 100,
      autoConnect: false,
      timeout: 1000 * 60 * 20
    };
    const query = new URLSearchParams;
    if (extraHeaders)
      socketParams.extraHeaders = extraHeaders;
    if (boardName !== "")
      query.set("board", boardName);
    if (token)
      query.set("token", token);
    if (extraQueryParams) {
      Object.entries(extraQueryParams).forEach(([key, value]) => {
        if (value !== "")
          query.set(key, value);
      });
    }
    const queryString = query.toString();
    if (queryString)
      socketParams.query = queryString;
    return socketParams;
  }

  // client-data/js/moderation_rules.js
  function getModerationRule(id) {
    return MODERATION_RULES.find((rule) => rule.id === id);
  }
  var MODERATION_RULES, MODERATION_RULE_IDS, MODERATION_DURATION_OPTIONS, MODERATION_DURATIONS;
  var init_moderation_rules = __esm(() => {
    MODERATION_RULES = Object.freeze([
      {
        id: "drawings",
        iconFile: "respect-other-peoples-drawings.svg",
        titleKey: "rules_drawings_title",
        bodyKeys: ["rules_drawings_body"]
      },
      {
        id: "spam",
        iconFile: "no-spam.svg",
        titleKey: "rules_spam_title",
        bodyKeys: ["rules_spam_body"]
      },
      {
        id: "harassment",
        iconFile: "no-harassment-personal-attacks.svg",
        titleKey: "rules_harassment_title",
        bodyKeys: ["rules_harassment_body"]
      },
      {
        id: "personal_information",
        iconFile: "no-personal-information.svg",
        titleKey: "rules_personal_information_title",
        bodyKeys: ["rules_personal_information_body"]
      },
      {
        id: "violence",
        iconFile: "no-violence-or-hate-speech.svg",
        titleKey: "rules_violence_title",
        bodyKeys: ["rules_violence_body", "rules_violence_threats"]
      },
      {
        id: "pornography",
        iconFile: "no-pornography.svg",
        titleKey: "rules_pornography_title",
        bodyKeys: ["rules_pornography_nudity", "rules_pornography_body"]
      },
      {
        id: "gore",
        iconFile: "no-graphic-gore.svg",
        titleKey: "rules_gore_title",
        bodyKeys: ["rules_gore_body", "rules_gore_detail"]
      },
      {
        id: "moderation_decisions",
        iconFile: "respect-moderation-decisions.svg",
        titleKey: "rules_moderation_decisions_title",
        bodyKeys: ["rules_moderation_decisions_body"]
      },
      {
        id: "illegal",
        iconFile: "no-illegal-content.svg",
        titleKey: "rules_illegal_title",
        bodyKeys: ["rules_illegal_law", "rules_illegal_responsibility"]
      }
    ]);
    MODERATION_RULE_IDS = new Set(MODERATION_RULES.map((rule) => rule.id));
    MODERATION_DURATION_OPTIONS = [
      {
        durationMs: 0,
        labelKey: "warn",
        variant: "secondary"
      },
      {
        durationMs: 15 * 60 * 1000,
        count: 15,
        unit: "minute",
        variant: "secondary"
      },
      {
        durationMs: 30 * 60 * 1000,
        count: 30,
        unit: "minute",
        variant: "secondary"
      },
      {
        durationMs: 24 * 60 * 60 * 1000,
        count: 24,
        unit: "hour",
        variant: "warning"
      },
      {
        durationMs: 7 * 24 * 60 * 60 * 1000,
        count: 7,
        unit: "day",
        variant: "danger"
      }
    ];
    MODERATION_DURATIONS = new Set(MODERATION_DURATION_OPTIONS.map((option) => option.durationMs));
  });

  // client-data/js/socket_events.js
  var SocketEvents, ModerationDisconnectSources;
  var init_socket_events = __esm(() => {
    SocketEvents = Object.freeze({
      ACTIVE_BANS: "active_bans",
      UNBAN_USER: "unban_user",
      BOARDSTATE: "boardstate",
      BROADCAST: "broadcast",
      CONNECT: "connect",
      CONNECT_ERROR: "connect_error",
      DISCONNECT: "disconnect",
      ERROR: "error",
      MODERATION_DISCONNECT: "moderation_disconnect",
      MUTATION_REJECTED: "mutation_rejected",
      RATE_LIMITED: "rate-limited",
      REPORT_USER: "report_user",
      SET_TEMPORARY_MODERATOR: "set_temporary_moderator",
      TURNSTILE_TOKEN: "turnstile_token",
      USER_REPORTED: "user_reported",
      USER_JOINED: "user_joined",
      USER_LEFT: "user_left",
      TAB_HIDDEN: "tab_hidden"
    });
    ModerationDisconnectSources = Object.freeze({
      MODERATOR: "moderator",
      PEER_REPORT: "peer_report"
    });
  });

  // client-data/js/board_connection_module.js
  function whenSocketIoReady() {
    if (typeof io !== "undefined")
      return Promise.resolve(io);
    if (socketIoReady)
      return socketIoReady;
    socketIoReady = new Promise((resolve, reject) => {
      const script = document.getElementById("socketio-client");
      if (!(script instanceof HTMLScriptElement)) {
        reject(new Error("Missing Socket.IO client script."));
        return;
      }
      script.addEventListener("load", () => {
        if (typeof io !== "undefined") {
          resolve(io);
        } else {
          reject(new Error("Socket.IO client script loaded without global io."));
        }
      }, { once: true });
      script.addEventListener("error", () => reject(new Error("Socket.IO client script failed to load.")), { once: true });
    });
    return socketIoReady;
  }
  function normalizeModerationDisconnectPayload(payload) {
    const payloadRecord = payload !== null && typeof payload === "object" ? payload : null;
    const hasExplicitBanDuration = payloadRecord !== null && Object.prototype.hasOwnProperty.call(payloadRecord, "banDurationMs");
    const rawDuration = payloadRecord?.banDurationMs;
    const raw = typeof rawDuration === "number" ? rawDuration : 0;
    const moderationRule = payloadRecord !== null && "moderationRule" in payloadRecord ? getModerationRule(typeof payloadRecord.moderationRule === "string" ? payloadRecord.moderationRule : undefined)?.id : undefined;
    const source = payloadRecord !== null && payloadRecord.source === ModerationDisconnectSources.PEER_REPORT && hasExplicitBanDuration && typeof rawDuration === "number" && Number.isFinite(rawDuration) && rawDuration === 0 && !("moderationRule" in payloadRecord) ? ModerationDisconnectSources.PEER_REPORT : ModerationDisconnectSources.MODERATOR;
    return {
      banDurationMs: Number.isFinite(raw) && raw > 0 ? Math.max(0, Math.floor(raw)) : 0,
      source,
      ...moderationRule === undefined ? {} : { moderationRule }
    };
  }
  function getModerationDisconnectNoticeDescriptor(notice) {
    if (notice.source === ModerationDisconnectSources.PEER_REPORT) {
      return {
        kind: "report",
        titleKey: "peer_report_disconnect_title",
        messageKey: "peer_report_disconnect_body"
      };
    }
    return notice.banDurationMs > 0 ? {
      kind: "ban",
      titleKey: "moderation_ban_title",
      messageKey: "moderation_ban_body"
    } : {
      kind: "warning",
      titleKey: "moderation_warning_title",
      messageKey: "moderation_warning_body"
    };
  }
  function normalizeAccessRefreshDelayMs(value) {
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
      return null;
    }
    return Math.min(Math.floor(value), MAX_BROWSER_TIMEOUT_MS - ACCESS_REFRESH_GRACE_MS);
  }
  function readSocketIOExtraHeaders(logBoardEvent) {
    let socketIOExtraHeaders = normalizeSocketIOExtraHeaders(window.socketio_extra_headers);
    if (!socketIOExtraHeaders) {
      try {
        const storedHeaders = sessionStorage.getItem("socketio_extra_headers");
        if (storedHeaders) {
          socketIOExtraHeaders = normalizeSocketIOExtraHeaders(JSON.parse(storedHeaders));
        }
      } catch (err) {
        logBoardEvent("warn", "boot.socket_headers_load_failed", {
          error: err instanceof Error ? err.message : String(err)
        });
      }
    }
    if (socketIOExtraHeaders) {
      window.socketio_extra_headers = socketIOExtraHeaders;
    }
    return socketIOExtraHeaders;
  }

  class ConnectionModule {
    constructor(getTools, logBoardEvent) {
      this.getTools = getTools;
      this.logBoardEvent = logBoardEvent;
      this.socket = null;
      this.generation = 0;
      this.starting = null;
      this.reconnectTimerId = 0;
      this.reconnectAttempts = 0;
      this.reconnectOnVisibleAt = null;
      this.reloadRequired = false;
      this.state = "idle";
      this.hasConnectedOnce = false;
      this.socketIOExtraHeaders = null;
      this.pendingModerationDisconnect = null;
      this.accessRefreshTimerId = null;
    }
    cancelAccessRefresh() {
      if (this.accessRefreshTimerId === null)
        return;
      window.clearTimeout(this.accessRefreshTimerId);
      this.accessRefreshTimerId = null;
    }
    scheduleAccessRefresh(refreshAfterMs) {
      this.cancelAccessRefresh();
      const delayMs = normalizeAccessRefreshDelayMs(refreshAfterMs);
      if (delayMs === null)
        return;
      this.accessRefreshTimerId = window.setTimeout(() => {
        this.accessRefreshTimerId = null;
        this.logBoardEvent("log", "access.expiry_refresh", { delayMs });
        this.start();
      }, delayMs + ACCESS_REFRESH_GRACE_MS);
    }
    scheduleSocketReconnect(delayMs) {
      if (this.reloadRequired || this.reconnectTimerId)
        return;
      this.cancelAccessRefresh();
      if (document.hidden) {
        this.reconnectOnVisibleAt = performance.now() + (delayMs ?? 0);
        return;
      }
      const synchronizedAt = this.getTools().replay.synchronizedAt;
      if (synchronizedAt !== null && performance.now() - synchronizedAt >= RECONNECT_RESET_AFTER_MS) {
        this.reconnectAttempts = 0;
      }
      if (this.reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
        this.suspendUntilReload();
        return;
      }
      const retryDelay = delayMs ?? INITIAL_RECONNECT_DELAY_MS * 2 ** this.reconnectAttempts;
      this.reconnectTimerId = window.setTimeout(() => {
        this.reconnectTimerId = 0;
        if (document.hidden) {
          this.reconnectOnVisibleAt = performance.now();
          return;
        }
        this.reconnectAttempts++;
        this.start();
      }, retryDelay);
    }
    handleVisibilityChange() {
      if (this.socket?.connected)
        this.socket.emit(SocketEvents.TAB_HIDDEN, document.hidden);
      if (!document.hidden && this.reconnectOnVisibleAt !== null) {
        const delay = Math.max(0, this.reconnectOnVisibleAt - performance.now());
        this.reconnectOnVisibleAt = null;
        this.scheduleSocketReconnect(delay);
      }
    }
    resumeAfterModerationDisconnect(notice) {
      if (this.pendingModerationDisconnect !== notice)
        return;
      if (!notice.acknowledged || !notice.disconnected)
        return;
      this.pendingModerationDisconnect = null;
      this.scheduleSocketReconnect(0);
    }
    start() {
      if (this.reloadRequired)
        return;
      if (document.hidden) {
        this.reconnectOnVisibleAt ??= performance.now();
        return;
      }
      if (this.starting)
        return this.starting;
      window.clearTimeout(this.reconnectTimerId);
      this.reconnectOnVisibleAt = null;
      const Tools = this.getTools();
      if (this.socket)
        Tools.replay.beginAuthoritativeResync({
          preserveBufferedWrites: Tools.writes.isWritePaused()
        });
      const generation = ++this.generation;
      this.socket?.disconnect?.();
      this.socket = null;
      this.reconnectTimerId = 0;
      this.state = "connecting";
      Tools.replay.synchronizedAt = null;
      Tools.replay.awaitingSnapshot = true;
      Tools.presence.clearConnectedUsers();
      this.starting = (async () => {
        if (Tools.dom.status !== "attached") {
          this.scheduleSocketReconnect();
          return;
        }
        if (Tools.replay.refreshBaselineBeforeConnect) {
          try {
            await Tools.replay.refreshAuthoritativeBaseline();
            if (generation !== this.generation)
              return;
            Tools.replay.refreshBaselineBeforeConnect = false;
          } catch (error) {
            if (generation !== this.generation)
              return;
            const nextReconnectDelayMs = 1000;
            this.logBoardEvent("warn", "replay.baseline_refresh_failed", {
              errorName: error instanceof Error ? error.name : typeof error,
              errorMessage: error instanceof Error ? error.message : String(error),
              baselineUrl: getAuthoritativeBaselineUrl(),
              nextReconnectDelayMs,
              navigatorOnline: navigator.onLine,
              documentVisibility: document.visibilityState,
              incomingBroadcastQueue: Tools.replay.incomingBroadcastQueue.length,
              bufferedWrites: Tools.writes.bufferedWrites.length,
              optimisticJournalSize: Tools.optimistic.journal.size(),
              pendingPreSnapshotMessages: Tools.replay.preSnapshotMessages.length
            });
            this.scheduleSocketReconnect(nextReconnectDelayMs);
            return;
          }
        }
        const socketParams = buildSocketParams(window.location.pathname, this.socketIOExtraHeaders, Tools.identity.token, Tools.identity.boardName, {
          baselineSeq: String(Tools.replay.authoritativeSeq),
          tool: Tools.preferences.initial.tool,
          color: Tools.preferences.getColor(),
          size: String(Tools.preferences.getSize())
        });
        const ioClient = await whenSocketIoReady();
        if (generation !== this.generation)
          return;
        if (document.hidden) {
          this.reconnectOnVisibleAt ??= performance.now();
          return;
        }
        const socket = ioClient.connect("", socketParams);
        this.socket = socket;
        const on = (event, handler) => {
          socket.on(event, (payload, ack) => {
            if (generation === this.generation && socket === this.socket)
              handler(payload, ack);
          });
        };
        on(SocketEvents.CONNECT, () => {
          const hadConnectedBefore = Tools.connection.hasConnectedOnce;
          Tools.connection.state = "connected";
          this.logBoardEvent("log", hadConnectedBefore ? "socket.reconnected" : "socket.connected");
          Tools.connection.hasConnectedOnce = true;
          if (document.hidden)
            socket.emit(SocketEvents.TAB_HIDDEN, true);
          Tools.status.syncWriteStatusIndicator();
        });
        on(SocketEvents.BROADCAST, (msg) => {
          Tools.replay.enqueueIncomingBroadcast(msg);
        });
        on(SocketEvents.BOARDSTATE, (boardState) => {
          Tools.access.applyBoardState(normalizeBoardState(boardState));
        });
        on(SocketEvents.MUTATION_REJECTED, function onMutationRejected(payload) {
          if (payload.clientMutationId) {
            Tools.writes.resolveBufferedWrite(payload.clientMutationId);
            Tools.optimistic.rejectMutation(payload.clientMutationId, payload.reason);
          }
          Tools.status.showUnknownMutationError(payload.reason);
        });
        on(SocketEvents.CONNECT_ERROR, (error) => {
          const data = error.data;
          const reason = data?.reason || error.message || "connect_error";
          this.logBoardEvent("warn", "socket.connect_error", {
            reason,
            ...data?.latestSeq === undefined ? {} : { latestSeq: data.latestSeq },
            ...data?.minReplayableSeq === undefined ? {} : { minReplayableSeq: data.minReplayableSeq },
            authoritativeSeq: Tools.replay.authoritativeSeq
          });
          Tools.connection.state = "disconnected";
          if (error.description === 429 && error.context instanceof XMLHttpRequest) {
            const retryAfter = error.context.getResponseHeader("Retry-After");
            const retryAfterMs = retryAfter && /^\d+$/.test(retryAfter) ? normalizeAccessRefreshDelayMs(Number(retryAfter) * 1000) : null;
            if (retryAfterMs !== null) {
              this.socket = null;
              socket.disconnect?.();
              this.scheduleSocketReconnect(retryAfterMs);
              if (!this.reloadRequired) {
                Tools.status.showRateLimitNotice("", retryAfterMs);
              }
              return;
            }
          }
          if (reason === "baseline_not_replayable") {
            this.logBoardEvent("warn", "replay.baseline_not_replayable", {
              authoritativeSeq: Tools.replay.authoritativeSeq,
              latestSeq: normalizeSeq(data?.latestSeq),
              minReplayableSeq: normalizeSeq(data?.minReplayableSeq)
            });
            Tools.replay.beginAuthoritativeResync();
            if (socket === Tools.connection.socket) {
              Tools.connection.socket = null;
              socket.disconnect?.();
            }
          }
          this.scheduleSocketReconnect();
        });
        on(SocketEvents.ACTIVE_BANS, (bans) => {
          Tools.presence.setActiveBans(bans);
        });
        on(SocketEvents.USER_JOINED, function onUserJoined(user) {
          Tools.presence.upsertConnectedUser(user);
        });
        on(SocketEvents.USER_LEFT, function onUserLeft(user) {
          Tools.presence.removeConnectedUser(user.socketId);
        });
        on(SocketEvents.USER_REPORTED, function onUserReported(payload) {
          Tools.status.showUserReportNotice(payload);
        });
        on(SocketEvents.MODERATION_DISCONNECT, function onModerationDisconnect(payload, ack) {
          const normalized = normalizeModerationDisconnectPayload(payload);
          const descriptor = getModerationDisconnectNoticeDescriptor(normalized);
          const notice = {
            banDurationMs: normalized.banDurationMs,
            moderationRule: normalized.moderationRule,
            source: normalized.source,
            acknowledged: false,
            disconnected: false
          };
          Tools.connection.pendingModerationDisconnect = notice;
          if (typeof ack === "function")
            ack();
          const rule = getModerationRule(normalized.moderationRule);
          Tools.ui.showModerationDisconnectNotice({
            banDurationMs: normalized.banDurationMs,
            kind: descriptor.kind,
            title: Tools.i18n.t(descriptor.titleKey),
            message: Tools.i18n.t(descriptor.messageKey),
            acknowledgeLabel: Tools.i18n.t("moderation_acknowledge"),
            rulesLabel: Tools.i18n.t("community_rules_link"),
            privateBoardLabel: Tools.i18n.t("create_private_board"),
            countdownLabel: Tools.i18n.t("moderation_countdown"),
            countdownDoneLabel: Tools.i18n.t("moderation_countdown_done"),
            countdownUnitPatterns: {
              day: Tools.i18n.t("relative_days_short"),
              hour: Tools.i18n.t("relative_hours_short"),
              minute: Tools.i18n.t("relative_minutes_short"),
              second: Tools.i18n.t("relative_seconds_short")
            },
            ruleHeading: Tools.i18n.t("moderation_rule_focus"),
            ruleTitle: rule ? Tools.i18n.t(rule.titleKey) : undefined,
            ruleBody: rule ? Tools.i18n.t(rule.bodyKeys[0] || "") : undefined,
            ruleIconUrl: rule ? Tools.assets.resolveAssetPath(`rules/${rule.iconFile}`) : undefined
          }).then(() => {
            notice.acknowledged = true;
            Tools.connection.resumeAfterModerationDisconnect(notice);
          });
        });
        on(SocketEvents.RATE_LIMITED, function onRateLimited(payload) {
          const retryAfterMs = Math.max(0, Number(payload.retryAfterMs) || 0);
          Tools.writes.serverRateLimitedUntil = Date.now() + retryAfterMs;
          Tools.writes.deferBufferedWritesUntil(Tools.writes.serverRateLimitedUntil, true);
          window.setTimeout(() => {
            Tools.writes.pumpBufferedWrites();
          }, retryAfterMs);
          Tools.status.showRateLimitNotice(Tools.i18n.t("rate_limit_disconnect_message"), retryAfterMs);
          Tools.status.syncWriteStatusIndicator();
        });
        on(SocketEvents.DISCONNECT, (reason) => {
          if (reason === "io client disconnect")
            return;
          Tools.connection.state = "disconnected";
          Tools.messages.markUnreadCountUnknown();
          const moderationNotice = Tools.connection.pendingModerationDisconnect;
          if (moderationNotice) {
            moderationNotice.disconnected = true;
            this.logBoardEvent("warn", "socket.disconnected", {
              reason: SocketEvents.MODERATION_DISCONNECT,
              socketReason: reason,
              banDurationMs: moderationNotice.banDurationMs,
              source: moderationNotice.source
            });
            Tools.replay.beginAuthoritativeResync();
            Tools.connection.resumeAfterModerationDisconnect(moderationNotice);
            return;
          }
          this.logBoardEvent("warn", "socket.disconnected", { reason });
          Tools.replay.beginAuthoritativeResync({
            preserveBufferedWrites: Tools.writes.isWritePaused()
          });
          this.scheduleSocketReconnect();
        });
        socket.connect();
      })().finally(() => {
        this.starting = null;
        if (generation !== this.generation && !this.reconnectTimerId)
          this.start();
      });
      return this.starting;
    }
    suspendUntilReload() {
      this.reloadRequired = true;
      this.generation++;
      window.clearTimeout(this.reconnectTimerId);
      this.reconnectOnVisibleAt = null;
      this.cancelAccessRefresh();
      this.socket?.disconnect?.();
      this.socket = null;
      this.state = "disconnected";
      const Tools = this.getTools();
      Tools.writes.clearBufferedWriteTimer();
      Tools.presence.clearConnectedUsers();
      Tools.dom.clearBoardCursors();
      Tools.status.showUnknownMutationError("");
    }
  }
  var ACCESS_REFRESH_GRACE_MS = 50, MAX_RECONNECT_ATTEMPTS = 5, RECONNECT_RESET_AFTER_MS = 30000, INITIAL_RECONNECT_DELAY_MS = 250, MAX_BROWSER_TIMEOUT_MS = 2147483647, socketIoReady = null;
  var init_board_connection_module = __esm(() => {
    init_board_page_state();
    init_board_replay_module();
    init_moderation_rules();
    init_socket_events();
  });

  // client-data/js/mutation_type.js
  function getMutationTypeCode(type) {
    return typeof type === "number" && type >= MutationType.CREATE && type <= MutationType.COPY ? type : undefined;
  }
  var MutationType;
  var init_mutation_type = __esm(() => {
    MutationType = Object.freeze({
      CREATE: 1,
      UPDATE: 2,
      DELETE: 3,
      APPEND: 4,
      BATCH: 5,
      CLEAR: 6,
      COPY: 7
    });
  });

  // client-data/tools/manifest.js
  function boardStateGrantsCapability(boardState, capability) {
    if (!capability)
      return true;
    if (!boardState)
      return capability === BOARD_CAPABILITY.EDIT;
    const capabilityFlag = BOARD_CAPABILITY_FLAG_BY_CAPABILITY[capability];
    if (capabilityFlag === "canEdit") {
      return boardState?.canEdit === true || boardState?.canWrite === true;
    }
    if (capabilityFlag === "canClear")
      return boardState?.canClear === true;
    return false;
  }
  function getToolTranslationKey(toolId) {
    return toolId.replace(/-/g, "_");
  }
  function getDefaultToolLabel(toolId) {
    return toolId.split("-").map((part, index) => index === 0 ? part.charAt(0).toUpperCase() + part.slice(1) : part.toLowerCase()).join(" ");
  }
  function getToolIconPath(toolId) {
    return `tools/${toolId}/icon.svg`;
  }
  function getToolStylesheetPath(toolId, drawsOnBoard) {
    return drawsOnBoard ? `tools/${toolId}/${toolId}.css` : null;
  }
  function getToolRuntimeAssetPath(toolId, assetFile) {
    return `tools/${toolId}/${assetFile}`;
  }
  function getToolModuleImportPath(toolId) {
    return `../tools/${toolId}/index.js`;
  }
  function defineTool(entry) {
    const toolId = entry.toolId;
    const drawsOnBoard = entry.drawsOnBoard === true;
    return Object.freeze({
      ...entry,
      translationKey: getToolTranslationKey(toolId),
      label: getDefaultToolLabel(toolId),
      iconPath: getToolIconPath(toolId),
      stylesheetPath: entry.stylesheetPath ?? getToolStylesheetPath(toolId, drawsOnBoard),
      moduleImportPath: getToolModuleImportPath(toolId),
      visibleWhenReadOnly: entry.visibleWhenReadOnly === true,
      requiredCapability: entry.requiredCapability || null,
      drawsOnBoard,
      toolbar: entry.toolbar !== false
    });
  }
  var BOARD_CAPABILITY, BOARD_CAPABILITY_FLAG_BY_CAPABILITY, TOOL_CODE_BY_ID, TOOL_MANIFEST, TOOL_IDS, TOOL_ID_BY_CODE, TOOL_BY_ID, DRAW_TOOL_IDS, TOOLBAR_TOOL_IDS, TOOLBAR_TOOLS, DRAW_TOOLS;
  var init_manifest = __esm(() => {
    init_mutation_type();
    BOARD_CAPABILITY = Object.freeze({
      OPEN: "openBoard",
      EDIT: "editBoard",
      CLEAR: "clearBoard"
    });
    BOARD_CAPABILITY_FLAG_BY_CAPABILITY = Object.freeze({
      [BOARD_CAPABILITY.OPEN]: "canOpen",
      [BOARD_CAPABILITY.EDIT]: "canEdit",
      [BOARD_CAPABILITY.CLEAR]: "canClear"
    });
    TOOL_CODE_BY_ID = Object.freeze({
      pencil: 1,
      "straight-line": 2,
      rectangle: 3,
      ellipse: 4,
      text: 5,
      eraser: 6,
      hand: 7,
      grid: 8,
      download: 9,
      zoom: 10,
      clear: 11,
      cursor: 12
    });
    TOOL_MANIFEST = Object.freeze([
      defineTool({
        toolId: "pencil",
        id: TOOL_CODE_BY_ID.pencil,
        requiredCapability: BOARD_CAPABILITY.EDIT,
        drawsOnBoard: true,
        payloadKind: "children",
        storedTagName: "path",
        liveMessageFields: {
          [MutationType.CREATE]: {
            id: "id",
            color: "color",
            size: "size",
            opacity: "opacity?"
          },
          [MutationType.APPEND]: {
            parent: "id",
            x: "coord",
            y: "coord"
          }
        },
        shortcut: "p"
      }),
      defineTool({
        toolId: "straight-line",
        id: TOOL_CODE_BY_ID["straight-line"],
        requiredCapability: BOARD_CAPABILITY.EDIT,
        drawsOnBoard: true,
        shapeTool: true,
        storedTagName: "line",
        updatableFields: ["x2", "y2"],
        shortcut: "l",
        mouseCursor: "crosshair"
      }),
      defineTool({
        toolId: "rectangle",
        id: TOOL_CODE_BY_ID.rectangle,
        requiredCapability: BOARD_CAPABILITY.EDIT,
        drawsOnBoard: true,
        shapeTool: true,
        storedTagName: "rect",
        updatableFields: ["x", "y", "x2", "y2"],
        shortcut: "r",
        mouseCursor: "crosshair"
      }),
      defineTool({
        toolId: "ellipse",
        id: TOOL_CODE_BY_ID.ellipse,
        requiredCapability: BOARD_CAPABILITY.EDIT,
        drawsOnBoard: true,
        shapeTool: true,
        storedTagName: "ellipse",
        updatableFields: ["x", "y", "x2", "y2"],
        shortcut: "c",
        mouseCursor: "crosshair"
      }),
      defineTool({
        toolId: "text",
        id: TOOL_CODE_BY_ID.text,
        requiredCapability: BOARD_CAPABILITY.EDIT,
        drawsOnBoard: true,
        payloadKind: "text",
        storedTagName: "text",
        updatableFields: ["txt"],
        liveMessageFields: {
          [MutationType.CREATE]: {
            id: "id",
            color: "color",
            size: "size",
            opacity: "opacity?",
            x: "coord",
            y: "coord"
          },
          [MutationType.UPDATE]: {
            id: "id",
            txt: "text"
          }
        },
        shortcut: "t",
        mouseCursor: "text"
      }),
      defineTool({
        toolId: "eraser",
        id: TOOL_CODE_BY_ID.eraser,
        requiredCapability: BOARD_CAPABILITY.EDIT,
        liveMessageFields: {
          [MutationType.DELETE]: { id: "id" }
        },
        shortcut: "e",
        mouseCursor: "crosshair",
        showMarker: true
      }),
      defineTool({
        toolId: "hand",
        id: TOOL_CODE_BY_ID.hand,
        visibleWhenReadOnly: true,
        updatableFields: ["transform"],
        batchMessageFields: {
          [MutationType.UPDATE]: { id: "id", transform: "transform" },
          [MutationType.DELETE]: { id: "id" },
          [MutationType.COPY]: { id: "id", newid: "id" }
        },
        shortcut: "h",
        mouseCursor: "move",
        showMarker: true
      }),
      defineTool({
        toolId: "grid",
        id: TOOL_CODE_BY_ID.grid,
        visibleWhenReadOnly: true,
        shortcut: "g",
        oneTouch: true,
        mouseCursor: "crosshair"
      }),
      defineTool({
        toolId: "download",
        id: TOOL_CODE_BY_ID.download,
        visibleWhenReadOnly: true,
        shortcut: "d",
        oneTouch: true,
        mouseCursor: "crosshair"
      }),
      defineTool({
        toolId: "zoom",
        id: TOOL_CODE_BY_ID.zoom,
        visibleWhenReadOnly: true,
        shortcut: "z",
        mouseCursor: "zoom-in",
        helpText: "click_to_zoom",
        showMarker: true
      }),
      defineTool({
        toolId: "clear",
        id: TOOL_CODE_BY_ID.clear,
        requiredCapability: BOARD_CAPABILITY.CLEAR,
        liveMessageFields: {
          [MutationType.CLEAR]: {}
        },
        oneTouch: true,
        mouseCursor: "crosshair"
      }),
      defineTool({
        toolId: "cursor",
        id: TOOL_CODE_BY_ID.cursor,
        stylesheetPath: "tools/cursor/cursor.css",
        toolbar: false,
        alwaysOn: true,
        mouseCursor: "crosshair",
        showMarker: true
      })
    ]);
    TOOL_IDS = Object.freeze(Object.keys(TOOL_CODE_BY_ID));
    TOOL_ID_BY_CODE = Object.freeze(Object.fromEntries(TOOL_MANIFEST.map((tool) => [tool.id, tool.toolId])));
    TOOL_BY_ID = Object.freeze(Object.fromEntries(TOOL_MANIFEST.map((tool) => [tool.toolId, tool])));
    DRAW_TOOL_IDS = Object.freeze(TOOL_MANIFEST.filter((tool) => tool.drawsOnBoard).map((tool) => tool.toolId));
    TOOLBAR_TOOL_IDS = Object.freeze(TOOL_MANIFEST.filter((tool) => tool.toolbar).map((tool) => tool.toolId));
    TOOLBAR_TOOLS = Object.freeze(TOOL_MANIFEST.filter((tool) => tool.toolbar));
    DRAW_TOOLS = Object.freeze(TOOL_MANIFEST.filter((tool) => tool.drawsOnBoard));
  });

  // client-data/tools/tool-defaults.js
  var init_tool_defaults = __esm(() => {
    init_manifest();
  });

  // client-data/js/message_tool_metadata.js
  function getMutationType(message) {
    if (!message || typeof message !== "object")
      return;
    if (Array.isArray(message._children))
      return MutationType.BATCH;
    return getMutationTypeCode(message.type);
  }
  var MUTATION_TYPE_NAME_BY_CODE;
  var init_message_tool_metadata = __esm(() => {
    init_manifest();
    init_mutation_type();
    MUTATION_TYPE_NAME_BY_CODE = Object.freeze({
      [MutationType.CREATE]: "create",
      [MutationType.UPDATE]: "update",
      [MutationType.DELETE]: "delete",
      [MutationType.APPEND]: "append",
      [MutationType.BATCH]: "batch",
      [MutationType.CLEAR]: "clear",
      [MutationType.COPY]: "copy"
    });
  });

  // client-data/js/rate_limit_common.js
  function toPositiveInteger(value) {
    const number = Math.floor(Number(value));
    return number > 0 ? number : 0;
  }
  function createRateLimitState(now) {
    return {
      windowStart: now,
      count: 0,
      lastSeen: now
    };
  }
  function normalizeRateLimitState(state, periodMs, now) {
    const candidate = state;
    if (!candidate || typeof candidate !== "object" || typeof candidate.windowStart !== "number" || typeof candidate.count !== "number" || typeof candidate.lastSeen !== "number") {
      return createRateLimitState(now);
    }
    const normalized = state;
    if (now - normalized.windowStart >= periodMs) {
      return createRateLimitState(now);
    }
    return {
      windowStart: normalized.windowStart,
      count: normalized.count,
      lastSeen: Math.max(normalized.lastSeen, now)
    };
  }
  function consumeFixedWindowRateLimit(state, cost, periodMs, now) {
    const nextState = normalizeRateLimitState(state, periodMs, now);
    return {
      windowStart: nextState.windowStart,
      count: nextState.count + Math.max(0, Number(cost) || 0),
      lastSeen: now
    };
  }
  function getRateLimitRemainingMs(state, periodMs, now) {
    const normalized = normalizeRateLimitState(state, periodMs, now);
    if (normalized.count === 0)
      return 0;
    return Math.max(0, normalized.windowStart + periodMs - now);
  }
  function isRateLimitStateStale(state, periodMs, now) {
    const candidate = state;
    if (!candidate || typeof candidate !== "object" || typeof candidate.lastSeen !== "number")
      return true;
    return now - candidate.lastSeen >= 2 * periodMs;
  }
  function getEffectiveRateLimitDefinition(definition, boardName) {
    if (!definition || typeof definition !== "object")
      return { limit: 0, periodMs: 0 };
    const baseDefinition = {
      limit: toPositiveInteger(definition.limit),
      periodMs: toPositiveInteger(definition.periodMs)
    };
    if (typeof boardName !== "string")
      return baseDefinition;
    const normalizedBoardName = boardName.toLowerCase();
    const override = definition.overrides && Object.prototype.hasOwnProperty.call(definition.overrides, normalizedBoardName) ? definition.overrides[normalizedBoardName] : undefined;
    if (override) {
      return {
        limit: toPositiveInteger(override.limit),
        periodMs: toPositiveInteger(override.periodMs || baseDefinition.periodMs)
      };
    }
    if (normalizedBoardName === ANONYMOUS_BOARD_NAME && definition.anonymousLimit !== undefined) {
      return {
        limit: toPositiveInteger(definition.anonymousLimit),
        periodMs: baseDefinition.periodMs
      };
    }
    return baseDefinition;
  }
  function isConstructiveAction(data) {
    if (!data?.id)
      return false;
    const mutationType = getMutationType(data);
    return mutationType === undefined || mutationType === MutationType.CREATE || mutationType === MutationType.COPY;
  }
  function countDestructiveActions(data) {
    if (!data || typeof data !== "object")
      return 0;
    if (Array.isArray(data._children)) {
      return data._children.reduce(function countDeletes(total, child) {
        const mutationType = getMutationType(child);
        return total + (mutationType === MutationType.DELETE || mutationType === MutationType.CLEAR ? 1 : 0);
      }, 0);
    }
    const mutationType = getMutationType(data);
    return mutationType === MutationType.DELETE || mutationType === MutationType.CLEAR ? 1 : 0;
  }
  function countConstructiveActions(data) {
    if (!data || typeof data !== "object")
      return 0;
    if (Array.isArray(data._children)) {
      return data._children.reduce(function countCreates(total, child) {
        return total + (isConstructiveAction(child) ? 1 : 0);
      }, 0);
    }
    return isConstructiveAction(data) ? 1 : 0;
  }
  function isUrlLikeText(value) {
    return typeof value === "string" && URL_LIKE_TEXT_PATTERN.test(value);
  }
  function countTextCreationActions(data) {
    if (!data || typeof data !== "object")
      return 0;
    if (Array.isArray(data._children)) {
      return data._children.reduce(function countTextCreates(total, child) {
        return total + countTextCreationActions(child);
      }, 0);
    }
    if (data.tool !== TOOL_CODE_BY_ID.text) {
      return 0;
    }
    const mutationType = getMutationType(data);
    if (mutationType === MutationType.CREATE)
      return 1;
    if (mutationType === MutationType.UPDATE && isUrlLikeText(data.txt))
      return 1;
    return 0;
  }
  function getRateLimitCost(kind, data) {
    switch (kind) {
      case "constructive":
        return countConstructiveActions(data);
      case "destructive":
        return countDestructiveActions(data);
      case "text":
        return countTextCreationActions(data);
      default:
        return 1;
    }
  }
  var ANONYMOUS_BOARD_NAME = "anonymous", ANONYMOUS_RATE_LIMIT_DIVISOR = 2, RATE_LIMIT_KINDS, SERVER_RATE_LIMIT_CONFIG_FIELDS, URL_LIKE_TEXT_PATTERN, rateLimitCommon, rate_limit_common_default;
  var init_rate_limit_common = __esm(() => {
    init_manifest();
    init_message_tool_metadata();
    RATE_LIMIT_KINDS = [
      "general",
      "constructive",
      "destructive",
      "text"
    ];
    SERVER_RATE_LIMIT_CONFIG_FIELDS = {
      general: "GENERAL_RATE_LIMITS",
      constructive: "CONSTRUCTIVE_ACTION_RATE_LIMITS",
      destructive: "DESTRUCTIVE_ACTION_RATE_LIMITS",
      text: "TEXT_CREATION_RATE_LIMITS"
    };
    URL_LIKE_TEXT_PATTERN = /(?:https?:\/\/|www\.)\S+/i;
    rateLimitCommon = {
      ANONYMOUS_BOARD_NAME,
      ANONYMOUS_RATE_LIMIT_DIVISOR,
      RATE_LIMIT_KINDS,
      SERVER_RATE_LIMIT_CONFIG_FIELDS,
      createRateLimitState,
      normalizeRateLimitState,
      consumeFixedWindowRateLimit,
      getRateLimitRemainingMs,
      isRateLimitStateStale,
      getEffectiveRateLimitDefinition,
      countDestructiveActions,
      isConstructiveAction,
      countConstructiveActions,
      countTextCreationActions,
      getRateLimitCost
    };
    rate_limit_common_default = rateLimitCommon;
  });

  // client-data/js/board_full_runtime_modules.js
  class AssetModule {
    resolveAssetPath(assetPath) {
      if (/^(?:\.{1,2}\/|\/|data:|https?:\/\/)/.test(assetPath))
        return assetPath;
      return new URL(assetPath, `${location.origin}/`).href;
    }
    getToolAssetUrl(toolName, assetFile) {
      return this.resolveAssetPath(getToolRuntimeAssetPath(toolName, assetFile));
    }
  }

  class InteractionModule {
    constructor() {
      this.drawingEvent = true;
      this.showMarker = true;
      this.showOtherCursors = true;
      this.showMyCursor = true;
      this.ownCursorSuppressionOwners = new Set;
    }
    suppressOwnCursor(owner) {
      this.ownCursorSuppressionOwners.add(owner);
      let released = false;
      return {
        release: () => {
          if (released)
            return;
          released = true;
          this.ownCursorSuppressionOwners.delete(owner);
        }
      };
    }
    releaseOwner(owner) {
      this.ownCursorSuppressionOwners.delete(owner);
    }
    releaseAll() {
      this.ownCursorSuppressionOwners.clear();
    }
    isOwnCursorSuppressed() {
      return this.ownCursorSuppressionOwners.size > 0;
    }
  }

  class IdModule {
    generateUID(prefix = "") {
      return prefix + crypto.getRandomValues(new Uint32Array(4)).join("-");
    }
  }

  class RateLimitModule {
    #config;
    #identity;
    constructor(config, identity) {
      this.#config = config;
      this.#identity = identity;
    }
    getRateLimitDefinition(kind) {
      const configured = this.#config.serverConfig.RATE_LIMITS?.[kind];
      if (configured)
        return configured;
      return {
        limit: 0,
        anonymousLimit: 0,
        periodMs: 0
      };
    }
    getEffectiveRateLimit(kind) {
      return rate_limit_common_default.getEffectiveRateLimitDefinition(this.getRateLimitDefinition(kind), this.#identity.boardName);
    }
    getBufferedWriteCosts(message) {
      return RATE_LIMIT_KINDS2.reduce((costs, kind) => {
        costs[kind] = rate_limit_common_default.getRateLimitCost(kind, message);
        return costs;
      }, {});
    }
  }
  var RATE_LIMIT_KINDS2;
  var init_board_full_runtime_modules = __esm(() => {
    init_tool_defaults();
    init_rate_limit_common();
    RATE_LIMIT_KINDS2 = rate_limit_common_default.RATE_LIMIT_KINDS;
  });

  // client-data/tools/tool-order.js
  var init_tool_order = __esm(() => {
    init_manifest();
  });

  // client-data/js/message_common.js
  function normalizeToolId(tool) {
    if (typeof tool === "string")
      return tool;
    if (typeof tool === "number" && Number.isSafeInteger(tool) && Object.prototype.hasOwnProperty.call(TOOL_ID_BY_CODE, tool)) {
      return TOOL_ID_BY_CODE[tool];
    }
    return;
  }
  function normalizeColor(value) {
    return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value) ? value : null;
  }
  function truncateText(value, maxLength) {
    if (value === undefined || value === null)
      value = "";
    return String(value).slice(0, maxLength || LIMITS.MAX_TEXT_LENGTH);
  }
  function normalizeId(value, maxLength) {
    if (typeof value !== "string") {
      return null;
    }
    const containsControlOrWhitespace = Array.from(value).some((char) => {
      const code = char.charCodeAt(0);
      return code <= 31 || code === 127 || /\s/.test(char);
    });
    return value.length > 0 && value.length <= (maxLength || LIMITS.MAX_ID_LENGTH) && !containsControlOrWhitespace ? value : null;
  }
  function normalizeFiniteNumber(value) {
    return toFiniteNumber(value);
  }
  function normalizeNumberInRange(value, min, max, integerOnly = false) {
    const number = toFiniteNumber(value);
    if (number === null || number < min || number > max || integerOnly && !Number.isInteger(number)) {
      return null;
    }
    return number;
  }
  function isFiniteTransformNumber(value) {
    return toFiniteNumber(value) !== null;
  }
  function requiresTurnstile(boardName, toolId) {
    if (boardName !== "anonymous")
      return false;
    const normalizedToolId = normalizeToolId(toolId);
    if (!normalizedToolId || normalizedToolId === "cursor")
      return false;
    return true;
  }
  function isDrawTool(toolId) {
    const normalizedToolId = normalizeToolId(toolId);
    return typeof normalizedToolId === "string" && DRAW_TOOL_ID_SET.has(normalizedToolId);
  }
  function isDrawToolAllowedAtScale(scale) {
    const numericScale = toFiniteNumber(scale);
    return numericScale !== null && numericScale > LIMITS.MIN_DRAW_ZOOM;
  }
  function getMaxShapeSpan() {
    return LIMITS.GIANT_SHAPE_VIEWPORT_WIDTH / LIMITS.MIN_DRAW_ZOOM;
  }
  function cloneBounds(bounds) {
    if (!bounds)
      return null;
    return {
      minX: bounds.minX,
      minY: bounds.minY,
      maxX: bounds.maxX,
      maxY: bounds.maxY
    };
  }
  function extendBoundsWithPoint(bounds, x, y) {
    const pointX = toFiniteNumber(x);
    const pointY = toFiniteNumber(y);
    if (pointX === null || pointY === null)
      return cloneBounds(bounds);
    if (!bounds) {
      return {
        minX: pointX,
        minY: pointY,
        maxX: pointX,
        maxY: pointY
      };
    }
    return {
      minX: Math.min(bounds.minX, pointX),
      minY: Math.min(bounds.minY, pointY),
      maxX: Math.max(bounds.maxX, pointX),
      maxY: Math.max(bounds.maxY, pointY)
    };
  }
  function getPencilBounds(item) {
    if (!item || !Array.isArray(item._children) || item._children.length === 0)
      return null;
    let bounds = null;
    for (let index = 0;index < item._children.length; index++) {
      const child = item._children[index];
      if (!child)
        continue;
      const x = toFiniteNumber(child.x);
      const y = toFiniteNumber(child.y);
      if (x === null || y === null)
        continue;
      if (!bounds) {
        bounds = {
          minX: x,
          minY: y,
          maxX: x,
          maxY: y
        };
        continue;
      }
      if (x < bounds.minX)
        bounds.minX = x;
      if (y < bounds.minY)
        bounds.minY = y;
      if (x > bounds.maxX)
        bounds.maxX = x;
      if (y > bounds.maxY)
        bounds.maxY = y;
    }
    return bounds;
  }
  function getStraightShapeBounds(item) {
    if (!item)
      return null;
    const x1 = toFiniteNumber(item.x);
    const y1 = toFiniteNumber(item.y);
    const x2 = toFiniteNumber(item.x2);
    const y2 = toFiniteNumber(item.y2);
    if (x1 === null || y1 === null || x2 === null || y2 === null)
      return null;
    return {
      minX: Math.min(x1, x2),
      minY: Math.min(y1, y2),
      maxX: Math.max(x1, x2),
      maxY: Math.max(y1, y2)
    };
  }
  function getTextBoundsLength(item) {
    const length = typeof item.txt === "string" ? item.txt.length : toFiniteNumber(item.textLength);
    if (length === null)
      return 0;
    return Math.min(LIMITS.MAX_TEXT_LENGTH, Math.max(0, Math.floor(length)));
  }
  function getTextBounds(item) {
    if (!item)
      return null;
    const x = toFiniteNumber(item.x);
    const y = toFiniteNumber(item.y);
    const size = toFiniteNumber(item.size);
    if (x === null || y === null || size === null)
      return null;
    const width = Math.min(size * getTextBoundsLength(item), getMaxShapeSpan());
    return {
      minX: x,
      minY: y - size,
      maxX: x + width,
      maxY: y
    };
  }
  function getLocalGeometryBounds(item) {
    if (!item || !normalizeToolId(item.tool))
      return null;
    if (Array.isArray(item._children))
      return getPencilBounds(item);
    if (item.x2 !== undefined || item.y2 !== undefined) {
      return getStraightShapeBounds(item);
    }
    return getTextBounds(item);
  }
  function isGeometryTooLarge(item) {
    return isBoundsTooLarge(getEffectiveGeometryBounds(item));
  }
  function applyTransformToPoint(point, transform) {
    const normalizedTransform = normalizeTransformNumbers(transform);
    if (!normalizedTransform) {
      return null;
    }
    return {
      x: normalizedTransform.a * point.x + normalizedTransform.c * point.y + normalizedTransform.e,
      y: normalizedTransform.b * point.x + normalizedTransform.d * point.y + normalizedTransform.f
    };
  }
  function normalizeTransformNumbers(transform) {
    if (!transform || typeof transform !== "object")
      return null;
    const rawTransform = transform;
    const normalized = { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 };
    for (const key of MAX_TRANSFORM_KEYS) {
      const value = toFiniteNumber(rawTransform[key]);
      if (value === null)
        return null;
      normalized[key] = value;
    }
    return normalized;
  }
  function applyTransformToBounds(bounds, transform) {
    if (!bounds)
      return null;
    if (!transform)
      return cloneBounds(bounds);
    const normalizedTransform = normalizeTransformNumbers(transform);
    if (!normalizedTransform)
      return null;
    const isTranslationOnly = normalizedTransform.a === 1 && normalizedTransform.b === 0 && normalizedTransform.c === 0 && normalizedTransform.d === 1;
    if (isTranslationOnly) {
      return {
        minX: bounds.minX + normalizedTransform.e,
        minY: bounds.minY + normalizedTransform.f,
        maxX: bounds.maxX + normalizedTransform.e,
        maxY: bounds.maxY + normalizedTransform.f
      };
    }
    const points = [
      { x: bounds.minX, y: bounds.minY },
      { x: bounds.maxX, y: bounds.minY },
      { x: bounds.minX, y: bounds.maxY },
      { x: bounds.maxX, y: bounds.maxY }
    ];
    let transformed = null;
    for (let i = 0;i < points.length; i++) {
      const sourcePoint = points[i];
      if (!sourcePoint)
        return null;
      const point = applyTransformToPoint(sourcePoint, normalizedTransform);
      if (point === null)
        return null;
      transformed = extendBoundsWithPoint(transformed, point.x, point.y);
    }
    return transformed;
  }
  function getEffectiveGeometryBounds(item) {
    if (!item)
      return null;
    return applyTransformToBounds(getLocalGeometryBounds(item), item.transform);
  }
  function getBoundsWidth(bounds) {
    return bounds ? bounds.maxX - bounds.minX : 0;
  }
  function getBoundsHeight(bounds) {
    return bounds ? bounds.maxY - bounds.minY : 0;
  }
  function isBoundsTooLarge(bounds) {
    if (!bounds)
      return false;
    const maxShapeSpan = getMaxShapeSpan();
    return getBoundsWidth(bounds) > maxShapeSpan || getBoundsHeight(bounds) > maxShapeSpan;
  }
  function isBoundsOutsideBoard(bounds, maxBoardSize) {
    if (!bounds)
      return false;
    const resolvedMaxBoardSize = resolveMaxBoardSize(maxBoardSize);
    return bounds.minX < 0 || bounds.minY < 0 || bounds.maxX > resolvedMaxBoardSize || bounds.maxY > resolvedMaxBoardSize;
  }
  function isBoundsInvalid(bounds, maxBoardSize) {
    return isBoundsTooLarge(bounds) || isBoundsOutsideBoard(bounds, maxBoardSize);
  }
  function isGeometryInvalid(item, maxBoardSize) {
    return isBoundsInvalid(getEffectiveGeometryBounds(item), maxBoardSize);
  }
  var DRAW_TOOL_ID_SET, MAX_TRANSFORM_KEYS, messageCommon, message_common_default;
  var init_message_common = __esm(() => {
    init_tool_order();
    init_message_limits();
    DRAW_TOOL_ID_SET = new Set(DRAW_TOOL_IDS);
    MAX_TRANSFORM_KEYS = ["a", "b", "c", "d", "e", "f"];
    messageCommon = {
      LIMITS,
      applyTransformToBounds,
      clampOpacity,
      clampCoord,
      clampSize,
      extendBoundsWithPoint,
      getEffectiveGeometryBounds,
      getLocalGeometryBounds,
      getMaxShapeSpan,
      getPencilBounds,
      isBoundsInvalid,
      isBoundsOutsideBoard,
      isFiniteTransformNumber,
      isBoundsTooLarge,
      isGeometryInvalid,
      isDrawTool,
      isDrawToolAllowedAtScale,
      isGeometryTooLarge,
      normalizeColor,
      normalizeBoardCoord,
      normalizeFiniteNumber,
      normalizeId,
      normalizeNumberInRange,
      normalizeTransformNumbers,
      resolveMaxBoardSize,
      truncateText,
      requiresTurnstile
    };
    message_common_default = messageCommon;
  });

  // client-data/js/message_shape.js
  function messageRecord(message) {
    return message && typeof message === "object" ? message : null;
  }
  function hasMessagePoint(message) {
    return extractMessagePosition(message) !== null;
  }
  function extractMessagePosition(message) {
    const point = messageRecord(message);
    const x = point?.x;
    const y = point?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y))
      return null;
    return { x, y };
  }

  // client-data/js/board_extent.js
  function extendBoundsWithBounds(current, next) {
    if (!next)
      return current;
    if (!current) {
      return {
        minX: next.minX,
        minY: next.minY,
        maxX: next.maxX,
        maxY: next.maxY
      };
    }
    return {
      minX: Math.min(current.minX, next.minX),
      minY: Math.min(current.minY, next.minY),
      maxX: Math.max(current.maxX, next.maxX),
      maxY: Math.max(current.maxY, next.maxY)
    };
  }
  function measureSvgElementLocalBounds(element) {
    if (!element || typeof element !== "object" || !("getBBox" in element)) {
      return null;
    }
    const getBBox = element.getBBox;
    if (typeof getBBox !== "function")
      return null;
    let bbox;
    try {
      bbox = getBBox.call(element);
    } catch {
      return null;
    }
    if (!Number.isFinite(bbox.x) || !Number.isFinite(bbox.y) || !Number.isFinite(bbox.width) || !Number.isFinite(bbox.height)) {
      return null;
    }
    return {
      minX: bbox.x,
      minY: bbox.y,
      maxX: bbox.x + bbox.width,
      maxY: bbox.y + bbox.height
    };
  }
  function measureSvgElementBoundsAfterTransform(element, transform) {
    return message_common_default.applyTransformToBounds(measureSvgElementLocalBounds(element), transform);
  }
  function getContentMessageBounds(message) {
    if (!message || typeof message !== "object")
      return null;
    const record = message;
    if (record.tool === TOOL_CODE_BY_ID.cursor || record.tool === "cursor") {
      return null;
    }
    if (Array.isArray(record._children)) {
      let bounds = null;
      for (let index = 0;index < record._children.length; index++) {
        bounds = extendBoundsWithBounds(bounds, getContentMessageBounds(record._children[index]));
      }
      return bounds;
    }
    const geometryBounds = message_common_default.getEffectiveGeometryBounds(record);
    if (geometryBounds)
      return geometryBounds;
    if (hasMessagePoint(record)) {
      return {
        minX: record.x,
        minY: record.y,
        maxX: record.x,
        maxY: record.y
      };
    }
    if (typeof record.x2 === "number" && typeof record.y2 === "number") {
      return {
        minX: record.x2,
        minY: record.y2,
        maxX: record.x2,
        maxY: record.y2
      };
    }
    return null;
  }
  var init_board_extent = __esm(() => {
    init_tool_order();
    init_message_common();
  });

  // client-data/js/board_message_module.js
  class MessageModule {
    #toolRegistry;
    #identity;
    #viewport;
    constructor(toolRegistry, identity, viewport) {
      this.unreadCount = 0;
      this.#toolRegistry = toolRegistry;
      this.#identity = identity;
      this.#viewport = viewport;
    }
    markUnreadCountUnknown() {
      this.unreadCount = null;
      updateDocumentTitle(this, this.#identity);
    }
    resetUnknownUnreadCount() {
      if (this.unreadCount !== null)
        return;
      this.unreadCount = 0;
      updateDocumentTitle(this, this.#identity);
    }
    observeMessage(message) {
      this.#viewport.ensureBoardExtentForBounds(getContentMessageBounds(message));
      const mutationType = getMutationType(message);
      if (document.hidden && this.unreadCount !== null && mutationType !== MutationType.APPEND && mutationType !== MutationType.UPDATE) {
        this.unreadCount++;
        updateDocumentTitle(this, this.#identity);
      }
      for (const tool of Object.values(this.#toolRegistry.mounted)) {
        tool?.onMessage?.(message);
      }
    }
    async messageForTool(message) {
      const name = TOOL_ID_BY_CODE[message.tool];
      if (!name)
        return;
      const tool = this.#toolRegistry.mounted[name];
      this.observeMessage(message);
      if (tool) {
        tool.draw(message, false);
      } else {
        this.#toolRegistry.pendingMessages[name] ??= [];
        this.#toolRegistry.pendingMessages[name].push(message);
        await this.#toolRegistry.bootTool(name);
      }
    }
  }
  function updateDocumentTitle(messages, identity) {
    const count = messages.unreadCount;
    const prefix = count === null ? "(?) " : count ? `(${count}) ` : "";
    document.title = `${prefix}${identity.boardName} | WBO`;
  }
  var init_board_message_module = __esm(() => {
    init_tool_order();
    init_board_extent();
    init_message_tool_metadata();
  });

  // client-data/js/authoritative_mutation_effects.js
  function optimisticPrunePlanForAuthoritativeMessage(message) {
    if (!message || typeof message !== "object") {
      return { reset: false, invalidatedIds: [] };
    }
    const normalizedMessage = message;
    const mutationType = getMutationType(normalizedMessage);
    if (mutationType === MutationType.CLEAR) {
      return { reset: true, invalidatedIds: [] };
    }
    if (mutationType === MutationType.BATCH) {
      const invalidatedIds = [];
      let reset = false;
      for (const child of normalizedMessage._children) {
        const childType = getMutationTypeCode(child?.type);
        if (childType === MutationType.CLEAR)
          reset = true;
        else if (childType === MutationType.DELETE && typeof child.id === "string")
          invalidatedIds.push(child.id);
      }
      return { reset, invalidatedIds };
    }
    if (mutationType === MutationType.DELETE && typeof normalizedMessage.id === "string") {
      return { reset: false, invalidatedIds: [normalizedMessage.id] };
    }
    return { reset: false, invalidatedIds: [] };
  }
  var init_authoritative_mutation_effects = __esm(() => {
    init_message_tool_metadata();
  });

  // client-data/js/optimistic_mutation.js
  function addOptimisticAffectedIds(ids, message) {
    if ("_children" in message) {
      for (const child of message._children) {
        addOptimisticAffectedIds(ids, child);
      }
      return;
    }
    switch (message.type) {
      case MutationType.COPY:
        ids.add(message.newid);
        return;
      case MutationType.APPEND:
        ids.add(message.parent);
        return;
      case MutationType.CLEAR:
        return;
      default:
        if ("id" in message)
          ids.add(message.id);
    }
  }
  function addOptimisticDependencyIds(ids, message) {
    if ("_children" in message) {
      for (const child of message._children) {
        addOptimisticDependencyIds(ids, child);
      }
      return;
    }
    switch (message.type) {
      case MutationType.COPY:
      case MutationType.DELETE:
      case MutationType.UPDATE:
        if ("id" in message)
          ids.add(message.id);
        return;
      case MutationType.APPEND:
        ids.add(message.parent);
    }
  }
  function collectOptimisticAffectedIds(message) {
    const ids = new Set;
    addOptimisticAffectedIds(ids, message);
    return ids;
  }
  function collectOptimisticDependencyIds(message) {
    const ids = new Set;
    addOptimisticDependencyIds(ids, message);
    return ids;
  }
  var init_optimistic_mutation = __esm(() => {
    init_message_tool_metadata();
  });

  // client-data/js/optimistic_journal.js
  function createOptimisticJournal() {
    const entries = new Map;
    const latestMutationIdByItemId = new Map;
    function addEntryToIndexes(entry) {
      for (const itemId of entry.affectedIds) {
        latestMutationIdByItemId.set(itemId, entry.clientMutationId);
      }
    }
    function removeEntry(entry) {
      entries.delete(entry.clientMutationId);
      const orphanedIds = new Set;
      for (const itemId of entry.affectedIds) {
        if (latestMutationIdByItemId.get(itemId) === entry.clientMutationId) {
          latestMutationIdByItemId.delete(itemId);
          orphanedIds.add(itemId);
        }
      }
      if (orphanedIds.size === 0)
        return entry;
      for (const pending of entries.values()) {
        for (const itemId of pending.affectedIds) {
          if (orphanedIds.has(itemId)) {
            latestMutationIdByItemId.set(itemId, pending.clientMutationId);
          }
        }
      }
      return entry;
    }
    function expandRejectedIds(rejectedIds) {
      let changed = true;
      while (changed) {
        changed = false;
        for (const entry of entries.values()) {
          const id = entry.clientMutationId;
          if (rejectedIds.has(id))
            continue;
          for (const dependencyId of entry.dependsOn) {
            if (rejectedIds.has(dependencyId)) {
              rejectedIds.add(id);
              changed = true;
              break;
            }
          }
        }
      }
    }
    function removeEntries(entryIds) {
      const removedEntries = [];
      for (const entry of entries.values()) {
        if (entryIds.has(entry.clientMutationId)) {
          entries.delete(entry.clientMutationId);
          removedEntries.push(entry);
        }
      }
      if (removedEntries.length > 0) {
        latestMutationIdByItemId.clear();
        for (const entry of entries.values())
          addEntryToIndexes(entry);
      }
      return removedEntries;
    }
    function list() {
      return [...entries.values()];
    }
    return {
      append(entry) {
        const dependencyItemIds = collectOptimisticDependencyIds(entry.message);
        const dependsOn = new Set;
        for (const itemId of dependencyItemIds) {
          const id = latestMutationIdByItemId.get(itemId);
          if (id !== undefined)
            dependsOn.add(id);
        }
        const nextEntry = {
          message: entry.message,
          rollback: entry.rollback,
          clientMutationId: entry.message.clientMutationId,
          affectedIds: collectOptimisticAffectedIds(entry.message),
          dependencyItemIds,
          dependsOn
        };
        const existing = entries.get(nextEntry.clientMutationId);
        if (existing)
          removeEntry(existing);
        entries.set(nextEntry.clientMutationId, nextEntry);
        addEntryToIndexes(nextEntry);
        return nextEntry;
      },
      promote(clientMutationId) {
        const entry = entries.get(clientMutationId);
        if (entry)
          removeEntry(entry);
      },
      reject(clientMutationId) {
        if (!entries.has(clientMutationId))
          return [];
        const rejectedIds = new Set([clientMutationId]);
        expandRejectedIds(rejectedIds);
        return removeEntries(rejectedIds);
      },
      rejectByInvalidatedIds(invalidatedIds) {
        const invalidatedIdSet = new Set(invalidatedIds);
        if (invalidatedIdSet.size === 0)
          return [];
        const rejectedIds = new Set;
        for (const entry of entries.values()) {
          const id = entry.clientMutationId;
          for (const affectedId of entry.affectedIds) {
            if (invalidatedIdSet.has(affectedId)) {
              rejectedIds.add(id);
              break;
            }
          }
          if (rejectedIds.has(id))
            continue;
          for (const dependencyItemId of entry.dependencyItemIds) {
            if (invalidatedIdSet.has(dependencyItemId)) {
              rejectedIds.add(id);
              break;
            }
          }
        }
        expandRejectedIds(rejectedIds);
        return removeEntries(rejectedIds);
      },
      reset() {
        const pending = list();
        entries.clear();
        latestMutationIdByItemId.clear();
        return pending;
      },
      list,
      size() {
        return entries.size;
      }
    };
  }
  var init_optimistic_journal = __esm(() => {
    init_optimistic_mutation();
  });

  // client-data/js/board_optimistic_module.js
  function getAttachedBoardDom(Tools) {
    return Tools.dom.status === "attached" ? Tools.dom : null;
  }

  class OptimisticModule {
    constructor(getTools) {
      this.getTools = getTools;
      this.journal = createOptimisticJournal();
    }
    captureRollback(message) {
      const Tools = this.getTools();
      Tools.toolRegistry.flushPendingDraws(message);
      const dom = getAttachedBoardDom(Tools);
      if (getMutationType(message) === MutationType.CLEAR) {
        return {
          kind: "drawing-area",
          markup: dom?.drawingArea.innerHTML || ""
        };
      }
      return {
        kind: "items",
        snapshots: [...collectOptimisticAffectedIds(message)].map((itemId) => {
          if (!dom) {
            return {
              id: itemId,
              outerHTML: null,
              nextSiblingId: null
            };
          }
          const current = dom.svg.getElementById(itemId);
          return {
            id: itemId,
            outerHTML: current ? current.outerHTML : null,
            nextSiblingId: current && current.nextElementSibling ? current.nextElementSibling.id || null : null
          };
        })
      };
    }
    trackMutation(message, rollback) {
      this.journal.append({ rollback, message });
    }
    applyRejectedEntries(rejected) {
      if (rejected.length === 0)
        return;
      const Tools = this.getTools();
      for (const entry of rejected) {
        Tools.writes.resolveBufferedWrite(entry.clientMutationId);
      }
      if (Tools.writes.bufferedWrites.length === 0) {
        Tools.writes.discardBufferedWrites();
      }
      rejected.slice().reverse().forEach((entry) => {
        this.restoreRollback(entry.rollback);
      });
    }
    restoreRollback(rollback) {
      const Tools = this.getTools();
      Tools.toolRegistry.flushPendingDraws();
      const dom = getAttachedBoardDom(Tools);
      if (!dom)
        return;
      if (rollback.kind === "drawing-area") {
        dom.drawingArea.innerHTML = rollback.markup;
        return;
      }
      rollback.snapshots.forEach((snapshot) => {
        const current = dom.svg.getElementById(snapshot.id);
        if (snapshot.outerHTML === null) {
          current?.remove();
          return;
        }
        if (current) {
          current.outerHTML = snapshot.outerHTML;
          return;
        }
        const nextSibling = snapshot.nextSiblingId ? dom.svg.getElementById(snapshot.nextSiblingId) : null;
        if (nextSibling?.parentNode === dom.drawingArea) {
          nextSibling.insertAdjacentHTML("beforebegin", snapshot.outerHTML);
        } else {
          dom.drawingArea.insertAdjacentHTML("beforeend", snapshot.outerHTML);
        }
      });
    }
    notifyRejectedTools(rejected, reason) {
      const Tools = this.getTools();
      if (rejected.length === 0)
        return;
      rejected.forEach((entry) => {
        const toolName = TOOL_ID_BY_CODE[entry.message.tool];
        if (!toolName)
          return;
        const tool = Tools.toolRegistry.mounted[toolName];
        tool?.onMutationRejected?.(entry.message, reason);
      });
    }
    rejectMutation(clientMutationId, reason) {
      const rejected = this.journal.reject(clientMutationId);
      this.applyRejectedEntries(rejected);
      this.notifyRejectedTools(rejected, reason);
    }
    pruneForAuthoritativeMessage(message) {
      const prunePlan = optimisticPrunePlanForAuthoritativeMessage(message);
      if (prunePlan.reset) {
        this.applyRejectedEntries(this.journal.reset());
        return;
      }
      if (prunePlan.invalidatedIds.length === 0) {
        return;
      }
      this.applyRejectedEntries(this.journal.rejectByInvalidatedIds(prunePlan.invalidatedIds));
    }
  }
  var init_board_optimistic_module = __esm(() => {
    init_tool_order();
    init_authoritative_mutation_effects();
    init_message_tool_metadata();
    init_optimistic_journal();
    init_optimistic_mutation();
  });

  // client-data/js/board_friend_store.js
  function getLocalStorage2() {
    try {
      return typeof window === "undefined" ? null : window.localStorage;
    } catch {
      return null;
    }
  }
  function hasWhitespaceOrControlCharacter(value) {
    for (const character of value) {
      const codeUnit = character.charCodeAt(0);
      if (/\s/u.test(character) || codeUnit <= 31 || codeUnit === 127) {
        return true;
      }
    }
    return false;
  }
  function normalizeFriendLastName(value) {
    if (typeof value !== "string")
      return "";
    const lastName = value.trim().toLowerCase();
    if (lastName === "" || lastName.length > MAX_FRIEND_LAST_NAME_LENGTH || hasWhitespaceOrControlCharacter(lastName)) {
      return "";
    }
    return lastName;
  }
  function readFriendLastNames(storage) {
    if (!storage)
      return null;
    try {
      const stored = storage.getItem(FRIEND_LAST_NAMES_STORAGE_KEY);
      const parsed = stored === null ? [] : JSON.parse(stored);
      if (!Array.isArray(parsed))
        return null;
      const lastNames = new Set;
      for (const value of parsed) {
        const lastName = normalizeFriendLastName(value);
        if (lastName)
          lastNames.add(lastName);
        if (lastNames.size >= MAX_STORED_FRIENDS)
          break;
      }
      return lastNames;
    } catch {
      return null;
    }
  }
  function equalSets(left, right) {
    if (left.size !== right.size)
      return false;
    for (const value of left) {
      if (!right.has(value))
        return false;
    }
    return true;
  }

  class FriendStore {
    constructor(storage = getLocalStorage2()) {
      this.storage = storage;
      this.lastNames = readFriendLastNames(storage) || new Set;
    }
    has(value) {
      const lastName = normalizeFriendLastName(value);
      return lastName !== "" && this.lastNames.has(lastName);
    }
    toggle(value) {
      const lastName = normalizeFriendLastName(value);
      if (!lastName)
        return false;
      this.refresh();
      const shouldMark = !this.lastNames.has(lastName);
      if (shouldMark) {
        if (this.lastNames.size >= MAX_STORED_FRIENDS)
          return false;
        this.lastNames.add(lastName);
      } else {
        this.lastNames.delete(lastName);
      }
      this.persist();
      return shouldMark;
    }
    refresh() {
      const next = readFriendLastNames(this.storage);
      if (next === null)
        return false;
      if (equalSets(this.lastNames, next))
        return false;
      this.lastNames = next;
      return true;
    }
    subscribe(listener) {
      if (typeof window === "undefined")
        return () => {};
      const handleStorage = (event) => {
        if (event.key !== null && event.key !== FRIEND_LAST_NAMES_STORAGE_KEY) {
          return;
        }
        if (this.refresh())
          listener();
      };
      window.addEventListener("storage", handleStorage);
      return () => window.removeEventListener("storage", handleStorage);
    }
    persist() {
      if (!this.storage)
        return;
      try {
        this.storage.setItem(FRIEND_LAST_NAMES_STORAGE_KEY, JSON.stringify(Array.from(this.lastNames)));
      } catch {}
    }
  }
  var FRIEND_LAST_NAMES_STORAGE_KEY = "wbo.friend-last-names.v1", MAX_STORED_FRIENDS = 500, MAX_FRIEND_LAST_NAME_LENGTH = 128;

  // client-data/js/message_activity_point.js
  function getFinitePoint(x, y) {
    const pointX = Number(x);
    const pointY = Number(y);
    if (!Number.isFinite(pointX) || !Number.isFinite(pointY))
      return null;
    return { x: pointX, y: pointY };
  }
  function getMessageActivityPoint(message) {
    if ("x2" in message || "y2" in message) {
      const endpoint = getFinitePoint(message.x2, message.y2);
      if (endpoint)
        return endpoint;
    }
    if ("x" in message || "y" in message) {
      return getFinitePoint(message.x, message.y);
    }
    return null;
  }

  // client-data/js/ui_icon.js
  function createUiIcon(className) {
    const icon = document.createElementNS(SVG_NS, "svg");
    icon.setAttribute("class", className);
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    icon.appendChild(document.createElementNS(SVG_NS, "use"));
    return icon;
  }
  function setUiIconUrl(icon, url) {
    const use = icon.firstElementChild;
    const href = `${url}#icon`;
    if (use && use.getAttribute("href") !== href)
      use.setAttribute("href", href);
  }
  var SVG_NS = "http://www.w3.org/2000/svg";

  // client-data/js/tool_icon_badge.js
  function createToolIconBadge(badgeClass, iconClass) {
    const badge = document.createElement("span");
    badge.setAttribute("class", badgeClass);
    const icon = createUiIcon(iconClass);
    badge.appendChild(icon);
    return { badge, icon };
  }
  function updateToolIconBadge(icon, toolId, label) {
    setUiIconUrl(icon, assetBase + getToolIconPath(toolId || "hand"));
    const badge = icon.parentElement;
    if (badge && badge.title !== label)
      badge.title = label;
  }
  var assetBase;
  var init_tool_icon_badge = __esm(() => {
    init_tool_defaults();
    assetBase = new URL("/", location.origin).href;
  });

  // client-data/js/ui_template.js
  function createUiTemplate(markup) {
    let template;
    return () => {
      template ??= document.createElement("template");
      if (!template.content.firstElementChild)
        template.innerHTML = markup;
      return template.content.firstElementChild.cloneNode(true);
    };
  }

  // client-data/js/board_presence_module.js
  class PresenceModule {
    constructor(getTools) {
      this.getTools = getTools;
      this.users = new Map;
      this.rows = new Map;
      this.friendStore = new FriendStore;
      this.friendStorageBound = false;
      this.bans = [];
      this.renderedBans = null;
      this.renderedCanUnban = false;
      this.panelOpen = false;
      this.renderScheduled = false;
      this.scheduleActivityRender = () => this.schedulePresenceRender(false);
      this.staleTickId = null;
    }
    clearConnectedUsers() {
      this.bans = [];
      Array.from(this.users.values()).forEach((user) => {
        clearConnectedUserTimers(user);
      });
      if (this.staleTickId) {
        clearTimeout(this.staleTickId);
        this.staleTickId = null;
      }
      this.users = new Map;
      if (this.panelOpen)
        this.renderConnectedUsers();
      else
        syncConnectedUsersSummary(this);
    }
    schedulePresenceRender(syncSummaryWhenClosed = true) {
      if (!this.panelOpen) {
        if (syncSummaryWhenClosed)
          syncConnectedUsersSummary(this);
        return;
      }
      if (this.renderScheduled)
        return;
      this.renderScheduled = true;
      const schedule = window.requestAnimationFrame || window.setTimeout;
      schedule(() => {
        this.renderScheduled = false;
        if (this.panelOpen)
          this.renderConnectedUsers();
      });
    }
    renderConnectedUsers() {
      const Tools = this.getTools();
      const list = getConnectedUsersList();
      const focusedListControl = document.activeElement instanceof HTMLElement && list.contains(document.activeElement) ? document.activeElement : null;
      const currentSocketId = Tools.connection.socket?.id;
      const visibleUsers = getVisibleConnectedUsers(this.users, currentSocketId);
      for (const [identity, row] of this.rows) {
        if (visibleUsers.has(identity))
          continue;
        row.element.remove();
        this.rows.delete(identity);
      }
      const users = Array.from(visibleUsers).sort(([, left], [, right]) => compareConnectedUsersForDisplay(currentSocketId, left, right));
      users.forEach(([identity, user], index) => {
        const row = this.rows.get(identity) || createConnectedUserRow(this.getTools, this);
        this.rows.set(identity, row);
        updateConnectedUserRow(Tools, row, user);
        const currentChild = list.children[index];
        if (currentChild !== row.element)
          list.insertBefore(row.element, currentChild || null);
      });
      if (focusedListControl?.isConnected && document.activeElement !== focusedListControl) {
        focusedListControl.focus({ preventScroll: true });
      }
      this.renderActiveBans();
      syncConnectedUsersSummary(this, visibleUsers.size, Tools);
      schedulePresenceStaleTick(this);
    }
    setActiveBans(bans) {
      this.bans = bans;
      this.schedulePresenceRender();
    }
    renderActiveBans() {
      const Tools = this.getTools();
      const canUnban = Tools.access.canUnban === true;
      if (this.renderedBans === this.bans && this.renderedCanUnban === canUnban)
        return;
      this.renderedBans = this.bans;
      this.renderedCanUnban = canUnban;
      const details = document.getElementById("activeBansSection");
      if (!details)
        return;
      details.hidden = this.bans.length === 0;
      if (details.hidden)
        details.open = false;
      getRequiredElement("activeBansSummary").textContent = Tools.i18n.format("active_bans_count", { count: String(this.bans.length) });
      const list = getRequiredElement("activeBansList");
      list.replaceChildren();
      for (const ban of this.bans) {
        const row = activeBanRowTemplate();
        const name = row.querySelector("bdi");
        const time = row.querySelector("time");
        const reason = row.querySelector("span");
        const unban = row.querySelector("button");
        if (!name || !time || !reason || !unban)
          throw new Error("Invalid active ban row template.");
        name.textContent = ban.name;
        const date = new Date(ban.bannedAt);
        time.dateTime = date.toISOString();
        time.textContent = Tools.i18n.format("banned_at", {
          time: date.toLocaleString(document.documentElement.lang || undefined, {
            dateStyle: "short",
            timeStyle: "short"
          })
        });
        const rule = getModerationRule(ban.moderationRule);
        reason.textContent = Tools.i18n.t(rule ? rule.titleKey : "ban_reason_unspecified");
        if (canUnban) {
          unban.textContent = Tools.i18n.t("unban");
          unban.setAttribute("aria-label", Tools.i18n.format("unban_user", { name: ban.name }));
          unban.addEventListener("click", () => {
            const currentTools = this.getTools();
            if (currentTools.access.canUnban !== true)
              return;
            currentTools.connection.socket?.emit(SocketEvents.UNBAN_USER, {
              banId: ban.id
            });
          });
        } else
          unban.remove();
        list.appendChild(row);
      }
    }
    setConnectedUsersPanelOpen(open) {
      const shouldOpen = open && (this.users.size > 0 || this.bans.length > 0);
      const panel = getConnectedUsersPanel();
      const toggle = getConnectedUsersToggle();
      this.panelOpen = shouldOpen;
      panel.classList.toggle("connected-users-panel-hidden", !shouldOpen);
      toggle.classList.toggle("board-presence-toggle-open", shouldOpen);
      toggle.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
      if (shouldOpen)
        this.renderConnectedUsers();
    }
    upsertConnectedUser(user) {
      const previous = this.users.get(user.socketId);
      const joinedAt = previous?.joinedAt || user.joinedAt || Date.now();
      this.users.set(user.socketId, Object.assign({}, previous || {}, user, {
        joinedAt,
        disconnectedAt: 0,
        friend: this.friendStore.has(user.userId)
      }));
      this.syncFriendStates();
      this.schedulePresenceRender();
    }
    toggleFriend(userId) {
      this.friendStore.toggle(userId);
      this.syncFriendStates();
    }
    syncFriendStates() {
      let changed = false;
      const currentUserId = this.users.get(this.getTools().connection.socket?.id || "")?.userId;
      this.users.forEach((user) => {
        const friend = user.userId !== currentUserId && this.friendStore.has(user.userId);
        if (user.friend === friend)
          return;
        user.friend = friend;
        changed = true;
      });
      if (changed) {
        const Tools = this.getTools();
        Tools.toolRegistry.notifyPresenceDisplayChange();
        this.schedulePresenceRender(false);
      }
    }
    removeConnectedUser(socketId) {
      const user = this.users.get(socketId);
      if (!user || user.disconnectedAt)
        return;
      clearConnectedUserTimers(user);
      user.disconnectedAt = Date.now();
      user.removeTimeoutId = window.setTimeout(() => {
        const current = this.users.get(socketId);
        if (current && current.disconnectedAt) {
          this.users.delete(socketId);
          this.schedulePresenceRender();
        }
      }, 3500);
      this.schedulePresenceRender();
    }
    updateConnectedUsersFromActivity(userId, message, socketId = message.socket) {
      if (!userId && !socketId)
        return;
      const focusPoint = getMessageFocusPoint(message);
      let changed = false;
      if (socketId) {
        const user = this.users.get(socketId);
        if (user)
          changed = applyConnectedUserActivity(user, message, focusPoint, this.scheduleActivityRender);
      } else {
        for (const user of this.users.values()) {
          if (user.userId !== userId)
            continue;
          changed = applyConnectedUserActivity(user, message, focusPoint, this.scheduleActivityRender) || changed;
        }
      }
      if (changed)
        this.scheduleActivityRender();
    }
    updateCurrentConnectedUserFromActivity(message) {
      const socketId = this.getTools().connection.socket?.id;
      if (socketId)
        this.updateConnectedUsersFromActivity(undefined, message, socketId);
    }
    initConnectedUsersUI() {
      const Tools = this.getTools();
      const toggle = document.getElementById("connectedUsersToggle");
      const panel = document.getElementById("connectedUsersPanel");
      if (!(toggle instanceof HTMLElement) || !(panel instanceof HTMLElement)) {
        return;
      }
      this.panelOpen = toggle.getAttribute("aria-expanded") === "true";
      syncConnectedUsersSummary(this);
      if (!this.friendStorageBound) {
        this.friendStorageBound = true;
        this.friendStore.subscribe(() => this.syncFriendStates());
      }
      if (toggle.dataset.connectedUsersUiBound !== "true") {
        toggle.dataset.connectedUsersUiBound = "true";
        const panelController = Tools.ui.createFloatingPanelController({
          panel,
          isOpen: () => this.panelOpen,
          open: () => this.setConnectedUsersPanelOpen(true),
          close: () => this.setConnectedUsersPanelOpen(false),
          closeOnBlurFrom: toggle,
          restoreFocusElement: toggle
        });
        toggle.addEventListener("click", () => {
          panelController.toggle();
        });
      }
      this.renderConnectedUsers();
    }
  }
  function isCurrentSocketUser(Tools, user) {
    return !!(Tools.connection.socket?.id && user.socketId === Tools.connection.socket.id);
  }
  function isCurrentIdentityUser(Tools, users, user) {
    const currentSocketId = Tools.connection.socket?.id;
    if (!currentSocketId)
      return false;
    const currentUser = users.get(currentSocketId);
    return !!currentUser && currentUser.userId === user.userId;
  }
  function compareConnectedUsersForDisplay(currentSocketId, left, right) {
    const leftIsSelf = !!currentSocketId && left.socketId === currentSocketId;
    const rightIsSelf = !!currentSocketId && right.socketId === currentSocketId;
    if (leftIsSelf !== rightIsSelf)
      return leftIsSelf ? -1 : 1;
    const leftIsFriend = left.friend === true;
    const rightIsFriend = right.friend === true;
    if (leftIsFriend !== rightIsFriend)
      return leftIsFriend ? -1 : 1;
    return left.name.localeCompare(right.name) || left.userId.localeCompare(right.userId);
  }
  function getConnectedUsersToggle() {
    return getRequiredElement("connectedUsersToggle");
  }
  function getConnectedUsersPanel() {
    return getRequiredElement("connectedUsersPanel");
  }
  function getConnectedUsersList() {
    return getRequiredElement("connectedUsersList");
  }
  function getVisibleConnectedUsers(users, currentSocketId) {
    const visible = new Map;
    for (const user of users.values()) {
      const identity = `${user.userId}\x00${user.name}`;
      const current = visible.get(identity);
      if (current && !preferVisibleSocket(user, current, currentSocketId))
        continue;
      visible.set(identity, user);
    }
    return visible;
  }
  function preferVisibleSocket(user, current, currentSocketId) {
    if (user.socketId === currentSocketId)
      return true;
    if (current.socketId === currentSocketId)
      return false;
    if (!!user.disconnectedAt !== !!current.disconnectedAt)
      return !user.disconnectedAt;
    return (user.disconnectedAt || user.lastActivityAt || user.joinedAt || 0) > (current.disconnectedAt || current.lastActivityAt || current.joinedAt || 0);
  }
  function syncConnectedUsersToggleLabel(Tools, userCount) {
    const toggle = getConnectedUsersToggle();
    const accessibleLabel = Tools.i18n.format("users_count", {
      count: String(userCount)
    });
    if (toggle.getAttribute("aria-label") === accessibleLabel)
      return;
    toggle.setAttribute("aria-label", accessibleLabel);
    toggle.title = accessibleLabel;
    const label = toggle.querySelector(".tool-name");
    if (!(label instanceof HTMLElement))
      return;
    if (userCount <= 1) {
      label.hidden = true;
      label.textContent = "";
      delete label.dataset.badgeSize;
      return;
    }
    const badgeText = userCount > 99 ? "99+" : String(userCount);
    label.hidden = false;
    label.textContent = badgeText;
    label.dataset.badgeSize = badgeText.length === 1 ? "single" : badgeText.length === 2 ? "double" : "capped";
  }
  function syncConnectedUsersSummary(presence, userCount = getVisibleConnectedUsers(presence.users).size, Tools = presence.getTools()) {
    const panel = getConnectedUsersPanel();
    const empty = userCount === 0 && presence.bans.length === 0;
    panel.dataset.empty = empty ? "true" : "false";
    if (empty && presence.panelOpen) {
      presence.setConnectedUsersPanelOpen(false);
    }
    syncConnectedUsersToggleLabel(Tools, userCount);
  }
  function getConnectedUserRingWidth(size) {
    const userSize = Number(size);
    if (!Number.isFinite(userSize) || userSize <= 0) {
      return CONNECTED_USER_RING_MIN_WIDTH;
    }
    const range = LIMITS.MAX_SIZE - LIMITS.MIN_SIZE || 1;
    const fraction = Math.max(0, Math.min(1, (userSize - LIMITS.MIN_SIZE) / range));
    return CONNECTED_USER_RING_MIN_WIDTH + fraction * (CONNECTED_USER_RING_MAX_WIDTH - CONNECTED_USER_RING_MIN_WIDTH);
  }
  function getConnectedUserToolLabel(Tools, user) {
    return Tools.i18n.t(user.lastTool || "hand");
  }
  function getModerationDurationOptions(Tools) {
    return MODERATION_DURATION_OPTIONS.map((option) => ({
      label: "labelKey" in option ? Tools.i18n.t(option.labelKey) : formatShortRelativeTime(Tools, getDurationPartState(option.count, option.unit)),
      durationMs: option.durationMs,
      variant: option.variant
    }));
  }
  function clearConnectedUserTimers(user) {
    if (user.pulseTimeoutId)
      clearTimeout(user.pulseTimeoutId);
    if (user.removeTimeoutId)
      clearTimeout(user.removeTimeoutId);
    user.pulseTimeoutId = null;
    user.removeTimeoutId = null;
  }
  function getDurationPartState(count, unit) {
    return {
      kind: "duration",
      count,
      unit,
      shortKey: `relative_${unit}s_short`
    };
  }
  function getDurationTimeState(durationMs) {
    const minutes = Math.floor(Math.max(0, durationMs) / DURATION_UNIT_MS.minute);
    if (minutes < 1)
      return { kind: "now" };
    if (minutes < 60)
      return getDurationPartState(minutes, "minute");
    const hours = Math.floor(minutes / 60);
    if (hours < 24)
      return getDurationPartState(hours, "hour");
    return getDurationPartState(Math.floor(hours / 24), "day");
  }
  function getRelativeTimeState(timestamp) {
    const elapsedMs = Math.max(0, Date.now() - (timestamp || Date.now()));
    return getDurationTimeState(elapsedMs);
  }
  function formatShortRelativeTime(Tools, relativeTime) {
    if (relativeTime.kind === "now")
      return Tools.i18n.t("connected_user_now");
    return Tools.i18n.format(relativeTime.shortKey, {
      count: `${relativeTime.count}`
    });
  }
  function formatLongRelativeTime(Tools, relativeTime) {
    try {
      return new Intl.RelativeTimeFormat(document.documentElement.lang || undefined, {
        numeric: "always",
        style: "long"
      }).format(-relativeTime.count, relativeTime.unit);
    } catch {
      return formatShortRelativeTime(Tools, relativeTime);
    }
  }
  function formatJoinedTimeTitle(Tools, relativeTime) {
    if (relativeTime.kind === "now")
      return Tools.i18n.t("connected_user_joined_now_title");
    return Tools.i18n.format("connected_user_joined_title", {
      relative_time: formatLongRelativeTime(Tools, relativeTime)
    });
  }
  function schedulePresenceStaleTick(presence) {
    if (presence.staleTickId || !presence.panelOpen || presence.users.size === 0)
      return;
    presence.staleTickId = window.setTimeout(() => {
      presence.staleTickId = null;
      presence.schedulePresenceRender(false);
    }, CONNECTED_USER_TIME_TICK_MS);
  }
  function getConnectedUserDisplayName(user) {
    const markers = [];
    if (user.friend === true)
      markers.push("❤️");
    if (user.canBan === true)
      markers.push("\uD83C\uDF38");
    return markers.length > 0 ? `${markers.join(" ")} ${user.name}` : user.name;
  }
  function hasConnectedUserFocus(user) {
    return Number.isFinite(user.position?.x) && Number.isFinite(user.position?.y);
  }
  function getBoundsCenter(bounds) {
    if (!bounds)
      return null;
    return {
      x: (bounds.minX + bounds.maxX) / 2,
      y: (bounds.minY + bounds.maxY) / 2
    };
  }
  function getMessageFocusPoint(message) {
    if ("_children" in message)
      return null;
    return getMessageActivityPoint(message) || getBoundsCenter(message_common_default.getEffectiveGeometryBounds(message));
  }
  function scheduleConnectedUserPulseEnd(user, scheduleActivityRender) {
    if (user.pulseTimeoutId)
      return;
    if (!user.pulseUntil) {
      user.pulseTimeoutId = null;
      return;
    }
    const checkPulseEnd = () => {
      const remainingMs = Math.max(0, (user.pulseUntil || 0) - Date.now());
      if (remainingMs > 0) {
        user.pulseTimeoutId = window.setTimeout(checkPulseEnd, remainingMs + 20);
        return;
      }
      if (user.pulseUntil) {
        user.pulseUntil = 0;
        user.pulseTimeoutId = null;
        scheduleActivityRender();
      }
    };
    user.pulseTimeoutId = window.setTimeout(checkPulseEnd, Math.max(0, user.pulseUntil - Date.now()) + 20);
  }
  function markConnectedUserActivity(user, scheduleActivityRender) {
    const now = Date.now();
    const wasActive = !!(user.pulseUntil && user.pulseUntil > now);
    user.lastActivityAt = now;
    user.pulseMs = 700;
    user.pulseUntil = now + user.pulseMs;
    scheduleConnectedUserPulseEnd(user, scheduleActivityRender);
    return !wasActive;
  }
  function markConnectedUserIdleActivity(user) {
    const now = Date.now();
    const wasInactive = now - (user.lastActivityAt || user.joinedAt || now) > CONNECTED_USER_STALE_MS;
    user.lastActivityAt = now;
    return wasInactive;
  }
  function getConnectedUserFocusHash(Tools, user) {
    if (!hasConnectedUserFocus(user))
      return "";
    const scale = Tools.viewportState.controller.getScale();
    const x = user.position.x;
    const y = user.position.y;
    return `#${Math.max(0, x - window.innerWidth / (2 * scale) | 0)},${Math.max(0, y - window.innerHeight / (2 * scale) | 0)},${scale.toFixed(VIEWPORT_HASH_SCALE_DECIMALS)}`;
  }
  function getReportActionLabel(Tools, name) {
    return Tools.i18n.format(Tools.access.canBan === true ? "ban_user" : "report_user", { name });
  }
  function hasCoarsePointer() {
    return typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
  }
  function revealTouchConnectedUserRow(row) {
    if (!hasCoarsePointer())
      return;
    const list = row.parentElement;
    if (!list)
      return;
    list.querySelectorAll(".connected-user-row-touch-revealed").forEach((revealedRow) => {
      if (revealedRow !== row) {
        revealedRow.classList.remove("connected-user-row-touch-revealed");
      }
    });
    row.classList.add("connected-user-row-touch-revealed");
  }
  function updateConnectedUserRow(Tools, view, user) {
    const {
      element: row,
      link,
      toolIcon,
      toolBadge,
      name,
      friend,
      meta,
      joinedTime,
      report
    } = view;
    row.dataset.socketId = user.socketId;
    row.dataset.userId = user.userId;
    row.classList.toggle("connected-user-row-self", isCurrentSocketUser(Tools, user));
    const now = Date.now();
    const inactive = now - (user.lastActivityAt || user.joinedAt || now) > CONNECTED_USER_STALE_MS;
    row.classList.toggle("connected-user-row-inactive", inactive && !user.disconnectedAt);
    row.classList.toggle("connected-user-row-disconnected", !!user.disconnectedAt);
    const focusHash = getConnectedUserFocusHash(Tools, user);
    row.classList.toggle("connected-user-row-jumpable", focusHash !== "");
    if (focusHash) {
      link.setAttribute("href", focusHash);
      link.removeAttribute("aria-disabled");
      link.tabIndex = 0;
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.tabIndex = -1;
    }
    updateToolIconBadge(toolIcon, user.lastTool || "hand", getConnectedUserToolLabel(Tools, user));
    const userColor = user.color || "#001f3f";
    toolBadge.style.borderColor = userColor;
    toolBadge.style.setProperty("--connected-user-pulse-color", userColor);
    toolBadge.style.borderWidth = `${getConnectedUserRingWidth(user.size)}px`;
    if (!user.disconnectedAt && user.pulseUntil && user.pulseUntil > now) {
      toolBadge.classList.add("active");
      toolBadge.style.setProperty("--pulse-ms", `${user.pulseMs || 700}ms`);
    } else {
      toolBadge.classList.remove("active");
      toolBadge.style.removeProperty("--pulse-ms");
    }
    const displayName = getConnectedUserDisplayName(user);
    if (name.textContent !== displayName)
      name.textContent = displayName;
    const currentIdentityUser = isCurrentIdentityUser(Tools, Tools.presence.users, user);
    const isFriend = user.friend === true;
    const managesUser = Tools.access.canGrantTemporaryModerator === true;
    const friendLabel = managesUser ? Tools.i18n.format("moderation_action_title", { name: user.name }) : Tools.i18n.format(isFriend ? "remove_friend" : "mark_friend", {
      name: user.name
    });
    friend.hidden = currentIdentityUser;
    friend.title = friendLabel;
    friend.setAttribute("aria-label", friendLabel);
    if (managesUser) {
      friend.setAttribute("aria-haspopup", "dialog");
      friend.removeAttribute("aria-pressed");
    } else {
      friend.removeAttribute("aria-haspopup");
      friend.setAttribute("aria-pressed", String(isFriend));
    }
    row.classList.toggle("connected-user-row-friend", isFriend);
    row.classList.toggle("connected-user-row-readonly", user.canEdit === false);
    if (user.disconnectedAt) {
      meta.textContent = Tools.i18n.t("connected_user_left");
    } else {
      const relativeTime = getRelativeTimeState(user.joinedAt);
      joinedTime.textContent = formatShortRelativeTime(Tools, relativeTime);
      joinedTime.title = formatJoinedTimeTitle(Tools, relativeTime);
      meta.textContent = inactive ? `${Tools.i18n.t("connected_user_idle")} · ` : "";
      meta.appendChild(joinedTime);
    }
    const reportLabel = user.reported ? Tools.i18n.t(user.reportBanned ? "ban_applied" : "report_sent") : getReportActionLabel(Tools, user.name);
    report.title = reportLabel;
    report.setAttribute("aria-label", reportLabel);
    report.hidden = user.reported ? false : Tools.access.canReport === false || currentIdentityUser || user.canBan === true || !!user.disconnectedAt;
    report.disabled = currentIdentityUser || !!user.reported || !!user.reportPending;
    report.classList.toggle("connected-user-report-latched", !!user.reported);
  }
  function showConnectedUserManagementDialog(Tools, presence, user) {
    const socket = Tools.connection.socket;
    if (!socket)
      return;
    const activeGrant = user.canBan === true && user.canGrantTemporaryModerator !== true;
    const actionChoices = [
      {
        label: Tools.i18n.format(user.friend ? "remove_friend" : "mark_friend", {
          name: user.name
        }),
        value: "friend"
      }
    ];
    const sections = [
      { id: "action", layout: "stacked", submit: true, choices: actionChoices }
    ];
    if (activeGrant) {
      actionChoices.push({
        label: Tools.i18n.format("revoke_temporary_moderator", {
          name: user.name
        }),
        value: 0
      });
    } else if (user.canBan !== true) {
      sections.push({
        id: "duration",
        label: Tools.i18n.t("make_temporary_moderator"),
        layout: "segmented",
        submit: true,
        choices: getModerationDurationOptions(Tools).slice(1).map((duration) => ({
          label: duration.label,
          value: duration.durationMs
        }))
      });
    }
    Tools.ui.showActionDialog({
      title: Tools.i18n.format("moderation_action_title", {
        name: user.name
      }),
      sections,
      cancelLabel: Tools.i18n.t("Cancel")
    }).then((selection) => {
      if (selection?.value === "friend") {
        presence.toggleFriend(user.userId);
        return;
      }
      if (selection === null)
        return;
      socket.emit(SocketEvents.SET_TEMPORARY_MODERATOR, {
        socketId: user.socketId,
        durationMs: Number(selection.value)
      });
    });
  }
  function createConnectedUserRow(getTools, presence) {
    const row = connectedUserRowTemplate();
    const { badge: toolBadge, icon: toolIcon } = createToolIconBadge("connected-user-toolBadge", "connected-user-toolIcon");
    row.querySelector(".connected-user-visual")?.appendChild(toolBadge);
    const view = {
      element: row,
      link: row.querySelector("a"),
      toolIcon,
      toolBadge,
      name: row.querySelector("bdi"),
      friend: row.querySelector(".connected-user-friend"),
      meta: row.querySelector(".connected-user-meta"),
      joinedTime: row.querySelector(".connected-user-time"),
      report: row.querySelector(".connected-user-report")
    };
    const { friend, link, report } = view;
    friend.addEventListener("click", (evt) => {
      evt.preventDefault();
      evt.stopPropagation();
      const Tools = getTools();
      if (!row.dataset.socketId)
        return;
      const connectedUser = presence.users.get(row.dataset.socketId);
      if (!connectedUser || isCurrentIdentityUser(Tools, presence.users, connectedUser)) {
        return;
      }
      if (Tools.access.canGrantTemporaryModerator === true) {
        showConnectedUserManagementDialog(Tools, presence, connectedUser);
        return;
      }
      presence.toggleFriend(connectedUser.userId);
    });
    link.addEventListener("click", () => revealTouchConnectedUserRow(row));
    report.addEventListener("click", (evt) => {
      evt.preventDefault();
      evt.stopPropagation();
      const Tools = getTools();
      const socket = Tools.connection.socket;
      if (!socket || !row.dataset.socketId)
        return;
      const connectedUser = presence.users.get(row.dataset.socketId);
      if (!connectedUser || Tools.access.canReport === false || connectedUser.canBan === true || isCurrentIdentityUser(Tools, presence.users, connectedUser) || connectedUser.reported === true || connectedUser.reportPending === true) {
        return;
      }
      const updateReportRow = () => {
        if (row.dataset.socketId === connectedUser.socketId)
          updateConnectedUserRow(getTools(), view, connectedUser);
      };
      const reportConnectedUser = (banDurationMs, moderationRule) => {
        if (connectedUser.reported === true)
          return;
        connectedUser.reported = true;
        connectedUser.reportPending = false;
        connectedUser.reportBanned = typeof banDurationMs === "number" && banDurationMs > 0;
        updateReportRow();
        const payload = banDurationMs !== undefined && moderationRule !== undefined ? { socketId: connectedUser.socketId, banDurationMs, moderationRule } : { socketId: connectedUser.socketId };
        socket.emit(SocketEvents.REPORT_USER, payload);
      };
      if (Tools.access.canBan === true) {
        connectedUser.reportPending = true;
        updateReportRow();
        Tools.ui.showActionDialog({
          title: Tools.i18n.format("moderation_action_title", {
            name: connectedUser.name
          }),
          message: Tools.i18n.t("moderation_action_message"),
          sections: [
            {
              id: "duration",
              label: Tools.i18n.t("moderation_action_duration"),
              layout: "segmented",
              initialValue: 0,
              choices: getModerationDurationOptions(Tools).map((duration) => ({
                label: duration.label,
                value: duration.durationMs,
                variant: duration.variant
              }))
            },
            {
              id: "rule",
              label: Tools.i18n.t("moderation_action_rule"),
              layout: "grid",
              submit: true,
              choices: MODERATION_RULES.map((rule) => ({
                label: Tools.i18n.t(rule.titleKey),
                value: rule.id,
                iconUrl: Tools.assets.resolveAssetPath(`rules/${rule.iconFile}`)
              }))
            }
          ],
          cancelLabel: Tools.i18n.t("Cancel"),
          link: {
            label: Tools.i18n.t("community_rules_link"),
            href: "../rules"
          }
        }).then((selection) => {
          if (selection !== null) {
            reportConnectedUser(Number(selection.selections.duration), String(selection.value));
            return;
          }
          connectedUser.reportPending = false;
          updateReportRow();
        });
        return;
      }
      reportConnectedUser(undefined, undefined);
    });
    return view;
  }
  function applyConnectedUserActivity(user, message, focusPoint, scheduleActivityRender) {
    let changed = false;
    const runtimeToolId = TOOL_ID_BY_CODE[message.tool];
    const isCursorMessage = runtimeToolId === "cursor";
    if (!isCursorMessage) {
      changed = markConnectedUserActivity(user, scheduleActivityRender) || changed;
    } else if (focusPoint) {
      changed = markConnectedUserIdleActivity(user) || changed;
    }
    if ("color" in message && user.color !== message.color) {
      user.color = message.color;
      changed = true;
    }
    if ("size" in message && user.size !== message.size) {
      user.size = message.size || user.size;
      changed = true;
    }
    const activityToolId = isCursorMessage && "activeTool" in message ? message.activeTool : runtimeToolId;
    if (activityToolId && activityToolId !== "cursor" && user.lastTool !== activityToolId) {
      user.lastTool = activityToolId;
      changed = true;
    }
    if (focusPoint) {
      if (user.position.x !== focusPoint.x || user.position.y !== focusPoint.y) {
        user.position = focusPoint;
        changed = true;
      }
    }
    return changed;
  }
  var connectedUserRowTemplate, activeBanRowTemplate, CONNECTED_USER_RING_MIN_WIDTH = 2, CONNECTED_USER_RING_MAX_WIDTH = 6, CONNECTED_USER_STALE_MS, CONNECTED_USER_TIME_TICK_MS, DURATION_UNIT_MS;
  var init_board_presence_module = __esm(() => {
    init_tool_order();
    init_board_page_state();
    init_board_viewport();
    init_message_common();
    init_message_limits();
    init_moderation_rules();
    init_socket_events();
    init_tool_icon_badge();
    connectedUserRowTemplate = createUiTemplate(`
  <li class="connected-user-row">
    <span class="connected-user-visual"></span>
    <div class="connected-user-main">
      <a class="connected-user-main-link">
        <div class="connected-user-name"><bdi class="connected-user-name-text" dir="auto"></bdi></div>
        <span class="connected-user-meta"><span class="connected-user-time"></span></span>
      </a>
    </div>
    <span class="connected-user-actions">
      <button type="button" class="connected-user-action connected-user-friend">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linejoin="round" aria-hidden="true">
          <path class="connected-user-heart" d="M12 20 4.8 13a4.6 4.6 0 0 1 6.5-6.5l.7.7.7-.7a4.6 4.6 0 1 1 6.5 6.5Z"/>
          <g class="connected-user-more" fill="currentColor" stroke="none">
            <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
          </g>
        </svg>
      </button>
      <button type="button" class="connected-user-action connected-user-report">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path class="connected-user-report-flag" d="M5 21V4h7l1.5 2H20v10h-7l-1.5-2H5"/>
          <path class="connected-user-report-check" d="m5 12 4 4 10-9"/>
        </svg>
      </button>
    </span>
  </li>
`);
    activeBanRowTemplate = createUiTemplate(`
  <li class="active-ban-row">
    <div>
      <bdi class="active-ban-name" dir="auto"></bdi>
      <time class="active-ban-meta"></time>
      <span class="active-ban-meta"></span>
    </div>
    <button type="button" class="active-ban-unban"></button>
  </li>
`);
    CONNECTED_USER_STALE_MS = 5 * 60 * 1000;
    CONNECTED_USER_TIME_TICK_MS = 30 * 1000;
    DURATION_UNIT_MS = {
      minute: 60 * 1000,
      hour: 60 * 60 * 1000,
      day: 24 * 60 * 60 * 1000
    };
  });

  // client-data/js/board_notices.js
  function welcomeAcknowledged() {
    return document.cookie.split(";").some((cookie) => cookie.trim() === `${WELCOME_COOKIE}=dismissed`);
  }
  function acknowledgeWelcome() {
    document.cookie = `${WELCOME_COOKIE}=dismissed; Max-Age=2592000; Path=/; SameSite=Lax; Secure`;
  }
  function createBoardNotices({ boardName, i18n, show }) {
    const welcome = {
      title: i18n.t("anonymous_welcome_title"),
      paragraphs: [
        i18n.t("anonymous_welcome_rules"),
        i18n.t("anonymous_welcome_safety")
      ],
      onDismiss: acknowledgeWelcome
    };
    const unmoderated = {
      title: i18n.t("moderation_unavailable_title"),
      paragraphs: [i18n.t("moderation_unavailable_message")],
      primaryAction: {
        label: i18n.t("create_private_board"),
        href: "../random"
      }
    };
    return (state) => {
      if (state.moderationUnavailable) {
        show(state.canBan ? null : unmoderated);
        return;
      }
      show(boardName === "anonymous" && !welcomeAcknowledged() ? welcome : null);
    };
  }
  var WELCOME_COOKIE = "wbo_anonymous_welcome_v1";

  // client-data/js/board_tool_input.js
  function blurActiveElement() {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }
  function toolCanReceiveBrowserOwnedTouch(tool) {
    return tool.alwaysOn === true || tool.getTouchPolicy?.() === "native-pan";
  }
  function browserAlreadyOwnsTouchSequence(event) {
    return (event.type === "touchstart" || event.type === "touchmove") && event.cancelable === false;
  }
  function bindToolKeyboardControls(Tools) {
    function handleShift(active, evt) {
      if (evt.keyCode === 16 && Tools?.toolRegistry.current && Tools.toolRegistry.current.secondary && Tools.toolRegistry.current.secondary.active !== active) {
        Tools.toolRegistry.change(Tools.toolRegistry.current.name);
      }
    }
    window.addEventListener("keydown", handleShift.bind(null, true));
    window.addEventListener("keyup", handleShift.bind(null, false));
  }
  function compileToolListeners(Tools, tool) {
    function compilePointerListener(listener, isTouchEvent) {
      const isPress = listener === tool.listeners.press;
      const startsEditingGesture = isPress && !!tool.requiredCapability && !!tool.listeners.release;
      return function handlePointer(evt) {
        if (tool === Tools.toolRegistry.current && (Tools.toolRegistry.shouldDisableTool(tool.name) || isPress && (!Tools.toolRegistry.canInteractWithTool(tool.name) || Tools.turnstile.requestSelectedToolValidation()))) {
          return true;
        }
        if (isTouchEvent) {
          const touchEvent = evt;
          if (touchEvent.changedTouches.length !== 1 || touchEvent.touches.length > 1) {
            if (!toolCanReceiveBrowserOwnedTouch(tool) && !touchDispatchState.multiTouchOwnsActiveTouchSequence) {
              cancelToolTouchGesture(touchEvent);
              touchDispatchState.multiTouchOwnsActiveTouchSequence = true;
            }
            resetTouchDispatchStateIfDone(touchEvent);
            return true;
          }
          if ((touchEvent.type === "touchstart" || touchEvent.type === "touchmove") && touchEvent.touches.length !== 1) {
            return true;
          }
          if ((touchEvent.type === "touchend" || touchEvent.type === "touchcancel") && touchEvent.touches.length !== 0) {
            return true;
          }
          if (browserAlreadyOwnsTouchSequence(touchEvent) && !toolCanReceiveBrowserOwnedTouch(tool)) {
            if (!touchDispatchState.browserOwnsActiveTouchSequence) {
              cancelToolTouchGesture(touchEvent);
            }
            touchDispatchState.browserOwnsActiveTouchSequence = true;
          }
          if (touchDispatchState.browserOwnsActiveTouchSequence || touchDispatchState.multiTouchOwnsActiveTouchSequence) {
            resetTouchDispatchStateIfDone(touchEvent);
            return true;
          }
          const touch = touchEvent.changedTouches[0];
          if (!touch)
            return true;
          if (startsEditingGesture)
            Tools.turnstile.startToolGesture();
          return listener(Tools.coordinates.pageCoordinateToBoard(touch.pageX), Tools.coordinates.pageCoordinateToBoard(touch.pageY), touchEvent, true);
        }
        const mouseEvent = evt;
        if (startsEditingGesture)
          Tools.turnstile.startToolGesture();
        return listener(Tools.coordinates.pageCoordinateToBoard(mouseEvent.pageX), Tools.coordinates.pageCoordinateToBoard(mouseEvent.pageY), mouseEvent, false);
      };
    }
    function wrapUnsetHover(listener) {
      return function unsetHover(evt) {
        blurActiveElement();
        return listener(evt);
      };
    }
    function finishEditingGestureAfter(listener) {
      if (!tool.requiredCapability)
        return listener;
      return (evt) => {
        try {
          return listener(evt);
        } finally {
          Tools.turnstile.finishToolGesture();
        }
      };
    }
    const compiled = {};
    const touchDispatchState = {
      browserOwnsActiveTouchSequence: false,
      multiTouchOwnsActiveTouchSequence: false
    };
    function cancelToolTouchGesture(touchEvent) {
      tool.cancelTouchGesture?.(touchEvent);
      if (tool.requiredCapability)
        Tools.turnstile.finishToolGesture();
    }
    function resetTouchDispatchStateIfDone(touchEvent) {
      if ((touchEvent.type === "touchend" || touchEvent.type === "touchcancel") && touchEvent.touches.length === 0) {
        touchDispatchState.browserOwnsActiveTouchSequence = false;
        touchDispatchState.multiTouchOwnsActiveTouchSequence = false;
      }
    }
    if (tool.listeners.press) {
      compiled.mousedown = wrapUnsetHover(compilePointerListener(tool.listeners.press, false));
      compiled.touchstart = wrapUnsetHover(compilePointerListener(tool.listeners.press, true));
    }
    if (tool.listeners.move) {
      compiled.mousemove = compilePointerListener(tool.listeners.move, false);
      compiled.touchmove = compilePointerListener(tool.listeners.move, true);
    }
    if (tool.listeners.release) {
      compiled.mouseup = finishEditingGestureAfter(compilePointerListener(tool.listeners.release, false));
      compiled.mouseleave = compiled.mouseup;
      const touchRelease = finishEditingGestureAfter(compilePointerListener(tool.listeners.release, true));
      compiled.touchleave = touchRelease;
      compiled.touchend = touchRelease;
      compiled.touchcancel = touchRelease;
    }
    return compiled;
  }

  // client-data/js/board_tool_buttons.js
  function getRequiredToolButtonParts(toolName) {
    const button = getRequiredElement(`toolID-${toolName}`);
    const primaryIcon = button.querySelector(".tool-icon");
    const label = button.querySelector(".tool-name");
    if (!primaryIcon || !label) {
      throw new Error(`Missing required tool button structure for ${toolName}`);
    }
    return {
      button,
      primaryIcon,
      secondaryIcon: button.querySelector(".secondaryIcon"),
      label
    };
  }
  function bindToolButton(Tools, button, toolName) {
    if (button.dataset.toolBound === "true")
      return;
    button.dataset.toolId = toolName;
    button.dataset.toolBound = "true";
    button.setAttribute("aria-label", toolName);
    button.addEventListener("click", () => {
      Tools.toolRegistry.activateTool(toolName);
    });
    const shortcut = TOOL_BY_ID[toolName]?.shortcut;
    if (shortcut) {
      addToolShortcut(shortcut, () => {
        if (!Tools.toolRegistry.shouldDisplayTool(toolName))
          return;
        Tools.toolRegistry.activateTool(toolName);
        blurActiveElement();
      });
    }
  }
  function getToolButton(toolName) {
    const button = document.getElementById(`toolID-${toolName}`);
    return button instanceof HTMLElement ? button : null;
  }
  function renderToolButtonLabel(label, translatedName, shortcut) {
    label.textContent = translatedName;
    if (shortcut) {
      const shortcutSpan = document.createElement("span");
      shortcutSpan.className = "tool-shortcut";
      shortcutSpan.textContent = shortcut.toUpperCase();
      label.appendChild(shortcutSpan);
    }
  }
  function syncMountedToolButton(Tools, tool) {
    const button = getToolButton(tool.name);
    if (!button)
      return;
    const parts = getRequiredToolButtonParts(tool.name);
    const mode = tool.secondary?.active ? tool.secondary : tool;
    renderToolButtonLabel(parts.label, Tools.i18n.t(mode.name), tool.shortcut);
    button.setAttribute("aria-label", Tools.i18n.t(tool.name));
    setUiIconUrl(parts.primaryIcon, Tools.assets.resolveAssetPath(mode.icon));
    button.classList.toggle("oneTouch", tool.oneTouch === true);
    button.classList.toggle("hasSecondary", !!tool.secondary);
    parts.primaryIcon.classList.toggle("primaryIcon", !!tool.secondary);
    button.removeAttribute("title");
    const alternate = tool.secondary?.active ? tool : tool.secondary;
    if (parts.secondaryIcon && alternate) {
      setUiIconUrl(parts.secondaryIcon, Tools.assets.resolveAssetPath(alternate.icon));
    }
  }
  function bindRenderedToolButtons(Tools) {
    document.querySelectorAll("#tools > .tool[data-tool-id]").forEach((element) => {
      if (!(element instanceof HTMLElement))
        return;
      const toolName = element.dataset.toolId;
      if (!toolName)
        return;
      bindToolButton(Tools, element, toolName);
    });
  }
  function getRenderedToolNames() {
    return Array.from(document.querySelectorAll("#tools > .tool[data-tool-id]")).map((element) => element.getAttribute("data-tool-id") || "").filter(Boolean);
  }
  function addToolShortcut(key, callback) {
    window.addEventListener("keydown", (e) => {
      if (e.key === key && !isTextEntryTarget(e.target)) {
        callback();
      }
    });
  }
  function changeActiveToolButton(oldToolName, newToolName) {
    const oldTool = document.getElementById(`toolID-${oldToolName}`);
    const newTool = document.getElementById(`toolID-${newToolName}`);
    if (oldTool) {
      oldTool.classList.remove("curTool");
      oldTool.removeAttribute("aria-current");
    }
    if (newTool) {
      newTool.classList.add("curTool");
      newTool.setAttribute("aria-current", "true");
    }
  }
  function updateCurrentToolChrome(Tools, toolName, newTool, logger) {
    const dom = Tools.dom;
    if (dom.status !== "attached")
      return;
    const curToolName = Tools.toolRegistry.current ? Tools.toolRegistry.current.name : "";
    try {
      changeActiveToolButton(curToolName, toolName);
    } catch (e) {
      logger("error", "tool.chrome_update_failed", {
        toolName,
        error: e instanceof Error ? e.message : String(e)
      });
    }
    const cursor = Tools.toolRegistry.canInteractWithTool(toolName) ? newTool.mouseCursor || "auto" : "not-allowed";
    dom.svg.style.cursor = cursor;
    dom.board.style.cursor = cursor;
    dom.board.title = Tools.i18n.t(newTool.helpText || "");
    Tools.status.syncWriteStatusIndicator();
  }
  function syncActiveToolState(Tools) {
    const currentTool = Tools.toolRegistry.current;
    if (!currentTool) {
      delete document.documentElement.dataset.activeTool;
      delete document.documentElement.dataset.activeToolMode;
      document.documentElement.dataset.activeToolSecondary = "false";
      return;
    }
    document.documentElement.dataset.activeTool = currentTool.name;
    document.documentElement.dataset.activeToolMode = currentTool.secondary && currentTool.secondary.active ? currentTool.secondary.name : currentTool.name;
    document.documentElement.dataset.activeToolSecondary = currentTool.secondary && currentTool.secondary.active ? "true" : "false";
  }
  var init_board_tool_buttons = __esm(() => {
    init_manifest();
    init_board_page_state();
  });

  // client-data/js/board_shell_module.js
  function styleSizeToPreviewRadius(size) {
    const range = LIMITS.MAX_SIZE - LIMITS.MIN_SIZE || 1;
    const fraction = (size - LIMITS.MIN_SIZE) / range;
    return STYLE_PREVIEW_MIN_RADIUS + Math.max(0, Math.min(1, fraction)) * (STYLE_PREVIEW_MAX_RADIUS - STYLE_PREVIEW_MIN_RADIUS);
  }
  function getRequiredInput(elementId) {
    return getRequiredElement(elementId);
  }

  class BoardShellModule {
    constructor(getTools, logBoardEvent) {
      this.getTools = getTools;
      this.logBoardEvent = logBoardEvent;
      this.syncBoardNotice = () => {};
    }
    initializePageChrome() {
      document.documentElement.dataset.activeToolSecondary = "false";
      this.bindBoardNotice();
      this.trackRecentBoardsOnPageShow();
      this.bindRenderedTools();
      this.applyInitialBoardState();
      this.bindPresencePanel();
      this.bindPreferenceControls();
      this.bindPageLifecycleEvents();
      this.bindMenuDrag();
    }
    trackRecentBoardsOnPageShow() {
      window.addEventListener("pageshow", () => {
        this.saveBoardNameToLocalStorage();
      });
    }
    bindBoardNotice() {
      const Tools = this.getTools();
      const dismissButton = getRequiredElement("boardNoticeDismiss");
      dismissButton.textContent = Tools.i18n.t("anonymous_welcome_dismiss");
      getRequiredElement("boardNoticeRules").textContent = Tools.i18n.t("anonymous_welcome_read_rules");
      const panel = Tools.ui.createNoticePanel({
        panel: getRequiredElement("boardNotice"),
        title: getRequiredElement("boardNoticeTitle"),
        body: getRequiredElement("boardNoticeBody"),
        primaryAction: getRequiredElement("boardNoticePrimaryAction"),
        dismissButton,
        restoreFocusElement: getRequiredElement("connectedUsersToggle")
      });
      this.syncBoardNotice = createBoardNotices({
        boardName: Tools.identity.boardName,
        i18n: Tools.i18n,
        show: panel.show
      });
    }
    saveBoardNameToLocalStorage() {
      const Tools = this.getTools();
      const boardName = Tools.identity.boardName;
      const key = "recent-boards";
      let recentBoards;
      try {
        const storedBoards = localStorage.getItem(key);
        recentBoards = storedBoards ? JSON.parse(storedBoards) : [];
      } catch (e) {
        recentBoards = [];
        this.logBoardEvent("warn", "boot.recent_boards_load_failed", {
          error: e instanceof Error ? e.message : String(e)
        });
      }
      recentBoards = updateRecentBoards(recentBoards, boardName);
      localStorage.setItem(key, JSON.stringify(recentBoards));
    }
    bindRenderedTools() {
      this.getTools().toolRegistry.bindRenderedToolButtons();
    }
    applyInitialBoardState() {
      this.getTools().access.applyBoardState(normalizeBoardState(parseEmbeddedJson("board-state", DEFAULT_BOARD_STATE)));
    }
    bindPresencePanel() {
      const Tools = this.getTools();
      const rulesLink = getRequiredElement("rulesSafetyLink");
      const rulesLabel = Tools.i18n.t("rules_safety_link");
      rulesLink.setAttribute("aria-label", rulesLabel);
      rulesLink.title = rulesLabel;
      Tools.presence.initConnectedUsersUI();
    }
    bindPreferenceControls() {
      const Tools = this.getTools();
      const colorChooser = getRequiredInput("chooseColor");
      const sizeChooser = getRequiredInput("chooseSize");
      const opacityChooser = getRequiredInput("chooseOpacity");
      const styleToolMenu = getRequiredElement("styleToolMenu");
      const styleToolElement = getRequiredElement("styleTool");
      const styleSummary = getRequiredElement("styleSummary");
      const stylePanel = getRequiredElement("stylePanel");
      const stylePreviewDot = getRequiredElement("stylePreviewDot");
      const stylePreviewDotOutline = getRequiredElement("stylePreviewDotOutline");
      if (!(styleToolElement instanceof HTMLDetailsElement)) {
        throw new Error("Missing style details disclosure");
      }
      const styleTool = styleToolElement;
      const positionStylePanel = () => {
        Tools.ui.positionAnchoredPanel({
          anchor: styleSummary,
          panel: stylePanel,
          gap: STYLE_PANEL_GAP_PX,
          margin: 8,
          fallbackWidth: 200
        });
      };
      const stylePanelController = Tools.ui.createFloatingPanelController({
        panel: stylePanel,
        isOpen: () => styleTool.open || styleToolMenu.classList.contains("style-tool-hover-open"),
        open: () => {
          if (!styleTool.open) {
            styleToolMenu.classList.add("style-tool-hover-open");
          }
        },
        close: () => {
          styleToolMenu.classList.remove("style-tool-hover-open");
        },
        position: positionStylePanel,
        hoverElements: [styleToolMenu, stylePanel],
        closeDelayMs: STYLE_PANEL_CLOSE_MS,
        closeOnEscape: false
      });
      styleTool.addEventListener("toggle", () => {
        stylePanelController.cancelClose();
        styleToolMenu.classList.remove("style-tool-hover-open");
        if (styleTool.open)
          stylePanelController.syncPosition();
      });
      Tools.preferences.colorChooser = colorChooser;
      colorChooser.value = Tools.preferences.currentColor;
      colorChooser.onchange = colorChooser.oninput = () => {
        Tools.preferences.setColor(colorChooser.value);
      };
      sizeChooser.value = String(Tools.preferences.currentSize);
      sizeChooser.onchange = sizeChooser.oninput = () => {
        Tools.preferences.setSize(parseInt(sizeChooser.value, 10));
      };
      opacityChooser.value = String(Tools.preferences.currentOpacity);
      opacityChooser.onchange = opacityChooser.oninput = () => {
        Tools.preferences.setOpacity(clampOpacity(opacityChooser.value));
      };
      const syncStyleAriaLabel = () => {
        styleSummary.setAttribute("aria-label", `${Tools.i18n.t("color")} ${Tools.preferences.currentColor}, ` + `${Tools.i18n.t("size")} ${Tools.preferences.currentSize}, ` + `${Tools.i18n.t("opacity")} ${Tools.preferences.currentOpacity}`);
      };
      const updatePreview = () => {
        const r = styleSizeToPreviewRadius(Tools.preferences.currentSize);
        stylePreviewDot.setAttribute("fill", Tools.preferences.currentColor);
        stylePreviewDot.setAttribute("fill-opacity", String(Tools.preferences.currentOpacity));
        stylePreviewDot.setAttribute("r", String(r));
        stylePreviewDotOutline.setAttribute("r", String(r + 1.35));
        this.syncSelectedColorPreset();
        syncStyleAriaLabel();
      };
      Tools.preferences.colorChangeHandlers.push(updatePreview);
      Tools.preferences.sizeChangeHandlers.push(updatePreview);
      Tools.preferences.opacityChangeHandlers.push(updatePreview);
      if (!Tools.preferences.colorButtonsInitialized) {
        Tools.preferences.colorButtonsInitialized = true;
        this.addColorButtons();
        this.bindStyleKeyboardShortcuts();
      }
      Tools.preferences.setColor(Tools.preferences.currentColor);
      Tools.preferences.setSize(Tools.preferences.currentSize);
      Tools.preferences.setOpacity(Tools.preferences.currentOpacity);
    }
    bindStyleKeyboardShortcuts() {
      const Tools = this.getTools();
      const sizeChooser = getRequiredInput("chooseSize");
      const opacityChooser = getRequiredInput("chooseOpacity");
      const sizeMin = Number(sizeChooser.min) || LIMITS.MIN_SIZE;
      const sizeMax = Number(sizeChooser.max) || LIMITS.MAX_SIZE;
      const opacityMin = Number(opacityChooser.min) || LIMITS.MIN_OPACITY;
      const opacityMax = Number(opacityChooser.max) || LIMITS.MAX_OPACITY;
      const adjustSize = (delta) => {
        const next = Math.min(sizeMax, Math.max(sizeMin, Tools.preferences.getSize() + delta));
        Tools.preferences.setSize(next);
      };
      const adjustOpacity = (delta) => {
        const next = Math.min(opacityMax, Math.max(opacityMin, Tools.preferences.getOpacity() + delta));
        Tools.preferences.setOpacity(next);
      };
      window.addEventListener("keydown", (event) => {
        if (event.ctrlKey || event.metaKey || event.altKey)
          return;
        if (isTextEntryTarget(event.target))
          return;
        const fineSize = event.shiftKey ? SIZE_KEY_STEP_FINE : SIZE_KEY_STEP_COARSE;
        const fineOpacity = event.shiftKey ? OPACITY_KEY_STEP_FINE : OPACITY_KEY_STEP_COARSE;
        switch (event.key) {
          case "[":
            adjustSize(-fineSize);
            break;
          case "]":
            adjustSize(fineSize);
            break;
          case ",":
          case "<":
            adjustOpacity(-fineOpacity);
            break;
          case ".":
          case ">":
            adjustOpacity(fineOpacity);
            break;
          default:
            return;
        }
        event.preventDefault();
      });
    }
    syncSelectedColorPreset() {
      const Tools = this.getTools();
      const container = document.getElementById("colorPresetSel");
      if (!container)
        return;
      const current = Tools.preferences.currentColor.toLowerCase();
      container.querySelectorAll(".colorPresetButton[data-color]").forEach((element) => {
        if (!(element instanceof HTMLElement))
          return;
        const swatch = (element.dataset.color || "").toLowerCase();
        element.setAttribute("aria-pressed", swatch === current ? "true" : "false");
      });
    }
    addColorButtons() {
      const Tools = this.getTools();
      const colorPresetContainer = getRequiredElement("colorPresetSel");
      const colorPresetTemplateElement = colorPresetContainer.querySelector(".colorPresetButton");
      if (!(colorPresetTemplateElement instanceof HTMLElement)) {
        throw new Error("Missing required color preset template");
      }
      const colorPresetTemplate = colorPresetTemplateElement;
      colorPresetTemplate.remove();
      Tools.preferences.colorPresets.forEach((button) => {
        this.addColorButton(colorPresetContainer, colorPresetTemplate, button);
      });
      this.addCustomColorButton(colorPresetContainer, colorPresetTemplate);
    }
    addColorButton(colorPresetContainer, colorPresetTemplate, button) {
      const Tools = this.getTools();
      const setColor = () => Tools.preferences.setColor(button.color);
      if (button.key)
        addToolShortcut(button.key, setColor);
      const elem = colorPresetTemplate.cloneNode(true);
      if (!(elem instanceof HTMLElement)) {
        throw new Error("Color preset template clone must be an element");
      }
      elem.addEventListener("click", setColor);
      elem.id = `color_${button.color.replace(/^#/, "")}`;
      elem.style.backgroundColor = button.color;
      elem.dataset.color = button.color;
      elem.setAttribute("aria-pressed", "false");
      const colorLabel = `${Tools.i18n.t("color")} ${button.color}`;
      elem.title = button.key ? `${colorLabel} — ${Tools.i18n.t("keyboard shortcut")}: ${button.key}` : colorLabel;
      elem.setAttribute("aria-label", colorLabel);
      colorPresetContainer.appendChild(elem);
      return elem;
    }
    addCustomColorButton(colorPresetContainer, colorPresetTemplate) {
      const Tools = this.getTools();
      const elem = colorPresetTemplate.cloneNode(true);
      if (!(elem instanceof HTMLElement)) {
        throw new Error("Color preset template clone must be an element");
      }
      elem.classList.add("colorPresetCustom");
      elem.id = "colorPresetCustom";
      const label = Tools.i18n.t("color");
      elem.title = label;
      elem.setAttribute("aria-label", label);
      elem.addEventListener("click", () => {
        const colorChooser = document.getElementById("chooseColor");
        if (colorChooser instanceof HTMLInputElement) {
          colorChooser.click();
        }
      });
      colorPresetContainer.appendChild(elem);
      return elem;
    }
    bindPageLifecycleEvents() {
      window.addEventListener("focus", () => {
        const Tools = this.getTools();
        if (Tools.messages.unreadCount !== null)
          Tools.messages.unreadCount = 0;
        updateDocumentTitle(Tools.messages, Tools.identity);
        if (Tools.writes.bufferedWrites.length > 0) {
          Tools.writes.pumpBufferedWrites();
        }
      });
      document.addEventListener("visibilitychange", () => {
        const Tools = this.getTools();
        Tools.connection.handleVisibilityChange();
        if (!document.hidden && Tools.writes.bufferedWrites.length > 0) {
          Tools.writes.pumpBufferedWrites();
        }
      });
    }
    bindMenuDrag() {
      let pos = { top: 0, scroll: 0 };
      const menu = getRequiredElement("menu");
      function menu_mousedown(evt) {
        pos = {
          top: menu.scrollTop,
          scroll: evt.clientY
        };
        menu.addEventListener("mousemove", menu_mousemove);
        document.addEventListener("mouseup", menu_mouseup);
      }
      function menu_mousemove(evt) {
        const dy = evt.clientY - pos.scroll;
        menu.scrollTop = pos.top - dy;
      }
      function menu_mouseup() {
        menu.removeEventListener("mousemove", menu_mousemove);
        document.removeEventListener("mouseup", menu_mouseup);
      }
      menu.addEventListener("mousedown", menu_mousedown);
    }
  }
  var STYLE_PREVIEW_MIN_RADIUS = 4, STYLE_PREVIEW_MAX_RADIUS = 15, SIZE_KEY_STEP_COARSE = 50, SIZE_KEY_STEP_FINE = 10, OPACITY_KEY_STEP_COARSE = 0.1, OPACITY_KEY_STEP_FINE = 0.05, STYLE_PANEL_GAP_PX = 8, STYLE_PANEL_CLOSE_MS = 320;
  var init_board_shell_module = __esm(() => {
    init_board_message_module();
    init_board_page_state();
    init_board_tool_buttons();
    init_message_limits();
  });

  // client-data/js/board_status_module.js
  function getBoardStatusElements() {
    return {
      indicator: document.getElementById("boardStatusIndicator"),
      title: document.getElementById("boardStatusTitle"),
      notice: document.getElementById("boardStatusNotice")
    };
  }

  class StatusModule {
    constructor(getTools, logBoardEvent) {
      this.getTools = getTools;
      this.logBoardEvent = logBoardEvent;
      this.rateLimitNoticeTimer = null;
      this.boardStatusTimer = null;
      this.explicitBoardStatus = null;
      this.initialLoading = true;
      this.boardWritable = false;
    }
    clearRateLimitNoticeTimer() {
      if (this.rateLimitNoticeTimer) {
        clearTimeout(this.rateLimitNoticeTimer);
        this.rateLimitNoticeTimer = null;
      }
    }
    clearBoardStatusTimer() {
      if (this.boardStatusTimer) {
        clearTimeout(this.boardStatusTimer);
        this.boardStatusTimer = null;
      }
    }
    showRateLimitNotice(message, retryAfterMs) {
      const Tools = this.getTools();
      this.clearRateLimitNoticeTimer();
      this.showBoardStatus({
        hidden: false,
        state: "paused",
        title: Tools.i18n.t("slow_down_briefly"),
        detail: message
      });
      if (retryAfterMs > 0) {
        this.rateLimitNoticeTimer = window.setTimeout(function hideRateLimitNotice() {
          Tools.status.hideRateLimitNotice();
        }, retryAfterMs);
      }
    }
    hideRateLimitNotice() {
      this.clearRateLimitNoticeTimer();
      this.clearBoardStatus();
    }
    showUnknownMutationError(reason) {
      const Tools = this.getTools();
      if (reason.length > 0) {
        this.logBoardEvent("warn", "mutation_rejected_unknown", {
          reason
        });
      }
      this.showBoardStatus({
        hidden: false,
        state: "paused",
        title: Tools.i18n.t("unknown_error_reload_page"),
        detail: ""
      });
    }
    showUserReportNotice(payload) {
      const Tools = this.getTools();
      const reporterName = typeof payload?.reporterName === "string" ? payload.reporterName : "";
      const reportedName = typeof payload?.reportedName === "string" ? payload.reportedName : "";
      if (!reporterName && payload?.automatic !== true || !reportedName)
        return;
      this.showBoardStatus({
        hidden: false,
        state: "paused",
        title: Tools.i18n.format(payload.automatic === true ? "personal_information_auto_report" : "user_report_notice", {
          reporter: reporterName,
          reported: reportedName
        }),
        detail: ""
      }, 8000);
    }
    showBoardStatus(view, durationMs) {
      const Tools = this.getTools();
      this.clearBoardStatusTimer();
      this.explicitBoardStatus = view;
      this.syncWriteStatusIndicator();
      if (durationMs && durationMs > 0) {
        this.boardStatusTimer = window.setTimeout(() => {
          Tools.status.clearBoardStatus();
        }, durationMs);
      }
    }
    clearBoardStatus() {
      this.clearBoardStatusTimer();
      this.explicitBoardStatus = null;
      this.syncWriteStatusIndicator();
    }
    clearInitialLoading() {
      if (!this.initialLoading)
        return;
      this.initialLoading = false;
      this.syncWriteStatusIndicator();
    }
    getBoardStatusView() {
      const Tools = this.getTools();
      if (this.explicitBoardStatus) {
        return this.explicitBoardStatus;
      }
      if (this.initialLoading || Tools.connection.state !== "connected" || Tools.replay.awaitingSnapshot) {
        return {
          hidden: false,
          state: "reconnecting",
          title: Tools.i18n.t("loading"),
          detail: ""
        };
      }
      if (Tools.writes.localRateLimitedUntil > Date.now()) {
        return {
          hidden: false,
          state: "paused",
          title: Tools.i18n.t("slow_down_briefly"),
          detail: ""
        };
      }
      if (Tools.writes.bufferedWrites.some((w) => w.state === "queued")) {
        return {
          hidden: false,
          state: "buffering",
          title: Tools.i18n.t("loading"),
          detail: ""
        };
      }
      if (Tools.access.boardState.moderationUnavailable) {
        return {
          hidden: false,
          state: "paused",
          title: Tools.i18n.t("moderation_unavailable_title"),
          detail: ""
        };
      }
      const current = Tools.toolRegistry.current;
      if (current && Tools.toolRegistry.shouldDisableTool(current.name)) {
        return {
          hidden: false,
          state: "paused",
          title: Tools.i18n.t("please_zoom_in_to_draw"),
          detail: ""
        };
      }
      return {
        hidden: true,
        state: "hidden",
        title: "",
        detail: ""
      };
    }
    syncWriteStatusIndicator() {
      const Tools = this.getTools();
      const writable = Tools.writes.canBufferWrites();
      if (writable !== this.boardWritable) {
        this.boardWritable = writable;
        Tools.toolRegistry.syncDrawToolAvailability(true);
      }
      if (writable && Tools.writes.writeReadyWaiters.length > 0) {
        const waiters = Tools.writes.writeReadyWaiters.splice(0);
        waiters.forEach((resolve) => resolve());
      }
      const { indicator, title, notice } = getBoardStatusElements();
      if (!indicator || !title || !notice)
        return;
      const view = this.getBoardStatusView();
      indicator.classList.remove("board-status-buffering", "board-status-paused", "board-status-reconnecting");
      indicator.dataset.state = view.state;
      if (view.hidden) {
        indicator.hidden = true;
        return;
      }
      indicator.hidden = false;
      title.textContent = view.title;
      notice.textContent = view.detail;
      notice.classList.toggle("board-status-detail-hidden", !view.detail);
      indicator.classList.add(`board-status-${view.state}`);
    }
  }

  // client-data/js/drawing_performance.js
  function pointerDown(event) {
    pointerType = event.pointerType;
    pointerId = event.pointerId;
    pointerTime = event.timeStamp;
  }
  function hidden() {
    if (document.visibilityState === "hidden") {
      for (const stroke of strokes)
        stroke.finish("hidden", true);
    }
  }
  function observeInput() {
    document.addEventListener("pointerdown", pointerDown, {
      passive: true,
      capture: true
    });
    document.addEventListener("visibilitychange", hidden);
  }
  function beginDrawingPerformance(toolId, event, x, y, sample, pointIntervalMs) {
    if (!listeners.size && !performanceMetricsEnabled())
      return null;
    return new DrawingPerformance(toolId, event, x, y, sample, pointIntervalMs);
  }

  class DrawingPerformance {
    constructor(toolId, event, x, y, sample, pointIntervalMs) {
      this.toolId = toolId;
      this.pointIntervalMs = pointIntervalMs;
      this.sample = sample;
      const now = performance.now();
      this.start = Math.min(event.timeStamp, now);
      this.inputDelay = now - this.start;
      this.end = this.start;
      this.inputType = Math.abs(event.timeStamp - pointerTime) < 50 ? pointerType : ("touches" in event) ? "touch" : "mouse";
      this.pointerId = Math.abs(event.timeStamp - pointerTime) < 50 ? pointerId : -1;
      this.inputTiming = "event";
      this.x = x;
      this.y = y;
      this.lastInput = this.start;
      this.sequence = 0;
      this.accepted = 0;
      this.written = 0;
      this.pending = NaN;
      this.pendingReceived = NaN;
      this.afterAccepted = NaN;
      this.afterAcceptedReceived = NaN;
      this.queued = NaN;
      this.queuedReceived = NaN;
      this.queuedGeometry = NaN;
      this.waiting = NaN;
      this.waitingReceived = NaN;
      this.waitingGeometry = NaN;
      this.max = 0;
      this.maxSince = this.start;
      this.maxInputQueue = 0;
      this.maxBeforeGeometry = 0;
      this.maxAfterGeometry = 0;
      this.acceptedUpdateCount = 0;
      this.geometryWriteCount = 0;
      this.sum = 0;
      this.count = 0;
      this.unfinished = 0;
      this.unfinishedSince = this.start;
      this.moving = 0;
      this.fallbacks = 0;
      this.frame = 0;
      this.job = 0;
      this.reason = "";
      this.disposed = false;
      this.pointerMove = this.pointerMove.bind(this);
      this.pointerCancel = this.pointerCancel.bind(this);
      this.render = this.render.bind(this);
      this.fallback = this.fallback.bind(this);
      document.addEventListener("pointermove", this.pointerMove, {
        passive: true,
        capture: true
      });
      document.addEventListener("pointercancel", this.pointerCancel, {
        passive: true,
        capture: true
      });
      strokes.add(this);
    }
    pointerCancel(event) {
      if (this.pointerId === -1 || event.pointerId === this.pointerId)
        this.finish("cancel", true);
    }
    pointerMove(event) {
      if (this.reason || this.pointerId !== -1 && event.pointerId !== this.pointerId || !event.isPrimary || !event.buttons)
        return;
      const samples = event.getCoalescedEvents?.();
      const received = performance.now();
      if (samples?.length) {
        this.inputTiming = "coalesced";
        for (const sample of samples)
          this.sample(sample.pageX, sample.pageY, sample.timeStamp, received);
      } else
        this.sample(event.pageX, event.pageY, event.timeStamp, received);
    }
    input(x, y, time, received = time) {
      if (this.disposed || this.reason || x === this.x && y === this.y)
        return;
      this.inputDelay = Math.max(this.inputDelay, received - time);
      time = Math.max(this.lastInput, time);
      const gap = time - this.lastInput;
      if (gap > 50) {
        this.recordUnfinished();
        this.pending = this.afterAccepted = NaN;
        this.pendingReceived = this.afterAcceptedReceived = NaN;
      } else
        this.moving += gap;
      this.x = x;
      this.y = y;
      this.lastInput = time;
      this.sequence++;
      if (Number.isNaN(this.pending)) {
        this.pending = time;
        this.pendingReceived = received;
      }
      if (Number.isNaN(this.afterAccepted)) {
        this.afterAccepted = time;
        this.afterAcceptedReceived = received;
      }
    }
    accept() {
      this.accepted = this.sequence;
      this.afterAccepted = NaN;
      this.afterAcceptedReceived = NaN;
      this.acceptedUpdateCount++;
    }
    geometry(inAnimationFrame = false) {
      if (this.disposed || this.accepted === this.written)
        return;
      this.written = this.accepted;
      this.geometryWriteCount++;
      if (!Number.isNaN(this.pending)) {
        if (Number.isNaN(this.queued)) {
          this.queued = this.pending;
          this.queuedReceived = this.pendingReceived;
          this.queuedGeometry = performance.now();
        }
        this.pending = this.afterAccepted;
        this.pendingReceived = this.afterAcceptedReceived;
      }
      if (this.frame || this.job || Number.isNaN(this.queued))
        return;
      if (inAnimationFrame)
        this.render();
      else
        this.frame = requestAnimationFrame(this.render);
    }
    render() {
      this.frame = 0;
      this.waiting = this.queued;
      this.waitingReceived = this.queuedReceived;
      this.waitingGeometry = this.queuedGeometry;
      this.queued = NaN;
      if (!channel) {
        channel = new MessageChannel;
        channel.port1.onmessage = (event) => jobs.get(event.data)?.acknowledge(false);
      }
      this.job = ++nextJob;
      jobs.set(this.job, this);
      channel.port2.postMessage(this.job);
      this.frame = requestAnimationFrame(this.fallback);
    }
    fallback() {
      this.acknowledge(true);
    }
    acknowledge(fallback) {
      if (this.disposed)
        return;
      jobs.delete(this.job);
      this.job = 0;
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      const now = performance.now();
      const wait = Math.max(0, now - this.waiting);
      if (wait > this.max) {
        this.max = wait;
        this.maxSince = this.waiting;
        this.maxInputQueue = Math.max(0, this.waitingReceived - this.waiting);
        this.maxBeforeGeometry = Math.max(0, this.waitingGeometry - this.waitingReceived);
        this.maxAfterGeometry = Math.max(0, now - this.waitingGeometry);
      }
      this.sum += wait;
      this.count++;
      if (fallback)
        this.fallbacks++;
      this.waiting = NaN;
      if (!Number.isNaN(this.queued))
        this.frame = requestAnimationFrame(this.render);
      else if (this.reason)
        this.publish();
    }
    recordUnfinished(since = this.pending) {
      const wait = this.lastInput - since;
      if (wait > this.unfinished) {
        this.unfinished = wait;
        this.unfinishedSince = since;
      }
    }
    finish(reason, interrupt = false) {
      if (this.disposed)
        return;
      if (this.reason && !interrupt)
        return;
      this.reason = reason;
      this.end = performance.now();
      document.removeEventListener("pointermove", this.pointerMove, true);
      document.removeEventListener("pointercancel", this.pointerCancel, true);
      this.recordUnfinished();
      if (interrupt) {
        this.recordUnfinished(this.queued);
        this.recordUnfinished(this.waiting);
      }
      if (interrupt || !this.frame && !this.job)
        this.publish();
    }
    publish() {
      const summary = {
        measurementVersion: 1,
        toolId: this.toolId,
        inputType: this.inputType,
        inputTiming: this.inputTiming,
        strokeStartTimeMs: performance.timeOrigin + this.start,
        maxFeedbackWaitMs: Math.max(this.max, this.unfinished),
        maxFeedbackWaitStartTimeMs: performance.timeOrigin + (this.unfinished > this.max ? this.unfinishedSince : this.maxSince),
        ...this.count ? { meanFeedbackWaitMs: this.sum / this.count } : {},
        ...this.count && this.max >= this.unfinished ? {
          maxFeedbackInputQueueMs: this.maxInputQueue,
          maxFeedbackBeforeGeometryMs: this.maxBeforeGeometry,
          maxFeedbackAfterGeometryMs: this.maxAfterGeometry
        } : {},
        feedbackCount: this.count,
        inputSampleCount: this.sequence,
        acceptedUpdateCount: this.acceptedUpdateCount,
        geometryWriteCount: this.geometryWriteCount,
        maxInputQueueDelayMs: this.inputDelay,
        unfinishedWaitMs: this.unfinished,
        movingDurationMs: this.moving,
        strokeDurationMs: this.end - this.start,
        renderFallbackCount: this.fallbacks,
        terminationReason: this.reason,
        ...this.pointIntervalMs === undefined ? {} : { pointIntervalMs: this.pointIntervalMs }
      };
      this.dispose();
      if (!this.sequence)
        return;
      if (performanceMetricsEnabled()) {
        const app = typeof window !== "undefined" ? window.WBOApp : null;
        measurePerformance("wbo.drawing", {
          start: this.start,
          end: this.end,
          detail: {
            drawing: {
              ...summary,
              over100ms: Number(summary.maxFeedbackWaitMs > 100),
              ...app ? {
                boardItemCount: app.dom.drawingArea?.childElementCount,
                zoom: app.viewportState.controller.getScale(),
                connectedUserCount: app.presence.users.size,
                bufferedWriteCount: app.writes.bufferedWrites.length,
                connectionState: app.connection.state
              } : {}
            }
          }
        });
      }
      Object.freeze(summary);
      for (const listener of listeners) {
        try {
          listener(summary);
        } catch {}
      }
    }
    dispose() {
      this.disposed = true;
      document.removeEventListener("pointermove", this.pointerMove, true);
      document.removeEventListener("pointercancel", this.pointerCancel, true);
      cancelAnimationFrame(this.frame);
      jobs.delete(this.job);
      strokes.delete(this);
    }
  }
  var listeners, strokes, jobs, nextJob = 0, channel = null, pointerType = "mouse", pointerId = -1, pointerTime = -Infinity;
  var init_drawing_performance = __esm(() => {
    listeners = new Set([]);
    strokes = new Set([]);
    jobs = new Map([]);
    if (performanceMetricsEnabled())
      observeInput();
  });

  // client-data/tools/pencil/pencil_geometry.js
  function readPencilPath(d) {
    const tokens = d.match(/[MLCmlc]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?|[^\s,]/g) || [];
    const segments = [];
    let command = "";
    let needsValues = false;
    let values = [];
    for (const token of tokens) {
      if (token === "M" || token === "m" || token === "L" || token === "l" || token === "C" || token === "c") {
        if (values.length || needsValues)
          return [];
        command = token;
        needsValues = true;
        if (!segments.length && command.toUpperCase() !== "M")
          return [];
        continue;
      }
      if (!command)
        return [];
      const value = Number(token);
      if (!Number.isFinite(value))
        return [];
      values.push(value);
      if (values.length === (command.toUpperCase() === "C" ? 6 : 2)) {
        segments.push({ type: command, values });
        needsValues = false;
        values = [];
        if (command === "M")
          command = "L";
        else if (command === "m")
          command = "l";
      }
    }
    return values.length || needsValues ? [] : segments;
  }
  function writePencilPath(path, segments) {
    if (!segments.length) {
      path.removeAttribute("d");
      return;
    }
    let d = "";
    for (const segment of segments) {
      if (d)
        d += " ";
      d += `${segment.type} ${segment.values.join(" ")}`;
    }
    path.setAttribute("d", d);
  }

  // client-data/tools/pencil/wbo_pencil_point.js
  function dist(x1, y1, x2, y2) {
    return Math.hypot(x2 - x1, y2 - y1);
  }
  function roundPathValue(value) {
    return Math.round(value);
  }
  function createPathDataPoint(type, values) {
    return { type, values: values.map(roundPathValue) };
  }
  function wboPencilPoint(pts, x, y) {
    const nbr = pts.length;
    let npoint;
    switch (nbr) {
      case 0:
        pts.push(createPathDataPoint("M", [x, y]));
        npoint = createPathDataPoint("L", [x, y]);
        break;
      case 1:
        if (!pts[0])
          return pts;
        pts.push(createPathDataPoint("L", [
          pts[0].values[0] || 0,
          pts[0].values[1] || 0
        ]));
        npoint = createPathDataPoint("C", [
          pts[0].values[0] || 0,
          pts[0].values[1] || 0,
          x,
          y,
          x,
          y
        ]);
        break;
      case 2:
        if (!pts[0])
          return pts;
        npoint = createPathDataPoint("C", [
          pts[0].values[0] || 0,
          pts[0].values[1] || 0,
          x,
          y,
          x,
          y
        ]);
        break;
      default:
        npoint = pencilExtrapolatePoints(pts, x, y);
    }
    if (npoint)
      pts.push(npoint);
    return pts;
  }
  function pencilExtrapolatePoints(pts, x, y) {
    const ANGULARITY = 3;
    const prevPoint = pts[pts.length - 1];
    const antePoint = pts[pts.length - 2];
    if (!prevPoint || !antePoint)
      return;
    const prevValues = prevPoint.values;
    const anteValues = antePoint.values;
    const prevX = prevValues[prevValues.length - 2];
    const prevY = prevValues[prevValues.length - 1];
    const anteX = anteValues[anteValues.length - 2];
    const anteY = anteValues[anteValues.length - 1];
    if (prevX === undefined || prevY === undefined || anteX === undefined || anteY === undefined)
      return;
    if (prevX === x && prevY === y || anteX === x && anteY === y)
      return;
    let vectx = x - anteX;
    let vecty = y - anteY;
    const norm = Math.hypot(vectx, vecty);
    const dist1 = dist(anteX, anteY, prevX, prevY) / norm;
    const dist2 = dist(x, y, prevX, prevY) / norm;
    vectx /= ANGULARITY;
    vecty /= ANGULARITY;
    const cx1 = prevX - dist1 * vectx;
    const cy1 = prevY - dist1 * vecty;
    const cx2 = prevX + dist2 * vectx;
    const cy2 = prevY + dist2 * vecty;
    prevValues[2] = roundPathValue(cx1);
    prevValues[3] = roundPathValue(cy1);
    return createPathDataPoint("C", [cx2, cy2, x, y, x, y]);
  }

  // client-data/tools/pencil/index.js
  var exports_pencil = {};
  __export(exports_pencil, {
    boot: () => boot,
    cancelTouchGesture: () => cancelTouchGesture,
    createPencilMoveEffect: () => createPencilMoveEffect,
    createPencilPressEffect: () => createPencilPressEffect,
    draw: () => draw,
    flushPendingDraws: () => flushPendingDraws,
    move: () => move,
    normalizeServerRenderedElement: () => normalizeServerRenderedElement,
    onMessage: () => onMessage,
    onMutationRejected: () => onMutationRejected,
    onSocketDisconnect: () => onSocketDisconnect,
    onquit: () => onquit,
    onstart: () => onstart,
    press: () => press,
    release: () => release,
    serverRenderedElementSelector: () => serverRenderedElementSelector
  });
  function isPencilMessage(data) {
    if (!data || typeof data !== "object")
      return false;
    const message = data;
    if (message.tool !== toolCode)
      return false;
    if (message.type === MutationType.CREATE) {
      return typeof message.id === "string" && typeof message.color === "string" && typeof message.size === "number";
    }
    return message.type === MutationType.APPEND && typeof message.parent === "string" && typeof message.x === "number" && typeof message.y === "number";
  }

  class PencilLiveOverlay {
    constructor(board, viewport) {
      this.board = board;
      this.viewport = viewport;
      this.overlay = null;
      this.path = null;
      this.pathData = null;
      this.lineData = null;
      this.animationFrame = 0;
      this.active = false;
      this.measurement = null;
      this.refreshGeometry = () => this.syncGeometry();
    }
    ensureOverlay() {
      if (this.overlay && this.path)
        return;
      const namespace = this.board.svg.namespaceURI;
      const overlay = document.createElementNS(namespace, "svg");
      overlay.setAttribute("class", LIVE_OVERLAY_CLASS);
      overlay.setAttribute("aria-hidden", "true");
      const path = document.createElementNS(namespace, "path");
      path.setAttribute("class", LIVE_PATH_CLASS);
      overlay.appendChild(path);
      this.board.board.appendChild(overlay);
      this.overlay = overlay;
      this.path = path;
    }
    activate() {
      this.ensureOverlay();
      const wasActive = this.active;
      this.active = true;
      this.overlay?.classList.add(LIVE_OVERLAY_ACTIVE_CLASS);
      this.syncGeometry();
      if (!wasActive) {
        window.addEventListener("resize", this.refreshGeometry, {
          passive: true
        });
      }
    }
    deactivate() {
      this.clear();
      this.active = false;
      this.overlay?.classList.remove(LIVE_OVERLAY_ACTIVE_CLASS);
      window.removeEventListener("resize", this.refreshGeometry);
    }
    syncGeometry() {
      if (!this.overlay)
        return;
      syncOverlayGeometry(this.overlay, this.board.svg, this.viewport);
    }
    draw(lineData, pathData = null) {
      if (!this.active)
        this.activate();
      if (this.lineData !== lineData && this.path)
        copyOverlayStrokeAttributes(this.path, lineData);
      this.lineData = lineData;
      this.pathData = pathData;
      if (this.animationFrame !== 0)
        return;
      this.animationFrame = window.requestAnimationFrame(() => {
        this.animationFrame = 0;
        this.flush();
      });
    }
    flush() {
      if (!this.overlay || !this.path || !this.lineData)
        return;
      syncOverlayTransform(this.overlay, this.viewport);
      if (this.pathData) {
        writePencilPath(this.path, this.pathData);
        this.measurement?.geometry(true);
      }
    }
    clear() {
      this.pathData = null;
      this.lineData = null;
      if (this.animationFrame !== 0) {
        window.cancelAnimationFrame(this.animationFrame);
        this.animationFrame = 0;
      }
      if (this.path)
        writePencilPath(this.path, []);
    }
  }
  function copyOverlayStrokeAttributes(target, source) {
    target.setAttribute("fill", "none");
    target.setAttribute("stroke-linecap", "round");
    target.setAttribute("stroke-linejoin", "round");
    target.setAttribute("stroke", source.color || "black");
    target.setAttribute("stroke-width", String(source.size || 10));
    if (typeof source.opacity === "number") {
      target.setAttribute("opacity", String(source.opacity));
    } else {
      target.removeAttribute("opacity");
    }
  }
  function syncOverlayTransform(overlay, viewport) {
    const transform = `scale(${viewport.getScale()})`;
    if (overlay.style.transform !== transform)
      overlay.style.transform = transform;
  }
  function syncOverlayGeometry(overlay, boardSvg, viewport) {
    const width = Number(boardSvg.width?.baseVal?.value) || Number(boardSvg.getAttribute("width"));
    const height = Number(boardSvg.height?.baseVal?.value) || Number(boardSvg.getAttribute("height"));
    if (Number.isFinite(width) && width > 0) {
      const textWidth = String(width);
      if (overlay.getAttribute("width") !== textWidth) {
        overlay.setAttribute("width", textWidth);
      }
      const cssWidth = `${width}px`;
      if (overlay.style.width !== cssWidth)
        overlay.style.width = cssWidth;
    }
    if (Number.isFinite(height) && height > 0) {
      const textHeight = String(height);
      if (overlay.getAttribute("height") !== textHeight) {
        overlay.setAttribute("height", textHeight);
      }
      const cssHeight = `${height}px`;
      if (overlay.style.height !== cssHeight)
        overlay.style.height = cssHeight;
    }
    syncOverlayTransform(overlay, viewport);
  }
  function createInitialState(ctx) {
    const runtime = ctx.runtime;
    const serverConfig = runtime.config.serverConfig;
    const defaultMaxPencilChildren = Number(LIMITS.DEFAULT_MAX_CHILDREN) > 0 ? Number(LIMITS.DEFAULT_MAX_CHILDREN) : Number.POSITIVE_INFINITY;
    return {
      board: runtime.board,
      coordinates: runtime.coordinates,
      measurement: null,
      viewport: runtime.viewport,
      preferences: runtime.preferences,
      writes: runtime.writes,
      rateLimits: runtime.rateLimits,
      runtimeConfig: runtime.config,
      ids: runtime.ids,
      interaction: runtime.interaction,
      toolRegistry: runtime.toolRegistry,
      AUTO_FINGER_WHITEOUT: serverConfig.AUTO_FINGER_WHITEOUT === true,
      MAX_PENCIL_CHILDREN: Number(serverConfig.MAX_CHILDREN) > 0 ? Number(serverConfig.MAX_CHILDREN) : defaultMaxPencilChildren,
      minPencilIntervalMs: computeMinPencilIntervalMs(runtime.rateLimits),
      hasUsedStylus: false,
      curLineId: "",
      lastTime: performance.now(),
      lastPointX: NaN,
      lastPointY: NaN,
      pendingX: NaN,
      pendingY: NaN,
      pointTimer: 0,
      flushPendingPoint() {
        this.pointTimer = 0;
        move(this, this.pendingX, this.pendingY, undefined);
      },
      hasSentPoint: false,
      currentLineChildCount: 0,
      renderingLine: null,
      activeLineData: null,
      activeInteractionLease: null,
      liveOverlay: new PencilLiveOverlay(runtime.board, runtime.viewport),
      pathDataCache: {},
      remoteInk: new Map,
      remoteFrame: 0,
      remoteIdleTimer: 0,
      rejectedLineDeletes: new Set,
      drawingSize: -1,
      whiteOutSize: -1,
      secondary: {
        name: "White-out",
        icon: "tools/pencil/whiteout_tape.svg",
        active: false
      },
      mouseCursor: `url('${ctx.assetUrl("cursor.svg")}') 2 2, crosshair`
    };
  }
  function getPositiveNumber(value, fallback) {
    const number = Number(value);
    return number > 0 ? number : fallback;
  }
  function computeMinPencilIntervalMs(rateLimits) {
    const generalLimit = rateLimits.getEffectiveRateLimit("general");
    return getPositiveNumber(generalLimit.periodMs, 4096) / getPositiveNumber(generalLimit.limit, 192);
  }
  function createPointMessage(state, x, y) {
    return {
      tool: toolCode,
      type: MutationType.APPEND,
      parent: state.curLineId,
      x,
      y
    };
  }
  function createDeleteLineMessage(lineId) {
    return {
      tool: TOOL_CODE_BY_ID.eraser,
      type: MutationType.DELETE,
      id: lineId
    };
  }
  function createLineMessage(state, lineId) {
    return {
      tool: toolCode,
      type: MutationType.CREATE,
      id: lineId,
      color: state.secondary.active ? "#ffffff" : state.preferences.getColor(),
      size: state.preferences.getSize(),
      opacity: state.secondary.active ? 1 : state.preferences.getOpacity()
    };
  }
  function createPencilPressEffect(state) {
    const lineId = state.ids.generateUID("l");
    return {
      lineId,
      createMessage: createLineMessage(state, lineId)
    };
  }
  function createPencilMoveEffect(state, x, y, now, force = false) {
    if (state.curLineId !== "" && state.currentLineChildCount >= state.MAX_PENCIL_CHILDREN) {
      return {
        appendMessage: null,
        stopBefore: true,
        stopAfter: false,
        nextLastTime: state.lastTime,
        nextHasSentPoint: state.hasSentPoint,
        nextChildCount: state.currentLineChildCount
      };
    }
    if (state.curLineId === "" || state.hasSentPoint && (x === state.lastPointX && y === state.lastPointY || !force && now - state.lastTime <= state.minPencilIntervalMs)) {
      return {
        appendMessage: null,
        stopBefore: false,
        stopAfter: false,
        nextLastTime: state.lastTime,
        nextHasSentPoint: state.hasSentPoint,
        nextChildCount: state.currentLineChildCount
      };
    }
    const nextChildCount = state.currentLineChildCount + 1;
    return {
      appendMessage: createPointMessage(state, x, y),
      stopBefore: false,
      stopAfter: nextChildCount >= state.MAX_PENCIL_CHILDREN,
      nextLastTime: now,
      nextHasSentPoint: true,
      nextChildCount
    };
  }
  function getPathData(state, line) {
    let pathData = state.pathDataCache[line.id];
    if (!pathData) {
      pathData = readPencilPath(line.getAttribute("d") || "");
      state.pathDataCache[line.id] = pathData;
    }
    return pathData;
  }
  function getLineById(state, lineId) {
    if (!lineId)
      return null;
    const line = state.remoteInk.get(lineId)?.line || document.getElementById(lineId) || state.board.svg.getElementById(lineId);
    return line instanceof SVGPathElement ? line : null;
  }
  function releaseInteractionLease(state) {
    state.activeInteractionLease?.release();
    state.activeInteractionLease = null;
  }
  function clearPendingPoint(state) {
    window.clearTimeout(state.pointTimer);
    state.pointTimer = 0;
    state.pendingX = state.pendingY = NaN;
  }
  function acquireInteractionLease(state) {
    releaseInteractionLease(state);
    if (typeof state.interaction.suppressOwnCursor !== "function")
      return;
    state.activeInteractionLease = state.interaction.suppressOwnCursor(toolId);
  }
  function clearActiveStrokeState(state, keepPathData = false, reason = "cancel") {
    clearPendingPoint(state);
    state.measurement?.finish(reason, reason !== "release" && reason !== "point-limit" && reason !== "tool-change");
    state.measurement = state.liveOverlay.measurement = null;
    const lineId = state.curLineId;
    state.liveOverlay.clear();
    releaseInteractionLease(state);
    state.curLineId = "";
    state.activeLineData = null;
    flushPendingDraws(state);
    state.hasSentPoint = false;
    state.currentLineChildCount = 0;
    state.renderingLine = null;
    if (lineId && !keepPathData)
      delete state.pathDataCache[lineId];
  }
  function commitActiveStroke(state) {
    const lineId = state.curLineId;
    if (!lineId || !state.activeLineData)
      return;
    const pathData = state.pathDataCache[lineId];
    if (!pathData || pathData.length === 0)
      return;
    const line = createLine(state, state.activeLineData);
    writePencilPath(line, pathData);
    state.measurement?.geometry();
    state.pathDataCache[lineId] = pathData;
  }
  function finishActiveStroke(state, reason = "release") {
    if (reason === "tool-change" && !Number.isNaN(state.pendingX))
      move(state, state.pendingX, state.pendingY, undefined, true);
    flushPendingDraws(state);
    commitActiveStroke(state);
    clearActiveStrokeState(state, true, reason);
  }
  function removeLocalLine(state, lineId) {
    const line = getLineById(state, lineId);
    if (line && line.parentNode === state.board.drawingArea) {
      state.board.drawingArea.removeChild(line);
    }
    delete state.pathDataCache[lineId];
  }
  function normalizeServerRenderedPathData(pathData) {
    if (!pathData || !pathData.length)
      return null;
    const smoothedPathData = [];
    let cursorX = 0;
    let cursorY = 0;
    let hasPoint = false;
    for (const segment of pathData) {
      if (!segment || !Array.isArray(segment.values) || segment.values.length < 2) {
        return null;
      }
      const x = Number(segment.values[segment.values.length - 2]);
      const y = Number(segment.values[segment.values.length - 1]);
      if (!Number.isFinite(x) || !Number.isFinite(y))
        return null;
      if (segment.type === "M") {
        cursorX = x;
        cursorY = y;
        hasPoint = true;
      } else if (segment.type === "L") {
        if (!hasPoint)
          return null;
        cursorX = x;
        cursorY = y;
      } else if (segment.type === "m") {
        cursorX += x;
        cursorY += y;
        hasPoint = true;
      } else if (segment.type === "l") {
        if (!hasPoint)
          return null;
        cursorX += x;
        cursorY += y;
      } else {
        return null;
      }
      wboPencilPoint(smoothedPathData, cursorX, cursorY);
    }
    return smoothedPathData;
  }
  function normalizePersistedPath(d) {
    const parts = d.split(" ");
    if (parts[0] !== "M" || parts.length % 3 !== 0)
      return null;
    let x = Number(parts[1]);
    let y = Number(parts[2]);
    if (!parts[1] || !parts[2] || !Number.isFinite(x) || !Number.isFinite(y))
      return null;
    const pathData = [];
    wboPencilPoint(pathData, x, y);
    for (let i = 3;i < parts.length; i += 3) {
      if (parts[i] !== "l" || !parts[i + 1] || !parts[i + 2])
        return null;
      const dx = Number(parts[i + 1]);
      const dy = Number(parts[i + 2]);
      if (!Number.isFinite(dx) || !Number.isFinite(dy))
        return null;
      x += dx;
      y += dy;
      wboPencilPoint(pathData, x, y);
    }
    return pathData;
  }
  function createLine(state, lineData, deferAttachment = false) {
    let line = getLineById(state, lineData.id);
    delete state.pathDataCache[lineData.id];
    if (line)
      writePencilPath(line, []);
    else {
      line = state.board.createSVGElement("path");
    }
    line.id = lineData.id || "";
    line.setAttribute("stroke", lineData.color || "black");
    line.setAttribute("stroke-width", String(lineData.size || 10));
    line.setAttribute("opacity", String(Math.max(0.1, Math.min(1, Number(lineData.opacity) || 1))));
    if (!deferAttachment && line.parentNode !== state.board.drawingArea) {
      state.board.drawingArea.appendChild(line);
    }
    return line;
  }
  function getBoardLineForAppend(state, parentId) {
    const existingLine = state.renderingLine && state.renderingLine.id === parentId ? state.renderingLine : getLineById(state, parentId);
    if (existingLine)
      return existingLine;
    logFrontendEvent("warn", "tool.pencil.append_missing_parent", {
      parentId
    });
    const fallbackLine = createLine(state, {
      type: MutationType.CREATE,
      id: parentId
    });
    state.renderingLine = fallbackLine;
    return fallbackLine;
  }
  function restoreDrawingSize(state) {
    state.whiteOutSize = state.preferences.getSize();
    if (state.drawingSize !== -1)
      state.preferences.setSize(state.drawingSize);
  }
  function restoreWhiteOutSize(state) {
    state.drawingSize = state.preferences.getSize();
    if (state.whiteOutSize !== -1)
      state.preferences.setSize(state.whiteOutSize);
  }
  function toggleSize(state) {
    if (state.secondary.active)
      restoreWhiteOutSize(state);
    else
      restoreDrawingSize(state);
  }
  function handleAutoWhiteOut(state, evt) {
    const touch = evt.touches && evt.touches[0];
    const touchType = touch && "touchType" in touch ? touch.touchType : undefined;
    if (touchType === "stylus") {
      if (state.hasUsedStylus && state.toolRegistry.current?.secondary?.active) {
        state.toolRegistry.change(toolId);
      }
      state.hasUsedStylus = true;
    }
    if (touchType === "direct") {
      if (state.hasUsedStylus && state.toolRegistry.current?.secondary && !state.toolRegistry.current?.secondary?.active) {
        state.toolRegistry.change(toolId);
      }
    }
  }
  function boot(ctx) {
    const state = createInitialState(ctx);
    state.flushPendingPoint = state.flushPendingPoint.bind(state);
    state.secondary.switch = () => {
      finishActiveStroke(state, "tool-change");
      toggleSize(state);
    };
    return state;
  }
  function draw(state, data, isLocal = false) {
    state.interaction.drawingEvent = true;
    if (!isPencilMessage(data)) {
      logFrontendEvent("error", "tool.pencil.draw_invalid_type", {
        mutationType: data?.type,
        message: data
      });
      return;
    }
    if (data.type === MutationType.CREATE) {
      if (isLocal && data.id === state.curLineId) {
        state.activeLineData = {
          type: MutationType.CREATE,
          id: data.id,
          color: data.color,
          size: data.size,
          opacity: data.opacity
        };
        state.pathDataCache[data.id] = [];
        state.liveOverlay.draw(state.activeLineData);
      } else {
        if (state.remoteInk.has(data.id))
          flushPendingDraws(state);
        const deferAttachment = state.liveOverlay.active;
        state.renderingLine = createLine(state, data, deferAttachment);
        if (deferAttachment)
          queueRemoteInk(state, state.renderingLine);
      }
      return;
    }
    if (isLocal && data.parent === state.curLineId && state.activeLineData) {
      const pathData = state.pathDataCache[data.parent] || [];
      state.pathDataCache[data.parent] = pathData;
      const previousLength = pathData.length;
      wboPencilPoint(pathData, data.x, data.y);
      if (pathData.length !== previousLength)
        state.measurement?.accept();
      state.liveOverlay.draw(state.activeLineData, pathData);
    } else {
      const line = getBoardLineForAppend(state, data.parent);
      const pathData = wboPencilPoint(getPathData(state, line), data.x, data.y);
      if (state.liveOverlay.active)
        queueRemoteInk(state, line);
      else
        writePencilPath(line, pathData);
    }
  }
  function queueRemoteInk(state, line) {
    let ink = state.remoteInk.get(line.id);
    if (!ink) {
      const overlay = line.cloneNode(false);
      overlay.removeAttribute("id");
      overlay.setAttribute("class", LIVE_PATH_CLASS);
      state.liveOverlay.overlay?.appendChild(overlay);
      const detached = line.parentNode !== state.board.drawingArea;
      ink = {
        line,
        overlay,
        visibility: line.style.visibility,
        dirty: true,
        detached,
        updated: 0
      };
      if (!detached)
        line.style.visibility = "hidden";
      state.remoteInk.set(line.id, ink);
    }
    ink.dirty = true;
    ink.updated = performance.now();
    if (!state.remoteFrame)
      state.remoteFrame = window.requestAnimationFrame(() => {
        state.remoteFrame = 0;
        if (state.liveOverlay.overlay)
          syncOverlayTransform(state.liveOverlay.overlay, state.viewport);
        for (const [id, remote] of state.remoteInk) {
          if (!remote.dirty)
            continue;
          remote.dirty = false;
          const points = state.pathDataCache[id];
          if (points)
            writePencilPath(remote.overlay, points);
        }
      });
    scheduleRemoteInkCommit(state);
  }
  function scheduleRemoteInkCommit(state) {
    if (state.activeLineData || state.remoteIdleTimer || !state.remoteInk.size)
      return;
    const now = performance.now();
    let delay = REMOTE_INK_IDLE_MS;
    for (const ink of state.remoteInk.values())
      delay = Math.min(delay, Math.max(1, REMOTE_INK_IDLE_MS - (now - ink.updated)));
    state.remoteIdleTimer = window.setTimeout(() => {
      state.remoteIdleTimer = 0;
      if (state.activeLineData)
        return;
      const now = performance.now();
      for (const remote of state.remoteInk.values()) {
        if (now - remote.updated >= REMOTE_INK_IDLE_MS) {
          flushPendingDraws(state);
          return;
        }
      }
      scheduleRemoteInkCommit(state);
    }, delay);
  }
  function flushPendingDraws(state, message) {
    if (message) {
      const type = getMutationType(message);
      if (!state.remoteInk.size || message.tool === TOOL_CODE_BY_ID.cursor || message.tool === toolCode && (type === MutationType.CREATE || type === MutationType.APPEND))
        return;
      if (type !== MutationType.CLEAR && type !== MutationType.CREATE) {
        let readsPendingInk = false;
        for (const id of collectOptimisticDependencyIds(message))
          if (state.remoteInk.has(id)) {
            readsPendingInk = true;
            break;
          }
        if (!readsPendingInk)
          return;
      }
    }
    if (state.remoteFrame)
      window.cancelAnimationFrame(state.remoteFrame);
    state.remoteFrame = 0;
    window.clearTimeout(state.remoteIdleTimer);
    state.remoteIdleTimer = 0;
    for (const [id, ink] of state.remoteInk) {
      const points = state.pathDataCache[id];
      if (ink.detached)
        state.board.drawingArea.appendChild(ink.line);
      if (points && ink.line.parentNode === state.board.drawingArea)
        writePencilPath(ink.line, points);
      ink.line.style.visibility = ink.visibility;
      ink.overlay.remove();
    }
    state.remoteInk.clear();
  }
  function press(state, x, y, evt) {
    evt.preventDefault();
    clearPendingPoint(state);
    if (state.AUTO_FINGER_WHITEOUT && typeof TouchEvent !== "undefined" && evt instanceof TouchEvent) {
      handleAutoWhiteOut(state, evt);
    }
    state.measurement?.finish("replaced", true);
    state.measurement = beginDrawingPerformance(toolId, evt, x, y, (pageX, pageY, time, received) => {
      state.measurement?.input(state.coordinates.pageCoordinateToBoard(pageX), state.coordinates.pageCoordinateToBoard(pageY), time, received);
    }, state.minPencilIntervalMs);
    state.liveOverlay.measurement = state.measurement;
    const effect = createPencilPressEffect(state);
    state.curLineId = effect.lineId;
    state.activeLineData = null;
    state.rejectedLineDeletes.delete(effect.lineId);
    state.hasSentPoint = false;
    state.currentLineChildCount = 0;
    acquireInteractionLease(state);
    state.writes.drawAndSend(effect.createMessage);
    move(state, x, y, evt);
  }
  function move(state, x, y, evt, force = false) {
    const now = performance.now();
    state.measurement?.input(x, y, evt?.timeStamp ?? now, now);
    const effect = createPencilMoveEffect(state, x, y, now, force);
    if (effect.stopBefore) {
      finishActiveStroke(state, "point-limit");
    }
    if (effect.appendMessage) {
      clearPendingPoint(state);
      state.writes.drawAndSend(effect.appendMessage);
      state.currentLineChildCount = effect.nextChildCount;
      state.hasSentPoint = effect.nextHasSentPoint;
      state.lastTime = effect.nextLastTime;
      state.lastPointX = x;
      state.lastPointY = y;
      if (effect.stopAfter)
        finishActiveStroke(state, "point-limit");
    } else if (state.curLineId) {
      if (x === state.lastPointX && y === state.lastPointY) {
        clearPendingPoint(state);
      } else {
        state.pendingX = x;
        state.pendingY = y;
        if (!state.pointTimer) {
          state.pointTimer = window.setTimeout(state.flushPendingPoint, state.minPencilIntervalMs + 1);
        }
      }
    }
    if (evt)
      evt.preventDefault();
  }
  function release(state, x, y) {
    move(state, x, y, undefined, true);
    finishActiveStroke(state);
  }
  function cancelTouchGesture(state) {
    const lineId = state.curLineId;
    clearActiveStrokeState(state);
    if (lineId)
      state.writes.send(createDeleteLineMessage(lineId));
  }
  function normalizeServerRenderedElement(state, line) {
    if (!(line instanceof SVGPathElement))
      return;
    delete state.pathDataCache[line.id];
    const d = line.getAttribute("d") || "";
    if (d.includes("C") || d.includes("c"))
      return;
    const normalizedPathData = normalizePersistedPath(d) || normalizeServerRenderedPathData(readPencilPath(d));
    if (!normalizedPathData || normalizedPathData.length === 0) {
      logFrontendEvent("warn", "tool.pencil.path_normalization_failed", {
        id: line.id ?? ""
      });
      return;
    }
    writePencilPath(line, normalizedPathData);
  }
  function messageDeletesActiveStroke(message, activeId) {
    if (!activeId)
      return false;
    if (message.type === MutationType.DELETE && message.id === activeId) {
      return true;
    }
    if (!Array.isArray(message._children))
      return false;
    for (const child of message._children) {
      if (!child || typeof child !== "object")
        continue;
      const record = child;
      if (record.type === MutationType.DELETE && record.id === activeId) {
        return true;
      }
    }
    return false;
  }
  function onMessage(state, message) {
    flushPendingDraws(state, message);
    const type = getMutationType(message);
    if (type === MutationType.CLEAR || messageDeletesActiveStroke(message, state.curLineId)) {
      clearActiveStrokeState(state, false, type === MutationType.CLEAR ? "clear" : "delete");
    }
  }
  function onSocketDisconnect(state) {
    for (const ink of state.remoteInk.values()) {
      ink.line.style.visibility = ink.visibility;
      ink.overlay.remove();
    }
    state.remoteInk.clear();
    clearActiveStrokeState(state, false, "disconnect");
  }
  function onMutationRejected(state, message) {
    const lineId = message.parent || message.id || "";
    if (!lineId)
      return;
    const isAppend = message.type === MutationType.APPEND || typeof message.parent === "string";
    if (lineId === state.curLineId) {
      clearActiveStrokeState(state, false, "rejected");
    } else {
      removeLocalLine(state, lineId);
    }
    if (isAppend && !state.rejectedLineDeletes.has(lineId)) {
      state.rejectedLineDeletes.add(lineId);
      state.writes.send(createDeleteLineMessage(lineId));
    }
  }
  function onstart(state) {
    state.hasUsedStylus = false;
    state.liveOverlay.activate();
    if (state.secondary.active)
      restoreWhiteOutSize(state);
  }
  function onquit(state) {
    finishActiveStroke(state, "tool-change");
    state.liveOverlay.deactivate();
    if (state.secondary.active)
      restoreDrawingSize(state);
  }
  var toolId = "pencil", toolCode, serverRenderedElementSelector = "path", LIVE_OVERLAY_CLASS = "wbo-pencil-live-overlay", LIVE_OVERLAY_ACTIVE_CLASS = "wbo-pencil-live-overlay-active", LIVE_PATH_CLASS = "wbo-pencil-live-path", REMOTE_INK_IDLE_MS = 250;
  var init_pencil = __esm(() => {
    init_drawing_performance();
    init_message_common();
    init_message_tool_metadata();
    init_optimistic_mutation();
    init_tool_order();
    toolCode = TOOL_CODE_BY_ID[toolId];
  });

  // client-data/tools/shape_tool.js
  function createShapeToolBoot(config) {
    const { toolId, secondary } = config;
    const tagName = TOOL_BY_ID[toolId].storedTagName;
    if (!tagName)
      throw new Error(`Missing SVG tag for ${toolId}`);
    return (ctx) => {
      const { board, coordinates, preferences, writes, ids, interaction } = ctx.runtime;
      const maxBoardSize = Number(ctx.runtime.config.serverConfig.MAX_BOARD_SIZE);
      const state = {
        config,
        tagName,
        tool: TOOL_CODE_BY_ID[toolId],
        board,
        coordinates,
        preferences,
        writes,
        ids,
        interaction,
        maxBoardSize: Number.isFinite(maxBoardSize) ? maxBoardSize : LIMITS.DEFAULT_MAX_BOARD_SIZE,
        measurement: null,
        renderedX: 0,
        renderedY: 0,
        endX: 0,
        endY: 0,
        currentShape: null,
        lastTime: performance.now(),
        secondary: {
          name: secondary.name,
          icon: `tools/${toolId}/${secondary.icon}`,
          active: false,
          switch: undefined
        },
        lastPos: { x: 0, y: 0 }
      };
      if (secondary.duringDrag) {
        state.secondary.switch = () => {
          if (state.currentShape)
            moveShapeTool(state, state.lastPos.x, state.lastPos.y, undefined);
        };
      }
      return state;
    };
  }
  function constrainEqualSpanToBoard(state, start, x, y) {
    const maxBoardSize = state.maxBoardSize;
    const startX = clampCoord(start.x, maxBoardSize);
    const startY = clampCoord(start.y, maxBoardSize);
    const dx = x - startX;
    const dy = y - startY;
    const xDirection = dx > 0 ? 1 : -1;
    const yDirection = dy > 0 ? 1 : -1;
    const maxXSpan = xDirection > 0 ? maxBoardSize - startX : startX;
    const maxYSpan = yDirection > 0 ? maxBoardSize - startY : startY;
    const span = Math.max(0, Math.min(Math.max(Math.abs(dx), Math.abs(dy)), maxXSpan, maxYSpan));
    state.endX = startX + xDirection * span;
    state.endY = startY + yDirection * span;
  }
  function createShape(state, data) {
    const { board, config } = state;
    const existingShape = board.svg.getElementById(data.id);
    const shape = existingShape?.tagName.toLowerCase() === state.tagName ? existingShape : board.createSVGElement(state.tagName);
    shape.id = data.id;
    config.applyShapeGeometry(shape, data);
    shape.setAttribute("stroke", data.color || "black");
    shape.setAttribute("stroke-width", String(data.size || 10));
    shape.setAttribute("opacity", String(Math.max(0.1, Math.min(1, data.opacity || 1))));
    if (shape.parentNode !== board.drawingArea) {
      board.drawingArea.appendChild(shape);
    }
    return shape;
  }
  function drawShapeTool(state, data, isLocal = false) {
    const { board, config } = state;
    state.interaction.drawingEvent = true;
    if (data.type === MutationType.CREATE) {
      createShape(state, data);
      return;
    }
    if (data.type === MutationType.UPDATE) {
      const existingShape = board.svg.getElementById(data.id);
      const shape = existingShape?.tagName.toLowerCase() === state.tagName ? existingShape : createShape(state, {
        id: data.id,
        x: data.x2,
        y: data.y2,
        x2: data.x2,
        y2: data.y2
      });
      config.applyShapeGeometry(shape, data);
      if (isLocal && state.measurement && data.id === state.currentShape?.id && (data.x2 !== state.renderedX || data.y2 !== state.renderedY)) {
        state.renderedX = data.x2;
        state.renderedY = data.y2;
        state.measurement?.accept();
        state.measurement?.geometry();
      }
      return;
    }
    logFrontendEvent("error", "tool.shape.draw_invalid_type", {
      toolId: config.toolId,
      message: data
    });
  }
  function pressShapeTool(state, x, y, evt) {
    evt.preventDefault();
    state.measurement?.finish("replaced", true);
    state.renderedX = state.endX = x;
    state.renderedY = state.endY = y;
    state.measurement = beginDrawingPerformance(state.config.toolId, evt, x, y, (pageX, pageY, time, received) => {
      observeShapeInput(state, state.coordinates.pageCoordinateToBoard(pageX), state.coordinates.pageCoordinateToBoard(pageY), undefined, time, received);
    });
    state.lastPos.x = x;
    state.lastPos.y = y;
    state.currentShape = {
      tool: state.tool,
      type: MutationType.CREATE,
      id: state.ids.generateUID(state.config.uidPrefix),
      color: state.preferences.getColor(),
      size: state.preferences.getSize(),
      opacity: state.preferences.getOpacity(),
      x,
      y,
      x2: x,
      y2: y
    };
    state.writes.drawAndSend(state.currentShape);
  }
  function moveShapeTool(state, x, y, evt, force = false) {
    const start = state.currentShape;
    if (!start) {
      evt?.preventDefault();
      return;
    }
    const now = performance.now();
    constrainEndPosition(state, x, y, evt);
    const { tool, endX: x2, endY: y2 } = state;
    const update = tool === TOOL_CODE_BY_ID["straight-line"] ? { type: MutationType.UPDATE, id: start.id, tool, x2, y2 } : {
      type: MutationType.UPDATE,
      id: start.id,
      tool,
      x: start.x,
      y: start.y,
      x2,
      y2
    };
    state.measurement?.input(state.endX, state.endY, evt?.timeStamp ?? now, now);
    if (now - state.lastTime > 70 || force) {
      state.writes.drawAndSend(update);
      state.lastTime = now;
    } else {
      drawShapeTool(state, update, true);
    }
    evt?.preventDefault();
  }
  function releaseShapeTool(state, x, y) {
    moveShapeTool(state, x, y, undefined, true);
    state.measurement?.finish("release");
    state.measurement = null;
    state.currentShape = null;
  }
  function createDeleteShapeMessage(shapeId) {
    return {
      tool: TOOL_CODE_BY_ID.eraser,
      type: MutationType.DELETE,
      id: shapeId
    };
  }
  function cancelShapeToolTouchGesture(state) {
    finishShapePerformance(state, "cancel");
    const shapeId = state.currentShape?.id;
    state.currentShape = null;
    if (!shapeId)
      return;
    const shape = state.board.svg.getElementById(shapeId);
    if (shape?.parentNode === state.board.drawingArea) {
      state.board.drawingArea.removeChild(shape);
    }
    state.writes.send(createDeleteShapeMessage(shapeId));
  }
  function constrainEndPosition(state, x, y, evt) {
    state.endX = x;
    state.endY = y;
    const start = state.currentShape;
    if (!start)
      return;
    const mode = state.config.secondary;
    if (mode.duringDrag && evt) {
      state.secondary.active ||= evt.shiftKey;
      state.lastPos.x = x;
      state.lastPos.y = y;
    }
    if (state.secondary.active)
      mode.constrain(state, start, x, y);
  }
  function observeShapeInput(state, x, y, evt, time, received) {
    constrainEndPosition(state, x, y, evt);
    state.measurement?.input(state.endX, state.endY, time, received);
  }
  function finishShapePerformance(state, reason) {
    state.measurement?.finish(reason, true);
    state.measurement = null;
  }
  function quitShapeTool(state) {
    finishShapePerformance(state, "tool-change");
  }
  function disconnectShapeTool(state) {
    finishShapePerformance(state, "disconnect");
  }
  function rejectShapeMutation(state, message) {
    if (message.id === state.currentShape?.id)
      finishShapePerformance(state, "rejected");
  }
  function shapeToolMessage(state, message) {
    if (message.type === MutationType.CLEAR)
      finishShapePerformance(state, "clear");
    if (message.type === MutationType.DELETE && message.id === state.currentShape?.id)
      finishShapePerformance(state, "delete");
    for (const child of message._children ?? []) {
      if (child.type === MutationType.DELETE && child.id === state.currentShape?.id)
        finishShapePerformance(state, "delete");
    }
  }
  var init_shape_tool = __esm(() => {
    init_drawing_performance();
    init_message_common();
    init_mutation_type();
    init_manifest();
  });

  // client-data/tools/straight-line/index.js
  var exports_straight_line = {};
  __export(exports_straight_line, {
    boot: () => boot2,
    cancelTouchGesture: () => cancelShapeToolTouchGesture,
    draw: () => drawShapeTool,
    move: () => moveShapeTool,
    onMessage: () => shapeToolMessage,
    onMutationRejected: () => rejectShapeMutation,
    onSocketDisconnect: () => disconnectShapeTool,
    onquit: () => quitShapeTool,
    press: () => pressShapeTool,
    release: () => releaseShapeTool
  });
  var boot2;
  var init_straight_line = __esm(() => {
    init_shape_tool();
    init_shape_tool();
    boot2 = createShapeToolBoot({
      toolId: "straight-line",
      secondary: {
        name: "Straight line",
        icon: "icon-straight.svg",
        constrain(state, start, x, y) {
          const dx = x - start.x;
          const dy = y - start.y;
          const step = Math.PI / 8;
          const angle = Math.round(Math.atan2(dy, dx) / step) * step;
          const length = Math.hypot(dy, dx);
          state.endX = state.coordinates.toBoardCoordinate(start.x + length * Math.cos(angle));
          state.endY = state.coordinates.toBoardCoordinate(start.y + length * Math.sin(angle));
        }
      },
      uidPrefix: "s",
      applyShapeGeometry: (shape, data) => {
        const line = shape;
        if (typeof data.x === "number" && typeof data.y === "number") {
          line.setAttribute("x1", String(data.x));
          line.setAttribute("y1", String(data.y));
        }
        line.setAttribute("x2", String(data.x2));
        line.setAttribute("y2", String(data.y2));
      }
    });
  });

  // client-data/tools/rectangle/index.js
  var exports_rectangle = {};
  __export(exports_rectangle, {
    boot: () => boot3,
    cancelTouchGesture: () => cancelShapeToolTouchGesture,
    draw: () => drawShapeTool,
    move: () => moveShapeTool,
    onMessage: () => shapeToolMessage,
    onMutationRejected: () => rejectShapeMutation,
    onSocketDisconnect: () => disconnectShapeTool,
    onquit: () => quitShapeTool,
    press: () => pressShapeTool,
    release: () => releaseShapeTool
  });
  var boot3;
  var init_rectangle = __esm(() => {
    init_shape_tool();
    init_shape_tool();
    boot3 = createShapeToolBoot({
      toolId: "rectangle",
      secondary: {
        name: "Square",
        icon: "icon-square.svg",
        constrain: constrainEqualSpanToBoard
      },
      uidPrefix: "r",
      applyShapeGeometry: (rect, data) => {
        const rectangle = rect;
        const x = data.x ?? data.x2;
        const y = data.y ?? data.y2;
        rectangle.setAttribute("x", String(Math.min(data.x2, x)));
        rectangle.setAttribute("y", String(Math.min(data.y2, y)));
        rectangle.setAttribute("width", String(Math.abs(data.x2 - x)));
        rectangle.setAttribute("height", String(Math.abs(data.y2 - y)));
      }
    });
  });

  // client-data/tools/shape_geometry.js
  function ellipseCenter(a, b) {
    return Math.round((a + b) / 2);
  }
  function ellipseRadius(a, b) {
    return Math.abs(a - b) / 2;
  }

  // client-data/tools/ellipse/index.js
  var exports_ellipse = {};
  __export(exports_ellipse, {
    boot: () => boot4,
    cancelTouchGesture: () => cancelShapeToolTouchGesture,
    draw: () => drawShapeTool,
    move: () => moveShapeTool,
    onMessage: () => shapeToolMessage,
    onMutationRejected: () => rejectShapeMutation,
    onSocketDisconnect: () => disconnectShapeTool,
    onquit: () => quitShapeTool,
    press: () => pressShapeTool,
    release: () => releaseShapeTool
  });
  var boot4;
  var init_ellipse = __esm(() => {
    init_shape_tool();
    init_shape_tool();
    boot4 = createShapeToolBoot({
      toolId: "ellipse",
      secondary: {
        name: "Circle",
        icon: "icon-circle.svg",
        constrain: constrainEqualSpanToBoard,
        duringDrag: true
      },
      uidPrefix: "e",
      applyShapeGeometry: (shape, data) => {
        const ellipse = shape;
        const x = data.x ?? data.x2;
        const y = data.y ?? data.y2;
        ellipse.setAttribute("cx", String(ellipseCenter(x, data.x2)));
        ellipse.setAttribute("cy", String(ellipseCenter(y, data.y2)));
        ellipse.setAttribute("rx", String(ellipseRadius(x, data.x2)));
        ellipse.setAttribute("ry", String(ellipseRadius(y, data.y2)));
      }
    });
  });

  // client-data/js/board_html_overlay.js
  function finiteOr2(value, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }
  function resolveBoardElement(board) {
    return "board" in board ? board.board : board;
  }
  function normalizeBoardRect(rect) {
    if (!rect)
      return null;
    return {
      x: finiteOr2(rect.x, 0),
      y: finiteOr2(rect.y, 0),
      width: Math.max(0, finiteOr2(rect.width, 0)),
      height: Math.max(0, finiteOr2(rect.height, 0))
    };
  }
  function normalizeLayoutRect(rect) {
    if (!rect)
      return null;
    return {
      left: finiteOr2(rect.left, 0),
      top: finiteOr2(rect.top, 0),
      width: Math.max(0, finiteOr2(rect.width, 0)),
      height: Math.max(0, finiteOr2(rect.height, 0))
    };
  }
  function readBoardRect(source) {
    return normalizeBoardRect(typeof source === "function" ? source() : source);
  }
  function readLayoutRect(source) {
    return normalizeLayoutRect(typeof source === "function" ? source() : source);
  }
  function createBoardHtmlOverlay({
    board,
    viewport,
    element,
    positionWithTransform = false
  }) {
    const boardElement = resolveBoardElement(board);
    if (positionWithTransform) {
      element.style.left = "0px";
      element.style.top = "0px";
    }
    let lastSync = null;
    let listening = false;
    function ensureAttached() {
      if (element.parentNode !== boardElement)
        boardElement.appendChild(element);
      element.style.position = "absolute";
    }
    function removeLayoutListener() {
      if (!listening)
        return;
      listening = false;
      boardElement.removeEventListener(VIEWPORT_LAYOUT_EVENT, render);
    }
    function addLayoutListener() {
      if (listening)
        return;
      listening = true;
      boardElement.addEventListener(VIEWPORT_LAYOUT_EVENT, render);
    }
    function applyLayoutRect(rect) {
      ensureAttached();
      if (positionWithTransform) {
        element.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
      } else {
        element.style.left = `${rect.left}px`;
        element.style.top = `${rect.top}px`;
      }
      element.style.width = `${rect.width}px`;
      element.style.height = `${rect.height}px`;
      element.style.display = "";
    }
    function render() {
      if (!lastSync)
        return;
      let rect = null;
      if (lastSync.kind === "board") {
        const boardRect = readBoardRect(lastSync.source);
        rect = boardRect ? viewport.boardRectToLayoutRect(boardRect) : null;
      } else if (lastSync.kind === "client") {
        const source = lastSync.source;
        const clientRect = typeof source === "function" ? source() : source;
        rect = clientRect ? viewport.clientRectToLayoutRect(clientRect) : null;
      } else {
        rect = readLayoutRect(lastSync.source);
      }
      if (!rect) {
        element.style.display = "none";
        return;
      }
      applyLayoutRect(rect);
    }
    return {
      syncBoardRect(rect) {
        lastSync = { kind: "board", source: rect };
        addLayoutListener();
        render();
      },
      syncLayoutRect(rect) {
        lastSync = { kind: "layout", source: rect };
        addLayoutListener();
        render();
      },
      syncClientRect(rect) {
        lastSync = typeof rect === "function" ? { kind: "client", source: rect } : { kind: "board", source: viewport.clientRectToBoardRect(rect) };
        addLayoutListener();
        render();
      },
      hide() {
        lastSync = null;
        removeLayoutListener();
        element.style.display = "none";
      },
      destroy() {
        this.hide();
        if (element.parentNode === boardElement) {
          boardElement.removeChild(element);
        }
      }
    };
  }
  var init_board_html_overlay = __esm(() => {
    init_board_viewport();
  });

  // client-data/tools/text/personal_information.js
  function privateInfoKind(text) {
    const s = text.normalize("NFKC").toLowerCase().replace(/[\u200b-\u200d\u2060\ufeff]/g, "");
    if (email.test(s))
      return "email";
    if (link.test(s) || taggedHandle.test(s) || invitation.test(s) || asianContact.test(s))
      return "contact";
    if (streetFirst.test(s) || numberFirst.test(s) || addressPhrase.test(s) || asianAddress.test(s))
      return "address";
    for (const match of s.matchAll(digits)) {
      const raw = match[0].trim();
      const n = raw.replace(/\D/g, "");
      if (/^\d{4}[-./]\d{1,2}[-./]\d{1,2}(?:\s+\d{1,2})?$/.test(raw))
        continue;
      const nearby = s.slice(Math.max(0, match.index - 24), match.index + raw.length + 12);
      const labelled = /(?:тел(?:ефон)?\.?|номер\p{L}*|ном\.?|num[eé]ro|telefono|telefone|phone|mobile|call|whatsapp|ватсап|вайбер|звон\p{L}*)/iu.test(nearby);
      const shaped = /^\+/.test(raw) || /^0/.test(n) && n.length >= 9 || /^[78]/.test(n) && n.length === 11 || /^380/.test(n) && n.length === 12 || /^[39]/.test(n) && n.length === 10 || /^\d{1,4}(?:[ -]\d{2,4}){2,4}$/.test(raw);
      if (labelled && n.length >= 7 || shaped && n.length >= 9)
        return "phone";
    }
    return null;
  }
  var email, link, digits, verb, app, detail, edge, end, invitation, taggedHandle, asianContact, street, streetFirst, numberFirst, addressPhrase, asianAddress;
  var init_personal_information = __esm(() => {
    email = /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+/u;
    link = /(?:t\.me|wa\.me|discord\.gg|instagram\.com|snapchat\.com)\/[\w.+-]{3,}/i;
    digits = /(?<!\d)\+?\d(?:[ ().-]{0,3}\d){6,14}(?!\d)/g;
    verb = String.raw`(?:скин\p{L}{0,6}|кин\p{L}{0,6}|кид\p{L}{0,5}|дай|дайте|пиш\p{L}{0,6}|напиш\p{L}{0,6}|го|дзвон\p{L}{0,6}|звон\p{L}{0,6}|send|give|add|dm|text|call|drop|passa|manda|dammi|scrivi|chama|donne|envoie)`;
    app = String.raw`(?:тг|тгк|телег\p{L}{0,7}|ва[тц]с\p{L}{0,5}|вайбер|whats?app|wpp|zap|snap(?:chat)?|снап\p{L}{0,4}|insta(?:gram)?|[іи]нст\p{L}{0,5}|discord|дискорд)`;
    detail = String.raw`(?:ном[еє]р\p{L}{0,5}|телефон\p{L}{0,5}|тел\.?|phone|number|num(?:ero|éro)?|${app})`;
    edge = String.raw`(?:^|[^\p{L}\p{N}])`;
    end = String.raw`(?=$|[^\p{L}\p{N}])`;
    invitation = new RegExp(`${edge}${verb}[^\\n]{0,22}${detail}${end}|` + `${edge}${detail}${end}[^\\n]{0,22}${verb}${end}|` + `${edge}давай[^\\n]{0,12}${app}${end}`, "iu");
    taggedHandle = new RegExp(`${edge}(?:${app}|line)\\s*[:：@]\\s*@?[\\w.]{3,}`, "iu");
    asianContact = /(?:加我|给我|給我|交換|交换|教えて|送って).{0,6}(?:微信|手机号|手機號|電話番号|ライン|line)|(?:微信|手机号|手機號|電話番号|ライン|line).{0,6}(?:给我|給我|交換|交换|教えて|送って)/iu;
    street = String.raw`(?:вул(?:иця)?\.?|вулиц[яі]|ул(?:иц[аые])?\.?|пров(?:улок)?\.?|пер\.|просп(?:ект)?\.?|street|st\.|road|rd\.|avenue|ave\.|rue|boulevard|via(?!\s+(?:telegram|whatsapp|instagram|email|mail))|rua|calle|strasse|straße)`;
    streetFirst = new RegExp(`${edge}${street}\\s+(?:[\\p{L}.'’–-]+[,\\s]+){1,5}\\d{1,3}${end}`, "iu");
    numberFirst = new RegExp(`${edge}\\d{1,4}\\s+(?:[\\p{L}.'’–-]+\\s+){0,3}${street}${end}|` + `${edge}\\d{1,4}\\s+${street}\\s+[\\p{L}.'’–-]+`, "iu");
    addressPhrase = /(?:^|[^\p{L}\p{N}])(?:мій|моя|мой|моя|my|mon|ma|meu|minha|mio|mia|дай|скинь|кинь|send|give|donne|manda|passa)\s+(?:домашн\p{L}*\s+)?(?:адрес\p{L}*|address|adresse|indirizzo|endere[cç]o)(?=$|[^\p{L}\p{N}])/iu;
    asianAddress = /[\p{Script=Han}]{1,10}(?:路|街|道)\d{1,4}(?:号|號)|\d{1,3}丁目\d{1,3}/u;
  });

  // client-data/tools/text/privacy_warning.js
  function createPrivacyWarning(i18n, input) {
    const panel = document.createElement("aside");
    panel.id = "textPrivacyWarning";
    panel.hidden = true;
    const message = document.createElement("p");
    message.dir = "auto";
    message.setAttribute("role", "status");
    message.setAttribute("aria-live", "polite");
    panel.appendChild(message);
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18"/>
    </svg>
  `;
    dismiss.setAttribute("aria-label", i18n.t("personal_information_dismiss"));
    dismiss.addEventListener("pointerdown", (event) => event.preventDefault());
    let dismissed = false;
    dismiss.addEventListener("click", () => {
      dismissed = true;
      panel.hidden = true;
      message.textContent = "";
      input.focus({ preventScroll: true });
    });
    panel.appendChild(dismiss);
    document.body.appendChild(panel);
    return {
      update(text) {
        const detected = privateInfoKind(text) !== null;
        if (!detected)
          dismissed = false;
        const show = !dismissed && detected;
        if (show === !panel.hidden)
          return;
        panel.hidden = !show;
        message.textContent = show ? i18n.t("personal_information_warning") : "";
      },
      reset() {
        panel.hidden = true;
        message.textContent = "";
        dismissed = false;
      }
    };
  }
  var init_privacy_warning = __esm(() => {
    init_personal_information();
  });

  // client-data/tools/text/index.js
  var exports_text = {};
  __export(exports_text, {
    boot: () => boot5,
    draw: () => draw2,
    onMessage: () => onMessage2,
    onMutationRejected: () => onMutationRejected2,
    onquit: () => onquit2,
    onstart: () => onstart2,
    press: () => press2
  });
  function createInitialText() {
    return {
      x: 0,
      y: 0,
      size: 360,
      rawSize: 160,
      oldSize: 0,
      opacity: 1,
      color: "#000",
      id: "",
      sentText: "",
      lastSending: 0,
      timeout: null
    };
  }
  function createInitialState2(ctx, input) {
    return {
      board: ctx.runtime.board,
      coordinates: ctx.runtime.coordinates,
      viewport: ctx.runtime.viewport,
      preferences: ctx.runtime.preferences,
      writes: ctx.runtime.writes,
      runtimeConfig: ctx.runtime.config,
      ids: ctx.runtime.ids,
      interaction: ctx.runtime.interaction,
      input,
      privacyWarning: createPrivacyWarning(ctx.runtime.i18n, input),
      editorOverlay: createBoardHtmlOverlay({
        board: ctx.runtime.board,
        viewport: ctx.runtime.viewport,
        element: input
      }),
      curText: createInitialText(),
      active: false,
      layoutFrame: null,
      boundTextChangeHandler: () => {},
      boundBlur: () => {}
    };
  }
  function normalizeCurrentTextPosition(state) {
    const maxBoardSize = resolveMaxBoardSize(state.runtimeConfig.serverConfig.MAX_BOARD_SIZE);
    state.curText.x = state.coordinates.toBoardCoordinate(state.curText.x);
    const normalizedY = state.coordinates.toBoardCoordinate(state.curText.y);
    state.curText.y = Math.min(Math.max(normalizedY, state.curText.size), maxBoardSize);
  }
  function isTextMessage(data) {
    if (!data || typeof data !== "object")
      return false;
    const message = data;
    if (message.tool !== toolCode2)
      return false;
    if (message.type === MutationType.CREATE) {
      return typeof message.id === "string" && typeof message.color === "string" && typeof message.size === "number" && typeof message.x === "number" && typeof message.y === "number";
    }
    return message.type === MutationType.UPDATE && typeof message.id === "string" && typeof message.txt === "string";
  }
  function isExistingTextElement(target) {
    return target instanceof SVGTextElement;
  }
  function getActiveTextElement(state) {
    if (!state.curText.id)
      return null;
    const elem = state.board.svg.getElementById(state.curText.id);
    return elem instanceof SVGTextElement ? elem : null;
  }
  function applyEditorMetrics(input, metrics) {
    input.size = 1;
    input.style.fontSize = `${metrics.fontSize}px`;
    input.style.lineHeight = `${metrics.fontSize}px`;
    input.style.caretColor = metrics.caretColor;
    input.style.fontFamily = metrics.fontFamily || "";
    input.style.fontStyle = metrics.fontStyle || "";
    input.style.fontWeight = metrics.fontWeight || "";
    input.style.letterSpacing = metrics.letterSpacing || "";
  }
  function finiteNumber(value, fallback) {
    if (value === null || value === "")
      return fallback;
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }
  function readTextFontMetrics(style) {
    return {
      fontFamily: style.getPropertyValue("font-family"),
      fontStyle: style.getPropertyValue("font-style"),
      fontWeight: style.getPropertyValue("font-weight"),
      letterSpacing: style.getPropertyValue("letter-spacing")
    };
  }
  function readSvgEditorFontSize(state, textElement, rect, style) {
    const svgFontSize = finiteNumber(textElement.getAttribute("font-size"), state.curText.size);
    const measuredTextLength = typeof textElement.getComputedTextLength === "function" ? textElement.getComputedTextLength() : 0;
    if (measuredTextLength > 0 && rect.width > 0) {
      return Math.max(1, rect.width / measuredTextLength * svgFontSize);
    }
    return Math.max(1, finiteNumber(Number.parseFloat(style.getPropertyValue("font-size")), state.viewport.boardCoordinateToLayout(svgFontSize)));
  }
  function expandedEditorClientRect(rect, fontSize) {
    return {
      left: rect.left - TEXT_INPUT_HORIZONTAL_PADDING_PX - TEXT_INPUT_BORDER_PX,
      top: rect.top - TEXT_INPUT_BORDER_PX,
      width: Math.max(TEXT_INPUT_MIN_WIDTH_PX, rect.width) + TEXT_INPUT_EXTRA_WIDTH_PX,
      height: Math.max(fontSize, rect.height) + TEXT_INPUT_BORDER_PX * 2
    };
  }
  function readSvgEditorLayoutRect(state) {
    const textElement = getActiveTextElement(state);
    if (!textElement)
      return null;
    const rect = textElement.getBoundingClientRect();
    const style = getComputedStyle(textElement);
    if (rect.width <= 0 && rect.height <= 0) {
      const layoutRect = readPendingEditorLayoutRect(state);
      if (!layoutRect)
        return null;
      applyEditorMetrics(state.input, {
        fontSize: readSvgEditorFontSize(state, textElement, rect, style),
        ...readTextFontMetrics(style),
        caretColor: style.getPropertyValue("fill") || textElement.getAttribute("fill") || state.curText.color || "#000"
      });
      return layoutRect;
    }
    const fontSize = readSvgEditorFontSize(state, textElement, rect, style);
    applyEditorMetrics(state.input, {
      fontSize,
      ...readTextFontMetrics(style),
      caretColor: style.getPropertyValue("fill") || textElement.getAttribute("fill") || state.curText.color || "#000"
    });
    return state.viewport.clientRectToLayoutRect(expandedEditorClientRect(rect, fontSize));
  }
  function syncSvgEditorLayout(state) {
    state.editorOverlay.syncLayoutRect(() => readSvgEditorLayoutRect(state));
  }
  function readPendingEditorLayoutRect(state) {
    if (!state.active)
      return null;
    const textRect = state.viewport.boardRectToLayoutRect({
      x: state.curText.x,
      y: state.curText.y - state.curText.size,
      width: 0,
      height: state.curText.size
    });
    const fontSize = Math.max(1, textRect.height);
    applyEditorMetrics(state.input, {
      fontSize,
      fontFamily: "serif",
      caretColor: state.curText.color || "#000"
    });
    return {
      left: textRect.left - TEXT_INPUT_HORIZONTAL_PADDING_PX - TEXT_INPUT_BORDER_PX,
      top: textRect.top - TEXT_INPUT_BORDER_PX,
      width: TEXT_INPUT_MIN_WIDTH_PX + TEXT_INPUT_EXTRA_WIDTH_PX,
      height: fontSize + TEXT_INPUT_BORDER_PX * 2
    };
  }
  function syncPendingEditorLayout(state) {
    state.editorOverlay.syncLayoutRect(() => readPendingEditorLayoutRect(state));
  }
  function syncEditorLayoutNow(state) {
    if (!state.active)
      return;
    const textElement = getActiveTextElement(state);
    if (textElement)
      syncSvgEditorLayout(state);
    else
      syncPendingEditorLayout(state);
  }
  function scheduleEditorLayout(state) {
    if (!state.active || state.layoutFrame !== null)
      return;
    state.layoutFrame = window.requestAnimationFrame(() => {
      state.layoutFrame = null;
      syncEditorLayoutNow(state);
    });
  }
  function blurEditor(state) {
    if (state.active)
      return;
    state.editorOverlay.hide();
    state.input.style.top = "-1000px";
  }
  function stopEdit(state) {
    state.privacyWarning.reset();
    state.input.removeEventListener("input", state.boundTextChangeHandler);
    state.input.removeEventListener("keyup", state.boundTextChangeHandler);
    state.input.removeEventListener("blur", state.boundTextChangeHandler);
    state.input.removeEventListener("blur", state.boundBlur);
    if (state.layoutFrame !== null) {
      window.cancelAnimationFrame(state.layoutFrame);
      state.layoutFrame = null;
    }
    if (state.curText.timeout !== null) {
      clearTimeout(state.curText.timeout);
      state.curText.timeout = null;
    }
    try {
      state.input.blur();
    } catch {}
    state.active = false;
    blurEditor(state);
    state.curText.id = "";
    state.curText.sentText = "";
    state.input.value = "";
  }
  function startEdit(state) {
    state.active = true;
    state.privacyWarning.update(state.input.value);
    syncEditorLayoutNow(state);
    state.input.focus();
    state.input.addEventListener("input", state.boundTextChangeHandler);
    state.input.addEventListener("keyup", state.boundTextChangeHandler);
    state.input.addEventListener("blur", state.boundTextChangeHandler);
    state.input.addEventListener("blur", state.boundBlur);
  }
  function editOldText(state, elem) {
    state.curText.id = elem.id;
    state.curText.sentText = elem.textContent || "";
    state.curText.size = Number(elem.getAttribute("font-size")) || state.curText.size;
    state.curText.x = Number(elem.getAttribute("x")) || state.curText.x;
    state.curText.y = Number(elem.getAttribute("y")) || state.curText.y;
    state.curText.opacity = Number(elem.getAttribute("opacity")) || 1;
    state.curText.color = elem.getAttribute("fill") || "#000";
    state.input.value = elem.textContent || "";
    startEdit(state);
  }
  function createTextMessage(state) {
    return {
      tool: toolCode2,
      type: MutationType.CREATE,
      id: state.curText.id,
      color: state.curText.color,
      size: state.curText.size,
      opacity: state.curText.opacity,
      x: state.curText.x,
      y: state.curText.y
    };
  }
  function updateTextMessage(state) {
    return {
      tool: toolCode2,
      type: MutationType.UPDATE,
      id: state.curText.id,
      txt: truncateText(state.input.value)
    };
  }
  function textChangeHandler(state, evt) {
    if (evt instanceof KeyboardEvent && evt.key === "Enter") {
      state.curText.y += 1.5 * state.curText.size;
      normalizeCurrentTextPosition(state);
      stopEdit(state);
      startEdit(state);
      return;
    }
    if (evt instanceof KeyboardEvent && evt.key === "Escape") {
      stopEdit(state);
      return;
    }
    const nextText = truncateText(state.input.value);
    if (state.input.value !== nextText)
      state.input.value = nextText;
    if (evt.type === "input")
      state.privacyWarning.update(nextText);
    if (state.curText.id === "" && nextText !== "") {
      state.curText.id = state.ids.generateUID("t");
      state.writes.drawAndSend(createTextMessage(state));
    }
    const activeTextElement = getActiveTextElement(state);
    if (activeTextElement)
      activeTextElement.textContent = nextText;
    scheduleEditorLayout(state);
    if (performance.now() - state.curText.lastSending <= 100) {
      if (state.curText.timeout !== null)
        clearTimeout(state.curText.timeout);
      state.curText.timeout = window.setTimeout(() => {
        textChangeHandler(state, evt);
      }, 500);
      return;
    }
    if (state.curText.id === "" || state.curText.sentText === nextText)
      return;
    state.writes.drawAndSend(updateTextMessage(state));
    state.curText.sentText = nextText;
    state.curText.lastSending = performance.now();
  }
  function updateActiveEditorText(state, id, text) {
    if (!state.active || state.curText.id !== id)
      return;
    state.input.value = text;
    state.curText.sentText = text;
    state.privacyWarning.update(text);
    scheduleEditorLayout(state);
  }
  function messageTargetsActiveText(message, type, activeId) {
    if (message.type === type && message.id === activeId) {
      return true;
    }
    if (!Array.isArray(message._children))
      return false;
    for (const child of message._children) {
      if (!child || typeof child !== "object")
        continue;
      const record = child;
      if (record.type === type && record.id === activeId)
        return true;
    }
    return false;
  }
  function createTextField(state, fieldData) {
    const elem = state.board.createSVGElement("text");
    elem.id = fieldData.id;
    elem.setAttribute("x", String(fieldData.x || 0));
    elem.setAttribute("y", String(fieldData.y || 0));
    elem.setAttribute("font-size", String(fieldData.size || 0));
    elem.setAttribute("fill", fieldData.color || "#000");
    elem.setAttribute("opacity", String(Math.max(0.1, Math.min(1, Number(fieldData.opacity) || 1))));
    state.board.drawingArea.appendChild(elem);
    return elem;
  }
  function boot5(ctx) {
    const input = document.createElement("input");
    input.id = "textToolInput";
    input.type = "text";
    input.setAttribute("autocomplete", "off");
    const state = createInitialState2(ctx, input);
    state.boundTextChangeHandler = (evt) => textChangeHandler(state, evt);
    state.boundBlur = () => blurEditor(state);
    return state;
  }
  function draw2(state, data, isLocal) {
    state.interaction.drawingEvent = true;
    if (!isTextMessage(data)) {
      logFrontendEvent("error", "tool.text.draw_invalid_type", {
        mutationType: data?.type,
        message: data
      });
      return;
    }
    if (data.type === MutationType.CREATE) {
      createTextField(state, data);
      return;
    }
    if (data.type === MutationType.UPDATE) {
      const textField = document.getElementById(data.id);
      if (!textField || String(textField.tagName).toLowerCase() !== "text") {
        logFrontendEvent("warn", "tool.text.update_missing_target", {
          id: data.id
        });
        return;
      }
      textField.textContent = data.txt;
      if (!isLocal)
        updateActiveEditorText(state, data.id, data.txt);
      return;
    }
  }
  function onMessage2(state, message) {
    if (!state.active)
      return;
    const activeId = state.curText.id;
    if (message.type === MutationType.CLEAR || messageTargetsActiveText(message, MutationType.DELETE, activeId)) {
      stopEdit(state);
      return;
    }
    if (message.tool === toolCode2 && message.type === MutationType.UPDATE && message.id === activeId && typeof message.txt === "string") {
      updateActiveEditorText(state, activeId, message.txt);
      return;
    }
    if (message.tool === TOOL_CODE_BY_ID.hand && messageTargetsActiveText(message, MutationType.UPDATE, activeId)) {
      scheduleEditorLayout(state);
    }
  }
  function press2(state, x, y, evt, isTouchEvent) {
    if (evt.target === state.input)
      return;
    if (isExistingTextElement(evt.target)) {
      editOldText(state, evt.target);
      evt.preventDefault();
      return;
    }
    state.curText.rawSize = state.preferences.getSize();
    state.curText.size = clampSize(Math.round(state.curText.rawSize * 1.5 + 120));
    state.curText.opacity = state.preferences.getOpacity();
    state.curText.color = state.preferences.getColor();
    state.curText.x = x;
    state.curText.y = y + state.curText.size / 2;
    normalizeCurrentTextPosition(state);
    stopEdit(state);
    startEdit(state);
    evt.preventDefault();
  }
  function onstart2(state) {
    state.curText.oldSize = state.preferences.getSize();
    state.preferences.setSize(state.curText.rawSize);
  }
  function onquit2(state) {
    stopEdit(state);
    state.preferences.setSize(state.curText.oldSize);
  }
  function onMutationRejected2(state, message) {
    if (message.id === state.curText.id) {
      stopEdit(state);
    }
  }
  var TEXT_INPUT_BORDER_PX = 1, TEXT_INPUT_CARET_ROOM_PX = 3, TEXT_INPUT_HORIZONTAL_PADDING_PX = 2, TEXT_INPUT_EXTRA_WIDTH_PX, TEXT_INPUT_MIN_WIDTH_PX = 12, toolCode2;
  var init_text = __esm(() => {
    init_board_html_overlay();
    init_message_common();
    init_mutation_type();
    init_tool_order();
    init_privacy_warning();
    TEXT_INPUT_EXTRA_WIDTH_PX = TEXT_INPUT_HORIZONTAL_PADDING_PX * 2 + TEXT_INPUT_BORDER_PX * 2 + TEXT_INPUT_CARET_ROOM_PX;
    toolCode2 = TOOL_CODE_BY_ID["text"];
  });

  // client-data/tools/eraser/index.js
  var exports_eraser = {};
  __export(exports_eraser, {
    boot: () => boot6,
    deleteBoardElementById: () => deleteBoardElementById,
    draw: () => draw3,
    move: () => move2,
    press: () => press3,
    release: () => release2
  });
  function isElement(elem) {
    return !!(elem && typeof elem === "object" && ("parentNode" in elem));
  }
  function isErasableElement(elem) {
    return !!(isElement(elem) && typeof elem.id === "string" && elem.id !== "");
  }
  function inDrawingArea(state, elem) {
    return isElement(elem) && state.board.drawingArea.contains(elem);
  }
  function resolveTarget(evt) {
    let target = evt.target;
    if (evt.type === "touchmove" || evt.type === "touchstart") {
      const touch = evt.touches && evt.touches[0];
      if (touch) {
        target = document.elementFromPoint(touch.clientX, touch.clientY);
      }
    }
    return target;
  }
  function createDeleteMessage(id) {
    return {
      tool: toolCode3,
      type: MutationType.DELETE,
      id
    };
  }
  function press3(state, x, y, evt) {
    evt.preventDefault();
    state.erasing = true;
    move2(state, x, y, evt);
  }
  function resolveTargetAtPoint(state, x, y) {
    const children = state.board.drawingArea.children;
    for (let index = children.length - 1;index >= 0; index--) {
      const element = children[index];
      if (!isErasableElement(element))
        continue;
      let bbox = null;
      try {
        bbox = element.getBBox();
      } catch (_) {
        continue;
      }
      const stroke = Number(element.getAttribute("stroke-width")) || 0;
      const padding = stroke / 2;
      if (x >= bbox.x - padding && x <= bbox.x + bbox.width + padding && y >= bbox.y - padding && y <= bbox.y + bbox.height + padding) {
        return element;
      }
    }
    return null;
  }
  function move2(state, x, y, evt) {
    let target = resolveTarget(evt);
    if (target === null || target === state.board.svg || target === state.board.drawingArea || !isErasableElement(target) || !inDrawingArea(state, target)) {
      target = resolveTargetAtPoint(state, x, y);
    }
    if (state.erasing && target !== null && isErasableElement(target)) {
      state.writes.drawAndSend(createDeleteMessage(target.id));
    }
  }
  function release2(state) {
    state.erasing = false;
  }
  function draw3(state, data) {
    if (getMutationType(data) !== MutationType.DELETE) {
      logFrontendEvent("error", "tool.eraser.draw_invalid_type", {
        mutationType: data?.type,
        message: data
      });
      return;
    }
    if (!data.id) {
      logFrontendEvent("error", "tool.eraser.delete_missing_id", {
        message: data
      });
      return;
    }
    deleteBoardElementById(state.board, data.id);
  }
  function deleteBoardElementById(board, id) {
    const elem = board.svg.getElementById(id);
    if (elem === null || elem.parentNode !== board.drawingArea) {
      logFrontendEvent("warn", "tool.eraser.delete_missing_target", { id });
    } else {
      board.drawingArea.removeChild(elem);
    }
  }
  function boot6(ctx) {
    return {
      board: ctx.runtime.board,
      writes: ctx.runtime.writes,
      erasing: false,
      mouseCursor: `url('${ctx.assetUrl("cursor.svg")}') 8 24, crosshair`
    };
  }
  var toolCode3;
  var init_eraser = __esm(() => {
    init_message_tool_metadata();
    init_tool_order();
    toolCode3 = TOOL_CODE_BY_ID["eraser"];
  });

  // client-data/js/board_export.js
  function selectionBounds(svg, elements) {
    const viewport = svg.getScreenCTM();
    if (!viewport)
      return null;
    const toBoard = viewport.inverse();
    let bounds = null;
    for (const element of elements) {
      const local = measureSvgElementLocalBounds(element);
      const toScreen = element.getScreenCTM();
      if (!local || !toScreen)
        continue;
      const style = getComputedStyle(element);
      const padding = style.stroke === "none" ? 0 : (Number.parseFloat(style.strokeWidth) || 0) / 2;
      bounds = extendBoundsWithBounds(bounds, message_common_default.applyTransformToBounds({
        minX: local.minX - padding,
        minY: local.minY - padding,
        maxX: local.maxX + padding,
        maxY: local.maxY + padding
      }, toBoard.multiply(toScreen)));
    }
    return bounds;
  }
  function boardSvgText(runtime, selection) {
    runtime.toolRegistry.flushPendingDraws();
    const { svg, drawingArea } = runtime.board;
    const selected = selection && new Set(selection);
    const elements = selected ? Array.from(drawingArea.children).filter((element) => selected.has(element)) : null;
    const bounds = elements ? selectionBounds(svg, elements) : null;
    if (elements && !bounds)
      return null;
    const x = bounds?.minX ?? 0;
    const y = bounds?.minY ?? 0;
    const width = bounds ? Math.max(1, bounds.maxX - x) : svg.width.baseVal.value;
    const height = bounds ? Math.max(1, bounds.maxY - y) : svg.height.baseVal.value;
    const copy = svg.cloneNode(false);
    copy.removeAttribute("style");
    copy.setAttribute("viewBox", `${x} ${y} ${width} ${height}`);
    copy.setAttribute("width", String(width * DEFAULT_BOARD_SCALE));
    copy.setAttribute("height", String(height * DEFAULT_BOARD_SCALE));
    const drawingCopy = drawingArea.cloneNode(!elements);
    if (elements) {
      for (const element of elements)
        drawingCopy.appendChild(element.cloneNode(true));
    }
    copy.appendChild(drawingCopy);
    const styleNode = document.createElementNS(svg.namespaceURI, "style");
    styleNode.textContent = Array.from(document.styleSheets).filter((stylesheet) => stylesheet.href && /\/(?:tools\/.*|board)\.css(?:\?|$)/.test(stylesheet.href)).flatMap((stylesheet) => Array.from(stylesheet.cssRules)).filter((rule) => rule instanceof CSSStyleRule && (drawingCopy.matches(rule.selectorText) || drawingCopy.querySelector(rule.selectorText))).map((rule) => rule.cssText).join(`
`);
    copy.appendChild(styleNode);
    return copy.outerHTML;
  }
  function downloadBoardSvg(runtime, selection) {
    const text = boardSvgText(runtime, selection);
    if (text === null)
      return;
    const blob = new Blob([text], {
      type: "image/svg+xml;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${runtime.identity.boardName}${selection ? "-selection" : ""}.svg`;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }
  var init_board_export = __esm(() => {
    init_board_extent();
    init_board_viewport();
    init_message_common();
  });

  // client-data/js/intersect.js
  function transformedBBox(element) {
    const bbox = element instanceof SVGSVGElement ? {
      x: element.x.baseVal.value,
      y: element.y.baseVal.value,
      width: element.width.baseVal.value,
      height: element.height.baseVal.value
    } : element.getBBox();
    let matrix = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
    for (let i = 0;i < element.transform.baseVal.numberOfItems; i++) {
      const transform = element.transform.baseVal[i];
      if (transform?.type === SVGTransform.SVG_TRANSFORM_MATRIX) {
        matrix = transform.matrix;
        break;
      }
    }
    return {
      r: [
        matrix.a * bbox.x + matrix.c * bbox.y + matrix.e,
        matrix.b * bbox.x + matrix.d * bbox.y + matrix.f
      ],
      a: [matrix.a * bbox.width, matrix.b * bbox.width],
      b: [matrix.c * bbox.height, matrix.d * bbox.height]
    };
  }

  // client-data/tools/hand/index.js
  var exports_hand = {};
  __export(exports_hand, {
    boot: () => boot7,
    draw: () => draw4,
    flushPendingDraws: () => flushPendingDraws2,
    getTouchPolicy: () => getTouchPolicy,
    move: () => move3,
    onEditAccessChange: () => onEditAccessChange,
    onSocketDisconnect: () => onSocketDisconnect2,
    onquit: () => onquit3,
    onstart: () => onstart3,
    press: () => press4,
    release: () => release3,
    touchListenerOptions: () => touchListenerOptions
  });
  function isSelectableElement(target) {
    return !!(target && typeof target === "object" && ("id" in target) && ("transform" in target) && ("getBBox" in target));
  }
  function isMatchableTarget(target) {
    return !!(target && typeof target === "object" && ("matches" in target));
  }
  function handMessageCandidate(value) {
    return value && typeof value === "object" ? value : null;
  }
  function isTransformState(value) {
    if (!value || typeof value !== "object")
      return false;
    const transform = value;
    return typeof transform.a === "number" && typeof transform.b === "number" && typeof transform.c === "number" && typeof transform.d === "number" && typeof transform.e === "number" && typeof transform.f === "number";
  }
  function isBatchMessage(value) {
    const message = handMessageCandidate(value);
    return !!message && Array.isArray(message._children);
  }
  function isHandChildMessage(child) {
    const message = handMessageCandidate(child);
    if (!message || typeof message.id !== "string")
      return false;
    switch (message.type) {
      case MutationType.UPDATE:
        return isTransformState(message.transform);
      case MutationType.DELETE:
        return true;
      case MutationType.COPY:
        return typeof message.newid === "string";
      default:
        return false;
    }
  }
  function isHandRenderableMessage(value) {
    if (isBatchMessage(value))
      return value._children.every(isHandChildMessage);
    return isHandChildMessage(value);
  }
  function createUpdateChildMessage(id, transform) {
    return {
      type: MutationType.UPDATE,
      id,
      transform
    };
  }
  function createDeleteChildMessage(id) {
    return {
      type: MutationType.DELETE,
      id
    };
  }
  function createCopyChildMessage(id, newid) {
    return {
      type: MutationType.COPY,
      id,
      newid
    };
  }
  function createBatchMessage(children) {
    return {
      tool: TOOL_CODE_BY_ID.hand,
      _children: children
    };
  }
  function createInitialState3(Tools, assetUrl) {
    return {
      Tools,
      assetUrl,
      selectorStates: {
        pointing: 0,
        selecting: 1,
        transform: 2
      },
      selected: null,
      selectedEls: [],
      selectionRect: null,
      selectionChrome: null,
      selectionOverlay: null,
      initialSelectionRect: null,
      currentTransform: null,
      transformElements: [],
      transformPreview: null,
      selectorState: 0,
      selectionRunId: 0,
      lastSent: 0,
      blockedSelectionButtons: Tools.config.serverConfig.BLOCKED_SELECTION_BUTTONS || [],
      selectionButtons: [],
      boundDeleteShortcut: () => {},
      boundDuplicateShortcut: () => {},
      secondary: null
    };
  }
  function selectionActionButtonY(rect, buttonHeight, scale) {
    const gap = 3 / scale;
    const preferred = rect.y - buttonHeight / scale - gap;
    const visibleTop = (document.documentElement.scrollTop || 0) / scale;
    if (preferred >= visibleTop)
      return preferred;
    return rect.y + rect.height + gap;
  }
  function selectionActionButtonX(state, preferred) {
    const menu = document.getElementById("menu");
    const rect = menu && typeof menu.getBoundingClientRect === "function" && menu.getBoundingClientRect();
    if (!rect || rect.right <= 0)
      return preferred;
    const boardRect = state.Tools.viewport.clientRectToBoardRect({
      left: rect.right + 4,
      top: 0,
      width: 0,
      height: 0
    });
    return Math.max(preferred, boardRect.x);
  }
  function createActionButton(state, name, icon, index, onClick, options) {
    return createButton(state, name, icon, 24, 24, (me, rect, scale) => ({
      x: selectionActionButtonX(state, rect.x) + (options?.requiresEdit === false && !state.Tools.permissions.canEdit ? 0 : index * (me.origWidth + 2) / scale),
      y: selectionActionButtonY(rect, me.origHeight, scale),
      width: me.origWidth / scale,
      height: me.origHeight / scale
    }), onClick, options);
  }
  function createState(Tools, assetUrl) {
    const state = createInitialState3(Tools, assetUrl);
    state.selectionChrome = createSelectionChrome();
    state.selectionOverlay = createBoardHtmlOverlay({
      board: Tools.board,
      viewport: Tools.viewport,
      element: state.selectionChrome
    });
    state.selectionButtons = [
      createActionButton(state, "delete", "delete", 0, () => deleteSelection(state)),
      createActionButton(state, "duplicate", "duplicate", 1, () => duplicateSelection(state)),
      createButton(state, "scaleHandle", "handle", 14, 14, (me, rect, scale) => {
        return {
          x: rect.x + rect.width - me.origWidth / (2 * scale),
          y: rect.y + rect.height - me.origHeight / (2 * scale),
          width: me.origWidth / scale,
          height: me.origHeight / scale
        };
      }, (x, y, evt) => startScalingTransform(state, x, y, evt)),
      createActionButton(state, "download", "../download/icon", 2, () => downloadBoardSvg(state.Tools, state.selectedEls), { label: Tools.i18n.t("download"), requiresEdit: false })
    ];
    state.blockedSelectionButtons.forEach((buttonIndex) => {
      if (typeof buttonIndex === "number") {
        delete state.selectionButtons[buttonIndex];
      }
    });
    state.boundDeleteShortcut = (e) => deleteShortcut(state, e);
    state.boundDuplicateShortcut = (e) => duplicateShortcut(state, e);
    state.secondary = {
      name: "Selector",
      icon: "tools/hand/selector.svg",
      active: false,
      switch: () => switchTool(state)
    };
    return state;
  }
  function getParentMathematics(el) {
    if (!isSelectableElement(el))
      return null;
    let selected = el;
    for (let parent = el.parentElement;parent; parent = parent.parentElement) {
      if (isSelectableElement(parent) && parent.tagName === "svg" && parent.getAttribute("class") === "MathElement")
        selected = parent;
    }
    return selected;
  }
  function deleteSelection(state) {
    if (!state.Tools.permissions.canEdit || state.selectedEls.length === 0)
      return;
    const msgs = state.selectedEls.map((el) => createDeleteChildMessage(el.id));
    state.Tools.writes.drawAndSend(createBatchMessage(msgs));
    clearSelection(state);
  }
  function duplicateSelection(state) {
    if (!state.Tools.permissions.canEdit || state.selectorState !== state.selectorStates.pointing || state.selectedEls.length === 0) {
      return;
    }
    const msgs = [];
    for (let i = 0;i < state.selectedEls.length; i++) {
      const selectedElement = state.selectedEls[i];
      if (!selectedElement)
        continue;
      const id = selectedElement.id;
      msgs[i] = createCopyChildMessage(id, state.Tools.ids.generateUID(id[0]));
    }
    state.Tools.writes.drawAndSend(createBatchMessage(msgs));
  }
  function createSelectionChrome() {
    const element = document.createElement("div");
    element.id = "selectionRectOverlay";
    element.className = "hand-selection-rect";
    element.style.display = "none";
    return element;
  }
  function getPointerCoordinate(event, axis) {
    if ("changedTouches" in event) {
      const touch = event.changedTouches[0];
      return touch ? touch[axis] || 0 : 0;
    }
    return event[axis] || 0;
  }
  function stopSelectionButtonEvent(event) {
    event.preventDefault();
    event.stopPropagation();
  }
  function eventBoardPoint(state, event) {
    return {
      x: state.Tools.viewport.pageCoordinateToBoard(getPointerCoordinate(event, "pageX")),
      y: state.Tools.viewport.pageCoordinateToBoard(getPointerCoordinate(event, "pageY"))
    };
  }
  function createButton(state, name, icon, width, height, drawCallback, clickCallback, { label, requiresEdit = true } = {}) {
    const element = document.createElement("button");
    element.id = `selectionButton-${name}`;
    element.className = "hand-selection-button";
    element.type = "button";
    element.setAttribute("aria-label", label ?? name);
    if (label)
      element.title = label;
    element.style.display = "none";
    const glyph = createUiIcon("selection-icon");
    setUiIconUrl(glyph, state.assetUrl(`${icon}.svg`));
    element.appendChild(glyph);
    const button = {
      overlay: createBoardHtmlOverlay({
        board: state.Tools.board,
        viewport: state.Tools.viewport,
        element
      }),
      origWidth: width,
      origHeight: height,
      requiresEdit,
      drawCallback
    };
    function runAction(event) {
      if (requiresEdit && !state.Tools.permissions.canEdit)
        return;
      const point = eventBoardPoint(state, event);
      clickCallback(point.x, point.y, event);
    }
    element.addEventListener("mousedown", (event) => {
      stopSelectionButtonEvent(event);
      if (name === "scaleHandle")
        runAction(event);
    });
    element.addEventListener("touchstart", (event) => {
      stopSelectionButtonEvent(event);
      if (name === "scaleHandle")
        runAction(event);
    }, { passive: false });
    element.addEventListener("click", (event) => {
      stopSelectionButtonEvent(event);
      if (name !== "scaleHandle")
        runAction(event);
    });
    return button;
  }
  function getCurrentScale(state) {
    const rawScale = state.Tools.viewport.getScale();
    return Number.isFinite(rawScale) && rawScale > 0 ? rawScale : 1;
  }
  function transformedBBoxToBoardRect(bbox) {
    const x1 = bbox.r[0];
    const y1 = bbox.r[1];
    const x2 = bbox.r[0] + bbox.a[0];
    const y2 = bbox.r[1] + bbox.a[1];
    const x3 = bbox.r[0] + bbox.b[0];
    const y3 = bbox.r[1] + bbox.b[1];
    const x4 = bbox.r[0] + bbox.a[0] + bbox.b[0];
    const y4 = bbox.r[1] + bbox.a[1] + bbox.b[1];
    const left = Math.min(x1, x2, x3, x4);
    const top = Math.min(y1, y2, y3, y4);
    const right = Math.max(x1, x2, x3, x4);
    const bottom = Math.max(y1, y2, y3, y4);
    return {
      x: left,
      y: top,
      width: right - left,
      height: bottom - top
    };
  }
  function syncSelectionChrome(state) {
    state.selectionOverlay.syncBoardRect(() => state.selectionRect);
  }
  function showSelectionButtons(state) {
    syncSelectionChrome(state);
    const canEdit = state.Tools.permissions.canEdit;
    for (let i = 0;i < state.selectionButtons.length; i++) {
      const button = state.selectionButtons[i];
      if (!button)
        continue;
      if (button.requiresEdit && !canEdit) {
        button.overlay.hide();
        continue;
      }
      button.overlay.syncBoardRect(() => state.selectionRect ? button.drawCallback(button, state.selectionRect, getCurrentScale(state)) : null);
    }
  }
  function hideSelectionButtons(state) {
    for (let i = 0;i < state.selectionButtons.length; i++) {
      const button = state.selectionButtons[i];
      if (button)
        button.overlay.hide();
    }
  }
  function hideSelectionUI(state) {
    hideSelectionButtons(state);
    state.selectionOverlay.hide();
    state.selectionRect = null;
  }
  function clearSelection(state) {
    flushPendingDraws2(state);
    state.selectionRunId += 1;
    state.selected = null;
    state.selectedEls = [];
    state.transformElements = [];
    state.initialSelectionRect = null;
    state.currentTransform = null;
    state.selectorState = state.selectorStates.pointing;
    hideSelectionUI(state);
  }
  function ensureCurrentSelection(state) {
    let current = state.selectedEls.length !== 0;
    for (let i = 0;current && i < state.selectedEls.length; i++) {
      const element = state.selectedEls[i];
      current = !!element && state.Tools.board.svg.getElementById(element.id) === element;
    }
    if (current)
      return true;
    clearSelection(state);
    return false;
  }
  function captureTransforms(state) {
    state.transformElements = state.selectedEls.map((el) => {
      const { a, b, c, d, e, f } = getTransformMatrix(state, el);
      return { a, b, c, d, e, f };
    });
    state.initialSelectionRect = state.selectionRect;
  }
  function startMovingElements(state, x, y, evt) {
    evt.preventDefault();
    if (!ensureCurrentSelection(state))
      return;
    state.selectionRunId += 1;
    state.selectorState = state.selectorStates.transform;
    state.currentTransform = (moveX, moveY, force) => moveSelection(state, moveX, moveY, force);
    state.selected = { x, y };
    captureTransforms(state);
  }
  function startScalingTransform(state, _x, _y, evt) {
    evt.preventDefault();
    if (!ensureCurrentSelection(state))
      return;
    hideSelectionButtons(state);
    state.selectionRunId += 1;
    state.selectorState = state.selectorStates.transform;
    state.selected = state.selectionRect;
    captureTransforms(state);
    state.currentTransform = (moveX, moveY, force) => scaleSelection(state, moveX, moveY, force);
  }
  function startSelector(state, x, y, evt) {
    evt.preventDefault();
    state.selectionRunId += 1;
    state.selected = { x, y };
    state.selectedEls = [];
    state.selectorState = state.selectorStates.selecting;
    state.selectionRect = { x, y, width: 0, height: 0 };
    syncSelectionChrome(state);
  }
  function getSelectableElements(state) {
    const elements = state.Tools.board.drawingArea.children;
    const selectable = [];
    for (let i = 0;i < elements.length; i++) {
      const element = elements[i];
      if (element && isSelectableElement(element)) {
        selectable.push(element);
      }
    }
    return selectable;
  }
  function getSelectionViewportRect(state) {
    if (!state.selectionRect)
      return null;
    const viewportRect = state.Tools.viewport.boardRectToViewportRect(state.selectionRect);
    return viewportRect.right > viewportRect.left && viewportRect.bottom > viewportRect.top ? viewportRect : null;
  }
  function selectionRectRootMargin(rect) {
    const viewportWidth = document.documentElement.clientWidth || window.innerWidth || 0;
    const viewportHeight = document.documentElement.clientHeight || window.innerHeight || 0;
    if (viewportWidth <= 0 || viewportHeight <= 0)
      return null;
    const left = Math.max(0, Math.min(viewportWidth, rect.left));
    const top = Math.max(0, Math.min(viewportHeight, rect.top));
    const right = Math.max(0, Math.min(viewportWidth, rect.right));
    const bottom = Math.max(0, Math.min(viewportHeight, rect.bottom));
    if (right <= left || bottom <= top)
      return null;
    return `${-top}px ${right - viewportWidth}px ${bottom - viewportHeight}px ${-left}px`;
  }
  function calculateSelectionWithIntersectionObserver(state, selectable) {
    if (selectable.length === 0)
      return Promise.resolve([]);
    if (typeof IntersectionObserver !== "function")
      return Promise.resolve([]);
    const viewportRect = getSelectionViewportRect(state);
    if (!viewportRect)
      return Promise.resolve([]);
    const { left, top, right, bottom } = viewportRect;
    const rootMargin = selectionRectRootMargin(viewportRect);
    if (!rootMargin)
      return Promise.resolve([]);
    return new Promise((resolve) => {
      const selected = new Set;
      let settled = false;
      const seen = new Set;
      let observer = null;
      let timeout = 0;
      function collect(entries) {
        for (let index = 0;index < entries.length; index++) {
          const entry = entries[index];
          if (!entry)
            continue;
          seen.add(entry.target);
          if (!entry.isIntersecting)
            continue;
          const bounds = entry.boundingClientRect;
          if (bounds.left >= left && bounds.top >= top && bounds.right <= right && bounds.bottom <= bottom) {
            selected.add(entry.target);
          }
        }
      }
      function finish(value) {
        if (settled)
          return;
        settled = true;
        if (observer)
          observer.disconnect();
        window.clearTimeout(timeout);
        resolve(value);
      }
      observer = new IntersectionObserver((entries) => {
        collect(entries);
        if (seen.size >= selectable.length) {
          finish(selectable.filter((element) => selected.has(element)));
        }
      }, {
        root: null,
        rootMargin,
        threshold: 0
      });
      timeout = window.setTimeout(() => {
        if (!observer) {
          finish([]);
          return;
        }
        collect(observer.takeRecords());
        finish(seen.size >= selectable.length ? selectable.filter((element) => selected.has(element)) : []);
      }, INTERSECTION_SELECTION_TIMEOUT_MS);
      for (let index = 0;index < selectable.length; index++) {
        const element = selectable[index];
        if (element)
          observer.observe(element);
      }
    });
  }
  function finishSelection(state, selected, runId) {
    if (runId !== state.selectionRunId)
      return;
    state.selectedEls = selected;
    if (state.selectedEls.length === 0)
      hideSelectionUI(state);
    else
      showSelectionButtons(state);
  }
  function selectElementsInSelectionRect(state, runId) {
    return calculateSelectionWithIntersectionObserver(state, getSelectableElements(state)).then((selected) => finishSelection(state, selected, runId));
  }
  function moveSelection(state, x, y, force) {
    if (!state.selected || !("x" in state.selected) || !state.initialSelectionRect)
      return;
    if (!ensureCurrentSelection(state))
      return;
    const dx = x - state.selected.x;
    const dy = y - state.selected.y;
    const msgs = state.selectedEls.map((el, i) => {
      const oldTransform = state.transformElements[i];
      if (!oldTransform) {
        throw new Error("Mover: Missing transform state while moving.");
      }
      return createUpdateChildMessage(el.id, {
        a: oldTransform.a,
        b: oldTransform.b,
        c: oldTransform.c,
        d: oldTransform.d,
        e: dx + oldTransform.e,
        f: dy + oldTransform.f
      });
    });
    state.selectionRect = {
      ...state.initialSelectionRect,
      x: state.initialSelectionRect.x + dx,
      y: state.initialSelectionRect.y + dy
    };
    syncSelectionChrome(state);
    dispatchTransform(state, createBatchMessage(msgs), force);
  }
  function scaleSelection(state, x, y, force) {
    const origin = state.initialSelectionRect;
    if (!origin || !origin.width || !origin.height)
      return;
    if (!ensureCurrentSelection(state))
      return;
    const rx = (x - origin.x) / origin.width;
    const ry = (y - origin.y) / origin.height;
    const msgs = state.selectedEls.map((el, i) => {
      const oldTransform = state.transformElements[i];
      if (!oldTransform) {
        throw new Error("Mover: Missing transform state while scaling.");
      }
      return createUpdateChildMessage(el.id, {
        a: oldTransform.a * rx,
        b: oldTransform.b,
        c: oldTransform.c,
        d: oldTransform.d * ry,
        e: origin.x * (1 - rx) + oldTransform.e * rx,
        f: origin.y * (1 - ry) + oldTransform.f * ry
      });
    });
    state.selectionRect = {
      x: Math.min(origin.x, x),
      y: Math.min(origin.y, y),
      width: Math.abs(x - origin.x),
      height: Math.abs(y - origin.y)
    };
    syncSelectionChrome(state);
    dispatchTransform(state, createBatchMessage(msgs), force);
  }
  function dispatchTransform(state, msg, force) {
    const validation = validateTransformBatch(state, msg);
    if (!validation.ok)
      return;
    const now = performance.now();
    if (force || now - state.lastSent > 70) {
      state.lastSent = now;
      flushPendingDraws2(state);
      if (state.Tools.writes.drawAndSend(msg) !== false) {
        state.Tools.viewport.ensureBoardExtentForBounds(validation.bounds);
      }
    } else {
      state.transformPreview ??= state.selectedEls.map((element) => ({
        element,
        transform: element.getAttribute("transform")
      }));
      for (const child of msg._children)
        drawHandChild(state, child);
      state.Tools.viewport.ensureBoardExtentForBounds(validation.bounds);
    }
  }
  function flushPendingDraws2(state) {
    const preview = state.transformPreview;
    if (!preview)
      return;
    state.transformPreview = null;
    for (const { element, transform } of preview) {
      if (state.Tools.board.svg.getElementById(element.id) !== element)
        continue;
      if (transform === null)
        element.removeAttribute("transform");
      else
        element.setAttribute("transform", transform);
    }
  }
  function validateTransformBatch(state, msg) {
    const maxBoardSize = state.Tools.config.serverConfig.MAX_BOARD_SIZE;
    let bounds = null;
    for (let index = 0;index < msg._children.length; index++) {
      const child = msg._children[index];
      if (child?.type !== MutationType.UPDATE)
        continue;
      const element = state.Tools.board.svg.getElementById(child.id);
      if (!isSelectableElement(element))
        return { ok: false };
      const effectiveBounds = measureSvgElementBoundsAfterTransform(element, child.transform);
      if (message_common_default.isBoundsInvalid(effectiveBounds, maxBoardSize)) {
        return { ok: false };
      }
      bounds = extendBoundsWithBounds(bounds, effectiveBounds);
    }
    return { ok: true, bounds };
  }
  function updateRect(state, x, y) {
    if (!state.selected || !("x" in state.selected))
      return;
    state.selectionRect = {
      x: Math.min(x, state.selected.x),
      y: Math.min(y, state.selected.y),
      width: Math.abs(x - state.selected.x),
      height: Math.abs(y - state.selected.y)
    };
    syncSelectionChrome(state);
  }
  function getTransformMatrix(state, elem) {
    let transform = null;
    for (let i = 0;i < elem.transform.baseVal.numberOfItems; ++i) {
      const baseVal = elem.transform.baseVal[i];
      if (baseVal && baseVal.type === SVGTransform.SVG_TRANSFORM_MATRIX) {
        transform = baseVal;
        break;
      }
    }
    if (transform == null) {
      transform = elem.transform.baseVal.createSVGTransformFromMatrix(state.Tools.board.svg.createSVGMatrix());
      elem.transform.baseVal.appendItem(transform);
    }
    return transform.matrix;
  }
  function draw4(state, data, isLocal = false) {
    if (!isHandRenderableMessage(data)) {
      logFrontendEvent("error", "tool.hand.draw_invalid_type", {
        mutationType: handMessageCandidate(data)?.type,
        message: data
      });
      return;
    }
    flushPendingDraws2(state);
    const children = isBatchMessage(data) ? data._children : [data];
    for (const child of children)
      drawHandChild(state, child);
    if (!isLocal) {
      let bounds = null;
      for (const child of children) {
        if (child.type !== MutationType.UPDATE)
          continue;
        const element = state.Tools.board.svg.getElementById(child.id);
        if (!element)
          continue;
        bounds = extendBoundsWithBounds(bounds, measureSvgElementBoundsAfterTransform(element, child.transform));
      }
      if (bounds)
        state.Tools.viewport.ensureBoardExtentForBounds(bounds);
    }
  }
  function drawHandChild(state, data) {
    switch (data.type) {
      case MutationType.UPDATE: {
        const elem = state.Tools.board.svg.getElementById(data.id);
        if (!elem) {
          throw new Error("Mover: Tried to move an element that does not exist.");
        }
        const tmatrix = getTransformMatrix(state, elem);
        tmatrix.a = data.transform.a;
        tmatrix.b = data.transform.b;
        tmatrix.c = data.transform.c;
        tmatrix.d = data.transform.d;
        tmatrix.e = data.transform.e;
        tmatrix.f = data.transform.f;
        break;
      }
      case MutationType.COPY: {
        const sourceElement = state.Tools.board.svg.getElementById(data.id);
        if (!isSelectableElement(sourceElement)) {
          throw new Error("Mover: Tried to copy an element that does not exist.");
        }
        const newElement = sourceElement.cloneNode(true);
        newElement.id = data.newid;
        state.Tools.board.drawingArea.appendChild(newElement);
        break;
      }
      case MutationType.DELETE:
        deleteBoardElementById(state.Tools.board, data.id);
        break;
    }
  }
  function clickSelector(state, x, y, evt) {
    if (state.selectionRect && x >= state.selectionRect.x && x <= state.selectionRect.x + state.selectionRect.width && y >= state.selectionRect.y && y <= state.selectionRect.y + state.selectionRect.height) {
      if (state.Tools.permissions.canEdit) {
        hideSelectionButtons(state);
        startMovingElements(state, x, y, evt);
      }
      return;
    }
    hideSelectionUI(state);
    const parent = evt.target && state.Tools.board.drawingArea.contains(evt.target) ? getParentMathematics(evt.target) : null;
    if (!parent) {
      startSelector(state, x, y, evt);
      return;
    }
    state.selectedEls = [parent];
    state.selectionRect = transformedBBoxToBoardRect(transformedBBox(parent));
    if (state.Tools.permissions.canEdit) {
      startMovingElements(state, x, y, evt);
    } else {
      evt.preventDefault();
      state.selectionRunId += 1;
      state.selectorState = state.selectorStates.pointing;
      showSelectionButtons(state);
    }
  }
  function releaseSelector(state) {
    if (state.selectorState === state.selectorStates.selecting) {
      const runId = state.selectionRunId;
      state.transformElements = [];
      state.selectorState = state.selectorStates.pointing;
      return selectElementsInSelectionRect(state, runId);
    }
    if (state.selectedEls.length !== 0)
      showSelectionButtons(state);
    state.transformElements = [];
    state.currentTransform = null;
    state.selectorState = state.selectorStates.pointing;
  }
  function moveSelector(state, x, y, _evt, force) {
    if (state.selectorState === state.selectorStates.selecting) {
      updateRect(state, x, y);
    } else if (state.selectorState === state.selectorStates.transform && state.currentTransform) {
      state.currentTransform(x, y, force);
    }
  }
  function startHand(state, _x, _y, evt, isTouchEvent) {
    if (isTouchEvent)
      return;
    if (!safePreventDefault(evt))
      return;
    state.Tools.viewport.beginPan(getPointerCoordinate(evt, "clientX"), getPointerCoordinate(evt, "clientY"));
    state.selected = { pan: true };
  }
  function moveHand(state, _x, _y, evt, isTouchEvent) {
    if (isTouchEvent)
      return;
    if (state.selected && !("width" in state.selected)) {
      if (!safePreventDefault(evt))
        return;
      state.Tools.viewport.movePan(getPointerCoordinate(evt, "clientX"), getPointerCoordinate(evt, "clientY"));
    }
  }
  function endHand(state) {
    state.Tools.viewport.endPan();
  }
  function isSelectorActive(state) {
    return !!(state.secondary && state.secondary.active);
  }
  function resetHandUiState(state) {
    clearSelection(state);
    window.removeEventListener("keydown", state.boundDeleteShortcut);
    window.removeEventListener("keydown", state.boundDuplicateShortcut);
  }
  function press4(state, x, y, evt, isTouchEvent) {
    if (!isSelectorActive(state))
      startHand(state, x, y, evt, isTouchEvent);
    else
      clickSelector(state, x, y, evt);
  }
  function move3(state, x, y, evt, isTouchEvent) {
    if (!isSelectorActive(state))
      moveHand(state, x, y, evt, isTouchEvent);
    else
      moveSelector(state, x, y, evt, false);
  }
  function release3(state, x, y, evt, isTouchEvent) {
    if (!isSelectorActive(state)) {
      if (!isTouchEvent) {
        moveHand(state, x, y, evt, false);
        endHand(state);
      }
    } else
      moveSelector(state, x, y, evt, true);
    const result = isSelectorActive(state) ? releaseSelector(state) : undefined;
    state.selected = null;
    return result;
  }
  function deleteShortcut(state, e) {
    if (e.key === "Delete" && (!isMatchableTarget(e.target) || !e.target.matches("input[type=text], textarea"))) {
      deleteSelection(state);
    }
  }
  function duplicateShortcut(state, e) {
    if (e.key === "d" && (!isMatchableTarget(e.target) || !e.target.matches("input[type=text], textarea"))) {
      duplicateSelection(state);
    }
  }
  function switchTool(state) {
    resetHandUiState(state);
    onstart3(state);
  }
  function onstart3(state) {
    if (isSelectorActive(state)) {
      window.addEventListener("keydown", state.boundDeleteShortcut);
      window.addEventListener("keydown", state.boundDuplicateShortcut);
    }
  }
  function boot7(ctx) {
    return createState(ctx.runtime, ctx.assetUrl);
  }
  function onquit3(state) {
    resetHandUiState(state);
  }
  function onEditAccessChange(state) {
    if (!isSelectorActive(state))
      return;
    if (state.selectorState === state.selectorStates.transform) {
      if (!state.Tools.permissions.canEdit)
        clearSelection(state);
    } else if (state.selectedEls.length !== 0) {
      showSelectionButtons(state);
    }
  }
  function getTouchPolicy(state) {
    return isSelectorActive(state) ? "app-gesture" : "native-pan";
  }
  function onSocketDisconnect2(state) {
    clearSelection(state);
  }
  var INTERSECTION_SELECTION_TIMEOUT_MS = 120, touchListenerOptions;
  var init_hand = __esm(() => {
    init_board_export();
    init_board_extent();
    init_board_html_overlay();
    init_board_viewport();
    init_message_common();
    init_message_tool_metadata();
    init_tool_order();
    init_eraser();
    touchListenerOptions = { passive: true };
  });

  // client-data/tools/grid/index.js
  var exports_grid = {};
  __export(exports_grid, {
    boot: () => boot8,
    draw: () => draw5,
    onstart: () => onstart4
  });
  function getDefs(board) {
    const existingDefs = board.svg.getElementById("defs");
    if (existingDefs instanceof SVGDefsElement)
      return existingDefs;
    const defs = board.createSVGElement("defs", { id: "defs" });
    if (board.svg.firstChild) {
      board.svg.insertBefore(defs, board.svg.firstChild);
    } else {
      board.svg.appendChild(defs);
    }
    return defs;
  }
  function createPatterns(board) {
    const smallGrid = board.createSVGElement("pattern", {
      id: "smallGrid",
      width: "300",
      height: "300",
      patternUnits: "userSpaceOnUse"
    });
    smallGrid.appendChild(board.createSVGElement("path", {
      d: "M 300 0 L 0 0 0 300",
      fill: "none",
      stroke: "gray",
      "stroke-width": "5"
    }));
    const grid = board.createSVGElement("pattern", {
      id: "grid",
      width: "3000",
      height: "3000",
      patternUnits: "userSpaceOnUse"
    });
    grid.appendChild(board.createSVGElement("rect", {
      width: "3000",
      height: "3000",
      fill: "url(#smallGrid)"
    }));
    grid.appendChild(board.createSVGElement("path", {
      d: "M 3000 0 L 0 0 0 3000",
      fill: "none",
      stroke: "gray",
      "stroke-width": "10"
    }));
    const dots = board.createSVGElement("pattern", {
      id: "dots",
      width: "300",
      height: "300",
      x: "-100",
      y: "-100",
      patternUnits: "userSpaceOnUse"
    });
    dots.appendChild(board.createSVGElement("circle", {
      fill: "gray",
      cx: "100",
      cy: "100",
      r: "20"
    }));
    const defs = getDefs(board);
    defs.appendChild(smallGrid);
    defs.appendChild(grid);
    defs.appendChild(dots);
  }
  function createGridContainer(state) {
    createPatterns(state.board);
    const gridContainer = state.board.createSVGElement("rect", {
      id: "gridContainer",
      width: "100%",
      height: "100%",
      fill: state.states[state.index] || "none"
    });
    state.board.svg.insertBefore(gridContainer, state.board.drawingArea);
    return gridContainer;
  }
  function boot8(ctx) {
    const board = ctx.runtime.board;
    const gridContainer = createGridContainer({
      board,
      index: 0,
      states: GRID_STATES
    });
    return {
      board,
      index: 0,
      states: GRID_STATES,
      gridContainer
    };
  }
  function onstart4(state) {
    state.index = (state.index + 1) % state.states.length;
    state.gridContainer.setAttributeNS(null, "fill", state.states[state.index] || "none");
  }
  function draw5() {}
  var GRID_STATES;
  var init_grid = __esm(() => {
    GRID_STATES = ["none", "url(#grid)", "url(#dots)"];
  });

  // client-data/tools/download/index.js
  var exports_download = {};
  __export(exports_download, {
    boot: () => boot9,
    draw: () => draw6,
    onstart: () => onstart5
  });
  function boot9(ctx) {
    return ctx.runtime;
  }
  function onstart5(state) {
    const text = boardSvgText(state);
    if (text === null)
      return;
    const name = state.identity.boardName.replace(/[\\/:*?"<>|]/g, "_");
    import("acde:fs").then((module) => module.fs.writeFile("downloads", `${name}.svg`, text, {
      create: "always"
    })).catch(() => downloadBoardSvg(state));
  }
  function draw6() {}
  var init_download = __esm(() => {
    init_board_export();
  });

  // client-data/tools/zoom/index.js
  var exports_zoom = {};
  __export(exports_zoom, {
    boot: () => boot10,
    cancelTouchGesture: () => cancelTouchGesture2,
    draw: () => draw7,
    move: () => move4,
    onquit: () => onquit4,
    onstart: () => onstart6,
    press: () => press5,
    release: () => release4
  });
  function getClientY(evt, isTouchEvent) {
    if (isTouchEvent) {
      const touch = evt.changedTouches && evt.changedTouches[0];
      return touch ? touch.clientY : 0;
    }
    return evt.clientY || 0;
  }
  function getPageCoordinate(evt, isTouchEvent, fallback, axis) {
    if (isTouchEvent) {
      const touch = evt.changedTouches && evt.changedTouches[0];
      const value = touch && touch[axis];
      return typeof value === "number" && Number.isFinite(value) ? value : fallback;
    }
    const value = evt[axis];
    return Number.isFinite(value) ? Number(value) : fallback;
  }
  function zoom(state, scale) {
    state.viewport.zoomAtBoardPoint(scale, state.origin.anchorX, state.origin.anchorY);
  }
  function animate(state, scale) {
    if (state.animation !== null)
      cancelAnimationFrame(state.animation);
    state.animation = requestAnimationFrame(() => {
      zoom(state, scale);
    });
  }
  function setOrigin(state, x, y, evt, isTouchEvent) {
    const scale = state.viewport.getScale();
    state.origin.anchorX = x;
    state.origin.anchorY = y;
    state.origin.pageX = getPageCoordinate(evt, isTouchEvent, x * scale, "pageX");
    state.origin.pageY = getPageCoordinate(evt, isTouchEvent, y * scale, "pageY");
    state.origin.clientY = getClientY(evt, isTouchEvent);
    state.origin.scale = scale;
  }
  function touchend(state) {
    state.pressed = false;
  }
  function handleShiftKey(state, down, evt) {
    if (evt.key === "Shift") {
      state.board.svg.style.cursor = `zoom-${down ? "out" : "in"}`;
    }
  }
  function boot10(ctx) {
    const state = {
      board: ctx.runtime.board,
      viewport: ctx.runtime.viewport,
      origin: {
        pageX: 0,
        pageY: 0,
        anchorX: 0,
        anchorY: 0,
        clientY: 0,
        scale: 1
      },
      moved: false,
      pressed: false,
      animation: null,
      keydown: () => {},
      keyup: () => {}
    };
    state.keydown = handleShiftKey.bind(null, state, true);
    state.keyup = handleShiftKey.bind(null, state, false);
    return state;
  }
  function press5(state, x, y, evt, isTouchEvent) {
    evt.preventDefault();
    setOrigin(state, x, y, evt, isTouchEvent);
    state.moved = false;
    state.pressed = true;
  }
  function move4(state, _x, _y, evt, isTouchEvent) {
    if (!state.pressed)
      return;
    evt.preventDefault();
    const delta = getClientY(evt, isTouchEvent) - state.origin.clientY;
    const scale = state.origin.scale * (1 + delta * ZOOM_FACTOR / 100);
    if (Math.abs(delta) > 1)
      state.moved = true;
    animate(state, scale);
  }
  function release4(state, x, y, evt) {
    if (state.pressed && !state.moved) {
      const delta = evt.shiftKey === true ? -1 : 1;
      state.viewport.zoomBy(1 + delta * ZOOM_FACTOR, state.origin.pageX, state.origin.pageY);
    }
    touchend(state);
  }
  function cancelTouchGesture2(state) {
    if (state.animation !== null) {
      cancelAnimationFrame(state.animation);
      state.animation = null;
    }
    touchend(state);
  }
  function onstart6(state) {
    window.addEventListener("keydown", state.keydown);
    window.addEventListener("keyup", state.keyup);
  }
  function onquit4(state) {
    window.removeEventListener("keydown", state.keydown);
    window.removeEventListener("keyup", state.keyup);
  }
  function draw7() {}
  var ZOOM_FACTOR = 0.5;

  // client-data/tools/clear/index.js
  var exports_clear = {};
  __export(exports_clear, {
    boot: () => boot11,
    draw: () => draw8,
    onstart: () => onstart7
  });
  function createClearMessage(state) {
    return {
      tool: toolCode4,
      type: MutationType.CLEAR,
      id: "",
      token: state.identity.token
    };
  }
  function confirmClearBoard(state) {
    return state.ui.confirm({
      message: state.i18n.t("clear_confirmation_message"),
      confirmLabel: state.i18n.t("Clear"),
      cancelLabel: state.i18n.t("Cancel"),
      variant: "danger"
    });
  }
  function onstart7(state) {
    confirmClearBoard(state).then((confirmed) => {
      if (confirmed)
        state.writes.drawAndSend(createClearMessage(state));
    });
    return false;
  }
  function draw8(state) {
    state.board.drawingArea.innerHTML = "";
  }
  function boot11(ctx) {
    return {
      board: ctx.runtime.board,
      identity: ctx.runtime.identity,
      i18n: ctx.runtime.i18n,
      ui: ctx.runtime.ui,
      writes: ctx.runtime.writes
    };
  }
  var toolCode4;
  var init_clear = __esm(() => {
    init_mutation_type();
    init_manifest();
    toolCode4 = TOOL_CODE_BY_ID["clear"];
  });

  // client-data/tools/cursor/index.js
  var exports_cursor = {};
  __export(exports_cursor, {
    boot: () => boot12,
    draw: () => draw9,
    move: () => move5,
    onColorChange: () => onColorChange,
    onMessage: () => onMessage3,
    onOpacityChange: () => onOpacityChange,
    onPresenceDisplayChange: () => onPresenceDisplayChange,
    onSizeChange: () => onSizeChange,
    onSocketDisconnect: () => onSocketDisconnect3,
    press: () => press6,
    release: () => release5
  });
  function getPositiveNumber2(value, fallback) {
    const number = Number(value);
    return number > 0 ? number : fallback;
  }
  function computeMinCursorUpdateIntervalMs(rateLimits) {
    const generalLimit = rateLimits.getEffectiveRateLimit("general");
    return getPositiveNumber2(generalLimit.periodMs, 4096) / getPositiveNumber2(generalLimit.limit, 192) * 2;
  }
  function setStyleProperty(element, name, value) {
    if (typeof element.style.setProperty === "function") {
      if (element.style.getPropertyValue(name) === value)
        return;
      element.style.setProperty(name, value);
      return;
    }
    element.style[name] = value;
  }
  function updateCursorStyle(state, element, message) {
    const opacity = typeof message.opacity === "number" && Number.isFinite(message.opacity) ? message.opacity : 1;
    const sampleSize = getPositiveNumber2(message.size, 1) * state.viewport.getScale();
    setStyleProperty(element, "--opcursor-color", message.color);
    setStyleProperty(element, "--opcursor-opacity", String(opacity));
    setStyleProperty(element, "--opcursor-sample-size", `${sampleSize}px`);
  }
  function createCursorElement(id) {
    const cursor = document.createElement("div");
    cursor.id = id;
    cursor.setAttribute("class", "opcursor-html");
    cursor.setAttribute("aria-hidden", "true");
    const tip = document.createElement("span");
    tip.setAttribute("class", "opcursor-tip");
    cursor.appendChild(tip);
    if (id === "cursor-me")
      return cursor;
    const pill = document.createElement("span");
    pill.setAttribute("class", "opcursor-pill");
    const { badge: toolBadge } = createToolIconBadge("opcursor-toolBadge", "opcursor-toolIcon");
    const name = document.createElement("span");
    name.setAttribute("class", "opcursor-name");
    pill.appendChild(toolBadge);
    pill.appendChild(name);
    cursor.appendChild(pill);
    return cursor;
  }
  function removeCursor(state, cursorId) {
    const existing = state.cursors.get(cursorId);
    if (!existing)
      return;
    clearTimeout(existing.timeout);
    existing.overlay.destroy();
    state.cursors.delete(cursorId);
  }
  function getCursor(state, cursorId) {
    const existing = state.cursors.get(cursorId);
    if (existing) {
      clearTimeout(existing.timeout);
      existing.timeout = setTimeout(() => removeCursor(state, cursorId), CURSOR_TTL_MS);
      return existing;
    }
    const element = createCursorElement(cursorId);
    const overlay = createBoardHtmlOverlay({
      board: state.board,
      viewport: state.viewport,
      element,
      positionWithTransform: true
    });
    const entry = {
      element,
      overlay,
      timeout: setTimeout(() => removeCursor(state, cursorId), CURSOR_TTL_MS)
    };
    state.cursors.set(cursorId, entry);
    return entry;
  }
  function makeCursorMessage(state) {
    return {
      tool: toolCode5,
      type: MutationType.UPDATE,
      x: state.x,
      y: state.y,
      color: state.color,
      size: state.size,
      opacity: state.opacity,
      activeTool: getActiveToolId(state)
    };
  }
  function isOwnCursorSuppressed(state) {
    return typeof state.interaction.isOwnCursorSuppressed === "function" && state.interaction.isOwnCursorSuppressed();
  }
  function updateMarker(state) {
    const activeTool = state.toolRegistry.current;
    if (!state.interaction.showMarker || !state.interaction.showMyCursor || isOwnCursorSuppressed(state)) {
      return;
    }
    const curTime = Date.now();
    if (curTime - state.lastCursorUpdate > state.minCursorUpdateIntervalMs && (state.sending || activeTool?.showMarker === true)) {
      const message = makeCursorMessage(state);
      const sent = state.writes.drawAndSend(message);
      if (sent !== true) {
        draw9(state, message);
      } else {
        state.lastCursorUpdate = curTime;
      }
      return;
    }
    draw9(state, makeCursorMessage(state));
  }
  function boot12(ctx) {
    const runtime = ctx.runtime;
    return {
      board: runtime.board,
      viewport: runtime.viewport,
      writes: runtime.writes,
      preferences: runtime.preferences,
      rateLimits: runtime.rateLimits,
      interaction: runtime.interaction,
      toolRegistry: runtime.toolRegistry,
      connection: runtime.connection,
      presence: runtime.presence,
      i18n: runtime.i18n,
      cursors: new Map,
      pendingCursors: new Map,
      cursorFrame: 0,
      lastCursorUpdate: 0,
      sending: true,
      x: 0,
      y: 0,
      color: runtime.preferences.getColor(),
      size: runtime.preferences.getSize(),
      opacity: runtime.preferences.getOpacity(),
      minCursorUpdateIntervalMs: computeMinCursorUpdateIntervalMs(runtime.rateLimits)
    };
  }
  function press6(state) {
    state.sending = false;
  }
  function move5(state, x, y) {
    state.x = x;
    state.y = y;
    state.color = state.preferences.getColor();
    state.size = state.preferences.getSize();
    state.opacity = state.preferences.getOpacity();
    updateMarker(state);
  }
  function release5(state) {
    state.sending = true;
  }
  function onColorChange(state, color) {
    state.color = color;
    updateMarker(state);
  }
  function onSizeChange(state, size) {
    state.size = size;
    updateMarker(state);
  }
  function onOpacityChange(state, opacity) {
    state.opacity = opacity;
    updateMarker(state);
  }
  function onSocketDisconnect3(state) {
    if (state.cursorFrame)
      window.cancelAnimationFrame(state.cursorFrame);
    state.cursorFrame = 0;
    state.pendingCursors.clear();
    for (const cursorId of Array.from(state.cursors.keys())) {
      removeCursor(state, cursorId);
    }
  }
  function getActiveToolId(state) {
    return state.toolRegistry.current?.name || "hand";
  }
  function getPresenceUser(state, socketId) {
    if (!state.presence?.users)
      return null;
    if (socketId)
      return state.presence.users.get(socketId) || null;
    const ownSocketId = state.connection?.socket?.id || null;
    return ownSocketId ? state.presence.users.get(ownSocketId) || null : null;
  }
  function getCursorName(state, message) {
    const user = getPresenceUser(state, message.socket);
    if (user)
      return getConnectedUserDisplayName(user);
    return "";
  }
  function getCursorToolId(state, message) {
    const user = getPresenceUser(state, message.socket);
    return message.activeTool || user?.lastTool || getActiveToolId(state);
  }
  function getCursorToolLabel(state, message) {
    const translate = state.i18n?.t ? state.i18n.t.bind(state.i18n) : (key) => key;
    const toolId = getCursorToolId(state, message);
    return translate(toolId) || toolId;
  }
  function getPresenceColorFallback(state, socketId) {
    const user = getPresenceUser(state, socketId);
    return user?.color;
  }
  function getPresenceSizeFallback(state, socketId) {
    const user = getPresenceUser(state, socketId);
    return user?.size;
  }
  function makeCursorMessageFromActivity(state, message) {
    if (message.tool === toolCode5)
      return null;
    if (typeof message.socket !== "string" || message.socket === "")
      return null;
    if (message.socket === state.connection?.socket?.id)
      return null;
    const point = getMessageActivityPoint(message);
    if (!point)
      return null;
    return {
      tool: toolCode5,
      type: MutationType.UPDATE,
      socket: message.socket,
      x: point.x,
      y: point.y,
      color: typeof message.color === "string" ? message.color : getPresenceColorFallback(state, message.socket) || "#111111",
      size: typeof message.size === "number" && Number.isFinite(message.size) ? message.size : getPresenceSizeFallback(state, message.socket) || 1,
      opacity: typeof message.opacity === "number" && Number.isFinite(message.opacity) ? message.opacity : 1,
      activeTool: (typeof message.tool === "number" ? TOOL_ID_BY_CODE[message.tool] : "") || "hand"
    };
  }
  function getCursorPart(element, className) {
    if ("querySelector" in element && typeof element.querySelector === "function") {
      return element.querySelector(`.${className}`);
    }
    const children = Array.isArray(element.children) ? element.children : [];
    for (const child of children) {
      const classAttribute = String(child?.getAttribute?.("class") || "");
      if (classAttribute.split(/\s+/).includes(className))
        return child;
      const nested = getCursorPart(child, className);
      if (nested)
        return nested;
    }
    return null;
  }
  function updateCursorContent(state, cursor, message) {
    const name = getCursorPart(cursor, "opcursor-name");
    const text = getCursorName(state, message);
    if (name && name.textContent !== text)
      name.textContent = text;
    const toolIcon = getCursorPart(cursor, "opcursor-toolIcon");
    if (toolIcon) {
      const toolId = getCursorToolId(state, message);
      updateToolIconBadge(toolIcon, toolId, getCursorToolLabel(state, message));
    }
  }
  function onPresenceDisplayChange(state) {
    for (const [cursorId, cursor] of state.cursors) {
      if (!cursorId.startsWith("cursor-") || cursorId === "cursor-me")
        continue;
      const user = getPresenceUser(state, cursorId.slice("cursor-".length));
      const name = getCursorPart(cursor.element, "opcursor-name");
      if (name)
        name.textContent = user ? getConnectedUserDisplayName(user) : "";
    }
  }
  function isCursorInsideBoard(state, message) {
    if (state.board.status !== "attached")
      return false;
    const x = Number(message.x);
    const y = Number(message.y);
    if (!Number.isFinite(x) || !Number.isFinite(y))
      return false;
    return x >= 0 && y >= 0 && x <= state.board.svg.width.baseVal.value && y <= state.board.svg.height.baseVal.value;
  }
  function draw9(state, message) {
    if (!message.socket && isOwnCursorSuppressed(state))
      return;
    if (!isCursorInsideBoard(state, message))
      return;
    if (message.socket) {
      state.pendingCursors.set(message.socket, message);
      if (!state.cursorFrame)
        state.cursorFrame = window.requestAnimationFrame(() => {
          state.cursorFrame = 0;
          for (const pending of state.pendingCursors.values())
            renderCursor(state, pending);
          state.pendingCursors.clear();
        });
      return;
    }
    renderCursor(state, message);
  }
  function renderCursor(state, message) {
    const cursorId = `cursor-${message.socket || "me"}`;
    const { element, overlay } = getCursor(state, cursorId);
    updateCursorContent(state, element, message);
    overlay.syncBoardRect(() => {
      updateCursorStyle(state, element, message);
      return {
        x: message.x,
        y: message.y,
        width: 0,
        height: 0
      };
    });
  }
  function onMessage3(state, message) {
    const cursorMessage = makeCursorMessageFromActivity(state, message);
    if (cursorMessage)
      draw9(state, cursorMessage);
  }
  var toolCode5, CURSOR_TTL_MS;
  var init_cursor = __esm(() => {
    init_mutation_type();
    init_board_html_overlay();
    init_board_presence_module();
    init_tool_icon_badge();
    init_tool_order();
    toolCode5 = TOOL_CODE_BY_ID["cursor"];
    CURSOR_TTL_MS = 1000 * 5;
  });

  // client-data/js/tool_module_bundle.js
  var TOOL_MODULES;
  var init_tool_module_bundle = __esm(() => {
    init_pencil();
    init_straight_line();
    init_rectangle();
    init_ellipse();
    init_text();
    init_eraser();
    init_hand();
    init_grid();
    init_download();
    init_clear();
    init_cursor();
    TOOL_MODULES = Object.freeze({
      "../tools/pencil/index.js": exports_pencil,
      "../tools/straight-line/index.js": exports_straight_line,
      "../tools/rectangle/index.js": exports_rectangle,
      "../tools/ellipse/index.js": exports_ellipse,
      "../tools/text/index.js": exports_text,
      "../tools/eraser/index.js": exports_eraser,
      "../tools/hand/index.js": exports_hand,
      "../tools/grid/index.js": exports_grid,
      "../tools/download/index.js": exports_download,
      "../tools/zoom/index.js": exports_zoom,
      "../tools/clear/index.js": exports_clear,
      "../tools/cursor/index.js": exports_cursor
    });
  });

  // client-data/js/board_tool_registry_module.js
  function getAttachedBoardDom2(Tools) {
    return Tools.dom.status === "attached" ? Tools.dom : null;
  }
  function activationSendsCapabilityMutation(tool) {
    return tool.oneTouch === true && tool.requiredCapability != null;
  }
  function noop() {}

  class ToolRegistryModule {
    constructor(getTools, logger) {
      this.getTools = getTools;
      this.logBoardEvent = logger;
      this.keyboardBound = false;
      this.current = null;
      this.mounted = {};
      this.bootPromises = {};
      this.lazyBootEnabled = false;
      this.pendingMessages = {};
    }
    mountTool(toolModule, toolState, toolName) {
      const Tools = this.getTools();
      const mountedTool = createMountedTool(Tools, toolModule, toolState, toolName);
      if (mountedTool.stylesheet) {
        addToolStylesheet(Tools, mountedTool.stylesheet);
      }
      if (this.isBlocked(mountedTool))
        return null;
      if (toolName in this.mounted) {
        this.logBoardEvent("warn", "tool.mount_replaced", {
          toolName
        });
      }
      this.mounted[toolName] = mountedTool;
      if (mountedTool.onColorChange) {
        Tools.preferences.colorChangeHandlers.push(mountedTool.onColorChange);
      }
      if (mountedTool.onSizeChange) {
        Tools.preferences.sizeChangeHandlers.push(mountedTool.onSizeChange);
      }
      if (mountedTool.onOpacityChange) {
        Tools.preferences.opacityChangeHandlers.push(mountedTool.onOpacityChange);
      }
      const pending = drainPendingMessages(this.pendingMessages, toolName);
      if (pending.length > 0) {
        this.logBoardEvent("log", "tool.pending_replayed", {
          toolName,
          count: pending.length
        });
        pending.forEach((msg) => {
          mountedTool.draw(msg, false);
        });
      }
      if (this.shouldDisplayTool(toolName)) {
        syncMountedToolButton(Tools, mountedTool);
      }
      this.syncToolDisabledState(toolName);
      if (mountedTool.alwaysOn === true) {
        this.addToolListeners(mountedTool);
      }
      this.normalizeServerRenderedElementsForTool(mountedTool);
      return mountedTool;
    }
    async bootTool(toolName) {
      const Tools = this.getTools();
      const existingTool = this.mounted[toolName];
      if (existingTool)
        return existingTool;
      const inFlight = this.bootPromises[toolName];
      if (inFlight)
        return inFlight;
      const promise = bootToolPromise(Tools, toolName);
      this.bootPromises[toolName] = promise;
      try {
        return await promise;
      } catch (error) {
        Tools.status.showUnknownMutationError("");
        throw error;
      } finally {
        delete this.bootPromises[toolName];
      }
    }
    async activateTool(toolName) {
      const Tools = this.getTools();
      if (!this.shouldDisplayTool(toolName))
        return false;
      const tool = await this.bootTool(toolName);
      if (!tool || !this.shouldDisplayTool(toolName))
        return false;
      if (activationSendsCapabilityMutation(tool) && !Tools.writes.canBufferWrites()) {
        await Tools.writes.whenBoardWritable();
        if (!this.shouldDisplayTool(toolName))
          return false;
      }
      const changed = this.change(toolName) === true;
      if (!tool.oneTouch)
        Tools.turnstile.requestSelectedToolValidation();
      return changed;
    }
    addToolListeners(tool) {
      const Tools = this.getTools();
      const dom = getAttachedBoardDom2(Tools);
      if (!tool.compiledListeners)
        return;
      for (const event in tool.compiledListeners) {
        const listener = tool.compiledListeners[event];
        if (!listener)
          continue;
        const target = listener.target || dom?.board;
        if (!target)
          continue;
        target.addEventListener(event, listener, event.startsWith("touch") ? tool.touchListenerOptions || { passive: false } : { passive: false });
      }
    }
    removeToolListeners(tool) {
      const Tools = this.getTools();
      const dom = getAttachedBoardDom2(Tools);
      if (!tool.compiledListeners)
        return;
      for (const event in tool.compiledListeners) {
        const listener = tool.compiledListeners[event];
        if (!listener)
          continue;
        const target = listener.target || dom?.board;
        if (!target)
          continue;
        target.removeEventListener(event, listener);
      }
    }
    syncActiveToolInputPolicy() {
      const Tools = this.getTools();
      Tools.viewportState.controller.setTouchPolicy(this.current?.getTouchPolicy?.() || "app-gesture");
    }
    cancelActiveTouchGesture(event) {
      this.current?.cancelTouchGesture?.(event);
    }
    shouldDisableTool(toolName) {
      const Tools = this.getTools();
      return message_common_default.isDrawTool(toolName) && !message_common_default.isDrawToolAllowedAtScale(Tools.viewportState.scale);
    }
    shouldDisplayTool(toolName) {
      const Tools = this.getTools();
      if (getToolButton(toolName) === null)
        return false;
      return boardStateGrantsCapability(Tools.access.boardState, TOOL_BY_ID[toolName]?.requiredCapability);
    }
    canInteractWithTool(toolName) {
      const Tools = this.getTools();
      return this.shouldDisplayTool(toolName) && !this.shouldDisableTool(toolName) && (!TOOL_BY_ID[toolName]?.requiredCapability || Tools.writes.canBufferWrites());
    }
    syncCurrentToolChrome() {
      const Tools = this.getTools();
      if (!this.current)
        return;
      updateCurrentToolChrome(Tools, this.current.name, this.current, this.logBoardEvent);
    }
    syncToolDisabledState(toolName) {
      const toolElem = document.getElementById(`toolID-${toolName}`);
      if (!toolElem)
        return;
      const disabled = !this.mounted[toolName] || !this.canInteractWithTool(toolName);
      toolElem.classList.toggle("disabledTool", disabled);
      toolElem.setAttribute("aria-disabled", disabled ? "true" : "false");
    }
    syncRenderedToolAvailability() {
      const Tools = this.getTools();
      this.getRenderedToolNames().forEach((toolName) => {
        const toolElem = getToolButton(toolName);
        if (!toolElem)
          return;
        const wasHidden = toolElem.hidden;
        const visible = this.shouldDisplayTool(toolName);
        toolElem.hidden = !visible;
        if (!visible)
          return;
        const tool = this.mounted[toolName];
        if (tool) {
          if (wasHidden)
            syncMountedToolButton(Tools, tool);
          return;
        }
        const use = toolElem.querySelector(".tool-icon use[data-icon-url]");
        if (use instanceof SVGUseElement && use.dataset.iconUrl) {
          use.setAttribute("href", use.dataset.iconUrl);
          delete use.dataset.iconUrl;
        }
        if (this.lazyBootEnabled)
          this.bootTool(toolName);
      });
    }
    syncDrawToolAvailability(force) {
      const Tools = this.getTools();
      const drawToolsAllowed = message_common_default.isDrawToolAllowedAtScale(Tools.viewportState.scale);
      if (!force && drawToolsAllowed === Tools.viewportState.drawToolsAllowed) {
        return;
      }
      Tools.viewportState.drawToolsAllowed = drawToolsAllowed;
      Object.keys(this.mounted || {}).forEach((toolName) => {
        this.syncToolDisabledState(toolName);
      });
      this.syncCurrentToolChrome();
      Tools.turnstile.requestSelectedToolValidation();
    }
    isBlocked(tool) {
      const Tools = this.getTools();
      return isBlockedToolName(tool.name, Tools.config.serverConfig.BLOCKED_TOOLS || []);
    }
    change(toolName) {
      const Tools = this.getTools();
      const newTool = this.mounted[toolName];
      const oldTool = this.current;
      if (!newTool)
        throw new Error("Trying to select a tool that has never been added!");
      if (newTool === oldTool) {
        toggleSecondaryTool(Tools, newTool);
        return;
      }
      if (!newTool.oneTouch) {
        updateCurrentToolChrome(Tools, toolName, newTool, this.logBoardEvent);
        replaceCurrentTool(Tools, newTool);
      }
      if (newTool.onstart)
        newTool.onstart(oldTool);
      this.syncActiveToolInputPolicy();
      return true;
    }
    bindRenderedToolButtons() {
      const Tools = this.getTools();
      if (!this.keyboardBound) {
        bindToolKeyboardControls(Tools);
        this.keyboardBound = true;
      }
      bindRenderedToolButtons(Tools);
    }
    async bootInitialTools(options) {
      const visibleToolNames = new Set(this.getRenderedToolNames().filter((toolName) => this.shouldDisplayTool(toolName)));
      for (const toolName of options.criticalToolNames) {
        if (!visibleToolNames.has(toolName))
          continue;
        await this.bootTool(toolName);
      }
      if (options.pendingToolName) {
        await this.activateTool(options.pendingToolName);
      }
      if (!this.current && this.mounted.hand && this.canInteractWithTool("hand")) {
        this.change("hand");
      }
    }
    scheduleLazyBootRenderedTools(skippedToolNames) {
      this.lazyBootEnabled = true;
      return this.scheduleLazyBootToolNames([
        ...this.getRenderedToolNames().filter((toolName) => this.shouldDisplayTool(toolName)),
        "cursor"
      ], skippedToolNames);
    }
    scheduleLazyBootToolNames(toolNames, skippedToolNames) {
      const schedule = window.requestIdleCallback || ((callback) => {
        return window.setTimeout(() => callback({
          didTimeout: false,
          timeRemaining: () => 0
        }), 50);
      });
      const pendingBoots = toolNames.filter((toolName, index) => toolNames.indexOf(toolName) === index).filter((toolName) => !skippedToolNames.has(toolName)).map((toolName) => {
        return new Promise((resolve, reject) => {
          schedule(() => {
            this.bootTool(toolName).then(resolve, reject);
          });
        });
      });
      return Promise.all(pendingBoots).then(() => {});
    }
    getRenderedToolNames() {
      return getRenderedToolNames();
    }
    normalizeServerRenderedElementsForTool(tool) {
      const Tools = this.getTools();
      const dom = getAttachedBoardDom2(Tools);
      if (!dom)
        return;
      const selector = tool.serverRenderedElementSelector;
      const normalizeElement = tool.normalizeServerRenderedElement;
      if (!selector || !normalizeElement)
        return;
      dom.drawingArea.querySelectorAll(selector).forEach((element) => {
        if (element instanceof SVGElement) {
          normalizeElement.call(tool, element);
        }
      });
    }
    normalizeServerRenderedElements() {
      Object.values(this.mounted).forEach((tool) => {
        this.normalizeServerRenderedElementsForTool(tool);
      });
    }
    flushPendingDraws(message) {
      for (const name in this.mounted)
        this.mounted[name]?.flushPendingDraws?.(message);
    }
    notifyPresenceDisplayChange() {
      Object.values(this.mounted).forEach((tool) => {
        tool.onPresenceDisplayChange?.();
      });
    }
  }
  function addToolStylesheet(Tools, href) {
    const resolvedHref = Tools.assets.resolveAssetPath(href);
    const existing = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).find((link) => link.getAttribute("href") === resolvedHref);
    if (existing instanceof HTMLLinkElement)
      return existing;
    const link = document.createElement("link");
    link.href = resolvedHref;
    link.rel = "stylesheet";
    link.type = "text/css";
    document.head.appendChild(link);
    return link;
  }
  async function loadToolModule(toolName) {
    const definition = getToolDefinition(toolName);
    const bundled = TOOL_MODULES[definition.moduleImportPath];
    if (bundled)
      return bundled;
    return await import(definition.moduleImportPath);
  }
  function getToolDefinition(toolName) {
    const definition = TOOL_BY_ID[toolName];
    if (!Object.prototype.hasOwnProperty.call(TOOL_BY_ID, toolName) || !definition) {
      throw new Error(`Unknown tool module: ${toolName}.`);
    }
    return definition;
  }
  function createToolRuntimeModules(mountedTools) {
    return {
      board: mountedTools.dom,
      coordinates: mountedTools.coordinates,
      viewport: mountedTools.viewportState.controller,
      writes: mountedTools.writes,
      identity: mountedTools.identity,
      preferences: mountedTools.preferences,
      rateLimits: mountedTools.rateLimits,
      toolRegistry: mountedTools.toolRegistry,
      interaction: mountedTools.interaction,
      config: mountedTools.config,
      i18n: mountedTools.i18n,
      ui: mountedTools.ui,
      ids: mountedTools.ids,
      connection: mountedTools.connection,
      presence: mountedTools.presence,
      permissions: mountedTools.access
    };
  }
  function createToolBootContext(Tools, toolName) {
    if (Tools.dom.status !== "attached") {
      throw new Error("Tool boot requires board, svg, and drawing area.");
    }
    const mountedTools = Tools;
    return {
      runtime: createToolRuntimeModules(mountedTools),
      assetUrl(assetFile) {
        return mountedTools.assets.getToolAssetUrl(toolName, assetFile);
      }
    };
  }
  function createMountedTool(Tools, toolModule, toolState, toolName) {
    const toolDefinition = getToolDefinition(toolName);
    const tool = {
      name: toolName,
      shortcut: toolDefinition.shortcut,
      icon: toolDefinition.iconPath,
      draw: toolModule.draw.bind(undefined, toolState),
      normalizeServerRenderedElement: toolModule.normalizeServerRenderedElement?.bind(undefined, toolState),
      serverRenderedElementSelector: toolModule.serverRenderedElementSelector,
      cancelTouchGesture: toolModule.cancelTouchGesture?.bind(undefined, toolState),
      onMessage: toolModule.onMessage?.bind(undefined, toolState) ?? noop,
      listeners: {
        press: toolModule.press?.bind(undefined, toolState),
        move: toolModule.move?.bind(undefined, toolState),
        release: toolModule.release?.bind(undefined, toolState)
      },
      compiledListeners: {},
      onstart: toolModule.onstart?.bind(undefined, toolState) ?? noop,
      onquit: toolModule.onquit?.bind(undefined, toolState) ?? noop,
      onSocketDisconnect: toolModule.onSocketDisconnect?.bind(undefined, toolState) ?? noop,
      onEditAccessChange: toolModule.onEditAccessChange?.bind(undefined, toolState),
      flushPendingDraws: toolModule.flushPendingDraws?.bind(undefined, toolState),
      onPresenceDisplayChange: toolModule.onPresenceDisplayChange?.bind(undefined, toolState),
      onMutationRejected: toolModule.onMutationRejected?.bind(undefined, toolState),
      stylesheet: toolDefinition.stylesheetPath ?? undefined,
      oneTouch: toolDefinition.oneTouch,
      alwaysOn: toolDefinition.alwaysOn,
      mouseCursor: toolState.mouseCursor ?? toolDefinition.mouseCursor,
      helpText: toolDefinition.helpText,
      secondary: toolState.secondary ?? null,
      onColorChange: toolModule.onColorChange?.bind(undefined, toolState),
      onSizeChange: toolModule.onSizeChange?.bind(undefined, toolState),
      onOpacityChange: toolModule.onOpacityChange?.bind(undefined, toolState),
      getTouchPolicy: toolModule.getTouchPolicy?.bind(undefined, toolState),
      showMarker: toolDefinition.showMarker,
      requiredCapability: toolDefinition.requiredCapability,
      touchListenerOptions: toolModule.touchListenerOptions
    };
    tool.compiledListeners = compileToolListeners(Tools, tool);
    return tool;
  }
  async function bootToolPromise(Tools, toolName) {
    const toolModule = await loadToolModule(toolName);
    const toolState = await toolModule.boot(createToolBootContext(Tools, toolName));
    return Tools.toolRegistry.mountTool(toolModule, toolState, toolName);
  }
  function toggleSecondaryTool(Tools, newTool) {
    if (!newTool.secondary)
      return;
    newTool.secondary.active = !newTool.secondary.active;
    syncMountedToolButton(Tools, newTool);
    if (newTool.secondary.switch)
      newTool.secondary.switch();
    syncActiveToolState(Tools);
    Tools.toolRegistry.syncActiveToolInputPolicy();
  }
  function replaceCurrentTool(Tools, newTool) {
    const currentTool = Tools.toolRegistry.current;
    if (currentTool !== null) {
      Tools.toolRegistry.removeToolListeners(currentTool);
      currentTool.onquit && currentTool.onquit(newTool);
      Tools.interaction.releaseOwner(currentTool.name);
      Tools.turnstile.finishToolGesture();
    }
    Tools.toolRegistry.addToolListeners(newTool);
    Tools.toolRegistry.current = newTool;
    syncActiveToolState(Tools);
  }
  var init_board_tool_registry_module = __esm(() => {
    init_manifest();
    init_tool_module_bundle();
    init_board_page_state();
    init_board_tool_buttons();
    init_message_common();
  });

  // client-data/js/board_turnstile.js
  function getTurnstileApi() {
    return typeof turnstile !== "undefined" ? turnstile : undefined;
  }
  function normalizeTurnstileAck(result, defaultValidationWindowMs) {
    if (result === true) {
      return {
        success: true,
        validationWindowMs: defaultValidationWindowMs,
        validatedUntil: Date.now() + Number(defaultValidationWindowMs || 0)
      };
    }
    if (result && typeof result === "object") {
      return result;
    }
    return { success: false };
  }
  function loadTurnstileScript(logBoardEvent) {
    const api = getTurnstileApi();
    if (api)
      return Promise.resolve(api);
    if (turnstileScriptPromise)
      return turnstileScriptPromise;
    turnstileScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = TURNSTILE_SCRIPT_SRC;
      script.async = true;
      logBoardEvent("log", "turnstile.script_loading");
      script.addEventListener("load", () => {
        const loadedApi = getTurnstileApi();
        if (loadedApi) {
          logBoardEvent("log", "turnstile.script_loaded");
          resolve(loadedApi);
          return;
        }
        turnstileScriptPromise = null;
        script.remove();
        reject(new Error("Turnstile API unavailable after script load."));
      }, { once: true });
      script.addEventListener("error", () => {
        turnstileScriptPromise = null;
        script.remove();
        reject(new Error("Turnstile script failed to load."));
      }, { once: true });
      document.head.appendChild(script);
    });
    return turnstileScriptPromise;
  }

  class TurnstileModule {
    constructor(Tools, options) {
      this.validatedUntil = 0;
      this.widgetId = null;
      this.activeToolGesture = false;
      this.retryTimeout = null;
      this.pending = false;
      this.pendingWrites = [];
      this.interactive = false;
      this.overlay = null;
      turnstileModuleState.set(this, { Tools, ...options });
    }
    isValidated() {
      return this.validatedUntil > Date.now();
    }
    needsValidation(toolName) {
      const { Tools } = getTurnstileModuleState(this);
      return !!Tools.config.serverConfig.TURNSTILE_SITE_KEY && Tools.access.canClear !== true && message_common_default.requiresTurnstile(Tools.identity.boardName, toolName) && !this.isValidated();
    }
    needsSelectedToolValidation() {
      const { Tools } = getTurnstileModuleState(this);
      const tool = Tools.toolRegistry.current;
      return !!tool?.requiredCapability && this.needsValidation(tool.name) && Tools.toolRegistry.canInteractWithTool(tool.name);
    }
    hasChallengeDemand() {
      return this.pendingWrites.length > 0 || this.needsSelectedToolValidation();
    }
    requestSelectedToolValidation() {
      const needed = this.needsSelectedToolValidation();
      if (needed && !this.retryTimeout)
        this.refresh();
      if (!needed && this.pendingWrites.length === 0)
        this.hideOverlay();
      return needed;
    }
    startToolGesture() {
      this.activeToolGesture = true;
    }
    finishToolGesture() {
      if (!this.activeToolGesture)
        return;
      this.activeToolGesture = false;
      if (this.pendingWrites.length > 0)
        this.refresh();
    }
    clearRetryTimeout() {
      if (this.retryTimeout) {
        clearTimeout(this.retryTimeout);
        this.retryTimeout = null;
      }
    }
    resetConnection() {
      this.validatedUntil = 0;
      this.pending = false;
      this.activeToolGesture = false;
      this.interactive = false;
      this.pendingWrites = [];
      this.clearRetryTimeout();
      this.hideOverlay();
    }
    scheduleRetry(reason, delayMs = TURNSTILE_RETRY_DELAY_MS) {
      const { logBoardEvent } = getTurnstileModuleState(this);
      if (!this.hasChallengeDemand())
        return;
      this.clearRetryTimeout();
      logBoardEvent("warn", "turnstile.retry_scheduled", {
        reason,
        delayMs
      });
      this.retryTimeout = window.setTimeout(() => {
        this.retryTimeout = null;
        this.refresh();
      }, delayMs);
    }
    setValidation(result) {
      const { Tools } = getTurnstileModuleState(this);
      const ack = this.normalizeAck(result);
      this.validatedUntil = 0;
      if (ack.success !== true)
        return;
      const validationWindowMs = Number(ack.validationWindowMs) || Number(Tools.config.serverConfig.TURNSTILE_VALIDATION_WINDOW_MS) || 0;
      const safetyMarginMs = Math.min(5000, Math.floor(validationWindowMs / 2));
      const safeWindowMs = validationWindowMs - safetyMarginMs;
      if (safeWindowMs > 0)
        this.validatedUntil = Date.now() + safeWindowMs;
      this.clearRetryTimeout();
    }
    normalizeAck(result) {
      const { Tools } = getTurnstileModuleState(this);
      return normalizeTurnstileAck(result, Number(Tools.config.serverConfig.TURNSTILE_VALIDATION_WINDOW_MS));
    }
    ensureElements() {
      if (this.overlay)
        return this.overlay;
      const overlay = document.createElement("div");
      overlay.id = "turnstile-overlay";
      overlay.className = "wbo-modal-backdrop turnstile-overlay-hidden";
      const panel = document.createElement("div");
      panel.id = "turnstile-modal";
      panel.className = "wbo-dialog";
      panel.dir = document.documentElement.dataset.uiDirection === "rtl" ? "rtl" : "ltr";
      const widget = document.createElement("div");
      widget.id = "turnstile-widget";
      panel.appendChild(widget);
      overlay.appendChild(panel);
      document.body.appendChild(overlay);
      this.overlay = overlay;
      return overlay;
    }
    showOverlay() {
      this.ensureElements().classList.remove("turnstile-overlay-hidden");
    }
    hideOverlay() {
      this.overlay?.classList.add("turnstile-overlay-hidden");
    }
    refresh() {
      const { logBoardEvent } = getTurnstileModuleState(this);
      if (this.activeToolGesture || !this.hasChallengeDemand())
        return;
      if (this.pending) {
        if (this.interactive)
          this.showOverlay();
        return;
      }
      this.interactive = false;
      this.ensureElements();
      this.clearRetryTimeout();
      const api = getTurnstileApi();
      if (api) {
        if (this.widgetId === null)
          renderTurnstileWidget(this, api);
        else
          resetTurnstileChallenge(this, api);
        return;
      }
      if (turnstileScriptPromise)
        return;
      logBoardEvent("warn", "turnstile.script_unavailable");
      loadTurnstileScript(logBoardEvent).then(() => {
        this.refresh();
      }).catch((error) => {
        logBoardEvent("error", "turnstile.script_load_failed", {
          error: error instanceof Error ? error.message : String(error)
        });
        showTurnstileFailureStatus(this, "Security check could not load.");
        this.scheduleRetry("script_load_failed");
      });
    }
    queueProtectedWrite(data) {
      const { logBoardEvent } = getTurnstileModuleState(this);
      const hadPendingWrites = this.pendingWrites.length > 0;
      this.pendingWrites.push({ data });
      if (hadPendingWrites)
        return;
      const toolName = TOOL_ID_BY_CODE[data.tool];
      logBoardEvent("log", "turnstile.write_queued", {
        toolName,
        clientMutationId: data.clientMutationId
      });
      this.refresh();
    }
    flushPendingWrites() {
      const { Tools, logBoardEvent } = getTurnstileModuleState(this);
      const pendingWrites = this.pendingWrites;
      this.pendingWrites = [];
      logBoardEvent("log", "turnstile.write_flush", {
        count: pendingWrites.length
      });
      Tools.status.clearBoardStatus();
      pendingWrites.forEach(function replayPendingWrite(write) {
        const pendingWrite = write;
        Tools.writes.send(pendingWrite.data);
      });
    }
  }
  function getTurnstileModuleState(module) {
    return turnstileModuleState.get(module);
  }
  function showTurnstileFailureStatus(module, reason) {
    if (!module.hasChallengeDemand())
      return;
    const { Tools } = getTurnstileModuleState(module);
    Tools.status.showBoardStatus({
      hidden: false,
      state: "paused",
      title: `${Tools.i18n.t("turnstile_status_prefix")} ${reason}`,
      detail: module.pendingWrites.length > 0 ? PENDING_WRITE_PRESERVED : ""
    });
  }
  function handleTurnstileError(module, errorCode) {
    const { logBoardEvent } = getTurnstileModuleState(module);
    const detailPrefix = typeof errorCode === "string" && errorCode ? `Security check failed (${errorCode}).` : "Security check failed.";
    logBoardEvent("error", "turnstile.error", {
      errorCode
    });
    showTurnstileFailureStatus(module, detailPrefix);
    module.scheduleRetry("widget_error");
  }
  function emitTurnstileToken(module, token) {
    const { Tools } = getTurnstileModuleState(module);
    return new Promise((resolve, reject) => {
      const socket = Tools.connection.socket;
      if (!socket) {
        reject(new Error("Socket unavailable while submitting Turnstile token."));
        return;
      }
      const timeoutId = setTimeout(() => {
        reject(new Error("Timed out waiting for Turnstile acknowledgement."));
      }, TURNSTILE_ACK_TIMEOUT_MS);
      try {
        socket.emit(SocketEvents.TURNSTILE_TOKEN, token, (result) => {
          clearTimeout(timeoutId);
          resolve(result);
        });
      } catch (error) {
        clearTimeout(timeoutId);
        reject(error);
      }
    });
  }
  async function submitTurnstileToken(module, token) {
    const { Tools, logBoardEvent } = getTurnstileModuleState(module);
    const generation = Tools.connection.generation;
    try {
      const result = await emitTurnstileToken(module, token);
      if (generation !== Tools.connection.generation)
        return;
      const turnstileResult = module.normalizeAck(result);
      module.pending = false;
      if (turnstileResult.success) {
        logBoardEvent("log", "turnstile.submit_succeeded");
        module.setValidation(turnstileResult);
        module.hideOverlay();
        module.flushPendingWrites();
        return;
      }
      logBoardEvent("warn", "turnstile.submit_rejected", {
        result: turnstileResult
      });
    } catch (error) {
      if (generation !== Tools.connection.generation)
        return;
      module.pending = false;
      module.setValidation(null);
      logBoardEvent("error", "turnstile.submit_failed", {
        error: error instanceof Error ? error.message : String(error)
      });
      showTurnstileFailureStatus(module, "Security check could not be verified.");
      module.scheduleRetry("submit_failed");
      return;
    }
    module.setValidation(null);
    showTurnstileFailureStatus(module, "Security check was not accepted.");
    module.scheduleRetry("submit_rejected");
  }
  function renderTurnstileWidget(module, api) {
    const { Tools, logBoardEvent } = getTurnstileModuleState(module);
    try {
      module.pending = true;
      module.widgetId = api.render("#turnstile-widget", {
        sitekey: Tools.config.serverConfig.TURNSTILE_SITE_KEY,
        appearance: "interaction-only",
        theme: "light",
        "refresh-expired": "manual",
        callback: (token) => {
          if (!Tools.connection.socket?.connected) {
            module.pending = false;
            logBoardEvent("warn", "turnstile.submit_skipped", {
              reason: "socket_unavailable"
            });
            module.scheduleRetry("socket_unavailable");
            return;
          }
          submitTurnstileToken(module, token);
        },
        "before-interactive-callback": () => {
          module.interactive = true;
          if (!module.hasChallengeDemand())
            return;
          logBoardEvent("log", "turnstile.widget_shown");
          module.showOverlay();
        },
        "after-interactive-callback": () => {
          if (module.isValidated())
            module.hideOverlay();
        },
        "error-callback": (err) => {
          module.pending = false;
          module.setValidation(null);
          handleTurnstileError(module, err);
        },
        "timeout-callback": () => {
          module.pending = false;
          module.setValidation(null);
          logBoardEvent("warn", "turnstile.widget_timeout");
          showTurnstileFailureStatus(module, "Security check timed out.");
          module.scheduleRetry("widget_timeout");
        },
        "expired-callback": () => {
          module.pending = false;
          module.setValidation(null);
          logBoardEvent("warn", "turnstile.widget_expired");
          module.scheduleRetry("widget_expired");
        }
      });
    } catch (error) {
      module.pending = false;
      module.widgetId = null;
      logBoardEvent("error", "turnstile.render_failed", {
        error: error instanceof Error ? error.message : String(error)
      });
      showTurnstileFailureStatus(module, "Security check could not start.");
      module.scheduleRetry("render_failed");
    }
  }
  function resetTurnstileChallenge(module, api) {
    const { logBoardEvent } = getTurnstileModuleState(module);
    try {
      module.pending = true;
      api.reset(module.widgetId);
    } catch (error) {
      module.pending = false;
      logBoardEvent("error", "turnstile.reset_failed", {
        error: error instanceof Error ? error.message : String(error)
      });
      showTurnstileFailureStatus(module, "Security check could not reset.");
      module.scheduleRetry("reset_failed");
    }
  }
  var TURNSTILE_SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", TURNSTILE_ACK_TIMEOUT_MS = 1e4, TURNSTILE_RETRY_DELAY_MS = 1500, PENDING_WRITE_PRESERVED = "Your pending write is preserved while the client retries.", turnstileScriptPromise = null, turnstileModuleState;
  var init_board_turnstile = __esm(() => {
    init_tool_order();
    init_message_common();
    init_socket_events();
    turnstileModuleState = new WeakMap;
  });

  // client-data/js/board_ui_module.js
  function clamp2(value, min, max) {
    return Math.max(min, Math.min(value, max));
  }
  function formatCountdownUnit(pattern, count) {
    return pattern.replace("{count}", String(count));
  }
  function formatCountdownDuration(remainingMs, unitPatterns) {
    const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor(totalSeconds % 86400 / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60);
    const seconds = totalSeconds % 60;
    if (days > 0) {
      return [
        formatCountdownUnit(unitPatterns.day, days),
        formatCountdownUnit(unitPatterns.hour, hours),
        formatCountdownUnit(unitPatterns.minute, minutes)
      ].join(" ");
    }
    if (hours > 0) {
      return [
        formatCountdownUnit(unitPatterns.hour, hours),
        formatCountdownUnit(unitPatterns.minute, minutes)
      ].join(" ");
    }
    if (minutes > 0) {
      return [
        formatCountdownUnit(unitPatterns.minute, minutes),
        formatCountdownUnit(unitPatterns.second, String(seconds).padStart(2, "0"))
      ].join(" ");
    }
    return formatCountdownUnit(unitPatterns.second, seconds);
  }
  function positionAnchoredPanel({
    anchor,
    panel,
    gap = 8,
    margin = 8,
    fallbackWidth = 200
  }) {
    const rect = anchor.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const panelWidth = panel.offsetWidth || fallbackWidth;
    const panelHeight = panel.offsetHeight || 0;
    let left = rect.right + gap;
    if (left + panelWidth > viewportWidth - margin) {
      left = rect.left - gap - panelWidth;
    }
    left = clamp2(left, margin, viewportWidth - margin - panelWidth);
    const maxHeight = Math.max(0, viewportHeight - 2 * margin);
    panel.style.maxHeight = `${maxHeight}px`;
    panel.style.overflowY = panelHeight > maxHeight ? "auto" : "";
    const top = rect.top + panelHeight <= viewportHeight - margin ? rect.top : rect.bottom - panelHeight;
    const clampedTop = clamp2(top, margin, viewportHeight - margin - panelHeight);
    panel.style.left = `${left}px`;
    panel.style.top = `${clampedTop}px`;
    return { left, top: clampedTop, maxHeight };
  }
  function createFloatingPanelController(options) {
    let closeTimer = null;
    const listeners = new AbortController;
    function cancelClose() {
      if (closeTimer === null)
        return;
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    function syncPosition() {
      if (options.isOpen())
        options.position?.();
    }
    function open() {
      cancelClose();
      if (!options.isOpen())
        options.open?.();
      syncPosition();
    }
    function close() {
      cancelClose();
      if (options.isOpen())
        options.close?.();
    }
    function toggle() {
      if (options.isOpen())
        close();
      else
        open();
    }
    function scheduleClose() {
      cancelClose();
      const delay = Math.max(0, options.closeDelayMs || 0);
      if (delay === 0) {
        close();
        return;
      }
      closeTimer = setTimeout(() => {
        closeTimer = null;
        close();
      }, delay);
    }
    function addListener(element, type, listener, listenerOptions) {
      element.addEventListener(type, listener, {
        ...listenerOptions,
        signal: listeners.signal
      });
    }
    (options.hoverElements || []).forEach((element) => {
      addListener(element, "mouseenter", open);
      addListener(element, "mouseleave", scheduleClose);
    });
    if (options.closeOnBlurFrom) {
      addListener(options.closeOnBlurFrom, "blur", () => {
        window.setTimeout(() => {
          const activeElement = document.activeElement;
          if (!options.panel.matches(":hover") && !options.panel.contains(activeElement) && activeElement !== options.closeOnBlurFrom) {
            close();
          }
        }, 0);
      });
    }
    if (options.closeOnEscape !== false) {
      addListener(options.panel, "keydown", (evt) => {
        const keyEvent = evt;
        if (keyEvent.key !== "Escape")
          return;
        keyEvent.preventDefault();
        close();
        options.restoreFocusElement?.focus();
      });
    }
    if (options.position) {
      const resizeListener = () => syncPosition();
      addListener(window, "resize", resizeListener, { passive: true });
      if (window.visualViewport) {
        addListener(window.visualViewport, "resize", resizeListener, {
          passive: true
        });
      }
    }
    return {
      open,
      close,
      toggle,
      scheduleClose,
      cancelClose,
      syncPosition,
      destroy() {
        cancelClose();
        listeners.abort();
      }
    };
  }
  function createNativeDialogShell() {
    const dialog = createDialog();
    const panel = dialog.firstElementChild;
    panel.dir = document.documentElement.dataset.uiDirection === "rtl" ? "rtl" : "ltr";
    return { dialog, panel };
  }
  function showModalDialog(closeValue, render, options = {}) {
    return new Promise((resolve) => {
      const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const { dialog, panel } = createNativeDialogShell();
      let settled = false;
      let cleanup;
      function settle(result) {
        if (settled)
          return;
        settled = true;
        cleanup?.();
        dialog.close();
        dialog.remove();
        if (previousFocus?.isConnected)
          previousFocus.focus(options.focusOptions);
        resolve(result);
      }
      dialog.addEventListener("close", () => settle(closeValue));
      dialog.addEventListener("click", (evt) => {
        if (options.dismissOnBackdrop !== false && evt.target === dialog)
          settle(closeValue);
      });
      cleanup = render(panel, settle, dialog);
      document.body.appendChild(dialog);
      dialog.showModal();
    });
  }
  function showConfirmDialog({
    message,
    title,
    confirmLabel = "OK",
    cancelLabel = "Cancel",
    variant = "default"
  }) {
    return showModalDialog(false, (panel, settle, dialog) => {
      const content = createConfirmation();
      const titleElement = content.querySelector(".wbo-dialog-title");
      if (title)
        titleElement.textContent = title;
      else {
        titleElement.remove();
        dialog.setAttribute("aria-label", confirmLabel);
      }
      if (title)
        dialog.setAttribute("aria-label", title);
      content.querySelector(".wbo-dialog-message").textContent = message;
      const [cancelButton, confirmButton] = [
        ...content.querySelectorAll("button")
      ];
      cancelButton.textContent = cancelLabel;
      confirmButton.textContent = confirmLabel;
      if (variant === "danger")
        confirmButton.className = "wbo-dialog-button wbo-dialog-button-danger";
      cancelButton.addEventListener("click", () => settle(false));
      confirmButton.addEventListener("click", () => settle(true));
      panel.append(...content.children);
      cancelButton.focus();
    });
  }
  function showActionDialog(options) {
    return showModalDialog(null, (panel, settle, dialog) => {
      panel.classList.add("moderation-action-dialog");
      const content = createActionContent();
      const title = content.querySelector(".moderation-action-title");
      title.textContent = options.title;
      dialog.setAttribute("aria-labelledby", title.id);
      const message = content.querySelector(".moderation-action-message");
      if (options.message) {
        message.textContent = options.message;
        dialog.setAttribute("aria-describedby", message.id);
      } else
        message.remove();
      const footer = content.querySelector(".moderation-action-footer");
      const link = footer.querySelector("a");
      if (options.link) {
        link.href = options.link.href;
        link.textContent = options.link.label;
      } else
        link.remove();
      const cancel = footer.querySelector("button");
      cancel.textContent = options.cancelLabel;
      cancel.addEventListener("click", () => settle(null));
      panel.append(...content.children);
      const selections = {};
      const allButtons = [];
      for (const section of options.sections) {
        if (section.label) {
          const heading = document.createElement("div");
          heading.className = "moderation-action-section-title";
          heading.textContent = section.label;
          panel.insertBefore(heading, footer);
        }
        const choices = document.createElement("div");
        choices.className = `moderation-action-${section.layout}`;
        choices.setAttribute("role", "group");
        if (section.label)
          choices.setAttribute("aria-label", section.label);
        const buttons = section.choices.map((choice) => {
          const button = createActionChoice();
          button.className = section.layout === "grid" ? "moderation-action-rule" : "wbo-dialog-button moderation-action-choice";
          if (section.layout === "segmented")
            button.classList.add("moderation-action-duration");
          if (choice.variant)
            button.classList.add(`wbo-dialog-button-${choice.variant}`);
          const icon = button.querySelector("svg");
          if (choice.iconUrl)
            setUiIconUrl(icon, choice.iconUrl);
          else
            icon.remove();
          const label = button.querySelector("span");
          label.className = section.layout === "grid" ? "moderation-action-rule-label" : "moderation-action-choice-label";
          label.textContent = choice.label;
          button.addEventListener("click", () => {
            if (section.submit) {
              settle({
                sectionId: section.id,
                value: choice.value,
                selections: { ...selections }
              });
              return;
            }
            selections[section.id] = choice.value;
            buttons.forEach((entry, index) => {
              const selected = section.choices[index]?.value === choice.value;
              entry.setAttribute("aria-pressed", String(selected));
              entry.classList.toggle("moderation-action-choice-selected", selected);
            });
          });
          allButtons.push(button);
          choices.appendChild(button);
          return button;
        });
        if (section.initialValue !== undefined) {
          selections[section.id] = section.initialValue;
          const selectedIndex = section.choices.findIndex((choice) => choice.value === section.initialValue);
          buttons[selectedIndex]?.click();
        }
        panel.insertBefore(choices, footer);
      }
      allButtons[0]?.focus();
    });
  }
  function showModerationDisconnectNotice(options) {
    return showModalDialog(undefined, (panel, settle, dialog) => {
      dialog.id = "moderation-disconnect-overlay";
      panel.id = "moderation-disconnect-dialog";
      panel.classList.add("moderation-disconnect-dialog");
      dialog.setAttribute("role", "alertdialog");
      dialog.setAttribute("aria-modal", "true");
      panel.dataset.moderationKind = options.kind;
      const content = createModerationNotice();
      const text = (selector, value) => {
        const element = content.querySelector(selector);
        element.textContent = value;
        return element;
      };
      text(".moderation-disconnect-title", options.title);
      text(".moderation-disconnect-message", options.message);
      dialog.setAttribute("aria-labelledby", "moderation-disconnect-title");
      dialog.setAttribute("aria-describedby", "moderation-disconnect-message");
      const ruleCallout = content.querySelector(".moderation-disconnect-rule");
      if (options.ruleTitle) {
        const ruleIcon = content.querySelector(".moderation-disconnect-rule-icon");
        if (options.ruleIconUrl)
          setUiIconUrl(ruleIcon, options.ruleIconUrl);
        else
          ruleIcon.remove();
        text(".moderation-disconnect-rule-heading", options.ruleHeading || "");
        text(".moderation-disconnect-rule-title", options.ruleTitle);
        const body = text(".moderation-disconnect-rule-body", options.ruleBody || "");
        if (!options.ruleBody)
          body.remove();
      } else
        ruleCallout.remove();
      const countdown = content.querySelector(".moderation-disconnect-countdown");
      if (!(options.banDurationMs > 0))
        countdown.remove();
      const banEndsAt = Date.now() + Math.max(0, options.banDurationMs);
      let countdownInterval = null;
      const updateCountdown = () => {
        const remainingMs = banEndsAt - Date.now();
        countdown.textContent = remainingMs > 0 ? options.countdownLabel.replace("{time}", formatCountdownDuration(remainingMs, options.countdownUnitPatterns)) : options.countdownDoneLabel;
        if (remainingMs <= 0 && countdownInterval !== null) {
          clearInterval(countdownInterval);
          countdownInterval = null;
        }
      };
      if (options.banDurationMs > 0) {
        updateCountdown();
        countdownInterval = setInterval(updateCountdown, 1000);
      }
      const rulesLink = text(".moderation-disconnect-rules", options.rulesLabel);
      text(".moderation-disconnect-private", options.privateBoardLabel);
      const acknowledge = text(".moderation-disconnect-ack", options.acknowledgeLabel);
      acknowledge.addEventListener("click", () => settle(undefined), {
        once: true
      });
      panel.addEventListener("keydown", (event) => {
        if (event.key !== "Tab")
          return;
        const endpoint = event.shiftKey ? rulesLink : acknowledge;
        if (document.activeElement !== endpoint)
          return;
        event.preventDefault();
        (event.shiftKey ? acknowledge : rulesLink).focus();
      });
      panel.append(...content.children);
      return () => {
        if (countdownInterval !== null)
          clearInterval(countdownInterval);
      };
    }, { dismissOnBackdrop: false, focusOptions: { preventScroll: true } });
  }
  function createNoticePanel(elements) {
    let current = null;
    let dismissed = false;
    elements.dismissButton.addEventListener("click", () => {
      if (!current)
        return;
      dismissed = true;
      elements.panel.hidden = true;
      current.onDismiss?.();
      elements.restoreFocusElement.focus();
    });
    return {
      show(notice) {
        if (notice !== current) {
          current = notice;
          dismissed = false;
          if (notice) {
            elements.title.textContent = notice.title;
            elements.primaryAction.hidden = !notice.primaryAction;
            elements.primaryAction.textContent = notice.primaryAction?.label ?? "";
            if (notice.primaryAction) {
              elements.primaryAction.setAttribute("href", notice.primaryAction.href);
            } else {
              elements.primaryAction.removeAttribute("href");
            }
            elements.body.replaceChildren(...notice.paragraphs.map((text) => {
              const paragraph = document.createElement("p");
              paragraph.textContent = text;
              return paragraph;
            }));
          }
        }
        elements.panel.hidden = !notice || dismissed;
      }
    };
  }
  var createDialog, createConfirmation, createModerationNotice, createActionContent, createActionChoice, ui;
  var init_board_ui_module = __esm(() => {
    createDialog = createUiTemplate(`
  <dialog class="wbo-native-dialog"><div class="wbo-dialog"></div></dialog>
`);
    createConfirmation = createUiTemplate(`
  <div>
    <div class="wbo-dialog-title"></div>
    <div class="wbo-dialog-message"></div>
    <div class="wbo-dialog-actions">
      <button type="button" class="wbo-dialog-button wbo-dialog-button-secondary"></button>
      <button type="button" class="wbo-dialog-button wbo-dialog-button-primary"></button>
    </div>
  </div>
`);
    createModerationNotice = createUiTemplate(`
  <div>
    <svg class="moderation-disconnect-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <path d="M12 7.5v5"/>
      <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none"/>
    </svg>
    <div class="moderation-disconnect-title" id="moderation-disconnect-title"></div>
    <p class="moderation-disconnect-message" id="moderation-disconnect-message"></p>
    <div class="moderation-disconnect-rule">
      <svg class="moderation-disconnect-rule-icon" viewBox="0 0 24 24" aria-hidden="true"><use></use></svg>
      <div class="moderation-disconnect-rule-heading"></div>
      <div class="moderation-disconnect-rule-title"></div>
      <p class="moderation-disconnect-rule-body"></p>
    </div>
    <p class="moderation-disconnect-countdown"></p>
    <a class="moderation-disconnect-rules" href="../rules" target="_blank" rel="noopener"></a>
    <div class="moderation-disconnect-actions">
      <a class="wbo-dialog-button wbo-dialog-button-secondary moderation-disconnect-private" href="../random"></a>
      <button type="button" class="wbo-dialog-button wbo-dialog-button-primary moderation-disconnect-ack" autofocus></button>
    </div>
  </div>
`);
    createActionContent = createUiTemplate(`
  <div>
    <div class="moderation-action-title" id="moderation-action-title"></div>
    <p class="moderation-action-message" id="moderation-action-message"></p>
    <div class="moderation-action-footer">
      <a class="moderation-action-rules-link" target="_blank" rel="noopener"></a>
      <button type="button" class="wbo-dialog-button wbo-dialog-button-secondary moderation-action-cancel"></button>
    </div>
  </div>
`);
    createActionChoice = createUiTemplate(`
  <button type="button">
    <svg class="moderation-action-rule-icon" viewBox="0 0 24 24" aria-hidden="true"><use></use></svg>
    <span></span>
  </button>
`);
    ui = {
      createNoticePanel,
      positionAnchoredPanel,
      createFloatingPanelController,
      confirm: showConfirmDialog,
      showActionDialog,
      showModerationDisconnectNotice
    };
  });

  // client-data/js/rate_limit_history.js
  function recordRateLimitUsage(history, cost, now) {
    history ||= { entries: [], first: 0, total: 0 };
    history.entries.push(now, cost);
    history.total += cost;
    return history;
  }
  function getRateLimitHistoryWaitMs(history, cost, limit, periodMs, now) {
    if (!history)
      return 0;
    const entries = history.entries;
    while (history.first < entries.length && entries[history.first] + periodMs <= now) {
      history.total -= entries[history.first + 1];
      history.first += 2;
    }
    if (history.first >= 64 && history.first * 2 >= entries.length) {
      entries.splice(0, history.first);
      history.first = 0;
    }
    if (cost > limit)
      return 0;
    let needed = history.total + cost - limit;
    if (needed <= 0)
      return 0;
    for (let i = history.first;i < entries.length; i += 2) {
      needed -= entries[i + 1];
      if (needed <= 0)
        return entries[i] + periodMs - now;
    }
    return periodMs;
  }

  // client-data/js/board_write_module.js
  function getClientMutationId(message) {
    return typeof message.clientMutationId === "string" && message.clientMutationId.length > 0 ? message.clientMutationId : null;
  }
  function createBufferedWrite(message, costs) {
    return {
      message,
      costs,
      state: "queued",
      notBeforeMs: Date.now()
    };
  }

  class WriteModule {
    constructor(getTools) {
      this.getTools = getTools;
      this.bufferedWrites = [];
      this.bufferedWriteTimer = null;
      this.writeReadyWaiters = [];
      this.serverRateLimitedUntil = 0;
      this.localRateLimitedUntil = 0;
      this.localRateLimitStates = {
        general: null,
        constructive: null,
        destructive: null,
        text: null
      };
      this.instanceRelayId = Math.random().toString(36).slice(2);
      this.relayStartedAt = Date.now();
      this.instanceRelaySeq = 0;
      this.relayQueue = [];
      this.relayLastSeq = new Map;
      this.relayApply = Promise.resolve();
      this.relayWrite = Promise.resolve();
      this.relayTimer = null;
      this.relayPolling = false;
      this.relayPeerNames = new Set;
      this.relayLastList = 0;
      this.fs = null;
      if (typeof window !== "undefined" && window.setInterval) {
        import("acde:fs").then((module) => {
          this.fs = module.fs || module.default;
          if (this.relayQueue.length > 0)
            this.scheduleRelayFlush();
        }).catch(() => {});
        window.setInterval(() => this.pollInstanceRelay(), 150);
      }
    }
    relayFileName() {
      const board = this.getTools().identity.boardName;
      return "wbo-live-" + encodeURIComponent(board) + "-" + this.instanceRelayId + ".json";
    }
    relayToOtherInstances(message) {
      if (!message || message.tool === undefined)
        return;
      if (TOOL_ID_BY_CODE[message.tool] === "cursor")
        return;
      this.relayQueue.push({
        board: this.getTools().identity.boardName,
        from: this.instanceRelayId,
        seq: ++this.instanceRelaySeq,
        at: Date.now(),
        message
      });
      if (this.relayQueue.length > 240) {
        this.relayQueue = this.relayQueue.slice(-240);
      }
      this.scheduleRelayFlush();
    }
    scheduleRelayFlush() {
      if (this.relayTimer || !this.fs || !window.setTimeout)
        return;
      this.relayTimer = window.setTimeout(() => {
        this.relayTimer = null;
        if (!this.fs)
          return;
        const name = this.relayFileName();
        const body = JSON.stringify(this.relayQueue);
        this.relayWrite = this.relayWrite.then(() => this.fs.writeFile("private", name, body)).catch(() => {});
      }, 50);
    }
    pollInstanceRelay() {
      if (!this.fs || this.relayPolling)
        return;
      const now = Date.now();
      const interval = this.relayPeerNames.size > 0 ? 250 : 1200;
      if (now - this.relayLastList < interval)
        return;
      this.relayLastList = now;
      this.relayPolling = true;
      const Tools = this.getTools();
      const prefix = "wbo-live-" + encodeURIComponent(Tools.identity.boardName) + "-";
      const own = this.relayFileName();
      this.fs.list("private", "", true).then(({ entries }) => {
        const files = entries.filter((entry) => entry && typeof entry.name === "string" && entry.name.startsWith(prefix) && entry.name !== own);
        this.relayPeerNames = new Set(files.map((entry) => entry.name));
        return files.reduce((chain, entry) => chain.then(() => this.applyRelayFile(entry.name, Tools)), Promise.resolve());
      }).catch(() => {}).finally(() => {
        this.relayPolling = false;
      });
    }
    applyRelayFile(name, Tools) {
      return this.fs.readText("private", name).then(({ text }) => {
        let queue;
        try {
          queue = JSON.parse(text);
        } catch (_) {
          return;
        }
        if (!Array.isArray(queue))
          return;
        for (const entry of queue) {
          if (!entry || entry.from === this.instanceRelayId)
            continue;
          if (entry.board !== Tools.identity.boardName)
            continue;
          if (entry.at < this.relayStartedAt - 1000)
            continue;
          if (Date.now() - entry.at > INSTANCE_RELAY_MAX_AGE_MS)
            continue;
          const last = this.relayLastSeq.get(entry.from) || 0;
          if (entry.seq <= last)
            continue;
          this.relayLastSeq.set(entry.from, entry.seq);
          this.relayApply = this.relayApply.then(() => Tools.messages.messageForTool(entry.message)).catch(() => {});
        }
      }).catch(() => {});
    }
    clearBufferedWriteTimer() {
      if (this.bufferedWriteTimer) {
        clearTimeout(this.bufferedWriteTimer);
        this.bufferedWriteTimer = null;
      }
    }
    isWritePaused(now) {
      return this.serverRateLimitedUntil > (now || Date.now());
    }
    canBufferWrites() {
      const Tools = this.getTools();
      return !!(Tools.connection.socket && Tools.connection.socket.connected && !Tools.replay.awaitingSnapshot && !this.isWritePaused());
    }
    whenBoardWritable() {
      if (this.canBufferWrites())
        return Promise.resolve();
      return new Promise((resolve) => {
        this.writeReadyWaiters.push(() => resolve());
      });
    }
    consumeBufferedWriteBudget(bufferedWrite, now) {
      const Tools = this.getTools();
      RATE_LIMIT_KINDS3.forEach((kind) => {
        const cost = bufferedWrite.costs[kind];
        if (!(cost > 0))
          return;
        const definition = Tools.rateLimits.getEffectiveRateLimit(kind);
        if (!(definition.periodMs > 0))
          return;
        this.localRateLimitStates[kind] = recordRateLimitUsage(this.localRateLimitStates[kind], cost, now);
      });
    }
    getBufferedWriteBudgetWaitMs(bufferedWrite, now) {
      const Tools = this.getTools();
      return RATE_LIMIT_KINDS3.reduce((waitMs, kind) => {
        const cost = bufferedWrite.costs[kind];
        if (!(cost > 0))
          return waitMs;
        const definition = Tools.rateLimits.getEffectiveRateLimit(kind);
        if (!(definition.periodMs > 0))
          return waitMs;
        return Math.max(waitMs, getRateLimitHistoryWaitMs(this.localRateLimitStates[kind], cost, definition.limit, definition.periodMs + RATE_LIMIT_WINDOW_SAFETY_MS, now));
      }, 0);
    }
    deferBufferedWriteIfRateLimited(bufferedWrite, now) {
      const waitMs = this.getBufferedWriteBudgetWaitMs(bufferedWrite, now);
      if (!(waitMs > 0))
        return false;
      bufferedWrite.notBeforeMs = Math.max(bufferedWrite.notBeforeMs, now + waitMs);
      return true;
    }
    deferBufferedWritesUntil(notBeforeMs, redrawOnSend) {
      this.bufferedWrites.forEach((bufferedWrite) => {
        bufferedWrite.state = "queued";
        bufferedWrite.notBeforeMs = Math.max(bufferedWrite.notBeforeMs, notBeforeMs);
        if (redrawOnSend && getClientMutationId(bufferedWrite.message)) {
          bufferedWrite.redrawOnSend = true;
        }
      });
      this.localRateLimitedUntil = 0;
      this.clearBufferedWriteTimer();
      this.scheduleBufferedWriteFlush();
    }
    getNextQueuedWrite() {
      return this.bufferedWrites.find((bufferedWrite) => bufferedWrite.state === "queued");
    }
    scheduleBufferedWriteFlush() {
      const Tools = this.getTools();
      this.clearBufferedWriteTimer();
      const nextWrite = this.getNextQueuedWrite();
      if (!nextWrite || !this.canBufferWrites()) {
        Tools.status.syncWriteStatusIndicator();
        return;
      }
      const now = Date.now();
      this.deferBufferedWriteIfRateLimited(nextWrite, now);
      const waitMs = Math.max(0, nextWrite.notBeforeMs - now);
      this.localRateLimitedUntil = waitMs > 0 ? now + waitMs : 0;
      this.bufferedWriteTimer = window.setTimeout(function pumpBufferedWrites() {
        Tools.writes.pumpBufferedWrites();
      }, waitMs);
      Tools.status.syncWriteStatusIndicator();
    }
    redrawBufferedWriteIfNeeded(bufferedWrite) {
      if (!bufferedWrite.redrawOnSend)
        return;
      bufferedWrite.redrawOnSend = false;
      const Tools = this.getTools();
      const toolName = TOOL_ID_BY_CODE[bufferedWrite.message.tool];
      const mountedTool = toolName ? Tools.toolRegistry.mounted[toolName] : null;
      if (!mountedTool)
        return;
      const trackedMessage = bufferedWrite.message;
      const rollback = Tools.optimistic.captureRollback(trackedMessage);
      mountedTool.draw(trackedMessage, true);
      Tools.optimistic.trackMutation(trackedMessage, rollback);
    }
    emitBufferedWrite(bufferedWrite, now) {
      const Tools = this.getTools();
      this.consumeBufferedWriteBudget(bufferedWrite, now);
      this.redrawBufferedWriteIfNeeded(bufferedWrite);
      Tools.presence.updateCurrentConnectedUserFromActivity(bufferedWrite.message);
      if (Tools.connection.socket) {
        Tools.connection.socket.emit(SocketEvents.BROADCAST, bufferedWrite.message);
      }
      if (getClientMutationId(bufferedWrite.message)) {
        bufferedWrite.state = "inflight";
        return;
      }
      const index = this.bufferedWrites.indexOf(bufferedWrite);
      if (index >= 0)
        this.bufferedWrites.splice(index, 1);
    }
    pumpBufferedWrites() {
      const Tools = this.getTools();
      this.clearBufferedWriteTimer();
      this.localRateLimitedUntil = 0;
      if (!this.canBufferWrites()) {
        Tools.status.syncWriteStatusIndicator();
        return;
      }
      while (true) {
        const bufferedWrite = this.getNextQueuedWrite();
        if (!bufferedWrite)
          break;
        const now = Date.now();
        if (bufferedWrite.notBeforeMs > now) {
          this.scheduleBufferedWriteFlush();
          return;
        }
        if (this.deferBufferedWriteIfRateLimited(bufferedWrite, now)) {
          this.scheduleBufferedWriteFlush();
          return;
        }
        this.emitBufferedWrite(bufferedWrite, now);
      }
      Tools.status.syncWriteStatusIndicator();
    }
    resolveBufferedWrite(clientMutationId) {
      if (!clientMutationId)
        return false;
      const index = this.bufferedWrites.findIndex((bufferedWrite) => getClientMutationId(bufferedWrite.message) === clientMutationId);
      if (index < 0)
        return false;
      this.bufferedWrites.splice(index, 1);
      this.scheduleBufferedWriteFlush();
      return true;
    }
    enqueueBufferedWrite(message) {
      const Tools = this.getTools();
      const liveMessage = message;
      this.bufferedWrites.push(createBufferedWrite(liveMessage, Tools.rateLimits.getBufferedWriteCosts(liveMessage)));
      this.scheduleBufferedWriteFlush();
    }
    sendBufferedWrite(message) {
      const Tools = this.getTools();
      const liveMessage = message;
      if (!this.canBufferWrites()) {
        return false;
      }
      this.bufferedWrites.push(createBufferedWrite(liveMessage, Tools.rateLimits.getBufferedWriteCosts(liveMessage)));
      this.pumpBufferedWrites();
      return true;
    }
    discardBufferedWrites() {
      const Tools = this.getTools();
      this.bufferedWrites = [];
      this.localRateLimitedUntil = 0;
      this.clearBufferedWriteTimer();
      Tools.status.syncWriteStatusIndicator();
    }
    messageReferencesInvalidatedId(message, invalidatedIds) {
      for (const itemId of collectOptimisticAffectedIds(message)) {
        if (invalidatedIds.has(itemId))
          return true;
      }
      for (const itemId of collectOptimisticDependencyIds(message)) {
        if (invalidatedIds.has(itemId))
          return true;
      }
      return false;
    }
    pruneBufferedWritesForInvalidatingMessage(message) {
      if (this.bufferedWrites.length === 0)
        return;
      const prunePlan = optimisticPrunePlanForAuthoritativeMessage(message);
      if (prunePlan.reset) {
        this.discardBufferedWrites();
        return;
      }
      if (prunePlan.invalidatedIds.length === 0)
        return;
      const invalidatedIds = new Set(prunePlan.invalidatedIds);
      const nextBufferedWrites = this.bufferedWrites.filter((bufferedWrite) => !this.messageReferencesInvalidatedId(bufferedWrite.message, invalidatedIds));
      if (nextBufferedWrites.length === this.bufferedWrites.length)
        return;
      this.bufferedWrites = nextBufferedWrites;
      this.scheduleBufferedWriteFlush();
    }
    send(data) {
      const Tools = this.getTools();
      const liveData = data;
      Tools.messages.observeMessage(liveData);
      const result = this.sendBufferedWrite(liveData);
      if (result !== false)
        this.relayToOtherInstances(liveData);
      return result;
    }
    assignClientMutationId(message) {
      const Tools = this.getTools();
      message.clientMutationId = Tools.ids.generateUID("cm-");
      return message;
    }
    drawAndSend(data) {
      const Tools = this.getTools();
      const toolName = TOOL_ID_BY_CODE[data.tool];
      if (!toolName)
        throw new Error(`Unknown tool '${data.tool}'.`);
      const mountedTool = Tools.toolRegistry.mounted[toolName];
      if (!mountedTool)
        throw new Error(`Missing mounted tool '${data.tool}'.`);
      if (Tools.toolRegistry.shouldDisableTool(toolName))
        return false;
      if (!Tools.connection.socket || !Tools.connection.socket.connected || Tools.replay.awaitingSnapshot || this.isWritePaused()) {
        return false;
      }
      if (toolName === "cursor") {
        mountedTool.draw(data, true);
        return this.send(data) !== false;
      }
      const trackedData = this.assignClientMutationId(data);
      const rollback = Tools.optimistic.captureRollback(trackedData);
      mountedTool.draw(trackedData, true);
      if (Tools.turnstile.needsValidation(toolName)) {
        Tools.optimistic.trackMutation(trackedData, rollback);
        Tools.turnstile.queueProtectedWrite(trackedData);
        return true;
      }
      const sent = this.send(trackedData) !== false;
      if (sent) {
        Tools.optimistic.trackMutation(trackedData, rollback);
      }
      return sent;
    }
  }
  var RATE_LIMIT_WINDOW_SAFETY_MS = 250, INSTANCE_RELAY_MAX_AGE_MS = 30000, RATE_LIMIT_KINDS3;
  var init_board_write_module = __esm(() => {
    init_tool_order();
    init_authoritative_mutation_effects();
    init_optimistic_mutation();
    init_rate_limit_common();
    init_socket_events();
    RATE_LIMIT_KINDS3 = rate_limit_common_default.RATE_LIMIT_KINDS;
  });

  // client-data/js/app_tools.js
  function attachFullRuntimeModules(tools, options) {
    tools.assets = new AssetModule;
    tools.ui = ui;
    tools.interaction = new InteractionModule;
    tools.ids = new IdModule;
    tools.rateLimits = new RateLimitModule(tools.config, tools.identity);
    tools.toolRegistry = new ToolRegistryModule(() => tools, options.logBoardEvent);
    tools.turnstile = new TurnstileModule(tools, {
      logBoardEvent: options.logBoardEvent
    });
    tools.writes = new WriteModule(() => tools);
    tools.status = new StatusModule(() => tools, options.logBoardEvent);
    tools.replay = new ReplayModule(() => tools, options.logBoardEvent);
    tools.replay.authoritativeSeq = Number(tools.initialAuthoritativeSeq) || 0;
    tools.optimistic = new OptimisticModule(() => tools);
    tools.connection = new ConnectionModule(() => tools, options.logBoardEvent);
    tools.connection.socketIOExtraHeaders = options.socketIOExtraHeaders;
    tools.access = new AccessModule(() => tools);
    tools.presence = new PresenceModule(() => tools);
    tools.messages = new MessageModule(tools.toolRegistry, tools.identity, tools.viewportState.controller);
    tools.shell = new BoardShellModule(() => tools, options.logBoardEvent);
    return tools;
  }
  var init_app_tools = __esm(() => {
    init_board_access_module();
    init_board_connection_module();
    init_board_full_runtime_modules();
    init_board_message_module();
    init_board_optimistic_module();
    init_board_presence_module();
    init_board_replay_module();
    init_board_shell_module();
    init_board_tool_registry_module();
    init_board_turnstile();
    init_board_ui_module();
    init_board_write_module();
  });

  // client-data/js/board.js
  function hydrateBoardRuntimeFromPage(Tools) {
    attachFullRuntimeModules(Tools, {
      logBoardEvent: logFrontendEvent,
      socketIOExtraHeaders: readSocketIOExtraHeaders(logFrontendEvent)
    });
    Tools.shell.initializePageChrome();
    if (Tools.dom.status === "attached") {
      Tools.toolRegistry.normalizeServerRenderedElements();
    }
    return Tools;
  }
  var init_board = __esm(() => {
    init_app_tools();
    init_board_connection_module();
  });

  // client-data/js/board_boot.js
  var exports_board_boot = {};
  __export(exports_board_boot, {
    boardReady: () => boardReady
  });

  // node_modules/socket.io-parser/build/esm-debug/index.js
  var exports_esm_debug = {};
  __export(exports_esm_debug, {
    Decoder: () => Decoder,
    Encoder: () => Encoder,
    PacketType: () => PacketType,
    isPacketValid: () => isPacketValid,
    protocol: () => protocol3
  });

  // node_modules/engine.io-parser/build/esm/commons.js
  var PACKET_TYPES = Object.create(null);
  PACKET_TYPES["open"] = "0";
  PACKET_TYPES["close"] = "1";
  PACKET_TYPES["ping"] = "2";
  PACKET_TYPES["pong"] = "3";
  PACKET_TYPES["message"] = "4";
  PACKET_TYPES["upgrade"] = "5";
  PACKET_TYPES["noop"] = "6";
  var PACKET_TYPES_REVERSE = Object.create(null);
  Object.keys(PACKET_TYPES).forEach((key) => {
    PACKET_TYPES_REVERSE[PACKET_TYPES[key]] = key;
  });
  var ERROR_PACKET = { type: "error", data: "parser error" };

  // node_modules/engine.io-parser/build/esm/encodePacket.browser.js
  var withNativeBlob = typeof Blob === "function" || typeof Blob !== "undefined" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]";
  var withNativeArrayBuffer = typeof ArrayBuffer === "function";
  var isView = (obj) => {
    return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj && obj.buffer instanceof ArrayBuffer;
  };
  var encodePacket = ({ type, data }, supportsBinary, callback) => {
    if (withNativeBlob && data instanceof Blob) {
      if (supportsBinary) {
        return callback(data);
      } else {
        return encodeBlobAsBase64(data, callback);
      }
    } else if (withNativeArrayBuffer && (data instanceof ArrayBuffer || isView(data))) {
      if (supportsBinary) {
        return callback(data);
      } else {
        return encodeBlobAsBase64(new Blob([data]), callback);
      }
    }
    return callback(PACKET_TYPES[type] + (data || ""));
  };
  var encodeBlobAsBase64 = (data, callback) => {
    const fileReader = new FileReader;
    fileReader.onload = function() {
      const content = fileReader.result.split(",")[1];
      callback("b" + (content || ""));
    };
    return fileReader.readAsDataURL(data);
  };
  function toArray(data) {
    if (data instanceof Uint8Array) {
      return data;
    } else if (data instanceof ArrayBuffer) {
      return new Uint8Array(data);
    } else {
      return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    }
  }
  var TEXT_ENCODER;
  function encodePacketToBinary(packet, callback) {
    if (withNativeBlob && packet.data instanceof Blob) {
      return packet.data.arrayBuffer().then(toArray).then(callback);
    } else if (withNativeArrayBuffer && (packet.data instanceof ArrayBuffer || isView(packet.data))) {
      return callback(toArray(packet.data));
    }
    encodePacket(packet, false, (encoded) => {
      if (!TEXT_ENCODER) {
        TEXT_ENCODER = new TextEncoder;
      }
      callback(TEXT_ENCODER.encode(encoded));
    });
  }

  // node_modules/engine.io-parser/build/esm/contrib/base64-arraybuffer.js
  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
  for (let i = 0;i < chars.length; i++) {
    lookup[chars.charCodeAt(i)] = i;
  }
  var decode = (base64) => {
    let bufferLength = base64.length * 0.75, len = base64.length, i, p = 0, encoded1, encoded2, encoded3, encoded4;
    if (base64[base64.length - 1] === "=") {
      bufferLength--;
      if (base64[base64.length - 2] === "=") {
        bufferLength--;
      }
    }
    const arraybuffer = new ArrayBuffer(bufferLength), bytes = new Uint8Array(arraybuffer);
    for (i = 0;i < len; i += 4) {
      encoded1 = lookup[base64.charCodeAt(i)];
      encoded2 = lookup[base64.charCodeAt(i + 1)];
      encoded3 = lookup[base64.charCodeAt(i + 2)];
      encoded4 = lookup[base64.charCodeAt(i + 3)];
      bytes[p++] = encoded1 << 2 | encoded2 >> 4;
      bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
      bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
    }
    return arraybuffer;
  };

  // node_modules/engine.io-parser/build/esm/decodePacket.browser.js
  var withNativeArrayBuffer2 = typeof ArrayBuffer === "function";
  var decodePacket = (encodedPacket, binaryType) => {
    if (typeof encodedPacket !== "string") {
      return {
        type: "message",
        data: mapBinary(encodedPacket, binaryType)
      };
    }
    const type = encodedPacket.charAt(0);
    if (type === "b") {
      return {
        type: "message",
        data: decodeBase64Packet(encodedPacket.substring(1), binaryType)
      };
    }
    const packetType = PACKET_TYPES_REVERSE[type];
    if (!packetType) {
      return ERROR_PACKET;
    }
    return encodedPacket.length > 1 ? {
      type: PACKET_TYPES_REVERSE[type],
      data: encodedPacket.substring(1)
    } : {
      type: PACKET_TYPES_REVERSE[type]
    };
  };
  var decodeBase64Packet = (data, binaryType) => {
    if (withNativeArrayBuffer2) {
      const decoded = decode(data);
      return mapBinary(decoded, binaryType);
    } else {
      return { base64: true, data };
    }
  };
  var mapBinary = (data, binaryType) => {
    switch (binaryType) {
      case "blob":
        if (data instanceof Blob) {
          return data;
        } else {
          return new Blob([data]);
        }
      case "arraybuffer":
      default:
        if (data instanceof ArrayBuffer) {
          return data;
        } else {
          return data.buffer;
        }
    }
  };

  // node_modules/engine.io-parser/build/esm/index.js
  var SEPARATOR = String.fromCharCode(30);
  var encodePayload = (packets, callback) => {
    const length = packets.length;
    const encodedPackets = new Array(length);
    let count = 0;
    packets.forEach((packet, i) => {
      encodePacket(packet, false, (encodedPacket) => {
        encodedPackets[i] = encodedPacket;
        if (++count === length) {
          callback(encodedPackets.join(SEPARATOR));
        }
      });
    });
  };
  var decodePayload = (encodedPayload, binaryType) => {
    const encodedPackets = encodedPayload.split(SEPARATOR);
    const packets = [];
    for (let i = 0;i < encodedPackets.length; i++) {
      const decodedPacket = decodePacket(encodedPackets[i], binaryType);
      packets.push(decodedPacket);
      if (decodedPacket.type === "error") {
        break;
      }
    }
    return packets;
  };
  function createPacketEncoderStream() {
    return new TransformStream({
      transform(packet, controller) {
        encodePacketToBinary(packet, (encodedPacket) => {
          const payloadLength = encodedPacket.length;
          let header;
          if (payloadLength < 126) {
            header = new Uint8Array(1);
            new DataView(header.buffer).setUint8(0, payloadLength);
          } else if (payloadLength < 65536) {
            header = new Uint8Array(3);
            const view = new DataView(header.buffer);
            view.setUint8(0, 126);
            view.setUint16(1, payloadLength);
          } else {
            header = new Uint8Array(9);
            const view = new DataView(header.buffer);
            view.setUint8(0, 127);
            view.setBigUint64(1, BigInt(payloadLength));
          }
          if (packet.data && typeof packet.data !== "string") {
            header[0] |= 128;
          }
          controller.enqueue(header);
          controller.enqueue(encodedPacket);
        });
      }
    });
  }
  var TEXT_DECODER;
  function totalLength(chunks) {
    return chunks.reduce((acc, chunk) => acc + chunk.length, 0);
  }
  function concatChunks(chunks, size) {
    if (chunks[0].length === size) {
      return chunks.shift();
    }
    const buffer = new Uint8Array(size);
    let j = 0;
    for (let i = 0;i < size; i++) {
      buffer[i] = chunks[0][j++];
      if (j === chunks[0].length) {
        chunks.shift();
        j = 0;
      }
    }
    if (chunks.length && j < chunks[0].length) {
      chunks[0] = chunks[0].slice(j);
    }
    return buffer;
  }
  function createPacketDecoderStream(maxPayload, binaryType) {
    if (!TEXT_DECODER) {
      TEXT_DECODER = new TextDecoder;
    }
    const chunks = [];
    let state = 0;
    let expectedLength = -1;
    let isBinary = false;
    return new TransformStream({
      transform(chunk, controller) {
        chunks.push(chunk);
        while (true) {
          if (state === 0) {
            if (totalLength(chunks) < 1) {
              break;
            }
            const header = concatChunks(chunks, 1);
            isBinary = (header[0] & 128) === 128;
            expectedLength = header[0] & 127;
            if (expectedLength < 126) {
              state = 3;
            } else if (expectedLength === 126) {
              state = 1;
            } else {
              state = 2;
            }
          } else if (state === 1) {
            if (totalLength(chunks) < 2) {
              break;
            }
            const headerArray = concatChunks(chunks, 2);
            expectedLength = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length).getUint16(0);
            state = 3;
          } else if (state === 2) {
            if (totalLength(chunks) < 8) {
              break;
            }
            const headerArray = concatChunks(chunks, 8);
            const view = new DataView(headerArray.buffer, headerArray.byteOffset, headerArray.length);
            const n = view.getUint32(0);
            if (n > Math.pow(2, 53 - 32) - 1) {
              controller.enqueue(ERROR_PACKET);
              break;
            }
            expectedLength = n * Math.pow(2, 32) + view.getUint32(4);
            state = 3;
          } else {
            if (totalLength(chunks) < expectedLength) {
              break;
            }
            const data = concatChunks(chunks, expectedLength);
            controller.enqueue(decodePacket(isBinary ? data : TEXT_DECODER.decode(data), binaryType));
            state = 0;
          }
          if (expectedLength === 0 || expectedLength > maxPayload) {
            controller.enqueue(ERROR_PACKET);
            break;
          }
        }
      }
    });
  }
  var protocol = 4;

  // node_modules/@socket.io/component-emitter/lib/esm/index.js
  function Emitter(obj) {
    if (obj)
      return mixin(obj);
  }
  function mixin(obj) {
    for (var key in Emitter.prototype) {
      obj[key] = Emitter.prototype[key];
    }
    return obj;
  }
  Emitter.prototype.on = Emitter.prototype.addEventListener = function(event, fn) {
    this._callbacks = this._callbacks || {};
    (this._callbacks["$" + event] = this._callbacks["$" + event] || []).push(fn);
    return this;
  };
  Emitter.prototype.once = function(event, fn) {
    function on() {
      this.off(event, on);
      fn.apply(this, arguments);
    }
    on.fn = fn;
    this.on(event, on);
    return this;
  };
  Emitter.prototype.off = Emitter.prototype.removeListener = Emitter.prototype.removeAllListeners = Emitter.prototype.removeEventListener = function(event, fn) {
    this._callbacks = this._callbacks || {};
    if (arguments.length == 0) {
      this._callbacks = {};
      return this;
    }
    var callbacks = this._callbacks["$" + event];
    if (!callbacks)
      return this;
    if (arguments.length == 1) {
      delete this._callbacks["$" + event];
      return this;
    }
    var cb;
    for (var i = 0;i < callbacks.length; i++) {
      cb = callbacks[i];
      if (cb === fn || cb.fn === fn) {
        callbacks.splice(i, 1);
        break;
      }
    }
    if (callbacks.length === 0) {
      delete this._callbacks["$" + event];
    }
    return this;
  };
  Emitter.prototype.emit = function(event) {
    this._callbacks = this._callbacks || {};
    var args = new Array(arguments.length - 1), callbacks = this._callbacks["$" + event];
    for (var i = 1;i < arguments.length; i++) {
      args[i - 1] = arguments[i];
    }
    if (callbacks) {
      callbacks = callbacks.slice(0);
      for (var i = 0, len = callbacks.length;i < len; ++i) {
        callbacks[i].apply(this, args);
      }
    }
    return this;
  };
  Emitter.prototype.emitReserved = Emitter.prototype.emit;
  Emitter.prototype.listeners = function(event) {
    this._callbacks = this._callbacks || {};
    return this._callbacks["$" + event] || [];
  };
  Emitter.prototype.hasListeners = function(event) {
    return !!this.listeners(event).length;
  };

  // node_modules/engine.io-client/build/esm/globals.js
  var nextTick = (() => {
    const isPromiseAvailable = typeof Promise === "function" && typeof Promise.resolve === "function";
    if (isPromiseAvailable) {
      return (cb) => Promise.resolve().then(cb);
    } else {
      return (cb, setTimeoutFn) => setTimeoutFn(cb, 0);
    }
  })();
  var globalThisShim = (() => {
    if (typeof self !== "undefined") {
      return self;
    } else if (typeof window !== "undefined") {
      return window;
    } else {
      return Function("return this")();
    }
  })();
  var defaultBinaryType = "arraybuffer";
  function createCookieJar() {}

  // node_modules/engine.io-client/build/esm/util.js
  function pick(obj, ...attr) {
    return attr.reduce((acc, k) => {
      if (obj.hasOwnProperty(k)) {
        acc[k] = obj[k];
      }
      return acc;
    }, {});
  }
  var NATIVE_SET_TIMEOUT = globalThisShim.setTimeout;
  var NATIVE_CLEAR_TIMEOUT = globalThisShim.clearTimeout;
  function installTimerFunctions(obj, opts) {
    if (opts.useNativeTimers) {
      obj.setTimeoutFn = NATIVE_SET_TIMEOUT.bind(globalThisShim);
      obj.clearTimeoutFn = NATIVE_CLEAR_TIMEOUT.bind(globalThisShim);
    } else {
      obj.setTimeoutFn = globalThisShim.setTimeout.bind(globalThisShim);
      obj.clearTimeoutFn = globalThisShim.clearTimeout.bind(globalThisShim);
    }
  }
  var BASE64_OVERHEAD = 1.33;
  function byteLength(obj) {
    if (typeof obj === "string") {
      return utf8Length(obj);
    }
    return Math.ceil((obj.byteLength || obj.size) * BASE64_OVERHEAD);
  }
  function utf8Length(str) {
    let c = 0, length = 0;
    for (let i = 0, l = str.length;i < l; i++) {
      c = str.charCodeAt(i);
      if (c < 128) {
        length += 1;
      } else if (c < 2048) {
        length += 2;
      } else if (c < 55296 || c >= 57344) {
        length += 3;
      } else {
        i++;
        length += 4;
      }
    }
    return length;
  }
  function randomString() {
    return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
  }

  // node_modules/engine.io-client/build/esm/contrib/parseqs.js
  function encode(obj) {
    let str = "";
    for (let i in obj) {
      if (obj.hasOwnProperty(i)) {
        if (str.length)
          str += "&";
        str += encodeURIComponent(i) + "=" + encodeURIComponent(obj[i]);
      }
    }
    return str;
  }
  function decode2(qs) {
    let qry = {};
    let pairs = qs.split("&");
    for (let i = 0, l = pairs.length;i < l; i++) {
      let pair = pairs[i].split("=");
      qry[decodeURIComponent(pair[0])] = decodeURIComponent(pair.slice(1).join("="));
    }
    return qry;
  }

  // node_modules/engine.io-client/build/esm/transport.js
  class TransportError extends Error {
    constructor(reason, description, context) {
      super(reason);
      this.description = description;
      this.context = context;
      this.type = "TransportError";
    }
  }

  class Transport extends Emitter {
    constructor(opts) {
      super();
      this.writable = false;
      installTimerFunctions(this, opts);
      this.opts = opts;
      this.query = opts.query;
      this.socket = opts.socket;
      this.supportsBinary = !opts.forceBase64;
    }
    onError(reason, description, context) {
      super.emitReserved("error", new TransportError(reason, description, context));
      return this;
    }
    open() {
      this.readyState = "opening";
      this.doOpen();
      return this;
    }
    close() {
      if (this.readyState === "opening" || this.readyState === "open") {
        this.doClose();
        this.onClose();
      }
      return this;
    }
    send(packets) {
      if (this.readyState === "open") {
        this.write(packets);
      }
    }
    onOpen() {
      this.readyState = "open";
      this.writable = true;
      super.emitReserved("open");
    }
    onData(data) {
      const packet = decodePacket(data, this.socket.binaryType);
      this.onPacket(packet);
    }
    onPacket(packet) {
      super.emitReserved("packet", packet);
    }
    onClose(details) {
      this.readyState = "closed";
      super.emitReserved("close", details);
    }
    pause(onPause) {}
    createUri(schema, query = {}) {
      return schema + "://" + this._hostname() + this._port() + this.opts.path + this._query(query);
    }
    _hostname() {
      const hostname = this.opts.hostname;
      return hostname.indexOf(":") === -1 ? hostname : "[" + hostname + "]";
    }
    _port() {
      if (this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80)) {
        return ":" + this.opts.port;
      } else {
        return "";
      }
    }
    _query(query) {
      const encodedQuery = encode(query);
      return encodedQuery.length ? "?" + encodedQuery : "";
    }
  }

  // node_modules/engine.io-client/build/esm/transports/polling.js
  class Polling extends Transport {
    constructor() {
      super(...arguments);
      this._polling = false;
    }
    get name() {
      return "polling";
    }
    doOpen() {
      this._poll();
    }
    pause(onPause) {
      this.readyState = "pausing";
      const pause = () => {
        this.readyState = "paused";
        onPause();
      };
      if (this._polling || !this.writable) {
        let total = 0;
        if (this._polling) {
          total++;
          this.once("pollComplete", function() {
            --total || pause();
          });
        }
        if (!this.writable) {
          total++;
          this.once("drain", function() {
            --total || pause();
          });
        }
      } else {
        pause();
      }
    }
    _poll() {
      this._polling = true;
      this.doPoll();
      this.emitReserved("poll");
    }
    onData(data) {
      const callback = (packet) => {
        if (this.readyState === "opening" && packet.type === "open") {
          this.onOpen();
        }
        if (packet.type === "close") {
          this.onClose({ description: "transport closed by the server" });
          return false;
        }
        this.onPacket(packet);
      };
      decodePayload(data, this.socket.binaryType).forEach(callback);
      if (this.readyState !== "closed") {
        this._polling = false;
        this.emitReserved("pollComplete");
        if (this.readyState === "open") {
          this._poll();
        }
      }
    }
    doClose() {
      const close = () => {
        this.write([{ type: "close" }]);
      };
      if (this.readyState === "open") {
        close();
      } else {
        this.once("open", close);
      }
    }
    write(packets) {
      this.writable = false;
      encodePayload(packets, (data) => {
        this.doWrite(data, () => {
          this.writable = true;
          this.emitReserved("drain");
        });
      });
    }
    uri() {
      const schema = this.opts.secure ? "https" : "http";
      const query = this.query || {};
      if (this.opts.timestampRequests !== false) {
        query[this.opts.timestampParam] = randomString();
      }
      if (!this.supportsBinary && !query.sid) {
        query.b64 = 1;
      }
      return this.createUri(schema, query);
    }
  }

  // node_modules/engine.io-client/build/esm/contrib/has-cors.js
  var value = false;
  try {
    value = typeof XMLHttpRequest !== "undefined" && "withCredentials" in new XMLHttpRequest;
  } catch (err) {}
  var hasCORS = value;

  // node_modules/engine.io-client/build/esm/transports/polling-xhr.js
  function empty() {}

  class BaseXHR extends Polling {
    constructor(opts) {
      super(opts);
      if (typeof location !== "undefined") {
        const isSSL = location.protocol === "https:";
        let port = location.port;
        if (!port) {
          port = isSSL ? "443" : "80";
        }
        this.xd = typeof location !== "undefined" && opts.hostname !== location.hostname || port !== opts.port;
      }
    }
    doWrite(data, fn) {
      const req = this.request({
        method: "POST",
        data
      });
      req.on("success", fn);
      req.on("error", (xhrStatus, context) => {
        this.onError("xhr post error", xhrStatus, context);
      });
    }
    doPoll() {
      const req = this.request();
      req.on("data", this.onData.bind(this));
      req.on("error", (xhrStatus, context) => {
        this.onError("xhr poll error", xhrStatus, context);
      });
      this.pollXhr = req;
    }
  }

  class Request extends Emitter {
    constructor(createRequest, uri, opts) {
      super();
      this.createRequest = createRequest;
      installTimerFunctions(this, opts);
      this._opts = opts;
      this._method = opts.method || "GET";
      this._uri = uri;
      this._data = opts.data !== undefined ? opts.data : null;
      this._create();
    }
    _create() {
      var _a;
      const opts = pick(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
      opts.xdomain = !!this._opts.xd;
      const xhr = this._xhr = this.createRequest(opts);
      try {
        xhr.open(this._method, this._uri, true);
        try {
          if (this._opts.extraHeaders) {
            xhr.setDisableHeaderCheck && xhr.setDisableHeaderCheck(true);
            for (let i in this._opts.extraHeaders) {
              if (this._opts.extraHeaders.hasOwnProperty(i)) {
                xhr.setRequestHeader(i, this._opts.extraHeaders[i]);
              }
            }
          }
        } catch (e) {}
        if (this._method === "POST") {
          try {
            xhr.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
          } catch (e) {}
        }
        try {
          xhr.setRequestHeader("Accept", "*/*");
        } catch (e) {}
        (_a = this._opts.cookieJar) === null || _a === undefined || _a.addCookies(xhr);
        if ("withCredentials" in xhr) {
          xhr.withCredentials = this._opts.withCredentials;
        }
        if (this._opts.requestTimeout) {
          xhr.timeout = this._opts.requestTimeout;
        }
        xhr.onreadystatechange = () => {
          var _a;
          if (xhr.readyState === 3) {
            (_a = this._opts.cookieJar) === null || _a === undefined || _a.parseCookies(xhr.getResponseHeader("set-cookie"));
          }
          if (xhr.readyState !== 4)
            return;
          if (xhr.status === 200 || xhr.status === 1223) {
            this._onLoad();
          } else {
            this.setTimeoutFn(() => {
              this._onError(typeof xhr.status === "number" ? xhr.status : 0);
            }, 0);
          }
        };
        xhr.send(this._data);
      } catch (e) {
        this.setTimeoutFn(() => {
          this._onError(e);
        }, 0);
        return;
      }
      if (typeof document !== "undefined") {
        this._index = Request.requestsCount++;
        Request.requests[this._index] = this;
      }
    }
    _onError(err) {
      this.emitReserved("error", err, this._xhr);
      this._cleanup(true);
    }
    _cleanup(fromError) {
      if (typeof this._xhr === "undefined" || this._xhr === null) {
        return;
      }
      this._xhr.onreadystatechange = empty;
      if (fromError) {
        try {
          this._xhr.abort();
        } catch (e) {}
      }
      if (typeof document !== "undefined") {
        delete Request.requests[this._index];
      }
      this._xhr = null;
    }
    _onLoad() {
      const data = this._xhr.responseText;
      if (data !== null) {
        this.emitReserved("data", data);
        this.emitReserved("success");
        this._cleanup();
      }
    }
    abort() {
      this._cleanup();
    }
  }
  Request.requestsCount = 0;
  Request.requests = {};
  if (typeof document !== "undefined") {
    if (typeof attachEvent === "function") {
      attachEvent("onunload", unloadHandler);
    } else if (typeof addEventListener === "function") {
      const terminationEvent = "onpagehide" in globalThisShim ? "pagehide" : "unload";
      addEventListener(terminationEvent, unloadHandler, false);
    }
  }
  function unloadHandler() {
    for (let i in Request.requests) {
      if (Request.requests.hasOwnProperty(i)) {
        Request.requests[i].abort();
      }
    }
  }
  var hasXHR2 = function() {
    const xhr = newRequest({
      xdomain: false
    });
    return xhr && xhr.responseType !== null;
  }();

  class XHR extends BaseXHR {
    constructor(opts) {
      super(opts);
      const forceBase64 = opts && opts.forceBase64;
      this.supportsBinary = hasXHR2 && !forceBase64;
    }
    request(opts = {}) {
      Object.assign(opts, { xd: this.xd }, this.opts);
      return new Request(newRequest, this.uri(), opts);
    }
  }
  function newRequest(opts) {
    const xdomain = opts.xdomain;
    try {
      if (typeof XMLHttpRequest !== "undefined" && (!xdomain || hasCORS)) {
        return new XMLHttpRequest;
      }
    } catch (e) {}
    if (!xdomain) {
      try {
        return new globalThisShim[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
      } catch (e) {}
    }
  }

  // node_modules/engine.io-client/build/esm/transports/websocket.js
  var isReactNative = typeof navigator !== "undefined" && typeof navigator.product === "string" && navigator.product.toLowerCase() === "reactnative";

  class BaseWS extends Transport {
    get name() {
      return "websocket";
    }
    doOpen() {
      const uri = this.uri();
      const protocols = this.opts.protocols;
      const opts = isReactNative ? {} : pick(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
      if (this.opts.extraHeaders) {
        opts.headers = this.opts.extraHeaders;
      }
      try {
        this.ws = this.createSocket(uri, protocols, opts);
      } catch (err) {
        return this.emitReserved("error", err);
      }
      this.ws.binaryType = this.socket.binaryType;
      this.addEventListeners();
    }
    addEventListeners() {
      this.ws.onopen = () => {
        if (this.opts.autoUnref) {
          this.ws._socket.unref();
        }
        this.onOpen();
      };
      this.ws.onclose = (closeEvent) => this.onClose({
        description: "websocket connection closed",
        context: closeEvent
      });
      this.ws.onmessage = (ev) => this.onData(ev.data);
      this.ws.onerror = (e) => this.onError("websocket error", e);
    }
    write(packets) {
      this.writable = false;
      for (let i = 0;i < packets.length; i++) {
        const packet = packets[i];
        const lastPacket = i === packets.length - 1;
        encodePacket(packet, this.supportsBinary, (data) => {
          try {
            this.doWrite(packet, data);
          } catch (e) {}
          if (lastPacket) {
            nextTick(() => {
              this.writable = true;
              this.emitReserved("drain");
            }, this.setTimeoutFn);
          }
        });
      }
    }
    doClose() {
      if (typeof this.ws !== "undefined") {
        this.ws.onerror = () => {};
        this.ws.close();
        this.ws = null;
      }
    }
    uri() {
      const schema = this.opts.secure ? "wss" : "ws";
      const query = this.query || {};
      if (this.opts.timestampRequests) {
        query[this.opts.timestampParam] = randomString();
      }
      if (!this.supportsBinary) {
        query.b64 = 1;
      }
      return this.createUri(schema, query);
    }
  }
  var WebSocketCtor = globalThisShim.WebSocket || globalThisShim.MozWebSocket;

  class WS extends BaseWS {
    createSocket(uri, protocols, opts) {
      return !isReactNative ? protocols ? new WebSocketCtor(uri, protocols) : new WebSocketCtor(uri) : new WebSocketCtor(uri, protocols, opts);
    }
    doWrite(_packet, data) {
      this.ws.send(data);
    }
  }

  // node_modules/engine.io-client/build/esm/transports/webtransport.js
  class WT extends Transport {
    get name() {
      return "webtransport";
    }
    doOpen() {
      try {
        this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
      } catch (err) {
        return this.emitReserved("error", err);
      }
      this._transport.closed.then(() => {
        this.onClose();
      }).catch((err) => {
        this.onError("webtransport error", err);
      });
      this._transport.ready.then(() => {
        this._transport.createBidirectionalStream().then((stream) => {
          const decoderStream = createPacketDecoderStream(Number.MAX_SAFE_INTEGER, this.socket.binaryType);
          const reader = stream.readable.pipeThrough(decoderStream).getReader();
          const encoderStream = createPacketEncoderStream();
          encoderStream.readable.pipeTo(stream.writable);
          this._writer = encoderStream.writable.getWriter();
          const read = () => {
            reader.read().then(({ done, value }) => {
              if (done) {
                return;
              }
              this.onPacket(value);
              read();
            }).catch((err) => {});
          };
          read();
          const packet = { type: "open" };
          if (this.query.sid) {
            packet.data = `{"sid":"${this.query.sid}"}`;
          }
          this._writer.write(packet).then(() => this.onOpen());
        });
      });
    }
    write(packets) {
      this.writable = false;
      for (let i = 0;i < packets.length; i++) {
        const packet = packets[i];
        const lastPacket = i === packets.length - 1;
        this._writer.write(packet).then(() => {
          if (lastPacket) {
            nextTick(() => {
              this.writable = true;
              this.emitReserved("drain");
            }, this.setTimeoutFn);
          }
        });
      }
    }
    doClose() {
      var _a;
      (_a = this._transport) === null || _a === undefined || _a.close();
    }
  }

  // node_modules/engine.io-client/build/esm/transports/index.js
  var transports = {
    websocket: WS,
    webtransport: WT,
    polling: XHR
  };

  // node_modules/engine.io-client/build/esm/contrib/parseuri.js
  var re = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/;
  var parts = [
    "source",
    "protocol",
    "authority",
    "userInfo",
    "user",
    "password",
    "host",
    "port",
    "relative",
    "path",
    "directory",
    "file",
    "query",
    "anchor"
  ];
  function parse(str) {
    if (str.length > 8000) {
      throw "URI too long";
    }
    const src = str, b = str.indexOf("["), e = str.indexOf("]");
    if (b != -1 && e != -1) {
      str = str.substring(0, b) + str.substring(b, e).replace(/:/g, ";") + str.substring(e, str.length);
    }
    let m = re.exec(str || ""), uri = {}, i = 14;
    while (i--) {
      uri[parts[i]] = m[i] || "";
    }
    if (b != -1 && e != -1) {
      uri.source = src;
      uri.host = uri.host.substring(1, uri.host.length - 1).replace(/;/g, ":");
      uri.authority = uri.authority.replace("[", "").replace("]", "").replace(/;/g, ":");
      uri.ipv6uri = true;
    }
    uri.pathNames = pathNames(uri, uri["path"]);
    uri.queryKey = queryKey(uri, uri["query"]);
    return uri;
  }
  function pathNames(obj, path) {
    const regx = /\/{2,9}/g, names = path.replace(regx, "/").split("/");
    if (path.slice(0, 1) == "/" || path.length === 0) {
      names.splice(0, 1);
    }
    if (path.slice(-1) == "/") {
      names.splice(names.length - 1, 1);
    }
    return names;
  }
  function queryKey(uri, query) {
    const data = {};
    query.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function($0, $1, $2) {
      if ($1) {
        data[$1] = $2;
      }
    });
    return data;
  }

  // node_modules/engine.io-client/build/esm/socket.js
  var withEventListeners = typeof addEventListener === "function" && typeof removeEventListener === "function";
  var OFFLINE_EVENT_LISTENERS = [];
  if (withEventListeners) {
    addEventListener("offline", () => {
      OFFLINE_EVENT_LISTENERS.forEach((listener) => listener());
    }, false);
  }

  class Socket extends Emitter {
    constructor(uri, opts = {}) {
      var _a, _b;
      super();
      this.binaryType = defaultBinaryType;
      this.writeBuffer = [];
      this._prevBufferLen = 0;
      this._upgrades = [];
      this._pingInterval = -1;
      this._pingTimeout = -1;
      this._maxPayload = -1;
      this._pingTimeoutTime = Infinity;
      if (uri && typeof uri === "object") {
        opts = uri;
        uri = null;
      }
      if (uri) {
        const parsedUri = parse(uri);
        opts.hostname = parsedUri.host;
        opts.secure = parsedUri.protocol === "https" || parsedUri.protocol === "wss";
        opts.port = parsedUri.port;
        if (parsedUri.query)
          opts.query = parsedUri.query;
      } else if (opts.host) {
        opts.hostname = parse(opts.host).host;
      }
      installTimerFunctions(this, opts);
      this.secure = opts.secure != null ? opts.secure : typeof location !== "undefined" && location.protocol === "https:";
      if (opts.hostname && !opts.port) {
        opts.port = this.secure ? "443" : "80";
      }
      this.hostname = opts.hostname || (typeof location !== "undefined" ? location.hostname : "localhost");
      this.port = opts.port || (typeof location !== "undefined" && location.port ? location.port : this.secure ? "443" : "80");
      if (opts.transportImplementations && opts.transports) {
        throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");
      }
      if (opts.transportImplementations || ((_a = opts.transports) === null || _a === undefined ? undefined : _a.length) && typeof opts.transports[0] === "function") {
        this.transports = [];
        this._transportsByName = Object.create(null);
        ((_b = opts.transportImplementations) !== null && _b !== undefined ? _b : opts.transports).forEach((t) => {
          const transportName = t.prototype.name;
          this.transports.push(transportName);
          this._transportsByName[transportName] = t;
        });
      } else {
        this.transports = opts.transports ? [...opts.transports] : ["polling", "websocket", "webtransport"];
        this._transportsByName = transports;
      }
      this.opts = Object.assign({
        path: "/engine.io",
        agent: false,
        withCredentials: false,
        upgrade: true,
        timestampParam: "t",
        rememberUpgrade: false,
        addTrailingSlash: true,
        rejectUnauthorized: true,
        perMessageDeflate: {
          threshold: 1024
        },
        transportOptions: {},
        closeOnBeforeunload: false
      }, opts);
      this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : "");
      if (typeof this.opts.query === "string") {
        this.opts.query = decode2(this.opts.query);
      }
      if (withEventListeners) {
        if (this.opts.closeOnBeforeunload) {
          this._beforeunloadEventListener = () => {
            if (this.transport) {
              this.transport.removeAllListeners();
              this.transport.close();
            }
          };
          addEventListener("beforeunload", this._beforeunloadEventListener, false);
        }
        if (this.hostname !== "localhost") {
          this._offlineEventListener = () => {
            this._onClose("transport close", {
              description: "network connection lost"
            });
          };
          OFFLINE_EVENT_LISTENERS.push(this._offlineEventListener);
        }
      }
      if (this.opts.withCredentials) {
        this._cookieJar = createCookieJar();
      }
      this._open();
    }
    createTransport(name) {
      const query = Object.assign({}, this.opts.query);
      query.EIO = protocol;
      query.transport = name;
      if (this.id)
        query.sid = this.id;
      const opts = Object.assign({}, this.opts, {
        query,
        socket: this,
        hostname: this.hostname,
        secure: this.secure,
        port: this.port
      }, this.opts.transportOptions[name]);
      return new this._transportsByName[name](opts);
    }
    _open() {
      if (this.transports.length === 0) {
        this.setTimeoutFn(() => {
          this.emitReserved("error", "No transports available");
        }, 0);
        return;
      }
      const transportName = this.opts.rememberUpgrade && Socket.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
      this.readyState = "opening";
      const transport = this.createTransport(transportName);
      transport.open();
      this.setTransport(transport);
    }
    setTransport(transport) {
      if (this.transport) {
        this.transport.removeAllListeners();
      }
      this.transport = transport;
      transport.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (reason) => this._onClose("transport close", reason));
    }
    _probe(name) {
      let transport = this.createTransport(name);
      let failed = false;
      Socket.priorWebsocketSuccess = false;
      const onTransportOpen = () => {
        if (failed)
          return;
        transport.send([{ type: "ping", data: "probe" }]);
        transport.once("packet", (msg) => {
          if (failed)
            return;
          if (msg.type === "pong" && msg.data === "probe") {
            this.upgrading = true;
            this.emitReserved("upgrading", transport);
            if (!transport)
              return;
            Socket.priorWebsocketSuccess = transport.name === "websocket";
            this.transport.pause(() => {
              if (failed)
                return;
              if (this.readyState === "closed")
                return;
              cleanup();
              this.setTransport(transport);
              transport.send([{ type: "upgrade" }]);
              this.emitReserved("upgrade", transport);
              transport = null;
              this.upgrading = false;
              this.flush();
            });
          } else {
            const err = new Error("probe error");
            err.transport = transport.name;
            this.emitReserved("upgradeError", err);
          }
        });
      };
      function freezeTransport() {
        if (failed)
          return;
        failed = true;
        cleanup();
        transport.close();
        transport = null;
      }
      const onerror = (err) => {
        const error = new Error("probe error: " + err);
        error.transport = transport.name;
        freezeTransport();
        this.emitReserved("upgradeError", error);
      };
      function onTransportClose() {
        onerror("transport closed");
      }
      function onclose() {
        onerror("socket closed");
      }
      function onupgrade(to) {
        if (transport && to.name !== transport.name) {
          freezeTransport();
        }
      }
      const cleanup = () => {
        transport.removeListener("open", onTransportOpen);
        transport.removeListener("error", onerror);
        transport.removeListener("close", onTransportClose);
        this.off("close", onclose);
        this.off("upgrading", onupgrade);
      };
      transport.once("open", onTransportOpen);
      transport.once("error", onerror);
      transport.once("close", onTransportClose);
      this.once("close", onclose);
      this.once("upgrading", onupgrade);
      if (this._upgrades.indexOf("webtransport") !== -1 && name !== "webtransport") {
        this.setTimeoutFn(() => {
          if (!failed) {
            transport.open();
          }
        }, 200);
      } else {
        transport.open();
      }
    }
    onOpen() {
      this.readyState = "open";
      Socket.priorWebsocketSuccess = this.transport.name === "websocket";
      this.emitReserved("open");
      this.flush();
      if (this.readyState === "open" && this.opts.upgrade) {
        for (let i = 0;i < this._upgrades.length; i++) {
          this._probe(this._upgrades[i]);
        }
      }
    }
    _onPacket(packet) {
      if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
        this.emitReserved("packet", packet);
        this.emitReserved("heartbeat");
        switch (packet.type) {
          case "open":
            this.onHandshake(JSON.parse(packet.data));
            break;
          case "ping":
            this._sendPacket("pong");
            this.emitReserved("ping");
            this.emitReserved("pong");
            this._resetPingTimeout();
            break;
          case "error":
            const err = new Error("server error");
            err.code = packet.data;
            this._onError(err);
            break;
          case "message":
            this.emitReserved("data", packet.data);
            this.emitReserved("message", packet.data);
            break;
        }
      }
    }
    onHandshake(data) {
      this.emitReserved("handshake", data);
      this.id = data.sid;
      this.transport.query.sid = data.sid;
      this._upgrades = this._filterUpgrades(data.upgrades);
      this._pingInterval = data.pingInterval;
      this._pingTimeout = data.pingTimeout;
      this._maxPayload = data.maxPayload;
      this.onOpen();
      if (this.readyState === "closed")
        return;
      this._resetPingTimeout();
    }
    _resetPingTimeout() {
      this.clearTimeoutFn(this._pingTimeoutTimer);
      const delay = this._pingInterval + this._pingTimeout;
      this._pingTimeoutTime = Date.now() + delay;
      this._pingTimeoutTimer = this.setTimeoutFn(() => {
        this._onClose("ping timeout");
      }, delay);
      if (this.opts.autoUnref) {
        this._pingTimeoutTimer.unref();
      }
    }
    _onDrain() {
      this.writeBuffer.splice(0, this._prevBufferLen);
      this._prevBufferLen = 0;
      if (this.writeBuffer.length === 0) {
        this.emitReserved("drain");
      } else {
        this.flush();
      }
    }
    flush() {
      if (this.readyState !== "closed" && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
        const packets = this._getWritablePackets();
        this.transport.send(packets);
        this._prevBufferLen = packets.length;
        this.emitReserved("flush");
      }
    }
    _getWritablePackets() {
      const shouldCheckPayloadSize = this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1;
      if (!shouldCheckPayloadSize) {
        return this.writeBuffer;
      }
      let payloadSize = 1;
      for (let i = 0;i < this.writeBuffer.length; i++) {
        const data = this.writeBuffer[i].data;
        if (data) {
          payloadSize += byteLength(data);
        }
        if (i > 0 && payloadSize > this._maxPayload) {
          return this.writeBuffer.slice(0, i);
        }
        payloadSize += 2;
      }
      return this.writeBuffer;
    }
    _hasPingExpired() {
      if (!this._pingTimeoutTime)
        return true;
      const hasExpired = Date.now() > this._pingTimeoutTime;
      if (hasExpired) {
        this._pingTimeoutTime = 0;
        nextTick(() => {
          this._onClose("ping timeout");
        }, this.setTimeoutFn);
      }
      return hasExpired;
    }
    write(msg, options, fn) {
      this._sendPacket("message", msg, options, fn);
      return this;
    }
    send(msg, options, fn) {
      this._sendPacket("message", msg, options, fn);
      return this;
    }
    _sendPacket(type, data, options, fn) {
      if (typeof data === "function") {
        fn = data;
        data = undefined;
      }
      if (typeof options === "function") {
        fn = options;
        options = null;
      }
      if (this.readyState === "closing" || this.readyState === "closed") {
        return;
      }
      options = options || {};
      options.compress = options.compress !== false;
      const packet = {
        type,
        data,
        options
      };
      this.emitReserved("packetCreate", packet);
      this.writeBuffer.push(packet);
      if (fn)
        this.once("flush", fn);
      this.flush();
    }
    close() {
      const close = () => {
        this._onClose("forced close");
        this.transport.close();
      };
      const cleanupAndClose = () => {
        this.off("upgrade", cleanupAndClose);
        this.off("upgradeError", cleanupAndClose);
        close();
      };
      const waitForUpgrade = () => {
        this.once("upgrade", cleanupAndClose);
        this.once("upgradeError", cleanupAndClose);
      };
      if (this.readyState === "opening" || this.readyState === "open") {
        this.readyState = "closing";
        if (this.writeBuffer.length) {
          this.once("drain", () => {
            if (this.upgrading) {
              waitForUpgrade();
            } else {
              close();
            }
          });
        } else if (this.upgrading) {
          waitForUpgrade();
        } else {
          close();
        }
      }
      return this;
    }
    _onError(err) {
      Socket.priorWebsocketSuccess = false;
      if (this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening") {
        this.transports.shift();
        return this._open();
      }
      this.emitReserved("error", err);
      this._onClose("transport error", err);
    }
    _onClose(reason, description) {
      if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
        this.clearTimeoutFn(this._pingTimeoutTimer);
        this.transport.removeAllListeners("close");
        this.transport.close();
        this.transport.removeAllListeners();
        if (withEventListeners) {
          if (this._beforeunloadEventListener) {
            removeEventListener("beforeunload", this._beforeunloadEventListener, false);
          }
          if (this._offlineEventListener) {
            const i = OFFLINE_EVENT_LISTENERS.indexOf(this._offlineEventListener);
            if (i !== -1) {
              OFFLINE_EVENT_LISTENERS.splice(i, 1);
            }
          }
        }
        this.readyState = "closed";
        this.id = null;
        this.emitReserved("close", reason, description);
        this.writeBuffer = [];
        this._prevBufferLen = 0;
      }
    }
    _filterUpgrades(upgrades) {
      const filteredUpgrades = [];
      for (let i = 0;i < upgrades.length; i++) {
        if (~this.transports.indexOf(upgrades[i]))
          filteredUpgrades.push(upgrades[i]);
      }
      return filteredUpgrades;
    }
  }
  Socket.protocol = protocol;
  // node_modules/engine.io-client/build/esm/index.js
  var protocol2 = Socket.protocol;

  // node_modules/socket.io-client/build/esm/url.js
  function url(uri, path = "", loc) {
    let obj = uri;
    loc = loc || typeof location !== "undefined" && location;
    if (uri == null)
      uri = loc.protocol + "//" + loc.host;
    if (typeof uri === "string") {
      if (uri.charAt(0) === "/") {
        if (uri.charAt(1) === "/") {
          uri = loc.protocol + uri;
        } else {
          uri = loc.host + uri;
        }
      }
      if (!/^(https?|wss?):\/\//.test(uri)) {
        if (typeof loc !== "undefined") {
          uri = loc.protocol + "//" + uri;
        } else {
          uri = "https://" + uri;
        }
      }
      obj = parse(uri);
    }
    if (!obj.port) {
      if (/^(http|ws)$/.test(obj.protocol)) {
        obj.port = "80";
      } else if (/^(http|ws)s$/.test(obj.protocol)) {
        obj.port = "443";
      }
    }
    obj.path = obj.path || "/";
    const ipv6 = obj.host.indexOf(":") !== -1;
    const host = ipv6 ? "[" + obj.host + "]" : obj.host;
    obj.id = obj.protocol + "://" + host + ":" + obj.port + path;
    obj.href = obj.protocol + "://" + host + (loc && loc.port === obj.port ? "" : ":" + obj.port);
    return obj;
  }

  // node_modules/socket.io-parser/build/esm-debug/is-binary.js
  var withNativeArrayBuffer3 = typeof ArrayBuffer === "function";
  var isView2 = (obj) => {
    return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj.buffer instanceof ArrayBuffer;
  };
  var toString = Object.prototype.toString;
  var withNativeBlob2 = typeof Blob === "function" || typeof Blob !== "undefined" && toString.call(Blob) === "[object BlobConstructor]";
  var withNativeFile = typeof File === "function" || typeof File !== "undefined" && toString.call(File) === "[object FileConstructor]";
  function isBinary(obj) {
    return withNativeArrayBuffer3 && (obj instanceof ArrayBuffer || isView2(obj)) || withNativeBlob2 && obj instanceof Blob || withNativeFile && obj instanceof File;
  }
  function hasBinary(obj, toJSON) {
    if (!obj || typeof obj !== "object") {
      return false;
    }
    if (Array.isArray(obj)) {
      for (let i = 0, l = obj.length;i < l; i++) {
        if (hasBinary(obj[i])) {
          return true;
        }
      }
      return false;
    }
    if (isBinary(obj)) {
      return true;
    }
    if (obj.toJSON && typeof obj.toJSON === "function" && arguments.length === 1) {
      return hasBinary(obj.toJSON(), true);
    }
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key) && hasBinary(obj[key])) {
        return true;
      }
    }
    return false;
  }

  // node_modules/socket.io-parser/build/esm-debug/binary.js
  function deconstructPacket(packet) {
    const buffers = [];
    const packetData = packet.data;
    const pack = packet;
    pack.data = _deconstructPacket(packetData, buffers);
    pack.attachments = buffers.length;
    return { packet: pack, buffers };
  }
  function _deconstructPacket(data, buffers, toJSON) {
    if (!data)
      return data;
    if (isBinary(data)) {
      const placeholder = { _placeholder: true, num: buffers.length };
      buffers.push(data);
      return placeholder;
    } else if (Array.isArray(data)) {
      const newData = new Array(data.length);
      for (let i = 0;i < data.length; i++) {
        newData[i] = _deconstructPacket(data[i], buffers);
      }
      return newData;
    } else if (typeof data === "object" && !(data instanceof Date)) {
      if (data.toJSON && typeof data.toJSON === "function" && !toJSON) {
        return _deconstructPacket(data.toJSON(), buffers, true);
      }
      const newData = {};
      for (const key in data) {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
          newData[key] = _deconstructPacket(data[key], buffers);
        }
      }
      return newData;
    }
    return data;
  }
  function reconstructPacket(packet, buffers) {
    packet.data = _reconstructPacket(packet.data, buffers);
    delete packet.attachments;
    return packet;
  }
  function _reconstructPacket(data, buffers) {
    if (!data)
      return data;
    if (data && data._placeholder === true) {
      const isIndexValid = typeof data.num === "number" && data.num >= 0 && data.num < buffers.length;
      if (isIndexValid) {
        return buffers[data.num];
      } else {
        throw new Error("illegal attachments");
      }
    } else if (Array.isArray(data)) {
      for (let i = 0;i < data.length; i++) {
        data[i] = _reconstructPacket(data[i], buffers);
      }
    } else if (typeof data === "object") {
      for (const key in data) {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
          data[key] = _reconstructPacket(data[key], buffers);
        }
      }
    }
    return data;
  }

  // node_modules/socket.io-parser/build/esm-debug/index.js
  var import_debug = __toESM(require_browser(), 1);
  var debug = import_debug.default("socket.io-parser");
  var RESERVED_EVENTS = [
    "connect",
    "connect_error",
    "disconnect",
    "disconnecting",
    "newListener",
    "removeListener"
  ];
  var protocol3 = 5;
  var PacketType;
  (function(PacketType2) {
    PacketType2[PacketType2["CONNECT"] = 0] = "CONNECT";
    PacketType2[PacketType2["DISCONNECT"] = 1] = "DISCONNECT";
    PacketType2[PacketType2["EVENT"] = 2] = "EVENT";
    PacketType2[PacketType2["ACK"] = 3] = "ACK";
    PacketType2[PacketType2["CONNECT_ERROR"] = 4] = "CONNECT_ERROR";
    PacketType2[PacketType2["BINARY_EVENT"] = 5] = "BINARY_EVENT";
    PacketType2[PacketType2["BINARY_ACK"] = 6] = "BINARY_ACK";
  })(PacketType || (PacketType = {}));

  class Encoder {
    constructor(replacer) {
      this.replacer = replacer;
    }
    encode(obj) {
      debug("encoding packet %j", obj);
      if (obj.type === PacketType.EVENT || obj.type === PacketType.ACK) {
        if (hasBinary(obj)) {
          return this.encodeAsBinary({
            type: obj.type === PacketType.EVENT ? PacketType.BINARY_EVENT : PacketType.BINARY_ACK,
            nsp: obj.nsp,
            data: obj.data,
            id: obj.id
          });
        }
      }
      return [this.encodeAsString(obj)];
    }
    encodeAsString(obj) {
      let str = "" + obj.type;
      if (obj.type === PacketType.BINARY_EVENT || obj.type === PacketType.BINARY_ACK) {
        str += obj.attachments + "-";
      }
      if (obj.nsp && obj.nsp !== "/") {
        str += obj.nsp + ",";
      }
      if (obj.id != null) {
        str += obj.id;
      }
      if (obj.data != null) {
        str += JSON.stringify(obj.data, this.replacer);
      }
      debug("encoded %j as %s", obj, str);
      return str;
    }
    encodeAsBinary(obj) {
      const deconstruction = deconstructPacket(obj);
      const pack = this.encodeAsString(deconstruction.packet);
      const buffers = deconstruction.buffers;
      buffers.unshift(pack);
      return buffers;
    }
  }

  class Decoder extends Emitter {
    constructor(opts) {
      super();
      this.opts = Object.assign({
        reviver: undefined,
        maxAttachments: 10
      }, typeof opts === "function" ? { reviver: opts } : opts);
    }
    add(obj) {
      let packet;
      if (typeof obj === "string") {
        if (this.reconstructor) {
          throw new Error("got plaintext data when reconstructing a packet");
        }
        packet = this.decodeString(obj);
        const isBinaryEvent = packet.type === PacketType.BINARY_EVENT;
        if (isBinaryEvent || packet.type === PacketType.BINARY_ACK) {
          packet.type = isBinaryEvent ? PacketType.EVENT : PacketType.ACK;
          this.reconstructor = new BinaryReconstructor(packet);
        } else {
          super.emitReserved("decoded", packet);
        }
      } else if (isBinary(obj) || obj.base64) {
        if (!this.reconstructor) {
          throw new Error("got binary data when not reconstructing a packet");
        } else {
          packet = this.reconstructor.takeBinaryData(obj);
          if (packet) {
            this.reconstructor = null;
            super.emitReserved("decoded", packet);
          }
        }
      } else {
        throw new Error("Unknown type: " + obj);
      }
    }
    decodeString(str) {
      let i = 0;
      const p = {
        type: Number(str.charAt(0))
      };
      if (PacketType[p.type] === undefined) {
        throw new Error("unknown packet type " + p.type);
      }
      if (p.type === PacketType.BINARY_EVENT || p.type === PacketType.BINARY_ACK) {
        const start = i + 1;
        while (str.charAt(++i) !== "-" && i != str.length) {}
        const buf = str.substring(start, i);
        if (buf != Number(buf) || str.charAt(i) !== "-") {
          throw new Error("Illegal attachments");
        }
        const n = Number(buf);
        if (!isInteger(n) || n < 1) {
          throw new Error("Illegal attachments");
        } else if (n > this.opts.maxAttachments) {
          throw new Error("too many attachments");
        }
        p.attachments = n;
      }
      if (str.charAt(i + 1) === "/") {
        const start = i + 1;
        while (++i) {
          const c = str.charAt(i);
          if (c === ",")
            break;
          if (i === str.length)
            break;
        }
        p.nsp = str.substring(start, i);
      } else {
        p.nsp = "/";
      }
      const next = str.charAt(i + 1);
      if (next !== "" && Number(next) == next) {
        const start = i + 1;
        while (++i) {
          const c = str.charAt(i);
          if (c == null || Number(c) != c) {
            --i;
            break;
          }
          if (i === str.length)
            break;
        }
        p.id = Number(str.substring(start, i + 1));
      }
      if (str.charAt(++i)) {
        const payload = this.tryParse(str.substr(i));
        if (Decoder.isPayloadValid(p.type, payload)) {
          p.data = payload;
        } else {
          throw new Error("invalid payload");
        }
      }
      debug("decoded %s as %j", str, p);
      return p;
    }
    tryParse(str) {
      try {
        return JSON.parse(str, this.opts.reviver);
      } catch (e) {
        return false;
      }
    }
    static isPayloadValid(type, payload) {
      switch (type) {
        case PacketType.CONNECT:
          return isObject(payload);
        case PacketType.DISCONNECT:
          return payload === undefined;
        case PacketType.CONNECT_ERROR:
          return typeof payload === "string" || isObject(payload);
        case PacketType.EVENT:
        case PacketType.BINARY_EVENT:
          return Array.isArray(payload) && (typeof payload[0] === "number" || typeof payload[0] === "string" && RESERVED_EVENTS.indexOf(payload[0]) === -1);
        case PacketType.ACK:
        case PacketType.BINARY_ACK:
          return Array.isArray(payload);
      }
    }
    destroy() {
      if (this.reconstructor) {
        this.reconstructor.finishedReconstruction();
        this.reconstructor = null;
      }
    }
  }

  class BinaryReconstructor {
    constructor(packet) {
      this.packet = packet;
      this.buffers = [];
      this.reconPack = packet;
    }
    takeBinaryData(binData) {
      this.buffers.push(binData);
      if (this.buffers.length === this.reconPack.attachments) {
        const packet = reconstructPacket(this.reconPack, this.buffers);
        this.finishedReconstruction();
        return packet;
      }
      return null;
    }
    finishedReconstruction() {
      this.reconPack = null;
      this.buffers = [];
    }
  }
  function isNamespaceValid(nsp) {
    return typeof nsp === "string";
  }
  var isInteger = Number.isInteger || function(value) {
    return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
  };
  function isAckIdValid(id) {
    return id === undefined || isInteger(id);
  }
  function isObject(value) {
    return Object.prototype.toString.call(value) === "[object Object]";
  }
  function isDataValid(type, payload) {
    switch (type) {
      case PacketType.CONNECT:
        return payload === undefined || isObject(payload);
      case PacketType.DISCONNECT:
        return payload === undefined;
      case PacketType.EVENT:
        return Array.isArray(payload) && (typeof payload[0] === "number" || typeof payload[0] === "string" && RESERVED_EVENTS.indexOf(payload[0]) === -1);
      case PacketType.ACK:
        return Array.isArray(payload);
      case PacketType.CONNECT_ERROR:
        return typeof payload === "string" || isObject(payload);
      default:
        return false;
    }
  }
  function isPacketValid(packet) {
    return isNamespaceValid(packet.nsp) && isAckIdValid(packet.id) && isDataValid(packet.type, packet.data);
  }

  // node_modules/socket.io-client/build/esm/on.js
  function on(obj, ev, fn) {
    obj.on(ev, fn);
    return function subDestroy() {
      obj.off(ev, fn);
    };
  }

  // node_modules/socket.io-client/build/esm/socket.js
  var RESERVED_EVENTS2 = Object.freeze({
    connect: 1,
    connect_error: 1,
    disconnect: 1,
    disconnecting: 1,
    newListener: 1,
    removeListener: 1
  });

  class Socket2 extends Emitter {
    constructor(io2, nsp, opts) {
      super();
      this.connected = false;
      this.recovered = false;
      this.receiveBuffer = [];
      this.sendBuffer = [];
      this._queue = [];
      this._queueSeq = 0;
      this.ids = 0;
      this.acks = {};
      this.flags = {};
      this.io = io2;
      this.nsp = nsp;
      if (opts && opts.auth) {
        this.auth = opts.auth;
      }
      this._opts = Object.assign({}, opts);
      if (this.io._autoConnect)
        this.open();
    }
    get disconnected() {
      return !this.connected;
    }
    subEvents() {
      if (this.subs)
        return;
      const io2 = this.io;
      this.subs = [
        on(io2, "open", this.onopen.bind(this)),
        on(io2, "packet", this.onpacket.bind(this)),
        on(io2, "error", this.onerror.bind(this)),
        on(io2, "close", this.onclose.bind(this))
      ];
    }
    get active() {
      return !!this.subs;
    }
    connect() {
      if (this.connected)
        return this;
      this.subEvents();
      if (!this.io["_reconnecting"])
        this.io.open();
      if (this.io._readyState === "open")
        this.onopen();
      return this;
    }
    open() {
      return this.connect();
    }
    send(...args) {
      args.unshift("message");
      this.emit.apply(this, args);
      return this;
    }
    emit(ev, ...args) {
      var _a, _b, _c;
      if (RESERVED_EVENTS2.hasOwnProperty(ev)) {
        throw new Error('"' + ev.toString() + '" is a reserved event name');
      }
      args.unshift(ev);
      if (this._opts.retries && !this.flags.fromQueue && !this.flags.volatile) {
        this._addToQueue(args);
        return this;
      }
      const packet = {
        type: PacketType.EVENT,
        data: args
      };
      packet.options = {};
      packet.options.compress = this.flags.compress !== false;
      if (typeof args[args.length - 1] === "function") {
        const id = this.ids++;
        const ack = args.pop();
        this._registerAckCallback(id, ack);
        packet.id = id;
      }
      const isTransportWritable = (_b = (_a = this.io.engine) === null || _a === undefined ? undefined : _a.transport) === null || _b === undefined ? undefined : _b.writable;
      const isConnected = this.connected && !((_c = this.io.engine) === null || _c === undefined ? undefined : _c._hasPingExpired());
      const discardPacket = this.flags.volatile && !isTransportWritable;
      if (discardPacket) {} else if (isConnected) {
        this.notifyOutgoingListeners(packet);
        this.packet(packet);
      } else {
        this.sendBuffer.push(packet);
      }
      this.flags = {};
      return this;
    }
    _registerAckCallback(id, ack) {
      var _a;
      const timeout = (_a = this.flags.timeout) !== null && _a !== undefined ? _a : this._opts.ackTimeout;
      if (timeout === undefined) {
        this.acks[id] = ack;
        return;
      }
      const timer = this.io.setTimeoutFn(() => {
        delete this.acks[id];
        for (let i = 0;i < this.sendBuffer.length; i++) {
          if (this.sendBuffer[i].id === id) {
            this.sendBuffer.splice(i, 1);
          }
        }
        ack.call(this, new Error("operation has timed out"));
      }, timeout);
      const fn = (...args) => {
        this.io.clearTimeoutFn(timer);
        ack.apply(this, args);
      };
      fn.withError = true;
      this.acks[id] = fn;
    }
    emitWithAck(ev, ...args) {
      return new Promise((resolve, reject) => {
        const fn = (arg1, arg2) => {
          return arg1 ? reject(arg1) : resolve(arg2);
        };
        fn.withError = true;
        args.push(fn);
        this.emit(ev, ...args);
      });
    }
    _addToQueue(args) {
      let ack;
      if (typeof args[args.length - 1] === "function") {
        ack = args.pop();
      }
      const packet = {
        id: this._queueSeq++,
        tryCount: 0,
        pending: false,
        args,
        flags: Object.assign({ fromQueue: true }, this.flags)
      };
      args.push((err, ...responseArgs) => {
        if (packet !== this._queue[0]) {}
        const hasError = err !== null;
        if (hasError) {
          if (packet.tryCount > this._opts.retries) {
            this._queue.shift();
            if (ack) {
              ack(err);
            }
          }
        } else {
          this._queue.shift();
          if (ack) {
            ack(null, ...responseArgs);
          }
        }
        packet.pending = false;
        return this._drainQueue();
      });
      this._queue.push(packet);
      this._drainQueue();
    }
    _drainQueue(force = false) {
      if (!this.connected || this._queue.length === 0) {
        return;
      }
      const packet = this._queue[0];
      if (packet.pending && !force) {
        return;
      }
      packet.pending = true;
      packet.tryCount++;
      this.flags = packet.flags;
      this.emit.apply(this, packet.args);
    }
    packet(packet) {
      packet.nsp = this.nsp;
      this.io._packet(packet);
    }
    onopen() {
      if (typeof this.auth == "function") {
        this.auth((data) => {
          this._sendConnectPacket(data);
        });
      } else {
        this._sendConnectPacket(this.auth);
      }
    }
    _sendConnectPacket(data) {
      this.packet({
        type: PacketType.CONNECT,
        data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, data) : data
      });
    }
    onerror(err) {
      if (!this.connected) {
        this.emitReserved("connect_error", err);
      }
    }
    onclose(reason, description) {
      this.connected = false;
      delete this.id;
      this.emitReserved("disconnect", reason, description);
      this._clearAcks();
    }
    _clearAcks() {
      Object.keys(this.acks).forEach((id) => {
        const isBuffered = this.sendBuffer.some((packet) => String(packet.id) === id);
        if (!isBuffered) {
          const ack = this.acks[id];
          delete this.acks[id];
          if (ack.withError) {
            ack.call(this, new Error("socket has been disconnected"));
          }
        }
      });
    }
    onpacket(packet) {
      const sameNamespace = packet.nsp === this.nsp;
      if (!sameNamespace)
        return;
      switch (packet.type) {
        case PacketType.CONNECT:
          if (packet.data && packet.data.sid) {
            this.onconnect(packet.data.sid, packet.data.pid);
          } else {
            this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          }
          break;
        case PacketType.EVENT:
        case PacketType.BINARY_EVENT:
          this.onevent(packet);
          break;
        case PacketType.ACK:
        case PacketType.BINARY_ACK:
          this.onack(packet);
          break;
        case PacketType.DISCONNECT:
          this.ondisconnect();
          break;
        case PacketType.CONNECT_ERROR:
          this.destroy();
          const err = new Error(packet.data.message);
          err.data = packet.data.data;
          this.emitReserved("connect_error", err);
          break;
      }
    }
    onevent(packet) {
      const args = packet.data || [];
      if (packet.id != null) {
        args.push(this.ack(packet.id));
      }
      if (this.connected) {
        this.emitEvent(args);
      } else {
        this.receiveBuffer.push(Object.freeze(args));
      }
    }
    emitEvent(args) {
      if (this._anyListeners && this._anyListeners.length) {
        const listeners = this._anyListeners.slice();
        for (const listener of listeners) {
          listener.apply(this, args);
        }
      }
      super.emit.apply(this, args);
      if (this._pid && args.length && typeof args[args.length - 1] === "string") {
        this._lastOffset = args[args.length - 1];
      }
    }
    ack(id) {
      const self2 = this;
      let sent = false;
      return function(...args) {
        if (sent)
          return;
        sent = true;
        self2.packet({
          type: PacketType.ACK,
          id,
          data: args
        });
      };
    }
    onack(packet) {
      const ack = this.acks[packet.id];
      if (typeof ack !== "function") {
        return;
      }
      delete this.acks[packet.id];
      if (ack.withError) {
        packet.data.unshift(null);
      }
      ack.apply(this, packet.data);
    }
    onconnect(id, pid) {
      this.id = id;
      this.recovered = pid && this._pid === pid;
      this._pid = pid;
      this.connected = true;
      this.emitBuffered();
      this._drainQueue(true);
      this.emitReserved("connect");
    }
    emitBuffered() {
      this.receiveBuffer.forEach((args) => this.emitEvent(args));
      this.receiveBuffer = [];
      this.sendBuffer.forEach((packet) => {
        this.notifyOutgoingListeners(packet);
        this.packet(packet);
      });
      this.sendBuffer = [];
    }
    ondisconnect() {
      this.destroy();
      this.onclose("io server disconnect");
    }
    destroy() {
      if (this.subs) {
        this.subs.forEach((subDestroy) => subDestroy());
        this.subs = undefined;
      }
      this.io["_destroy"](this);
    }
    disconnect() {
      if (this.connected) {
        this.packet({ type: PacketType.DISCONNECT });
      }
      this.destroy();
      if (this.connected) {
        this.onclose("io client disconnect");
      }
      return this;
    }
    close() {
      return this.disconnect();
    }
    compress(compress) {
      this.flags.compress = compress;
      return this;
    }
    get volatile() {
      this.flags.volatile = true;
      return this;
    }
    timeout(timeout) {
      this.flags.timeout = timeout;
      return this;
    }
    onAny(listener) {
      this._anyListeners = this._anyListeners || [];
      this._anyListeners.push(listener);
      return this;
    }
    prependAny(listener) {
      this._anyListeners = this._anyListeners || [];
      this._anyListeners.unshift(listener);
      return this;
    }
    offAny(listener) {
      if (!this._anyListeners) {
        return this;
      }
      if (listener) {
        const listeners = this._anyListeners;
        for (let i = 0;i < listeners.length; i++) {
          if (listener === listeners[i]) {
            listeners.splice(i, 1);
            return this;
          }
        }
      } else {
        this._anyListeners = [];
      }
      return this;
    }
    listenersAny() {
      return this._anyListeners || [];
    }
    onAnyOutgoing(listener) {
      this._anyOutgoingListeners = this._anyOutgoingListeners || [];
      this._anyOutgoingListeners.push(listener);
      return this;
    }
    prependAnyOutgoing(listener) {
      this._anyOutgoingListeners = this._anyOutgoingListeners || [];
      this._anyOutgoingListeners.unshift(listener);
      return this;
    }
    offAnyOutgoing(listener) {
      if (!this._anyOutgoingListeners) {
        return this;
      }
      if (listener) {
        const listeners = this._anyOutgoingListeners;
        for (let i = 0;i < listeners.length; i++) {
          if (listener === listeners[i]) {
            listeners.splice(i, 1);
            return this;
          }
        }
      } else {
        this._anyOutgoingListeners = [];
      }
      return this;
    }
    listenersAnyOutgoing() {
      return this._anyOutgoingListeners || [];
    }
    notifyOutgoingListeners(packet) {
      if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
        const listeners = this._anyOutgoingListeners.slice();
        for (const listener of listeners) {
          listener.apply(this, packet.data);
        }
      }
    }
  }

  // node_modules/socket.io-client/build/esm/contrib/backo2.js
  function Backoff(opts) {
    opts = opts || {};
    this.ms = opts.min || 100;
    this.max = opts.max || 1e4;
    this.factor = opts.factor || 2;
    this.jitter = opts.jitter > 0 && opts.jitter <= 1 ? opts.jitter : 0;
    this.attempts = 0;
  }
  Backoff.prototype.duration = function() {
    var ms = this.ms * Math.pow(this.factor, this.attempts++);
    if (this.jitter) {
      var rand = Math.random();
      var deviation = Math.floor(rand * this.jitter * ms);
      ms = (Math.floor(rand * 10) & 1) == 0 ? ms - deviation : ms + deviation;
    }
    return Math.min(ms, this.max) | 0;
  };
  Backoff.prototype.reset = function() {
    this.attempts = 0;
  };
  Backoff.prototype.setMin = function(min) {
    this.ms = min;
  };
  Backoff.prototype.setMax = function(max) {
    this.max = max;
  };
  Backoff.prototype.setJitter = function(jitter) {
    this.jitter = jitter;
  };

  // node_modules/socket.io-client/build/esm/manager.js
  class Manager extends Emitter {
    constructor(uri, opts) {
      var _a;
      super();
      this.nsps = {};
      this.subs = [];
      if (uri && typeof uri === "object") {
        opts = uri;
        uri = undefined;
      }
      opts = opts || {};
      opts.path = opts.path || "/socket.io";
      this.opts = opts;
      installTimerFunctions(this, opts);
      this.reconnection(opts.reconnection !== false);
      this.reconnectionAttempts(opts.reconnectionAttempts || Infinity);
      this.reconnectionDelay(opts.reconnectionDelay || 1000);
      this.reconnectionDelayMax(opts.reconnectionDelayMax || 5000);
      this.randomizationFactor((_a = opts.randomizationFactor) !== null && _a !== undefined ? _a : 0.5);
      this.backoff = new Backoff({
        min: this.reconnectionDelay(),
        max: this.reconnectionDelayMax(),
        jitter: this.randomizationFactor()
      });
      this.timeout(opts.timeout == null ? 20000 : opts.timeout);
      this._readyState = "closed";
      this.uri = uri;
      const _parser = opts.parser || exports_esm_debug;
      this.encoder = new _parser.Encoder;
      this.decoder = new _parser.Decoder;
      this._autoConnect = opts.autoConnect !== false;
      if (this._autoConnect)
        this.open();
    }
    reconnection(v) {
      if (!arguments.length)
        return this._reconnection;
      this._reconnection = !!v;
      if (!v) {
        this.skipReconnect = true;
      }
      return this;
    }
    reconnectionAttempts(v) {
      if (v === undefined)
        return this._reconnectionAttempts;
      this._reconnectionAttempts = v;
      return this;
    }
    reconnectionDelay(v) {
      var _a;
      if (v === undefined)
        return this._reconnectionDelay;
      this._reconnectionDelay = v;
      (_a = this.backoff) === null || _a === undefined || _a.setMin(v);
      return this;
    }
    randomizationFactor(v) {
      var _a;
      if (v === undefined)
        return this._randomizationFactor;
      this._randomizationFactor = v;
      (_a = this.backoff) === null || _a === undefined || _a.setJitter(v);
      return this;
    }
    reconnectionDelayMax(v) {
      var _a;
      if (v === undefined)
        return this._reconnectionDelayMax;
      this._reconnectionDelayMax = v;
      (_a = this.backoff) === null || _a === undefined || _a.setMax(v);
      return this;
    }
    timeout(v) {
      if (!arguments.length)
        return this._timeout;
      this._timeout = v;
      return this;
    }
    maybeReconnectOnOpen() {
      if (!this._reconnecting && this._reconnection && this.backoff.attempts === 0) {
        this.reconnect();
      }
    }
    open(fn) {
      if (~this._readyState.indexOf("open"))
        return this;
      this.engine = new Socket(this.uri, this.opts);
      const socket = this.engine;
      const self2 = this;
      this._readyState = "opening";
      this.skipReconnect = false;
      const openSubDestroy = on(socket, "open", function() {
        self2.onopen();
        fn && fn();
      });
      const onError = (err) => {
        this.cleanup();
        this._readyState = "closed";
        this.emitReserved("error", err);
        if (fn) {
          fn(err);
        } else {
          this.maybeReconnectOnOpen();
        }
      };
      const errorSub = on(socket, "error", onError);
      if (this._timeout !== false) {
        const timeout = this._timeout;
        const timer = this.setTimeoutFn(() => {
          openSubDestroy();
          onError(new Error("timeout"));
          socket.close();
        }, timeout);
        if (this.opts.autoUnref) {
          timer.unref();
        }
        this.subs.push(() => {
          this.clearTimeoutFn(timer);
        });
      }
      this.subs.push(openSubDestroy);
      this.subs.push(errorSub);
      return this;
    }
    connect(fn) {
      return this.open(fn);
    }
    onopen() {
      this.cleanup();
      this._readyState = "open";
      this.emitReserved("open");
      const socket = this.engine;
      this.subs.push(on(socket, "ping", this.onping.bind(this)), on(socket, "data", this.ondata.bind(this)), on(socket, "error", this.onerror.bind(this)), on(socket, "close", this.onclose.bind(this)), on(this.decoder, "decoded", this.ondecoded.bind(this)));
    }
    onping() {
      this.emitReserved("ping");
    }
    ondata(data) {
      try {
        this.decoder.add(data);
      } catch (e) {
        this.onclose("parse error", e);
      }
    }
    ondecoded(packet) {
      nextTick(() => {
        this.emitReserved("packet", packet);
      }, this.setTimeoutFn);
    }
    onerror(err) {
      this.emitReserved("error", err);
    }
    socket(nsp, opts) {
      let socket = this.nsps[nsp];
      if (!socket) {
        socket = new Socket2(this, nsp, opts);
        this.nsps[nsp] = socket;
      } else if (this._autoConnect && !socket.active) {
        socket.connect();
      }
      return socket;
    }
    _destroy(socket) {
      const nsps = Object.keys(this.nsps);
      for (const nsp of nsps) {
        const socket = this.nsps[nsp];
        if (socket.active) {
          return;
        }
      }
      this._close();
    }
    _packet(packet) {
      const encodedPackets = this.encoder.encode(packet);
      for (let i = 0;i < encodedPackets.length; i++) {
        this.engine.write(encodedPackets[i], packet.options);
      }
    }
    cleanup() {
      this.subs.forEach((subDestroy) => subDestroy());
      this.subs.length = 0;
      this.decoder.destroy();
    }
    _close() {
      this.skipReconnect = true;
      this._reconnecting = false;
      this.onclose("forced close");
    }
    disconnect() {
      return this._close();
    }
    onclose(reason, description) {
      var _a;
      this.cleanup();
      (_a = this.engine) === null || _a === undefined || _a.close();
      this.backoff.reset();
      this._readyState = "closed";
      this.emitReserved("close", reason, description);
      if (this._reconnection && !this.skipReconnect) {
        this.reconnect();
      }
    }
    reconnect() {
      if (this._reconnecting || this.skipReconnect)
        return this;
      const self2 = this;
      if (this.backoff.attempts >= this._reconnectionAttempts) {
        this.backoff.reset();
        this.emitReserved("reconnect_failed");
        this._reconnecting = false;
      } else {
        const delay = this.backoff.duration();
        this._reconnecting = true;
        const timer = this.setTimeoutFn(() => {
          if (self2.skipReconnect)
            return;
          this.emitReserved("reconnect_attempt", self2.backoff.attempts);
          if (self2.skipReconnect)
            return;
          self2.open((err) => {
            if (err) {
              self2._reconnecting = false;
              self2.reconnect();
              this.emitReserved("reconnect_error", err);
            } else {
              self2.onreconnect();
            }
          });
        }, delay);
        if (this.opts.autoUnref) {
          timer.unref();
        }
        this.subs.push(() => {
          this.clearTimeoutFn(timer);
        });
      }
    }
    onreconnect() {
      const attempt = this.backoff.attempts;
      this._reconnecting = false;
      this.backoff.reset();
      this.emitReserved("reconnect", attempt);
    }
  }

  // node_modules/socket.io-client/build/esm/index.js
  var cache = {};
  function lookup2(uri, opts) {
    if (typeof uri === "object") {
      opts = uri;
      uri = undefined;
    }
    opts = opts || {};
    const parsed = url(uri, opts.path || "/socket.io");
    const source = parsed.source;
    const id = parsed.id;
    const path = parsed.path;
    const sameNamespace = cache[id] && path in cache[id]["nsps"];
    const newConnection = opts.forceNew || opts["force new connection"] || opts.multiplex === false || sameNamespace;
    let io2;
    if (newConnection) {
      io2 = new Manager(source, opts);
    } else {
      if (!cache[id]) {
        cache[id] = new Manager(source, opts);
      }
      io2 = cache[id];
    }
    if (parsed.query && !opts.query) {
      opts.query = parsed.queryKey;
    }
    return io2.socket(parsed.path, opts);
  }
  Object.assign(lookup2, {
    Manager,
    Socket: Socket2,
    io: lookup2,
    connect: lookup2
  });

  // client-data/js/board_preferences.js
  var DEFAULT_INITIAL_SIZE = 40;
  var DEFAULT_INITIAL_OPACITY = 1;
  var LOCAL_STORAGE_COLOR_KEY = "wbo.currentColor";
  var HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
  var DEFAULT_COLOR_PRESETS = [
    { color: "#001f3f", key: "1" },
    { color: "#FF4136", key: "2" },
    { color: "#0074D9", key: "3" },
    { color: "#FF851B", key: "4" },
    { color: "#FFDC00", key: "5" },
    { color: "#3D9970", key: "6" },
    { color: "#91E99B", key: "7" },
    { color: "#90468b", key: "8" },
    { color: "#7FDBFF", key: "9" },
    { color: "#AAAAAA", key: "0" },
    { color: "#E65194" }
  ];
  function isStoredColor(color) {
    return typeof color === "string" && HEX_COLOR_RE.test(color);
  }
  function getLocalStorage() {
    try {
      return typeof window === "undefined" ? null : window.localStorage;
    } catch {
      return null;
    }
  }
  function readStoredColorPreference() {
    const storage = getLocalStorage();
    if (!storage)
      return null;
    try {
      const color = storage.getItem(LOCAL_STORAGE_COLOR_KEY);
      return isStoredColor(color) ? color : null;
    } catch {
      return null;
    }
  }
  function saveStoredColorPreference(color) {
    if (!isStoredColor(color))
      return;
    const storage = getLocalStorage();
    if (!storage)
      return;
    try {
      storage.setItem(LOCAL_STORAGE_COLOR_KEY, color);
    } catch {}
  }
  function createInitialPreferences(colorPresets = DEFAULT_COLOR_PRESETS) {
    const storedColor = readStoredColorPreference();
    if (storedColor) {
      return {
        tool: "hand",
        color: storedColor,
        size: DEFAULT_INITIAL_SIZE,
        opacity: DEFAULT_INITIAL_OPACITY
      };
    }
    const colorIndex = Math.random() * colorPresets.length | 0;
    const initialPreset = colorPresets[colorIndex] || colorPresets[0];
    return {
      tool: "hand",
      color: initialPreset?.color || "#001f3f",
      size: DEFAULT_INITIAL_SIZE,
      opacity: DEFAULT_INITIAL_OPACITY
    };
  }

  // client-data/js/board_runtime_core.js
  init_board_viewport();
  init_message_limits();
  function getBoardDomRuntimeThis(actions) {
    return actions;
  }

  class BoardDomRuntimeActions {
    createSVGElement(name, attrs) {
      const dom = getBoardDomRuntimeThis(this);
      if (dom.status !== "attached") {
        throw new Error("Board SVG is not attached.");
      }
      const elem = document.createElementNS(dom.svg.namespaceURI, name);
      if (!attrs)
        return elem;
      Object.keys(attrs).forEach((key) => {
        elem.setAttributeNS(null, key, String(attrs[key]));
      });
      return elem;
    }
    positionElement(elem, x, y) {
      elem.style.top = `${y}px`;
      elem.style.left = `${x}px`;
    }
    clearBoardCursors() {
      const dom = getBoardDomRuntimeThis(this);
      if (dom.status !== "attached")
        return;
      const cursors = dom.svg.getElementById("cursors");
      if (cursors)
        cursors.innerHTML = "";
      dom.board.querySelectorAll(".opcursor-html").forEach((cursor) => cursor.remove());
    }
    resetBoardViewport() {
      const dom = getBoardDomRuntimeThis(this);
      if (dom.status !== "attached")
        return;
      dom.drawingArea.innerHTML = "";
      this.clearBoardCursors();
    }
  }

  class DetachedBoardDomRuntimeModule extends BoardDomRuntimeActions {
    constructor() {
      super();
      this.status = "detached";
    }
  }

  class AttachedBoardDomRuntimeModule extends BoardDomRuntimeActions {
    constructor(board, svg, drawingArea) {
      super();
      this.status = "attached";
      this.board = board;
      this.svg = svg;
      this.drawingArea = drawingArea;
    }
  }
  var I18N_PLACEHOLDER_PATTERN = /\{([a-zA-Z0-9_]+)\}/g;

  class I18nModule {
    #translations;
    constructor(translations) {
      this.#translations = translations;
    }
    t(s) {
      const key = s.toLowerCase().replace(/[ -]/g, "_");
      return this.#translations[key] || s;
    }
    format(s, values) {
      return this.t(s).replace(I18N_PLACEHOLDER_PATTERN, (match, key) => {
        if (!Object.prototype.hasOwnProperty.call(values, key))
          return match;
        return values[key] ? String(values[key]) : "";
      });
    }
  }

  class CoordinateModule {
    #config;
    #viewportState;
    constructor(config, viewportState) {
      this.#config = config;
      this.#viewportState = viewportState;
    }
    toBoardCoordinate(value) {
      return clampCoord(value, this.#config.serverConfig.MAX_BOARD_SIZE);
    }
    pageCoordinateToBoard(value) {
      return this.#viewportState.controller.pageCoordinateToBoard(value);
    }
  }

  class ViewportStateModule {
    constructor(controller) {
      this.scale = DEFAULT_BOARD_SCALE;
      this.controller = controller;
      this.drawToolsAllowed = null;
    }
    install() {
      this.controller.install();
    }
    restoreFromHash() {
      this.controller.installHashObservers();
      this.controller.applyFromHash();
    }
  }

  class PreferenceModule {
    constructor(presets, initial) {
      this.colorPresets = presets;
      this.colorChooser = null;
      this.colorButtonsInitialized = false;
      this.currentColor = initial.color;
      this.currentSize = clampSize(initial.size);
      this.currentOpacity = clampOpacity(initial.opacity);
      this.initial = initial;
      this.colorChangeHandlers = [];
      this.sizeChangeHandlers = [];
      this.opacityChangeHandlers = [];
    }
    getColor() {
      return this.currentColor;
    }
    setColor(color) {
      this.currentColor = color;
      saveStoredColorPreference(color);
      if (this.colorChooser) {
        this.colorChooser.value = color;
      }
      this.colorChangeHandlers.forEach((handler) => {
        handler(color);
      });
    }
    getSize() {
      return this.currentSize;
    }
    setSize(value) {
      this.currentSize = clampSize(value);
      const chooser = document.getElementById("chooseSize");
      if (chooser instanceof HTMLInputElement) {
        chooser.value = String(this.currentSize);
      }
      this.sizeChangeHandlers.forEach((handler) => {
        handler(this.currentSize);
      });
      return this.currentSize;
    }
    getOpacity() {
      return this.currentOpacity;
    }
    setOpacity(value) {
      this.currentOpacity = clampOpacity(value);
      const chooser = document.getElementById("chooseOpacity");
      if (chooser instanceof HTMLInputElement) {
        chooser.value = String(this.currentOpacity);
      }
      this.opacityChangeHandlers.forEach((handler) => {
        handler(this.currentOpacity);
      });
      return this.currentOpacity;
    }
  }

  // client-data/js/app_tools_core.js
  init_board_viewport();
  function createCoreRuntime(options) {
    const runtime = {
      i18n: new I18nModule(options.translations),
      config: { serverConfig: options.serverConfig },
      identity: { boardName: options.boardName, token: options.token },
      dom: new DetachedBoardDomRuntimeModule,
      preferences: new PreferenceModule(options.colorPresets, options.initialPreferences),
      initialAuthoritativeSeq: 0,
      toolRegistry: {
        current: null,
        mounted: {},
        syncDrawToolAvailability() {},
        syncActiveToolInputPolicy() {}
      }
    };
    const viewportController = createViewportController(runtime);
    runtime.viewportState = new ViewportStateModule(viewportController);
    runtime.coordinates = new CoordinateModule(runtime.config, runtime.viewportState);
    runtime.attachDom = attachDom;
    return runtime;
  }
  function attachDom(board, svg, drawingArea) {
    const dom = new AttachedBoardDomRuntimeModule(board, svg, drawingArea);
    this.dom = dom;
    return dom;
  }

  // client-data/js/board_dom_bootstrap.js
  function waitForElement(document2, elementId) {
    const existing = document2.getElementById(elementId);
    if (existing)
      return Promise.resolve(existing);
    return new Promise((resolve) => {
      const observer = new MutationObserver(() => {
        const element = document2.getElementById(elementId);
        if (!element)
          return;
        observer.disconnect();
        resolve(element);
      });
      observer.observe(document2.documentElement, {
        childList: true,
        subtree: true
      });
    });
  }
  function readInlineBaseline(svg) {
    const drawingArea = svg.getElementById("drawingArea");
    if (!(drawingArea instanceof SVGGElement)) {
      throw new Error("Missing required element: #drawingArea");
    }
    return {
      authoritativeSeq: normalizeSeq(svg.getAttribute("data-wbo-seq")),
      drawingArea
    };
  }
  async function attachBoardDomToRuntime(Tools, document2) {
    const [boardElement, canvasElement] = await Promise.all([
      waitForElement(document2, "board"),
      waitForElement(document2, "canvas")
    ]);
    if (!(boardElement instanceof HTMLElement)) {
      throw new Error("Missing required element: #board");
    }
    if (!(canvasElement instanceof SVGSVGElement)) {
      throw new Error("Missing required element: #canvas");
    }
    const baseline = readInlineBaseline(canvasElement);
    const dom = Tools.attachDom(boardElement, canvasElement, baseline.drawingArea);
    dom.svg.width.baseVal.value = Math.max(dom.svg.width.baseVal.value, document2.body.clientWidth);
    dom.svg.height.baseVal.value = Math.max(dom.svg.height.baseVal.value, document2.body.clientHeight);
    return { authoritativeSeq: baseline.authoritativeSeq };
  }

  // client-data/js/board_bootstrap.js
  init_board_page_state();
  function createBoardRuntimeShellFromPage() {
    const colorPresets = DEFAULT_COLOR_PRESETS;
    const tools = createCoreRuntime({
      translations: parseEmbeddedJson("translations", {}),
      serverConfig: parseEmbeddedJson("configuration", {}),
      boardName: resolveBoardName(window.location.pathname),
      token: new URL(window.location.href).searchParams.get("token"),
      colorPresets,
      initialPreferences: createInitialPreferences(colorPresets)
    });
    window.WBOApp = tools;
    return tools;
  }
  async function attachPanReadyRuntime(tools, document2) {
    const baseline = await attachBoardDomToRuntime(tools, document2);
    tools.initialAuthoritativeSeq = baseline.authoritativeSeq;
    tools.viewportState.install();
    tools.viewportState.controller.setTouchPolicy("native-pan");
    tools.viewportState.restoreFromHash();
    return tools.viewportState.controller.installTemporaryPan();
  }

  // client-data/js/board_boot.js
  globalThis.io = lookup2;
  var documentElement = document.documentElement;
  var CRITICAL_BOOT_TOOL_NAMES = ["hand"];
  function setBoardBootPhase(phase) {
    if (documentElement.dataset.boardPhase === phase)
      return;
    documentElement.dataset.boardPhase = phase;
    markPerformance(`wbo.${phase.replace(/-/g, "_")}`);
    document.dispatchEvent(new CustomEvent("wbo:board-phase", {
      detail: { phase }
    }));
  }
  async function bootBoardPage() {
    const tools = createBoardRuntimeShellFromPage();
    const stopTemporaryPan = await attachPanReadyRuntime(tools, document);
    setBoardBootPhase("viewport-restored");
    await Promise.resolve().then(() => init_board());
    hydrateBoardRuntimeFromPage(tools);
    setBoardBootPhase("connecting");
    tools.connection.start();
    await tools.toolRegistry.bootInitialTools({
      criticalToolNames: CRITICAL_BOOT_TOOL_NAMES,
      pendingToolName: documentElement.dataset.pendingTool || ""
    });
    stopTemporaryPan();
    await tools.toolRegistry.scheduleLazyBootRenderedTools(new Set(CRITICAL_BOOT_TOOL_NAMES));
    tools.status.clearInitialLoading();
    setBoardBootPhase("ready");
  }
  var boardReady = bootBoardPage().catch((error) => {
    markPerformance("wbo.error");
    logFrontendEvent("error", "boot.page_failed", errorLogFields(error));
    throw error;
  });
})();
