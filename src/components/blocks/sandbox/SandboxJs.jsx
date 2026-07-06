/*
  JS sandbox: editor above / console below (side-by-side ≥900px via CSS).
  RUN executes user code in a fresh sandboxed iframe; Reset restores the
  lesson's source. The iframe is invisible (no preview in JS mode) — only its
  console output is shown.
*/
import { useRef, useState } from "react";
import Editor from "./Editor.jsx";
import Console from "./Console.jsx";
import { useSandbox } from "./useSandbox.js";
import { buildJsSrcdoc } from "../../../lib/sandboxRuntime.js";
import { IconRun, IconReset } from "../../Icons.jsx";

export default function SandboxJs({ block }) {
  const initial = block.code || "";
  const [code, setCode] = useState(initial);
  const hostRef = useRef(null);
  const { entries, running, run } = useSandbox({ hostRef, keepPreview: false });

  return (
    <div className="sandbox sandbox-js breakout">
      <div className="sandbox-toolbar">
        <span className="label">{block.title || "Sandbox"}</span>
        <div className="sandbox-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => run((t) => buildJsSrcdoc(code, t))}>
            <IconRun size={14} /> Run
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCode(initial)}>
            <IconReset size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="sandbox-split">
        <Editor value={code} onChange={setCode} ariaLabel="JavaScript editor" />
        <Console entries={entries} running={running} />
      </div>

      {/* Execution host — the iframe lives here (kept out of layout flow). */}
      <div ref={hostRef} className="sandbox-host" aria-hidden="true" />
    </div>
  );
}
