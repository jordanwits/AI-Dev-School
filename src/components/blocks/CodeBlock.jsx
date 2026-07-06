/*
  Static annotated listing (not editable, not runnable). Numbered orange dot
  markers in the gutter for annotated lines; the notes are listed below the
  panel as "① text" rows.
*/
import CodePanel from "../CodePanel.jsx";
import { renderInline } from "../../lib/markdown.jsx";

const CIRCLED = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];

export default function CodeBlock({ block }) {
  const { code, lang, title, annotations = [] } = block;

  // Map line number -> its annotation order (1-based) for gutter markers.
  const orderByLine = {};
  annotations.forEach((a, i) => {
    orderByLine[a.line] = i + 1;
  });

  return (
    <div className="block block-code breakout">
      <CodePanel
        code={code}
        lang={lang}
        title={title}
        renderGutter={(ln) =>
          orderByLine[ln] ? (
            <span className="annot-dot" title={`Note ${orderByLine[ln]}`}>
              {CIRCLED[orderByLine[ln] - 1] || orderByLine[ln]}
            </span>
          ) : null
        }
      />
      {annotations.length > 0 && (
        <ol className="annot-list">
          {annotations.map((a, i) => (
            <li key={i}>
              <span className="annot-index" aria-hidden="true">
                {CIRCLED[i] || i + 1}
              </span>
              <span className="annot-text">{renderInline(a.text)}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
