/*
  The shared "screen" primitive: dark panel chrome (traffic dots, filename
  chip, language tag, optional copy button) wrapping a gutter + highlighted
  code rows. CodeBlock, Walkthrough, Sandbox output, Predict/SpotTheBug all
  reuse this so the screen world stays visually consistent.

  Highlighting is per-line (see lib/prism.js) which keeps line-level dimming
  and gutter markers simple; each rendered line is independently-valid HTML.
*/
import { useMemo } from "react";
import { highlightLines } from "../lib/prism.js";
import CopyButton from "./CopyButton.jsx";

const LANG_LABEL = {
  js: "javascript",
  jsx: "jsx",
  html: "html",
  css: "css",
  json: "json",
  sql: "sql",
  bash: "bash",
  diff: "diff",
  text: "text",
};

// A row per line. `renderGutter(lineNumber)` returns extra gutter content
// (dots/markers); `lineProps(lineNumber)` returns props for the row (class,
// onClick) so interactive blocks can layer behavior on top.
export function CodeRows({ code, lang, refForScroll, renderGutter, lineProps }) {
  const lines = useMemo(() => highlightLines(code, lang), [code, lang]);
  return (
    <pre className={`code-pre language-${LANG_LABEL[lang] || "text"}`} ref={refForScroll}>
      <code>
        {lines.map((html, idx) => {
          const ln = idx + 1;
          const extra = lineProps ? lineProps(ln) : {};
          const { className = "", ...rest } = extra;
          return (
            <span key={ln} className={`code-line ${className}`} {...rest}>
              <span className="code-gutter" aria-hidden="true">
                {renderGutter ? renderGutter(ln) : null}
                <span className="code-lineno">{ln}</span>
              </span>
              <span className="code-content" dangerouslySetInnerHTML={{ __html: html }} />
            </span>
          );
        })}
      </code>
    </pre>
  );
}

export default function CodePanel({
  code,
  lang,
  title,
  copy = true,
  renderGutter,
  lineProps,
  refForScroll,
  className = "",
  children,
}) {
  return (
    <div className={`screen code-panel ${className}`}>
      <div className="code-topbar">
        <span className="traffic" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {title && <span className="code-filename">{title}</span>}
        <span className="code-lang">{LANG_LABEL[lang] || lang}</span>
        {copy && <CopyButton text={code} className="on-screen" />}
      </div>
      <div className="code-scroll">
        <CodeRows
          code={code}
          lang={lang}
          renderGutter={renderGutter}
          lineProps={lineProps}
          refForScroll={refForScroll}
        />
      </div>
      {children}
    </div>
  );
}
