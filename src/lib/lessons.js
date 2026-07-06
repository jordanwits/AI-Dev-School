/*
  Lesson loader. Maps every lesson module under src/content/modules to its
  lesson id via import.meta.glob (lazy), so the lesson route code-splits and a
  file's absence never breaks the build. Content files may not exist yet —
  callers handle "missing" and "error" states.
*/

// Lazy glob: values are functions returning a dynamic import() Promise.
const modules = import.meta.glob("../content/modules/**/lesson-*.js");

// Build id -> importer map. Filenames are lesson-<id>.js (id may contain "-").
const byId = {};
for (const path in modules) {
  const match = /lesson-([^/]+)\.js$/.exec(path);
  if (match) byId[match[1]] = modules[path];
}

export function hasLesson(id) {
  return Boolean(byId[id]);
}

// Returns { status: "missing" } if no file, else imports and returns
// { status: "ok", lesson } or { status: "error", error }.
export async function loadLesson(id) {
  const importer = byId[id];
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

// Which lesson ids currently have content files present (for progress-aware UI).
export function writtenLessonIds() {
  return Object.keys(byId);
}
