/*
  Progress-derived counts. Pure functions over the curriculum + stamp/quiz
  maps — used by the top bar odometer and the dashboard stat strip.
*/
import curriculum, { allLessons } from "../content/curriculum.js";

export function totalLessons() {
  return allLessons().length;
}

export function loggedCount(stamps) {
  return Object.keys(stamps || {}).length;
}

// A module counts as complete when every one of its lessons is stamped.
export function modulesCompleted(stamps) {
  return curriculum.modules.filter(
    (m) => m.lessons.length > 0 && m.lessons.every((l) => stamps?.[l.id])
  ).length;
}

export function quizzesTaken(quizBest) {
  return Object.keys(quizBest || {}).length;
}

// Stamp fraction for a single module (0–1) and its logged lesson count.
export function moduleProgress(module, stamps) {
  const done = module.lessons.filter((l) => stamps?.[l.id]).length;
  return { done, total: module.lessons.length, frac: module.lessons.length ? done / module.lessons.length : 0 };
}

// The next unstamped lesson in curriculum order, or null when all are logged.
export function nextLesson(stamps, lastLesson) {
  const flat = allLessons();
  // Prefer continuing from lastLesson if it isn't stamped yet.
  if (lastLesson && !stamps?.[lastLesson]) {
    const found = flat.find((l) => l.id === lastLesson);
    if (found) return found;
  }
  return flat.find((l) => !stamps?.[l.id]) || null;
}
