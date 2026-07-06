/*
  Glossary for the active course. Loads courses/<course>/glossary.js
  dynamically (absent → friendly "being compiled" state, e.g. gamedev). Search
  filters as you type; terms group under big Fraunces letter headers; two
  columns on wide screens. Each term may carry a "lesson N-N" chip linking to
  that lesson within this course.
*/
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { loadGlossary } from "../lib/glossary.js";
import { useCourse, useCrumbs } from "../components/Layout.jsx";
import { renderInline } from "../lib/markdown.jsx";
import { IconSearch } from "../components/Icons.jsx";

export default function Glossary() {
  const { courseId } = useCourse();
  const setCrumbs = useCrumbs();
  const [state, setState] = useState({ status: "loading" });
  const [query, setQuery] = useState("");

  useEffect(() => setCrumbs([{ label: "Glossary" }]), [setCrumbs]);

  useEffect(() => {
    let alive = true;
    setState({ status: "loading" });
    loadGlossary(courseId).then((res) => alive && setState(res));
    return () => {
      alive = false;
    };
  }, [courseId]);

  const groups = useMemo(() => {
    if (state.status !== "ok") return [];
    const q = query.trim().toLowerCase();
    const filtered = state.terms.filter(
      (t) =>
        !q ||
        t.term.toLowerCase().includes(q) ||
        (typeof t.def === "string" && t.def.toLowerCase().includes(q))
    );
    const byLetter = new Map();
    for (const t of [...filtered].sort((a, b) => a.term.localeCompare(b.term))) {
      const letter = (t.term[0] || "#").toUpperCase();
      if (!byLetter.has(letter)) byLetter.set(letter, []);
      byLetter.get(letter).push(t);
    }
    return [...byLetter.entries()];
  }, [state, query]);

  return (
    <div className="page glossary-page">
      <header className="glossary-header">
        <span className="eyebrow">Reference</span>
        <h1 className="glossary-title">Glossary</h1>
        <p className="glossary-lede">
          The words your AI throws around, defined in plain language. Search or skim.
        </p>
      </header>

      {state.status === "ok" && (
        <div className="glossary-search">
          <IconSearch size={16} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter terms…"
            aria-label="Filter glossary terms"
          />
        </div>
      )}

      {state.status === "loading" && <p className="glossary-status">Opening the glossary…</p>}

      {state.status === "missing" && (
        <div className="empty-card dashed">
          <span className="eyebrow">In production</span>
          <h2 className="empty-title">This glossary is still being compiled</h2>
          <p className="empty-body">
            Definitions are written alongside the lessons. It'll appear here as soon as it's set
            in type.
          </p>
          <Link to={`/course/${courseId}`} className="btn btn-secondary">
            Back to the logbook
          </Link>
        </div>
      )}

      {state.status === "error" && (
        <div className="empty-card dashed">
          <h2 className="empty-title">The glossary couldn't be loaded</h2>
          <p className="empty-body">Its file didn't parse cleanly. The rest of the school works.</p>
        </div>
      )}

      {state.status === "ok" && groups.length === 0 && (
        <p className="glossary-status">No terms match “{query}”.</p>
      )}

      {state.status === "ok" && groups.length > 0 && (
        <div className="glossary-columns">
          {groups.map(([letter, terms]) => (
            <section key={letter} className="glossary-group">
              <h2 className="glossary-letter" aria-hidden="true">
                {letter}
              </h2>
              <dl className="glossary-list">
                {terms.map((t) => (
                  <div key={t.term} className="glossary-entry">
                    <dt className="glossary-term">
                      {t.term}
                      {t.seeLesson && (
                        <Link to={`/course/${courseId}/lesson/${t.seeLesson}`} className="chip glossary-see">
                          lesson {t.seeLesson}
                        </Link>
                      )}
                    </dt>
                    <dd className="glossary-def">{renderInline(t.def)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
