/*
  Course shell: course-scoped sidebar + sticky top bar + routed main column.
  Reads :courseId from the URL, resolves it against the registry, and hands it
  to the sidebar/top bar and (via CourseContext) to the pages inside. An unknown
  course id shows the friendly not-found treatment rather than an empty shell.

  Manages the responsive drawer (<1000px): the sidebar becomes an overlay
  toggled by the top-bar menu button and dismissed by a scrim, Escape, or
  navigation. Pages publish their breadcrumb through CrumbsContext (useCrumbs).
*/
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Outlet, useLocation, useParams } from "react-router-dom";
import { getCourseInfo } from "../lib/courses.js";
import Sidebar from "./Sidebar.jsx";
import TopBar from "./TopBar.jsx";
import NotFound from "../pages/NotFound.jsx";

const CrumbsContext = createContext(() => {});
export function useCrumbs() {
  return useContext(CrumbsContext);
}

// The active course id + its registry info, for pages rendered inside the shell.
const CourseContext = createContext(null);
export function useCourse() {
  return useContext(CourseContext);
}

export default function Layout() {
  const { courseId } = useParams();
  const info = getCourseInfo(courseId);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [crumbs, setCrumbs] = useState([]);
  const location = useLocation();

  // Close the drawer and reset scroll on every navigation.
  useEffect(() => {
    setDrawerOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Escape closes the drawer.
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const publishCrumbs = useCallback((c) => setCrumbs(c || []), []);

  // Unknown course → don't render a shell around nothing.
  if (!info) return <NotFound kind="course" />;

  return (
    <CourseContext.Provider value={{ courseId, ...info }}>
      <CrumbsContext.Provider value={publishCrumbs}>
        <div className={`app-shell ${drawerOpen ? "drawer-open" : ""}`}>
          <div className="sidebar-slot">
            <Sidebar courseId={courseId} courseTitle={info.title} onNavigate={() => setDrawerOpen(false)} />
          </div>

          {drawerOpen && (
            <button
              type="button"
              className="scrim"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            />
          )}

          <div className="main-slot">
            <TopBar courseId={courseId} courseTitle={info.title} crumbs={crumbs} onMenu={() => setDrawerOpen((v) => !v)} />
            <main className="main-column" id="main">
              <Outlet />
            </main>
          </div>
        </div>
      </CrumbsContext.Provider>
    </CourseContext.Provider>
  );
}
