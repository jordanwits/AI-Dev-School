/*
  Module overview: big Fraunces numeral + title + tagline, then lesson rows
  (number chip, title, minutes, stamp state). Completed rows carry the stamp
  mark in the right gutter. Unknown module id → redirect card.
*/
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import curriculum from "../content/curriculum.js";
import { useProgress } from "../lib/progress.jsx";
import { useCrumbs } from "../components/Layout.jsx";
import { moduleProgress } from "../lib/stats.js";
import Stamp from "../components/Stamp.jsx";
import NotFound from "./NotFound.jsx";

export default function ModulePage() {
  const { moduleId } = useParams();
  const module = curriculum.modules.find((m) => m.id === moduleId);
  const { stamps } = useProgress();
  const setCrumbs = useCrumbs();

  useEffect(() => {
    if (module) setCrumbs([{ label: `Module ${module.id}` }]);
    // moduleId (primitive) drives this; `module` is a stable curriculum ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleId, setCrumbs]);

  if (!module) return <NotFound kind="module" />;

  const { done, total } = moduleProgress(module, stamps);

  return (
    <div className="page module-page">
      <header className="module-header reveal">
        <span className="module-header-numeral" aria-hidden="true">
          {module.id}
        </span>
        <div>
          <span className="eyebrow">Module {module.id}</span>
          <h1 className="module-header-title">{module.title}</h1>
          <p className="module-header-tagline">{module.tagline}</p>
          <p className="module-header-meta label">
            {done} / {total} logged
          </p>
        </div>
      </header>

      <ol className="lesson-rows">
        {module.lessons.map((l) => {
          const date = stamps?.[l.id];
          return (
            <li key={l.id} className="reveal">
              <Link to={`/lesson/${l.id}`} className={`lesson-row ${date ? "is-stamped" : ""}`}>
                <span className="lesson-row-id">{l.id}</span>
                <span className="lesson-row-title">{l.title}</span>
                <span className="lesson-row-gutter">
                  {date ? (
                    <Stamp date={date} />
                  ) : (
                    <span className="lesson-row-empty label">Not logged</span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
