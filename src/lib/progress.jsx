/*
  Progress store (v2 — course-aware). Single localStorage key, React context,
  write-through on every change. Tolerant of corrupt / absent JSON (falls back
  to empty).

  Shape (v2):
  {
    stamps:        { "web:1-5": "2026-07-05T…" },
    quizBest:      { "web:1-5:3": { correct: 4, total: 5 } },
    missionChecks: { "web:1-5:interrogate-fn": { "explained": true } },
    lastLesson:    { courseId: "web", lessonId: "1-5" }
  }
  Every lesson-scoped key is now courseId + ":" + lessonId (+ ":" + blockIndex
  or checklist id for quiz/mission sub-keys), so two courses never collide.

  Migration: v1 (before multi-course) stored the same maps keyed by bare lesson
  id, and all of it was the "web" course. On first load, if v2 is absent and a
  v1 blob exists, we migrate it once — prefixing every key with "web:" — and
  leave the v1 blob untouched. See migrateV1 below.
*/
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const STORAGE_KEY = "ai-dev-school:v2";
const LEGACY_KEY = "ai-dev-school:v1";
const LEGACY_COURSE = "web"; // everything in v1 was the web course

const EMPTY = { stamps: {}, quizBest: {}, missionChecks: {}, lastLesson: null };

function obj(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}

// Prefix every key of a lesson-keyed map with "<course>:". Used only by the
// one-time v1 migration, where every key is a bare lesson id (or lessonId:sub).
function prefixKeys(map, course) {
  const out = {};
  for (const key of Object.keys(obj(map))) out[`${course}:${key}`] = map[key];
  return out;
}

// Turn a raw v1 blob into v2 shape. Bare lesson ids become "web:"-prefixed;
// lastLesson (a bare id string) becomes { courseId, lessonId }.
function migrateV1(v1) {
  const last =
    typeof v1.lastLesson === "string" && v1.lastLesson
      ? { courseId: LEGACY_COURSE, lessonId: v1.lastLesson }
      : null;
  return {
    stamps: prefixKeys(v1.stamps, LEGACY_COURSE),
    quizBest: prefixKeys(v1.quizBest, LEGACY_COURSE),
    missionChecks: prefixKeys(v1.missionChecks, LEGACY_COURSE),
    lastLesson: normalizeLast(last),
  };
}

// Accept either the v2 object form or a bare-id string (as a v1 file might
// carry) and return the canonical { courseId, lessonId } | null.
function normalizeLast(v) {
  if (v && typeof v === "object" && typeof v.lessonId === "string" && typeof v.courseId === "string") {
    return { courseId: v.courseId, lessonId: v.lessonId };
  }
  if (typeof v === "string" && v) return { courseId: LEGACY_COURSE, lessonId: v };
  return null;
}

// Coerce any parsed object into a clean v2 state (guarantee every field).
function normalizeState(parsed) {
  return {
    stamps: obj(parsed.stamps),
    quizBest: obj(parsed.quizBest),
    missionChecks: obj(parsed.missionChecks),
    lastLesson: normalizeLast(parsed.lastLesson),
  };
}

// Read the store. Prefers v2; if absent, migrates a v1 blob once (writing the
// result to v2, leaving v1 in place). Falls back to empty on any corruption.
function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return normalizeState(parsed);
      return { ...EMPTY };
    }
    // No v2 yet — try a one-time migration from v1.
    const legacyRaw = localStorage.getItem(LEGACY_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      if (legacy && typeof legacy === "object") {
        const migrated = migrateV1(legacy);
        writeStore(migrated); // persist so migration runs exactly once
        return migrated;
      }
    }
    return { ...EMPTY };
  } catch {
    return { ...EMPTY };
  }
}

function writeStore(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full or unavailable — progress simply won't persist */
  }
}

// The composite key a lesson's progress is filed under.
function lessonKey(courseId, lessonId) {
  return `${courseId}:${lessonId}`;
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(readStore);
  const firstRender = useRef(true);

  // Write-through on any change (skip the initial hydrate).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    writeStore(state);
  }, [state]);

  const stampLesson = useCallback((courseId, lessonId) => {
    const key = lessonKey(courseId, lessonId);
    setState((s) => ({
      ...s,
      stamps: { ...s.stamps, [key]: new Date().toISOString() },
    }));
  }, []);

  const unstampLesson = useCallback((courseId, lessonId) => {
    const key = lessonKey(courseId, lessonId);
    setState((s) => {
      const stamps = { ...s.stamps };
      delete stamps[key];
      return { ...s, stamps };
    });
  }, []);

  const setLastLesson = useCallback((courseId, lessonId) => {
    setState((s) => {
      const prev = s.lastLesson;
      if (prev && prev.courseId === courseId && prev.lessonId === lessonId) return s;
      return { ...s, lastLesson: { courseId, lessonId } };
    });
  }, []);

  // Persist a quiz result only when it beats the stored best (by ratio). `key`
  // is already course-scoped: "<course>:<lessonId>:<blockIndex>".
  const recordQuiz = useCallback((key, correct, total) => {
    setState((s) => {
      const prev = s.quizBest[key];
      const better = !prev || correct / total > prev.correct / prev.total;
      if (!better) return s;
      return { ...s, quizBest: { ...s.quizBest, [key]: { correct, total } } };
    });
  }, []);

  // `missionKey` is course-scoped like recordQuiz's key.
  const setMissionCheck = useCallback((missionKey, itemId, checked) => {
    setState((s) => {
      const forMission = { ...(s.missionChecks[missionKey] || {}) };
      if (checked) forMission[itemId] = true;
      else delete forMission[itemId];
      return { ...s, missionChecks: { ...s.missionChecks, [missionKey]: forMission } };
    });
  }, []);

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-dev-school-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  // Replace whole store from an imported file, then reload so all views re-read
  // fresh state. A v1-shaped file (bare-id keys, no course prefix) is migrated
  // the same way a stored v1 blob would be.
  const importJson = useCallback(async (file) => {
    const text = await file.text();
    const parsed = JSON.parse(text); // throws → caller shows an error
    if (!parsed || typeof parsed !== "object") throw new Error("Not a progress file");
    const looksLikeV1 = !isCourseScoped(parsed);
    const next = looksLikeV1 ? migrateV1(parsed) : normalizeState(parsed);
    writeStore(next);
    window.location.reload();
  }, []);

  const resetAll = useCallback(() => {
    writeStore({ ...EMPTY });
    window.location.reload();
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      stampLesson,
      unstampLesson,
      setLastLesson,
      recordQuiz,
      setMissionCheck,
      exportJson,
      importJson,
      resetAll,
      isStamped: (courseId, lessonId) => Boolean(state.stamps[lessonKey(courseId, lessonId)]),
    }),
    [state, stampLesson, unstampLesson, setLastLesson, recordQuiz, setMissionCheck, exportJson, importJson, resetAll]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

// Heuristic for import: v2 stamp keys carry a "<course>:" prefix, so a colon in
// any stamp key means it's already course-scoped. A v1 file's stamp keys are
// bare lesson ids like "1-5" (no colon). Empty stamps → treat as v2 (nothing to
// migrate either way).
function isCourseScoped(parsed) {
  const keys = Object.keys(obj(parsed.stamps));
  if (keys.length === 0) return true;
  return keys.every((k) => k.includes(":"));
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside <ProgressProvider>");
  return ctx;
}
