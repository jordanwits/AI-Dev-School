/*
  The library home — the shelf. A hero, one oversized card per course (numeral,
  title, tagline, counts, its own stamp-progress bar, and a Continue that
  resumes that course's last lesson or starts its first), a combined odometer
  strip, and the export/import footer. No sidebar: this page sits above the
  course shell.
*/
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { allCourses, allLessons } from "../lib/courses.js";
import { useProgress } from "../lib/progress.jsx";
import {
  loggedCount,
  loggedCountAllCourses,
  nextLesson,
  totalLessons,
  totalLessonsAllCourses,
} from "../lib/stats.js";
import Odometer from "../components/Odometer.jsx";
import { IconArrowRight } from "../components/Icons.jsx";

function CourseCard({ course, index, stamps, lastLesson }) {
  const { id, title, tagline, curriculum } = course;
  const modules = curriculum?.modules || [];
  const total = totalLessons(id);
  const logged = loggedCount(id, stamps);
  const frac = total ? logged / total : 0;
  const numeral = String(index + 1).padStart(2, "0");

  // Continue where this course was left off, else its first lesson.
  const lastInCourse = lastLesson?.courseId === id ? lastLesson.lessonId : null;
  const resume = nextLesson(id, stamps, lastInCourse) || allLessons(id)[0] || null;
  const started = logged > 0;

  return (
    <article className={`course-card ${id === "gamedev" ? "course-card-alt" : ""}`}>
      <span className="course-numeral" aria-hidden="true">
        {numeral}
      </span>
      <div className="course-card-body">
        <h2 className="course-card-title">{title}</h2>
        <p className="course-card-tagline">{tagline}</p>
        <p className="course-card-meta">
          {total} {total === 1 ? "lesson" : "lessons"} · {modules.length}{" "}
          {modules.length === 1 ? "module" : "modules"}
        </p>

        <div className="course-progress" aria-hidden="true">
          <div className="module-bar">
            <span className="module-bar-fill" style={{ width: `${Math.round(frac * 100)}%` }} />
          </div>
        </div>
        <span className="course-progress-label label">
          {logged} / {total} logged
        </span>

        <div className="course-card-actions">
          {resume ? (
            <Link to={`/course/${id}/lesson/${resume.id}`} className="btn btn-primary">
              {started ? `Continue: ${resume.id}` : `Start: ${resume.id}`}
              <IconArrowRight size={16} />
            </Link>
          ) : (
            <Link to={`/course/${id}`} className="btn btn-primary">
              Open course
              <IconArrowRight size={16} />
            </Link>
          )}
          <Link to={`/course/${id}`} className="btn btn-secondary">
            Browse
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function LibraryHome() {
  const { stamps, lastLesson, exportJson, importJson, resetAll } = useProgress();
  const courses = allCourses();
  const fileRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const grandTotal = totalLessonsAllCourses();
  const grandLogged = loggedCountAllCourses(stamps);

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
    <div className="library-shell">
      <div className="page library-home">
        <section className="hero library-hero reveal">
          <span className="eyebrow">The library</span>
          <h1 className="hero-title">
            <span>Two manuals.</span>
            <span className="hero-title-2">One driver's seat.</span>
          </h1>
          <p className="hero-promise">
            Two shelves of the same school. Each teaches you to read the code your AI writes and
            steer it with intent — one on the web stack, one on Unity game development. Pick a
            manual and start logging lessons.
          </p>
        </section>

        <section className="combined-odometer reveal" aria-label="Progress across the library">
          <div className="combined-total">
            <span className="combined-num">
              <Odometer value={grandLogged} />
              <span className="combined-sep">/</span>
              <span className="combined-grand">{grandTotal}</span>
            </span>
            <span className="label">Logged across the library</span>
          </div>
          <div className="combined-breakdown">
            {courses.map((c) => (
              <div key={c.id} className="combined-mini">
                <span className="combined-mini-count">
                  {loggedCount(c.id, stamps)} / {totalLessons(c.id)}
                </span>
                <span className="combined-mini-label label">{c.title}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="course-grid" aria-label="Courses">
          {courses.map((c, i) => (
            <CourseCard key={c.id} course={c} index={i} stamps={stamps} lastLesson={lastLesson} />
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
                if (confirm("Reset all progress? This clears every stamp and score across all courses.")) resetAll();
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
            Progress is stored in this browser only, shared across both courses ({grandTotal}{" "}
            lessons in all). Export to carry it between machines. <Link to="/about">How this works</Link>.
          </p>
        </footer>
      </div>
    </div>
  );
}
