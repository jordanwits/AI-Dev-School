import SandboxJs from "./sandbox/SandboxJs.jsx";
import SandboxWeb from "./sandbox/SandboxWeb.jsx";
import { renderMarkdown } from "../../lib/markdown.jsx";

// Dispatches to the js or web sandbox; instructions render as paper prose above.
export default function Sandbox({ block }) {
  return (
    <div className="block block-sandbox">
      <div className="prose prose-tight sandbox-instructions">
        {renderMarkdown(block.instructions)}
      </div>
      {block.mode === "web" ? <SandboxWeb block={block} /> : <SandboxJs block={block} />}
    </div>
  );
}
