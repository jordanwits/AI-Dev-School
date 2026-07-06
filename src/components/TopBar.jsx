/*
  Sticky top bar: a menu toggle (drawer, <1000px), the breadcrumb (module /
  lesson), and on the right the odometer chip ("12 / 48 LOGGED") + glossary
  link. Paper background, bottom hairline.
*/
import { Link } from "react-router-dom";
import { useProgress } from "../lib/progress.jsx";
import { loggedCount, totalLessons } from "../lib/stats.js";
import Odometer from "./Odometer.jsx";
import { IconMenu } from "./Icons.jsx";

export default function TopBar({ crumbs = [], onMenu }) {
  const { stamps } = useProgress();
  const logged = loggedCount(stamps);
  const total = totalLessons();

  return (
    <header className="topbar">
      <button type="button" className="menu-toggle" onClick={onMenu} aria-label="Open menu">
        <IconMenu size={20} />
      </button>

      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/" className="crumb crumb-home">
          Logbook
        </Link>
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
        <Link to="/glossary" className="topbar-link">
          Glossary
        </Link>
        <span className="odometer-chip" title={`${logged} of ${total} lessons logged`}>
          <Odometer value={logged} />
          <span className="odometer-sep">/</span>
          <span className="odometer-total">{total}</span>
          <span className="odometer-word">Logged</span>
        </span>
      </div>
    </header>
  );
}
