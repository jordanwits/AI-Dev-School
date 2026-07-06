/*
  The logbook cover. Hero (tagline + promise + continue/start), a stat strip
  (odometer / quizzes / modules), the 9-card module grid with numerals + stamp
  dots + progress bars, and a footer with export/import + reset.
*/
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import curriculum from "../content/curriculum.js";
import { useProgress } from "../lib/progress.jsx";
import { useCrumbs } from "../components/Layout.jsx";
import {
  loggedCount,
  modulesCompleted,
  moduleProgress,
  nextLesson,
  quizzesTaken,
  totalLessons,
} from "../lib/stats.js";
import Odometer from "../components/Odometer.jsx";
import { IconArrowRight, IconCheck } from "../components/Icons.jsx";

function ModuleCard({ module, stamps }) {
  const { done, total, frac } = moduleProgress(module, stamps);
  const wide = module.id === "0"; // Module 0 spans two columns where it fits
  return (
    <Link to={`/module/${module.id}`} className={`module-card ${wide ? "module-card-wide" : ""}`}>
      <span className="module-numeral" aria-hidden="true">
        {module.id}
      </span>
      <div className="module-card-body">
        <h3 className="module-card-title">{module.title}</h3>
        <p className="module-card-tagline">{module.tagline}</p>
        <p className="module-card-meta">
          {total} {total === 1 ? "lesson" : "lessons"} · ~{Math.max(1, Math.round((total * 20) / 60))}h
        </p>
        <div className="stamp-row" aria-hidden="true">
          {module.lessons.map((l) => (
            <span key={l.id} className={`stamp-pip ${stamps?.[l.id] ? "is-stamped" : ""}`}>
              {stamps?.[l.id] && <IconCheck size={9} strokeWidth={2.6} />}
            </span>
          ))}
        </div>
        <div className="module-bar">
          <span className="module-bar-fill" style={{ width: `${Math.round(frac * 100)}%` }} />
        </div>
        <span className="module-progress-label label">
          {done} / {total} logged
        </span>
      </div>
    </Link>
  );
}

export default function Dashboard() {
  const { stamps, quizBest, lastLesson, exportJson, importJson, resetAll } = useProgress();
  const setCrumbs = useCrumbs();
  const fileRef = useRef(null);

  useEffect(() => setCrumbs([]), [setCrumbs]);

  const logged = loggedCount(stamps);
  const total = totalLessons();
  const next = nextLesson(stamps, lastLesson);
  const [line1, line2] = curriculum.tagline.split(": ");

  async function onImportFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await importJson(file);
    } catch {
      alert("That file couldn't be read as an AI Dev School progress export.");
    } finally {
      e.target.value = "";
    }
  }

  return (
    <div className="page dashboard">
      <section className="hero reveal">
        <span className="eyebrow">Driver's manual &amp; logbook</span>
        <h1 className="hero-title">
          <span>{line1}:</span>
          <span className="hero-title-2">{line2}</span>
        </h1>
        <p className="hero-promise">
          Most people ride shotgun while an AI writes their code. This school moves you into
          the driver's seat: read what the machine produces, understand why it works, and
          steer it with intent — one logged lesson at a time.
        </p>
        <div className="hero-actions">
          {next ? (
            <Link to={`/lesson/${next.id}`} className="btn btn-primary">
              {logged === 0 ? "Start lesson 0-1" : `Continue: ${next.id} ${next.title}`}
              <IconArrowRight size={16} />
            </Link>
          ) : (
            <span className="btn btn-primary is-static">Every lesson logged — nice driving.</span>
          )}
          <Link to="/about" className="btn btn-secondary">
            How this works
          </Link>
        </div>
      </section>

      <section className="stat-strip reveal" aria-label="Your progress">
        <div className="stat">
          <span className="stat-num">
            <Odometer value={logged} />
          </span>
          <span className="stat-label label">Lessons logged</span>
        </div>
        <div className="stat">
          <span className="stat-num">{quizzesTaken(quizBest)}</span>
          <span className="stat-label label">Checkpoints taken</span>
        </div>
        <div className="stat">
          <span className="stat-num">{modulesCompleted(stamps)}</span>
          <span className="stat-label label">Modules completed</span>
        </div>
      </section>

      <section className="module-grid" aria-label="Modules">
        {curriculum.modules.map((m) => (
          <ModuleCard key={m.id} module={m} stamps={stamps} />
        ))}
      </section>

      <footer className="dashboard-footer">
        <div className="footer-actions">
          <button type="button" className="btn btn-quiet" onClick={exportJson}>
            Export progress (JSON)
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => fileRef.current?.click()}>
            Import progress…
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => {
              if (confirm("Reset all progress? This clears every stamp and score.")) resetAll();
            }}
          >
            Reset
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={onImportFile}
          />
        </div>
        <p className="footer-print">
          Progress is stored in this browser only ({total} lessons in nine modules). Export to
          carry it between machines.
        </p>
      </footer>
    </div>
  );
}
