/*
  A minimal code editor styled as the screen world: a <textarea> over a
  line-number gutter that stays in sync via scroll. Tab inserts two spaces
  (no external editor dependency). No syntax highlighting while editing —
  keeps the surface honest and dependency-free.
*/
import { useRef } from "react";

export default function Editor({ value, onChange, ariaLabel = "Code editor", minRows = 6 }) {
  const taRef = useRef(null);
  const gutterRef = useRef(null);

  const lineCount = value.split("\n").length;
  const rows = Math.max(minRows, lineCount);

  function onKeyDown(e) {
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.target;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const next = value.slice(0, start) + "  " + value.slice(end);
      onChange(next);
      // Restore caret after the inserted two spaces on next tick.
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
  }

  function syncScroll(e) {
    if (gutterRef.current) gutterRef.current.scrollTop = e.target.scrollTop;
  }

  return (
    <div className="editor screen">
      <div className="editor-gutter" ref={gutterRef} aria-hidden="true">
        {Array.from({ length: lineCount }, (_, i) => (
          <span key={i} className="editor-lineno">
            {i + 1}
          </span>
        ))}
      </div>
      <textarea
        ref={taRef}
        className="editor-textarea"
        value={value}
        rows={rows}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        wrap="off"
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onScroll={syncScroll}
      />
    </div>
  );
}
