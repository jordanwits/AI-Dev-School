/*
  Lesson loader. Maps every lesson module under src/content/courses/<course>/
  modules to a "<course>/<lessonId>" key via import.meta.glob (lazy), so the
  lesson route code-splits and a file's absence never breaks the build. Content
  files may not exist yet (gamedev) — callers handle "missing" and "error".
*/

// Lazy glob across all courses: values are functions returning import() Promises.
const modules = import.meta.glob("../content/courses/*/modules/**/lesson-*.js");

// Build "<course>/<id>" -> importer map. Paths look like
// ../content/courses/web/modules/module-1/lesson-1-5.js
const byKey = {};
for (const path in modules) {
  const match = /courses\/([^/]+)\/modules\/.*\/lesson-([^/]+)\.js$/.exec(path);
  if (match) byKey[`${match[1]}/${match[2]}`] = modules[path];
}

function keyFor(courseId, lessonId) {
  return `${courseId}/${lessonId}`;
}

export function hasLesson(courseId, lessonId) {
  return Boolean(byKey[keyFor(courseId, lessonId)]);
}

// Returns { status: "missing" } if no file, else imports and returns
// { status: "ok", lesson } or { status: "error", error }.
export async function loadLesson(courseId, lessonId) {
  const importer = byKey[keyFor(courseId, lessonId)];
  if (!importer) return { status: "missing" };
  try {
    const mod = await importer();
    const lesson = mod?.default;
    if (!lesson || typeof lesson !== "object") {
      return { status: "error", error: new Error("Lesson module has no valid default export") };
    }
    return { status: "ok", lesson };
  } catch (error) {
    return { status: "error", error };
  }
}

// Which lesson ids in a course currently have content files present.
export function writtenLessonIds(courseId) {
  const prefix = `${courseId}/`;
  return Object.keys(byKey)
    .filter((k) => k.startsWith(prefix))
    .map((k) => k.slice(prefix.length));
}
