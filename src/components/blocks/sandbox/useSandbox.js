/*
  Sandbox iframe controller. Owns a single iframe element (created imperatively
  into a host node), kills/replaces it on each run, listens for its console /
  error / done messages by channel token, and enforces a 2s watchdog that
  reports a likely-infinite-loop and tears the iframe down.
*/
import { useCallback, useEffect, useRef, useState } from "react";
import { newToken } from "../../../lib/sandboxRuntime.js";

const WATCHDOG_MS = 2000;

export function useSandbox({ hostRef, sandboxAttr = "allow-scripts", keepPreview = false }) {
  const [entries, setEntries] = useState([]); // { level, text }
  const [running, setRunning] = useState(false);
  const tokenRef = useRef(null);
  const frameRef = useRef(null);
  const timerRef = useRef(null);

  const teardown = useCallback((removeFrame) => {
    clearTimeout(timerRef.current);
    timerRef.current = null;
    if (removeFrame && frameRef.current) {
      frameRef.current.remove();
      frameRef.current = null;
    }
  }, []);

  // Listen once; filter by the *current* token so stale frames are ignored.
  useEffect(() => {
    function onMessage(e) {
      const d = e.data;
      if (!d || d.__ch == null || d.__ch !== tokenRef.current) return;
      if (d.done) {
        clearTimeout(timerRef.current);
        setRunning(false);
        // In JS mode we drop the frame once done; web mode keeps the preview.
        if (!keepPreview) teardown(true);
        return;
      }
      if (d.level) setEntries((prev) => [...prev, { level: d.level, text: d.text }]);
    }
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      teardown(true);
    };
  }, [keepPreview, teardown]);

  const run = useCallback(
    (srcdocFor) => {
      const host = hostRef.current;
      if (!host) return;
      // New channel token; any in-flight frame's messages are now ignored.
      const token = newToken();
      tokenRef.current = token;
      teardown(true);
      setEntries([]);
      setRunning(true);

      const iframe = document.createElement("iframe");
      iframe.className = "sandbox-frame";
      iframe.setAttribute("sandbox", sandboxAttr);
      iframe.setAttribute("title", "sandbox output");
      iframe.srcdoc = srcdocFor(token);
      host.appendChild(iframe);
      frameRef.current = iframe;

      timerRef.current = setTimeout(() => {
        // Watchdog: the frame never reported done → likely infinite loop.
        setEntries((prev) => [
          ...prev,
          { level: "warn", text: "⏱ stopped — likely an infinite loop" },
        ]);
        setRunning(false);
        teardown(true);
      }, WATCHDOG_MS);
    },
    [hostRef, sandboxAttr, teardown]
  );

  const clear = useCallback(() => setEntries([]), []);

  return { entries, running, run, clear };
}
