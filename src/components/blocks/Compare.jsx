/*
  Two labeled panels; side-by-side ≥800px (equal columns), stacked below.
  Each panel is either code (screen) or md (paper card) per content.
*/
import CodePanel from "../CodePanel.jsx";
import { renderMarkdown, renderInline } from "../../lib/markdown.jsx";

function Panel({ panel }) {
  if (panel.code !== undefined) {
    return (
      <div className="compare-panel">
        <span className="compare-label label">{renderInline(panel.label)}</span>
        <CodePanel code={panel.code} lang={panel.lang || "text"} copy={false} />
      </div>
    );
  }
  return (
    <div className="compare-panel">
      <span className="compare-label label">{renderInline(panel.label)}</span>
      <div className="compare-paper prose prose-tight">{renderMarkdown(panel.body)}</div>
    </div>
  );
}

export default function Compare({ block }) {
  return (
    <figure className="block block-compare breakout">
      <div className="compare-grid">
        <Panel panel={block.left} />
        <Panel panel={block.right} />
      </div>
      {block.caption && (
        <figcaption className="compare-caption">{renderInline(block.caption)}</figcaption>
      )}
    </figure>
  );
}
