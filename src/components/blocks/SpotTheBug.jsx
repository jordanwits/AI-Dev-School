/*
  REVIEW — something's wrong in here. Lines are clickable (hover: faint orange
  wash + magnifier cursor). Click a clean line → it shakes, a quiet note
  appears. Click a buggy line → floods danger, gutter bug marker, explanation
  reveals; if fixedCode exists, "Show the fix" swaps the panel (fixed lines get
  an ok wash). Hint button (quiet, right) reveals the hint. Attempts counted.
*/
import { useMemo, useState } from "react";
import CodePanel from "../CodePanel.jsx";
import { renderMarkdown } from "../../lib/markdown.jsx";

export default function SpotTheBug({ block }) {
  const { code, lang, prompt, buggyLines, hint, explanation, fixedCode } = block;
  const buggy = useMemo(() => new Set(buggyLines), [buggyLines]);

  const [found, setFound] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [shakeLine, setShakeLine] = useState(null);
  const [note, setNote] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showFix, setShowFix] = useState(false);

  function clickLine(ln) {
    if (found) return;
    setAttempts((a) => a + 1);
    if (buggy.has(ln)) {
      setFound(true);
      setNote("");
      setShakeLine(null);
    } else {
      setShakeLine(ln);
      setNote("That line's clean. Look again.");
      // clear the shake class shortly so it can retrigger on the next miss
      setTimeout(() => setShakeLine((cur) => (cur === ln ? null : cur)), 260);
    }
  }

  const lineProps = (ln) => {
    if (showFix) return {};
    const classes = ["line-clickable"];
    if (found && buggy.has(ln)) classes.push("line-buggy");
    if (shakeLine === ln) classes.push("shake");
    return {
      className: classes.join(" "),
      onClick: () => clickLine(ln),
      role: "button",
      tabIndex: 0,
      "aria-label": `Line ${ln}`,
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          clickLine(ln);
        }
      },
    };
  };

  const renderGutter = (ln) => {
    if (!showFix && found && buggy.has(ln)) {
      return (
        <span className="bug-marker" aria-hidden="true">
          ✕
        </span>
      );
    }
    return null;
  };

  return (
    <section className="block block-spotbug breakout" aria-label="Spot the bug">
      <div className="ritual-head spotbug-head">
        <span className="label ritual-label">Review — something's wrong in here</span>
        {hint && (
          <button
            type="button"
            className="btn-quiet hint-btn"
            onClick={() => setShowHint(true)}
            disabled={showHint}
          >
            Show hint
          </button>
        )}
      </div>

      <div className="prose prose-tight spotbug-prompt">{renderMarkdown(prompt)}</div>

      {showHint && hint && (
        <div className="spotbug-hint">
          <span className="label">Hint</span>
          <div className="prose prose-tight">{renderMarkdown(hint)}</div>
        </div>
      )}

      {showFix && fixedCode ? (
        <FixPanel fixedCode={fixedCode} originalCode={code} lang={lang} />
      ) : (
        <CodePanel
          code={code}
          lang={lang}
          copy={false}
          lineProps={lineProps}
          renderGutter={renderGutter}
          className="spotbug-panel"
        />
      )}

      <div className="spotbug-status" aria-live="polite">
        {note && !found && <p className="spotbug-note">{note}</p>}
        {found && (
          <>
            <p className="spotbug-found">
              Found it in {attempts} {attempts === 1 ? "guess" : "guesses"}.
            </p>
            <div className="explanation">
              <span className="label">The bug</span>
              <div className="prose prose-tight">{renderMarkdown(explanation)}</div>
            </div>
            {fixedCode && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowFix((v) => !v)}
              >
                {showFix ? "Show the bug" : "Show the fix"}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}

// Fixed listing: lines that differ from the original get an ok wash (diff-ish).
function FixPanel({ fixedCode, originalCode, lang }) {
  const origLines = originalCode.split("\n");
  const lineProps = (ln) => {
    const fixedLine = fixedCode.split("\n")[ln - 1];
    const changed = origLines[ln - 1] !== fixedLine;
    return { className: changed ? "line-fixed" : "" };
  };
  return <CodePanel code={fixedCode} lang={lang} title="Fixed" lineProps={lineProps} className="spotbug-panel" />;
}
