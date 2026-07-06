/*
  Left sidebar: stacked "AI DEV SCHOOL" wordmark + the module tree. Each module
  shows its Fraunces numeral; lessons carry a stamp dot (empty circle → filled
  check when logged). The current lesson gets a left accent bar. Below 1000px
  this becomes an overlay drawer controlled by the shell.
*/
import { NavLink } from "react-router-dom";
import curriculum from "../content/curriculum.js";
import { useProgress } from "../lib/progress.jsx";
import { IconCheck } from "./Icons.jsx";

export default function Sidebar({ onNavigate }) {
  const { isStamped } = useProgress();

  return (
    <nav className="sidebar" aria-label="Curriculum">
      <NavLink to="/" className="wordmark" onClick={onNavigate}>
        <span>AI</span>
        <span>DEV</span>
        <span>SCHOOL</span>
      </NavLink>

      <div className="module-tree">
        {curriculum.modules.map((m) => (
          <section key={m.id} className="tree-module">
            <NavLink
              to={`/module/${m.id}`}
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
                    to={`/lesson/${l.id}`}
                    className={({ isActive }) => `tree-lesson ${isActive ? "is-current" : ""}`}
                    onClick={onNavigate}
                  >
                    <span
                      className={`stamp-dot ${isStamped(l.id) ? "is-stamped" : ""}`}
                      aria-hidden="true"
                    >
                      {isStamped(l.id) && <IconCheck size={11} strokeWidth={2.4} />}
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
