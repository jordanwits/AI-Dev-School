/*
  Paper-raised card, 3px left border + stroke glyph by variant.
  tip=spark/accent, warning=triangle/warn, why=compass/ink, term=book/ok.
  For `term`, the title is the term being defined.
*/
import { renderMarkdown } from "../../lib/markdown.jsx";
import { IconTip, IconWarn, IconWhy, IconBook } from "../Icons.jsx";

const VARIANTS = {
  tip: { Icon: IconTip, label: "Tip" },
  warning: { Icon: IconWarn, label: "Watch out" },
  why: { Icon: IconWhy, label: "Why this matters" },
  term: { Icon: IconBook, label: "Term" },
};

export default function Callout({ block }) {
  const v = VARIANTS[block.variant] || VARIANTS.tip;
  const { Icon } = v;
  return (
    <aside className={`block block-callout callout callout-${block.variant}`}>
      <span className="callout-glyph" aria-hidden="true">
        <Icon size={18} />
      </span>
      <div className="callout-body">
        {block.title ? (
          <p className="callout-title">{block.title}</p>
        ) : (
          <p className="callout-title callout-kind">{v.label}</p>
        )}
        <div className="prose prose-tight">{renderMarkdown(block.body)}</div>
      </div>
    </aside>
  );
}
