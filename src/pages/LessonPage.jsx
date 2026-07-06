/*
  Lesson page. Loads the lesson module by (course, id) — loading / missing /
  error states. Renders header, objectives card, blocks in order, the stamp
  footer (the signature "LOGGED" moment), and prev/next lesson cards. Records
  lastLesson on view. Never crashes on a missing or import-failing lesson.
  Scoped to the active course from the shell.
*/
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { adjacentLessons, findLesson } from "../lib/courses.js";
import { loadLesson } from "../lib/lessons.js";
import { useProgress } from "../lib/progress.jsx";
import { useCourse, useCrumbs } from "../components/Layout.jsx";
import BlockRenderer from "../components/blocks/BlockRenderer.jsx";
import Stamp from "../components/Stamp.jsx";
import { IconArrowLeft, IconArrowRight, IconCheck } from "../components/Icons.jsx";
import NotFound from "./NotFound.jsx";

export default function LessonPage() {
  const { courseId } = useCourse();
  const { lessonId } = useParams();
  // Memoize the curriculum lookup: findLesson returns a fresh object each call,
  // so a stable reference is needed to keep effects from re-firing every render.
  const meta = useMemo(() => findLesson(courseId, lessonId), [courseId, lessonId]);
  const setCrumbs = useCrumbs();
  const { stamps, stampLesson, unstampLesson, setLastLesson } = useProgress();

  const [state, setState] = useState({ status: "loading" });
  const [justStamped, setJustStamped] = useState(false);

  // Load content whenever the course/id changes; guard against races on fast nav.
  useEffect(() => {
    let alive = true;
    setState({ status: "loading" });
    setJustStamped(false);
    if (!meta) return;
    loadLesson(courseId, lessonId).then((res) => {
      if (alive) setState(res);
    });
    return () => {
      alive = false;
    };
  }, [courseId, lessonId, meta]);

  // Publish breadcrumb + remember this as the last-viewed lesson.
  useEffect(() => {
    if (!meta) return;
    setCrumbs([
      { label: `Module ${meta.moduleId}`, to: `/course/${courseId}/module/${meta.moduleId}` },
      { label: meta.id },
    ]);
    setLastLesson(courseId, lessonId);
  }, [meta, courseId, lessonId, setCrumbs, setLastLesson]);

  if (!meta) return <NotFound kind="lesson" />;

  const { prev, next } = adjacentLessons(courseId, lessonId);
  const stampedDate = stamps?.[`${courseId}:${lessonId}`];

  return (
    <article className="page lesson-page">
      <LessonHeader
        courseId={courseId}
        meta={meta}
        lesson={state.status === "ok" ? state.lesson : null}
      />

      {state.status === "loading" && <LessonSkeleton />}
      {state.status === "missing" && <PrinterState courseId={courseId} meta={meta} />}
      {state.status === "error" && <ErrorState courseId={courseId} meta={meta} error={state.error} />}

      {state.status === "ok" && (
        <>
          {Array.isArray(state.lesson.objectives) && state.lesson.objectives.length > 0 && (
            <section className="objectives-card">
              <span className="label">What you'll be able to do</span>
              <ul className="objectives-list">
                {state.lesson.objectives.map((o, i) => (
                  <li key={i}>
                    <span className="obj-arrow" aria-hidden="true">
                      <IconArrowRight size={14} />
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="lesson-blocks">
            {state.lesson.blocks.map((block, i) => (
              <BlockRenderer key={i} block={block} courseId={courseId} lessonId={lessonId} blockIndex={i} />
            ))}
          </div>

          <StampFooter
            stampedDate={stampedDate}
            justStamped={justStamped}
            onStamp={() => {
              stampLesson(courseId, lessonId);
              setJustStamped(true);
            }}
            onUnstamp={() => {
              unstampLesson(courseId, lessonId);
              setJustStamped(false);
            }}
          />
        </>
      )}

      <nav className="lesson-nav" aria-label="Lesson navigation">
        {prev ? (
          <Link to={`/course/${courseId}/lesson/${prev.id}`} className="lesson-nav-card prev">
            <span className="lesson-nav-dir">
              <IconArrowLeft size={15} /> Previous
            </span>
            <span className="lesson-nav-id">{prev.id}</span>
            <span className="lesson-nav-title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/course/${courseId}/lesson/${next.id}`} className="lesson-nav-card next">
            <span className="lesson-nav-dir">
              Next <IconArrowRight size={15} />
            </span>
            <span className="lesson-nav-id">{next.id}</span>
            <span className="lesson-nav-title">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

function LessonHeader({ courseId, meta, lesson }) {
  return (
    <header className="lesson-header">
      <Link to={`/course/${courseId}/module/${meta.moduleId}`} className="chip chip-accent lesson-crumb">
        Module {meta.moduleId} · {meta.moduleTitle}
      </Link>
      <h1 className="lesson-title">{lesson?.title || meta.title}</h1>
      <p className="lesson-meta label">
        {lesson?.minutes ? `~${lesson.minutes} min` : "Lesson"} · Module {meta.moduleId}
      </p>
    </header>
  );
}

function StampFooter({ stampedDate, justStamped, onStamp, onUnstamp }) {
  if (stampedDate) {
    return (
      <section className="stamp-footer is-stamped">
        <Stamp date={stampedDate} animate={justStamped} />
        <div className="stamp-footer-text">
          <p className="stamp-footer-line">Logged. This page of your manual is stamped.</p>
          <button type="button" className="btn-quiet" onClick={onUnstamp}>
            Un-stamp this lesson
          </button>
        </div>
      </section>
    );
  }
  return (
    <section className="stamp-footer">
      <button type="button" className="btn btn-primary btn-stamp" onClick={onStamp}>
        <IconCheck size={18} strokeWidth={2.2} />
        Stamp this lesson — LOGGED
      </button>
      <p className="stamp-footer-hint">Finished reading and trying it? Log it and move on.</p>
    </section>
  );
}

function LessonSkeleton() {
  return (
    <div className="lesson-skeleton" aria-hidden="true">
      <div className="skel skel-card" />
      <div className="skel skel-line" />
      <div className="skel skel-line short" />
      <div className="skel skel-panel" />
    </div>
  );
}

// The "still at the printer's" empty state for a not-yet-written lesson.
function PrinterState({ courseId, meta }) {
  return (
    <div className="empty-card dashed lesson-empty">
      <span className="eyebrow">Still at the printer's</span>
      <h2 className="empty-title">This page of the manual isn't printed yet</h2>
      <p className="empty-body">
        Lesson {meta.id} — “{meta.title}” — is being written. Check back soon, or keep driving
        with another lesson.
      </p>
      <Link to={`/course/${courseId}/module/${meta.moduleId}`} className="btn btn-secondary">
        Back to Module {meta.moduleId}
      </Link>
    </div>
  );
}

function ErrorState({ courseId, meta, error }) {
  return (
    <div className="empty-card dashed lesson-empty is-error">
      <span className="eyebrow">Printing error</span>
      <h2 className="empty-title">This lesson couldn't be loaded</h2>
      <p className="empty-body">
        Lesson {meta.id} exists but its file didn't load cleanly. The rest of the school is
        unaffected.
      </p>
      {error?.message && <pre className="empty-error-detail">{error.message}</pre>}
      <Link to={`/course/${courseId}/module/${meta.moduleId}`} className="btn btn-secondary">
        Back to Module {meta.moduleId}
      </Link>
    </div>
  );
}
