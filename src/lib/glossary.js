/*
  Glossary loader, per course. A course's glossary lives at
  src/content/courses/<course>/glossary.js and may not exist yet (gamedev), so
  we discover them through import.meta.glob — an absent file can't break the
  build. Default export expected: array of { term, def, seeLesson? }.
*/
const found = import.meta.glob("../content/courses/*/glossary.js");

// "<course>" -> importer, from paths like ../content/courses/web/glossary.js
const byCourse = {};
for (const path in found) {
  const match = /courses\/([^/]+)\/glossary\.js$/.exec(path);
  if (match) byCourse[match[1]] = found[path];
}

export function hasGlossary(courseId) {
  return Boolean(byCourse[courseId]);
}

export async function loadGlossary(courseId) {
  const importer = byCourse[courseId];
  if (!importer) return { status: "missing" };
  try {
    const mod = await importer();
    const terms = mod?.default;
    if (!Array.isArray(terms)) return { status: "error", error: new Error("Glossary is not an array") };
    return { status: "ok", terms };
  } catch (error) {
    return { status: "error", error };
  }
}
