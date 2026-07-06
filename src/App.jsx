/*
  Routes + a top-level error boundary. The boundary is a backstop: content is
  authored separately and could throw at render time; we never want a single
  bad block to white-screen the whole school.

  Route shape (multi-course):
    /                              → the library home (no course shell)
    /course/:courseId/…            → a course, inside the scoped shell
    /about                         → global
    legacy /lesson|/module|/glossary → redirect into the web course
*/
import { Component } from "react";
import { Link, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import LibraryHome from "./pages/LibraryHome.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ModulePage from "./pages/ModulePage.jsx";
import LessonPage from "./pages/LessonPage.jsx";
import Glossary from "./pages/Glossary.jsx";
import About from "./pages/About.jsx";
import NotFound from "./pages/NotFound.jsx";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  // Reset the boundary when navigation changes the route key.
  componentDidUpdate(prev) {
    if (prev.routeKey !== this.props.routeKey && this.state.error) {
      this.setState({ error: null });
    }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="page empty-page">
          <div className="empty-card dashed">
            <span className="eyebrow">Something jammed</span>
            <h1 className="empty-title">This page hit an error</h1>
            <p className="empty-body">
              A component on this page threw while rendering. The rest of the school is fine.
            </p>
            <Link to="/" className="btn btn-primary" onClick={() => this.setState({ error: null })}>
              Back to the library
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <Routes>
      {/* Library home — no course shell. */}
      <Route index element={<LibraryHome />} />
      <Route path="about" element={<About />} />

      {/* A single course, inside its scoped shell. */}
      <Route path="course/:courseId" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="module/:moduleId" element={<ModulePage />} />
        <Route
          path="lesson/:lessonId"
          element={
            <RouteBoundary>
              <LessonPage />
            </RouteBoundary>
          }
        />
        <Route path="glossary" element={<Glossary />} />
        <Route path="*" element={<NotFound kind="route" />} />
      </Route>

      {/* Legacy bookmarks → the web course (the only course before this split). */}
      <Route path="lesson/:lessonId" element={<LegacyRedirect kind="lesson" />} />
      <Route path="module/:moduleId" element={<LegacyRedirect kind="module" />} />
      <Route path="glossary" element={<Navigate to="/course/web/glossary" replace />} />

      <Route path="*" element={<NotFound kind="route" />} />
    </Routes>
  );
}

// Preserve the old flat URLs by forwarding them into the web course.
function LegacyRedirect({ kind }) {
  const { lessonId, moduleId } = useParams();
  const to =
    kind === "lesson"
      ? `/course/web/lesson/${lessonId}`
      : `/course/web/module/${moduleId}`;
  return <Navigate to={to} replace />;
}

// Small wrapper so the boundary resets across lesson navigations.
function RouteBoundary({ children }) {
  const location = useLocation();
  return <ErrorBoundary routeKey={location.pathname}>{children}</ErrorBoundary>;
}
