/*
  Progress store. Single localStorage key, React context, write-through on
  every change. Tolerant of corrupt / absent JSON (falls back to empty).

  Shape (v1):
  {
    stamps:        { "1-5": "2026-07-05T…" },
    quizBest:      { "1-5:3": { correct: 4, total: 5 } },
    missionChecks: { "1-5:interrogate-fn": { "explained": true } },
    lastLesson:    "1-5"
  }
  Quiz / mission sub-keys are lessonId + ":" + blockIndex (or checklist id).
*/
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const STORAGE_KEY = "ai-dev-school:v1";

const EMPTY = { stamps: {}, quizBest: {}, missionChecks: {}, lastLesson: null };

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { ...EMPTY };
    // Normalise: guarantee every field exists and is the right kind.
    return {
      stamps: obj(parsed.stamps),
      quizBest: obj(parsed.quizBest),
      missionChecks: obj(parsed.missionChecks),
      lastLesson: typeof parsed.lastLesson === "string" ? parsed.lastLesson : null,
    };
  } catch {
    return { ...EMPTY };
  }
}

function obj(v) {
  return v && typeof v === "object" && !Array.isArray(v) ? v : {};
}

function writeStore(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full or unavailable — progress simply won't persist */
  }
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

  const stampLesson = useCallback((lessonId) => {
    setState((s) => ({
      ...s,
      stamps: { ...s.stamps, [lessonId]: new Date().toISOString() },
    }));
  }, []);

  const unstampLesson = useCallback((lessonId) => {
    setState((s) => {
      const stamps = { ...s.stamps };
      delete stamps[lessonId];
      return { ...s, stamps };
    });
  }, []);

  const setLastLesson = useCallback((lessonId) => {
    setState((s) => (s.lastLesson === lessonId ? s : { ...s, lastLesson: lessonId }));
  }, []);

  // Persist a quiz result only when it beats the stored best (by ratio).
  const recordQuiz = useCallback((key, correct, total) => {
    setState((s) => {
      const prev = s.quizBest[key];
      const better = !prev || correct / total > prev.correct / prev.total;
      if (!better) return s;
      return { ...s, quizBest: { ...s.quizBest, [key]: { correct, total } } };
    });
  }, []);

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

  // Replace whole store from an imported file (validated), then reload so all
  // views re-read fresh state.
  const importJson = useCallback(async (file) => {
    const text = await file.text();
    const parsed = JSON.parse(text); // throws → caller shows an error
    if (!parsed || typeof parsed !== "object") throw new Error("Not a progress file");
    const next = {
      stamps: obj(parsed.stamps),
      quizBest: obj(parsed.quizBest),
      missionChecks: obj(parsed.missionChecks),
      lastLesson: typeof parsed.lastLesson === "string" ? parsed.lastLesson : null,
    };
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
      isStamped: (id) => Boolean(state.stamps[id]),
    }),
    [state, stampLesson, unstampLesson, setLastLesson, recordQuiz, setMissionCheck, exportJson, importJson, resetAll]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used inside <ProgressProvider>");
  return ctx;
}
