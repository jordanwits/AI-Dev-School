/*
  Routes + a top-level error boundary. The boundary is a backstop: content is
  authored separately and could throw at render time; we never want a single
  bad block to white-screen the whole school.
*/
import { Component } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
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
              Back to the logbook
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
      <Route element={<Layout />}>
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
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound kind="route" />} />
      </Route>
    </Routes>
  );
}

// Small wrapper so the boundary resets across lesson navigations.
import { useLocation } from "react-router-dom";
function RouteBoundary({ children }) {
  const location = useLocation();
  return <ErrorBoundary routeKey={location.pathname}>{children}</ErrorBoundary>;
}
