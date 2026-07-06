import { renderMarkdown } from "../../lib/markdown.jsx";

// Prose block. Source Serif body; h2s inside get the orange section marker
// via the .md-h2 style (short rule above).
export default function TextBlock({ block }) {
  return <div className="block block-text prose">{renderMarkdown(block.body)}</div>;
}
