/*
  Course-aware curriculum access. One place that knows how to reach any
  course's structure by id, so pages, the sidebar, stats, and the validator
  never import a specific course's curriculum.js directly.

  Curriculum files are discovered with import.meta.glob (eager — they're plain
  data, tiny, and every screen needs them synchronously). A missing or malformed
  course simply doesn't resolve; callers get null and show a friendly state.
*/
import library from "../content/library.js";

// id -> curriculum object, e.g. { web: {...}, gamedev: {...} }.
const CURRICULA = {};
const modules = import.meta.glob("../content/courses/*/curriculum.js", { eager: true });
for (const path in modules) {
  const match = /courses\/([^/]+)\/curriculum\.js$/.exec(path);
  const curriculum = modules[path]?.default;
  if (match && curriculum && typeof curriculum === "object") {
    CURRICULA[match[1]] = curriculum;
  }
}

// The registry, in shelf order. Each entry gains a live `curriculum` reference
// (null if the course's curriculum.js is missing) so home/nav can read counts.
export function allCourses() {
  return library.map((c) => ({ ...c, curriculum: CURRICULA[c.id] || null }));
}

// The full curriculum object for a course, or null for an unknown id.
export function getCourse(courseId) {
  return CURRICULA[courseId] || null;
}

// Registry metadata (title/tagline) for a course, or null.
export function getCourseInfo(courseId) {
  return library.find((c) => c.id === courseId) || null;
}

// Every lesson in a course, flattened with its module context. Empty array for
// an unknown course.
export function allLessons(courseId) {
  const course = getCourse(courseId);
  if (!course) return [];
  return course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title }))
  );
}

// One lesson's flattened record within a course, or null.
export function findLesson(courseId, lessonId) {
  return allLessons(courseId).find((l) => l.id === lessonId) || null;
}

// Previous / next lesson within a course, in curriculum order.
export function adjacentLessons(courseId, lessonId) {
  const flat = allLessons(courseId);
  const i = flat.findIndex((l) => l.id === lessonId);
  return {
    prev: i > 0 ? flat[i - 1] : null,
    next: i >= 0 && i < flat.length - 1 ? flat[i + 1] : null,
  };
}

// Where a lesson's content file lives, relative to src/content/courses/<id>/.
// (Lesson ids look like "1-5"; the module is the part before the first dash.)
export function lessonPath(courseId, lessonId) {
  const moduleId = lessonId.split("-")[0];
  return `courses/${courseId}/modules/module-${moduleId}/lesson-${lessonId}.js`;
}
