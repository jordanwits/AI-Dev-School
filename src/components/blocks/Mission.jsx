/*
  The coupon: dashed border, slight rotation (a clipped-in slip of paper).
  Header "FIELD ORDER" + title + ~N min chip. Scenario (serif italic),
  numbered steps whose fenced ``` segments become mini copy-blocks. Real,
  persisted checkboxes; when all are checked an "ORDER COMPLETE" stamp appears.
  Reflection footer with a compass glyph.
*/
import { useProgress } from "../../lib/progress.jsx";
import { parseBlocks, renderInline, renderMarkdown } from "../../lib/markdown.jsx";
import CopyButton from "../CopyButton.jsx";
import { IconCompass } from "../Icons.jsx";

// Render one step: text runs as inline markdown, fenced runs as copy-blocks.
function Step({ text }) {
  const parts = parseBlocks(text, { allowFences: true });
  return (
    <div className="mission-step-body">
      {parts.map((p, i) =>
        p.type === "fence" ? (
          <div key={i} className="mission-snippet screen">
            <div className="snippet-bar">
              <span className="snippet-label">prompt</span>
              <CopyButton text={p.code} className="on-screen" />
            </div>
            <pre className="snippet-code">
              <code>{p.code}</code>
            </pre>
          </div>
        ) : (
          <div key={i} className="prose prose-tight">
            {renderMarkdown(p.text)}
          </div>
        )
      )}
    </div>
  );
}

export default function Mission({ block, courseId, lessonId, blockIndex }) {
  const { missionChecks, setMissionCheck } = useProgress();
  const key = `${courseId}:${lessonId}:${blockIndex}`;
  const checks = missionChecks[key] || {};
  const allChecked =
    block.checklist.length > 0 && block.checklist.every((c) => checks[c.id]);

  return (
    <section className="block block-mission mission-card" aria-label={`Field order: ${block.title}`}>
      {allChecked && (
        <span className="mission-stamp stamp stamp-ok stamp-animate" role="img" aria-label="Order complete">
          <span className="stamp-word">ORDER</span>
          <span className="stamp-word">COMPLETE</span>
        </span>
      )}

      <header className="mission-head">
        <span className="label mission-eyebrow">Field order</span>
        <h3 className="mission-title">{renderInline(block.title)}</h3>
        <span className="chip mission-min">~{block.estMinutes} min</span>
      </header>

      <div className="mission-scenario prose prose-tight">{renderMarkdown(block.scenario)}</div>

      <ol className="mission-steps">
        {block.steps.map((s, i) => (
          <li key={i} className="mission-step">
            <span className="mission-step-num" aria-hidden="true">
              {i + 1}
            </span>
            <Step text={s} />
          </li>
        ))}
      </ol>

      <fieldset className="mission-checklist">
        <legend className="label">Before you call it done</legend>
        {block.checklist.map((item) => (
          <label key={item.id} className="mission-check">
            <input
              type="checkbox"
              checked={Boolean(checks[item.id])}
              onChange={(e) => setMissionCheck(key, item.id, e.target.checked)}
            />
            <span className="mission-check-box" aria-hidden="true" />
            <span className="mission-check-text">{renderInline(item.text)}</span>
          </label>
        ))}
      </fieldset>

      <footer className="mission-reflection">
        <span className="reflection-glyph" aria-hidden="true">
          <IconCompass size={16} />
        </span>
        <div className="prose prose-tight reflection-text">{renderMarkdown(block.reflection)}</div>
      </footer>
    </section>
  );
}
