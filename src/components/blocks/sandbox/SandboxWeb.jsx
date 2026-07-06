/*
  Web sandbox: HTML / CSS / JS tabs over one editor (state preserved per tab),
  a live preview iframe, auto-run debounced 700ms plus explicit RUN. Reset
  restores the lesson-provided source. Same sandboxing rules as JS mode:
  srcdoc, allow-scripts only. The preview iframe is kept mounted between runs.
*/
import { useEffect, useRef, useState } from "react";
import Editor from "./Editor.jsx";
import { useSandbox } from "./useSandbox.js";
import { buildWebSrcdoc } from "../../../lib/sandboxRuntime.js";
import { IconRun, IconReset } from "../../Icons.jsx";

const TABS = ["html", "css", "js"];

export default function SandboxWeb({ block }) {
  const initial = {
    html: block.html || "",
    css: block.css || "",
    js: block.js || "",
  };
  const [src, setSrc] = useState(initial);
  const [tab, setTab] = useState("html");
  const hostRef = useRef(null);
  const { run } = useSandbox({ hostRef, keepPreview: true });
  const first = useRef(true);

  const doRun = () => run((t) => buildWebSrcdoc(src, t));

  // Run once on mount, then debounce subsequent edits (700ms).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      doRun();
      return;
    }
    const id = setTimeout(doRun, 700);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const setTabValue = (v) => setSrc((s) => ({ ...s, [tab]: v }));

  return (
    <div className="sandbox sandbox-web breakout">
      <div className="sandbox-toolbar">
        <span className="label">{block.title || "Live sandbox"}</span>
        <div className="sandbox-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={doRun}>
            <IconRun size={14} /> Run
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSrc(initial)}>
            <IconReset size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="sandbox-split">
        <div className="web-editor">
          <div className="web-tabs" role="tablist" aria-label="Source files">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                className={`web-tab ${tab === t ? "is-active" : ""}`}
                onClick={() => setTab(t)}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
          <Editor
            key={tab}
            value={src[tab]}
            onChange={setTabValue}
            ariaLabel={`${tab.toUpperCase()} editor`}
          />
        </div>

        <div className="web-preview">
          <div className="preview-bar">
            <span className="console-label">Preview</span>
          </div>
          {/* Live preview iframe is created imperatively into this host. */}
          <div ref={hostRef} className="preview-host" />
        </div>
      </div>
    </div>
  );
}
