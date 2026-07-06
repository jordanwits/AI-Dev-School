/*
  Progress-derived counts. Pure functions over a course's curriculum + the
  (course-scoped) stamp/quiz maps. Stamp keys are "<course>:<lessonId>"; these
  helpers take a courseId and read only that course's slice of the maps.

  Used by the top bar odometer, the course dashboard stat strip, and the
  library home's combined odometer.
*/
import { allCourses, allLessons, getCourse } from "./courses.js";

function key(courseId, lessonId) {
  return `${courseId}:${lessonId}`;
}

export function totalLessons(courseId) {
  return allLessons(courseId).length;
}

// Lessons logged in one course = stamps whose key starts with "<course>:".
export function loggedCount(courseId, stamps) {
  const prefix = `${courseId}:`;
  return Object.keys(stamps || {}).filter((k) => k.startsWith(prefix)).length;
}

// A module counts as complete when every one of its lessons is stamped.
export function modulesCompleted(courseId, stamps) {
  const course = getCourse(courseId);
  if (!course) return 0;
  return course.modules.filter(
    (m) => m.lessons.length > 0 && m.lessons.every((l) => stamps?.[key(courseId, l.id)])
  ).length;
}

// Quizzes taken in one course = quizBest keys under "<course>:".
export function quizzesTaken(courseId, quizBest) {
  const prefix = `${courseId}:`;
  return Object.keys(quizBest || {}).filter((k) => k.startsWith(prefix)).length;
}

// Stamp fraction for a single module (0–1) and its logged lesson count.
export function moduleProgress(courseId, module, stamps) {
  const done = module.lessons.filter((l) => stamps?.[key(courseId, l.id)]).length;
  return {
    done,
    total: module.lessons.length,
    frac: module.lessons.length ? done / module.lessons.length : 0,
  };
}

// The next unstamped lesson in a course, or null when all are logged. Prefers
// continuing from `lastLessonId` (a bare lesson id within this course) if it
// isn't stamped yet.
export function nextLesson(courseId, stamps, lastLessonId) {
  const flat = allLessons(courseId);
  if (lastLessonId && !stamps?.[key(courseId, lastLessonId)]) {
    const found = flat.find((l) => l.id === lastLessonId);
    if (found) return found;
  }
  return flat.find((l) => !stamps?.[key(courseId, l.id)]) || null;
}

// ---- Library-wide (all courses) ----

// Total lessons across every course in the library.
export function totalLessonsAllCourses() {
  return allCourses().reduce((sum, c) => sum + (c.curriculum ? allLessons(c.id).length : 0), 0);
}

// Every stamp counts once toward the combined odometer.
export function loggedCountAllCourses(stamps) {
  return Object.keys(stamps || {}).length;
}
