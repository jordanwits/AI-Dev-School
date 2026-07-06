/*
  Guided read. Non-active lines dim to 0.35; the active range gets a highlight
  band + accent left bar and auto-scrolls into view within the panel. Below:
  a paper step card (the human voice) with Back / step dots / Next. Keyboard
  arrows work when the walkthrough has focus. Final Next collapses the rail.
*/
import { useEffect, useRef, useState } from "react";
import CodePanel from "../CodePanel.jsx";
import { renderMarkdown, renderInline } from "../../lib/markdown.jsx";
import { IconArrowLeft, IconArrowRight } from "../Icons.jsx";

export default function Walkthrough({ block }) {
  const { code, lang, title, intro, steps } = block;
  const [active, setActive] = useState(0);
  const [done, setDone] = useState(false); // rail collapsed after final step
  const rootRef = useRef(null);
  const scrollRef = useRef(null);
  const bandRef = useRef(null);

  const step = steps[active];
  const [lo, hi] = step ? step.lines : [1, 1];

  // Auto-scroll the active band into view within the panel on step change.
  useEffect(() => {
    if (done) return;
    const el = bandRef.current;
    const scroller = scrollRef.current;
    if (el && scroller) {
      const top = el.offsetTop - scroller.clientHeight / 2 + el.clientHeight / 2;
      scroller.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, [active, done]);

  function go(delta) {
    setActive((a) => Math.min(steps.length - 1, Math.max(0, a + delta)));
  }

  function onKeyDown(e) {
    if (done) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      if (active === steps.length - 1) setDone(true);
      else go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  }

  const lineProps = (ln) => {
    if (done) return {};
    const inRange = ln >= lo && ln <= hi;
    const props = { className: inRange ? "line-active" : "line-dim" };
    if (ln === lo) {
      props.ref = bandRef; // first line of the band anchors the scroll
      props.className += " line-band-start";
    }
    return props;
  };

  return (
    <div
      className="block block-walkthrough breakout"
      ref={rootRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      role="group"
      aria-label={title ? `Walkthrough: ${title}` : "Code walkthrough"}
    >
      {intro && <div className="walkthrough-intro prose prose-tight">{renderMarkdown(intro)}</div>}

      <CodePanel
        code={code}
        lang={lang}
        title={title}
        refForScroll={scrollRef}
        lineProps={lineProps}
        className={done ? "walkthrough-done" : ""}
      />

      {!done ? (
        <div className="step-card">
          <div className="step-card-head">
            <span className="label">
              Step {active + 1} / {steps.length}
            </span>
            {step.title && <span className="step-title">{renderInline(step.title)}</span>}
          </div>
          <div className="prose prose-tight step-text">{renderMarkdown(step.text)}</div>
          <div className="step-controls">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => go(-1)}
              disabled={active === 0}
            >
              <IconArrowLeft size={15} /> Back
            </button>
            <div className="step-dots" role="tablist" aria-label="Walkthrough steps">
              {steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Go to step ${i + 1}`}
                  className={`step-dot ${i === active ? "is-active" : ""} ${i < active ? "is-done" : ""}`}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            {active === steps.length - 1 ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setDone(true)}>
                Done — continue reading
              </button>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => go(1)}>
                Next <IconArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="btn-quiet revisit-link"
          onClick={() => {
            setDone(false);
            setActive(0);
          }}
        >
          Revisit steps
        </button>
      )}
    </div>
  );
}
