/*
  Glossary loader. The file src/content/glossary.js may not exist yet, so we
  discover it through import.meta.glob — its absence can't break the build.
  Default export expected: array of { term, def, seeLesson? }.
*/
const found = import.meta.glob("../content/glossary.js");

export function hasGlossary() {
  return Object.keys(found).length > 0;
}

export async function loadGlossary() {
  const paths = Object.keys(found);
  if (paths.length === 0) return { status: "missing" };
  try {
    const mod = await found[paths[0]]();
    const terms = mod?.default;
    if (!Array.isArray(terms)) return { status: "error", error: new Error("Glossary is not an array") };
    return { status: "ok", terms };
  } catch (error) {
    return { status: "error", error };
  }
}
