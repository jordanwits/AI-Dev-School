/*
  Builds the srcdoc for the sandbox iframe. The iframe carries only
  sandbox="allow-scripts" (no same-origin, no top navigation). We proxy
  console.* over postMessage with a depth-limited safe serializer, capture
  uncaught errors with line info, and let the parent enforce a 2s watchdog by
  replacing the iframe.

  A unique channel token is embedded so the parent ignores messages from any
  stale iframe still shutting down.
*/

// Serialize + console + error-capture prelude injected before user code.
// Kept as a plain string (runs inside the iframe, not this bundle).
function prelude(token) {
  return `
  var __CH = ${JSON.stringify(token)};
  function __safe(v, depth) {
    if (depth > 3) return "…";
    if (v === null) return "null";
    if (v === undefined) return "undefined";
    var t = typeof v;
    if (t === "number" || t === "boolean") return String(v);
    if (t === "string") return depth === 0 ? v : JSON.stringify(v);
    if (t === "function") return "[Function" + (v.name ? " " + v.name : "") + "]";
    if (t === "symbol") return v.toString();
    if (t === "bigint") return String(v) + "n";
    if (Array.isArray(v)) {
      return "[" + v.map(function (x) { return __safe(x, depth + 1); }).join(", ") + "]";
    }
    if (v instanceof Error) return v.name + ": " + v.message;
    try {
      var keys = Object.keys(v);
      var parts = keys.slice(0, 40).map(function (k) {
        return k + ": " + __safe(v[k], depth + 1);
      });
      var name = v.constructor && v.constructor.name && v.constructor.name !== "Object"
        ? v.constructor.name + " " : "";
      return name + "{ " + parts.join(", ") + (keys.length > 40 ? ", …" : "") + " }";
    } catch (e) { return String(v); }
  }
  function __post(level, args) {
    var text = Array.prototype.map.call(args, function (a) { return __safe(a, 0); }).join(" ");
    parent.postMessage({ __ch: __CH, level: level, text: text }, "*");
  }
  ["log", "info", "warn", "error", "debug"].forEach(function (m) {
    var orig = console[m] ? console[m].bind(console) : function () {};
    console[m] = function () { __post(m === "debug" ? "log" : m, arguments); try { orig.apply(null, arguments); } catch (e) {} };
  });
  window.onerror = function (msg, src, line, col) {
    var where = line ? " (line " + line + ")" : "";
    parent.postMessage({ __ch: __CH, level: "error", text: String(msg) + where }, "*");
    return true;
  };
  window.addEventListener("unhandledrejection", function (e) {
    var r = e && e.reason;
    parent.postMessage({ __ch: __CH, level: "error", text: "Unhandled promise rejection: " + __safe(r, 0) }, "*");
  });
  function __done() { parent.postMessage({ __ch: __CH, done: true }, "*"); }
  `;
}

// JS mode: run user code, then signal done. Errors surface via window.onerror.
export function buildJsSrcdoc(userCode, token) {
  return `<!doctype html><html><head><meta charset="utf-8"></head><body>
<script>
${prelude(token)}
try {
${userCode}
} catch (e) {
  parent.postMessage({ __ch: __CH, level: "error", text: (e && e.name ? e.name + ": " : "") + (e && e.message ? e.message : String(e)) }, "*");
}
__done();
<\/script>
</body></html>`;
}

// Web mode: assemble a full document; the same console/error proxy applies.
export function buildWebSrcdoc({ html = "", css = "", js = "" }, token) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
${css}
</style></head><body>
${html}
<script>
${prelude(token)}
try {
${js}
} catch (e) {
  parent.postMessage({ __ch: __CH, level: "error", text: (e && e.name ? e.name + ": " : "") + (e && e.message ? e.message : String(e)) }, "*");
}
__done();
<\/script>
</body></html>`;
}

export function newToken() {
  return "sbx-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
