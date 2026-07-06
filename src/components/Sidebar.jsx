/*
  Left sidebar, scoped to the active course. Course title at the top with a
  quiet "⇄ Library" link back to the home shelf, then this course's module tree.
  Each module shows its Fraunces numeral; lessons carry a stamp dot (empty
  circle → filled check when logged). The current lesson gets a left accent bar.
  Below 1000px this becomes an overlay drawer controlled by the shell.
*/
import { Link, NavLink } from "react-router-dom";
import { getCourse } from "../lib/courses.js";
import { useProgress } from "../lib/progress.jsx";
import { IconCheck } from "./Icons.jsx";

export default function Sidebar({ courseId, courseTitle, onNavigate }) {
  const { isStamped } = useProgress();
  const course = getCourse(courseId);
  const modules = course?.modules || [];

  return (
    <nav className="sidebar" aria-label="Course navigation">
      <div className="sidebar-head">
        <Link to={`/course/${courseId}`} className="wordmark" onClick={onNavigate}>
          {courseTitle}
        </Link>
        <Link to="/" className="library-link" onClick={onNavigate}>
          <span aria-hidden="true">⇄</span> Library
        </Link>
      </div>

      <div className="module-tree">
        {modules.map((m) => (
          <section key={m.id} className="tree-module">
            <NavLink
              to={`/course/${courseId}/module/${m.id}`}
              className="tree-module-head"
              onClick={onNavigate}
            >
              <span className="tree-numeral">{m.id}</span>
              <span className="tree-module-title">{m.title}</span>
            </NavLink>
            <ul className="tree-lessons">
              {m.lessons.map((l) => (
                <li key={l.id}>
                  <NavLink
                    to={`/course/${courseId}/lesson/${l.id}`}
                    className={({ isActive }) => `tree-lesson ${isActive ? "is-current" : ""}`}
                    onClick={onNavigate}
                  >
                    <span
                      className={`stamp-dot ${isStamped(courseId, l.id) ? "is-stamped" : ""}`}
                      aria-hidden="true"
                    >
                      {isStamped(courseId, l.id) && <IconCheck size={11} strokeWidth={2.4} />}
                    </span>
                    <span className="tree-lesson-id">{l.id}</span>
                    <span className="tree-lesson-title">{l.title}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </nav>
  );
}
