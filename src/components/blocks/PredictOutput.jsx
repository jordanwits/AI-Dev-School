/*
  PREDICT — don't run it yet. Code panel, prompt, single-answer choices (same
  lock/feedback behavior as a quiz question), then the explanation. If lang is
  js, after answering show a "prove it" hint (no auto-run — prediction is the
  point).
*/
import { useState } from "react";
import CodePanel from "../CodePanel.jsx";
import { renderInline, renderMarkdown } from "../../lib/markdown.jsx";
import { IconCheck, IconCross } from "../Icons.jsx";

export default function PredictOutput({ block }) {
  const { code, lang, prompt, choices, explanation } = block;
  const [picked, setPicked] = useState(null);
  const locked = picked !== null;

  return (
    <section className="block block-predict predict-card breakout" aria-label="Predict the output">
      <div className="ritual-head">
        <span className="label ritual-label">Predict — don't run it yet</span>
      </div>

      <CodePanel code={code} lang={lang} copy={false} />

      <div className="prose prose-tight predict-prompt">{renderMarkdown(prompt)}</div>

      <ul className="choices">
        {choices.map((c, i) => {
          const isChosen = picked === i;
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
                onClick={() => !locked && setPicked(i)}
              >
                <span className="choice-mark" aria-hidden="true">
                  {showState && c.correct ? (
                    <IconCheck size={15} />
                  ) : showState && isChosen ? (
                    <IconCross size={15} />
                  ) : (
                    <span className="radio" />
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

      <div aria-live="polite">
        {locked && (
          <>
            <div className="explanation">
              <span className="label">Why</span>
              <div className="prose prose-tight">{renderMarkdown(explanation)}</div>
            </div>
            {lang === "js" && (
              <p className="prove-it">
                Prove it: paste this into the nearest sandbox on this page, or your own
                browser console, and watch what actually prints.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
