/*
  Sticky top bar for a course. A menu toggle (drawer, <1000px); the breadcrumb
  (Library / course / module / lesson); and on the right a course-scoped
  glossary link + the odometer chip ("12 / 48 LOGGED") counting THIS course.
  Paper background, bottom hairline.
*/
import { Link } from "react-router-dom";
import { useProgress } from "../lib/progress.jsx";
import { loggedCount, totalLessons } from "../lib/stats.js";
import Odometer from "./Odometer.jsx";
import { IconMenu } from "./Icons.jsx";

export default function TopBar({ courseId, courseTitle, crumbs = [], onMenu }) {
  const { stamps } = useProgress();
  const logged = loggedCount(courseId, stamps);
  const total = totalLessons(courseId);

  return (
    <header className="topbar">
      <button type="button" className="menu-toggle" onClick={onMenu} aria-label="Open menu">
        <IconMenu size={20} />
      </button>

      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="crumb crumb-home">
          Library
        </Link>
        <span className="crumb-group">
          <span className="crumb-sep" aria-hidden="true">/</span>
          <Link to={`/course/${courseId}`} className="crumb">
            {courseTitle}
          </Link>
        </span>
        {crumbs.map((c, i) => (
          <span key={i} className="crumb-group">
            <span className="crumb-sep" aria-hidden="true">
              /
            </span>
            {c.to ? (
              <Link to={c.to} className="crumb">
                {c.label}
              </Link>
            ) : (
              <span className="crumb crumb-current" aria-current="page">
                {c.label}
              </span>
            )}
          </span>
        ))}
      </nav>

      <div className="topbar-right">
        <Link to={`/course/${courseId}/glossary`} className="topbar-link">
          Glossary
        </Link>
        <span className="odometer-chip" title={`${logged} of ${total} lessons logged in this course`}>
          <Odometer value={logged} />
          <span className="odometer-sep">/</span>
          <span className="odometer-total">{total}</span>
          <span className="odometer-word">Logged</span>
        </span>
      </div>
    </header>
  );
}
