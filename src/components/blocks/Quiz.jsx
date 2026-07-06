/*
  CHECKPOINT card. Questions stacked, numbered Q1…Qn.
   - Single-answer: click a choice → locks; per-choice feedback under the
     chosen one; colors ok/danger; reveals correct choice subtly if wrong;
     explanation card; running score chip increments.
   - Multi-answer: checkboxes + "Check answer" button.
  After all answered: a score line whose phrasing varies by band; "Try again"
  resets order-stable. Best score persists and shows as a chip on return.
  All feedback is announced via aria-live="polite".
*/
import { useMemo, useState } from "react";
import { useProgress } from "../../lib/progress.jsx";
import { renderInline, renderMarkdown } from "../../lib/markdown.jsx";
import CodePanel from "../CodePanel.jsx";
import { IconCheck, IconCross } from "../Icons.jsx";

function scoreLine(correct, total) {
  const pct = correct / total;
  if (pct === 1) return `${correct} / ${total} — clean run. You've got this.`;
  if (pct >= 0.7) return `${correct} / ${total} — solid. Skim the ones you missed.`;
  return `${correct} / ${total} — worth a re-read before moving on.`;
}

// One question. `onResolve(isCorrect)` fires once, when the question locks.
function Question({ q, index, onResolve }) {
  const [picked, setPicked] = useState(null); // single: index; multi: Set
  const [locked, setLocked] = useState(false);
  const multi = q.multi === true;

  const correctSet = useMemo(
    () => new Set(q.choices.map((c, i) => (c.correct ? i : -1)).filter((i) => i >= 0)),
    [q]
  );

  function lockSingle(i) {
    if (locked) return;
    setPicked(i);
    setLocked(true);
    onResolve(q.choices[i].correct === true);
  }

  function toggleMulti(i) {
    if (locked) return;
    setPicked((prev) => {
      const next = new Set(prev || []);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  function checkMulti() {
    if (locked) return;
    const chosen = picked || new Set();
    const isCorrect =
      chosen.size === correctSet.size && [...chosen].every((i) => correctSet.has(i));
    setLocked(true);
    onResolve(isCorrect);
  }

  const chosenSingle = typeof picked === "number" ? picked : null;

  return (
    <li className="quiz-q">
      <div className="quiz-q-head">
        <span className="quiz-q-num">Q{index + 1}</span>
        <div className="prose prose-tight quiz-prompt">{renderMarkdown(q.prompt)}</div>
      </div>

      {q.code && (
        <div className="quiz-code breakout-in">
          <CodePanel code={q.code} lang={q.lang || "text"} copy={false} />
        </div>
      )}

      <ul className="choices" role={multi ? "group" : "radiogroup"}>
        {q.choices.map((c, i) => {
          const isChosen = multi ? (picked && picked.has(i)) : chosenSingle === i;
          const showState = locked && (c.correct || isChosen);
          const state = c.correct ? "correct" : isChosen ? "wrong" : "";
          return (
            <li key={i}>
              <button
                type="button"
                className={`choice ${isChosen ? "is-chosen" : ""} ${showState ? "choice-" + state : ""} ${
                  locked && isChosen && !c.correct ? "shake" : ""
                } ${locked && isChosen && c.correct ? "pulse-ok" : ""}`}
                aria-pressed={isChosen}
                disabled={locked}
                onClick={() => (multi ? toggleMulti(i) : lockSingle(i))}
              >
                <span className="choice-mark" aria-hidden="true">
                  {showState && c.correct ? (
                    <IconCheck size={15} />
                  ) : showState && isChosen ? (
                    <IconCross size={15} />
                  ) : (
                    <span className={multi ? "box" : "radio"} />
                  )}
                </span>
                <span className="choice-text">{renderInline(c.text)}</span>
              </button>
              {locked && isChosen && (
                <p className={`choice-feedback fb-${state}`}>{renderInline(c.feedback)}</p>
              )}
            </li>
          );
        })}
      </ul>

      {multi && !locked && (
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={checkMulti}
          disabled={!picked || picked.size === 0}
        >
          Check answer
        </button>
      )}

      <div aria-live="polite">
        {locked && (
          <div className="explanation">
            <span className="label">Why</span>
            <div className="prose prose-tight">{renderMarkdown(q.explanation)}</div>
          </div>
        )}
      </div>
    </li>
  );
}

export default function Quiz({ block, courseId, lessonId, blockIndex }) {
  const { quizBest, recordQuiz } = useProgress();
  const key = `${courseId}:${lessonId}:${blockIndex}`;
  const best = quizBest[key];

  const total = block.questions.length;
  const [attempt, setAttempt] = useState(0); // bump to reset children (order-stable)
  const [resolved, setResolved] = useState({}); // index -> bool
  const answeredCount = Object.keys(resolved).length;
  const correctCount = Object.values(resolved).filter(Boolean).length;
  const complete = answeredCount === total;

  function resolveQ(i, isCorrect) {
    setResolved((r) => {
      if (i in r) return r;
      const next = { ...r, [i]: isCorrect };
      if (Object.keys(next).length === total) {
        const c = Object.values(next).filter(Boolean).length;
        recordQuiz(key, c, total);
      }
      return next;
    });
  }

  function tryAgain() {
    setResolved({});
    setAttempt((a) => a + 1);
  }

  return (
    <section className="block block-quiz quiz-card" aria-label="Checkpoint quiz">
      <header className="quiz-head">
        <span className="label">Checkpoint</span>
        {block.title && <h3 className="quiz-title">{renderInline(block.title)}</h3>}
        <span className="quiz-score-chips">
          {answeredCount > 0 && (
            <span className="chip chip-accent">
              {correctCount} / {answeredCount} this run
            </span>
          )}
          {best && (
            <span className="chip chip-ok">
              best {best.correct} / {best.total}
            </span>
          )}
        </span>
      </header>

      <ol className="quiz-list" key={attempt}>
        {block.questions.map((q, i) => (
          <Question key={i} q={q} index={i} onResolve={(ok) => resolveQ(i, ok)} />
        ))}
      </ol>

      <div aria-live="polite">
        {complete && (
          <div className="quiz-result">
            <p className="quiz-result-line">{scoreLine(correctCount, total)}</p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={tryAgain}>
              Try again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
