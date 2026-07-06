// Content validator — mechanically enforces docs/CONTENT-SCHEMA.md.
// Course-aware: content lives under src/content/courses/<course>/.
// Usage:
//   node scripts/validate-content.mjs 1-5          one web lesson (bare id → web)
//   node scripts/validate-content.mjs gamedev:1-7  one lesson, course-prefixed
//   node scripts/validate-content.mjs --all        every course's lessons + glossary
//   node scripts/validate-content.mjs --all --strict   missing files are errors too
// Exit code 0 = no errors (warnings allowed), 1 = errors found.

import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = resolve(ROOT, "src", "content");
const DEFAULT_COURSE = "web"; // bare lesson ids resolve here (back-compat)

const LANGS = ["js", "jsx", "html", "css", "json", "sql", "bash", "diff", "text", "csharp", "yaml"];
const CALLOUT_VARIANTS = ["tip", "warning", "why", "term"];

let totalErrors = 0;
let totalWarnings = 0;

function isStr(v) { return typeof v === "string" && v.trim().length > 0; }
function isInt(v) { return Number.isInteger(v); }

class Report {
  constructor(label) { this.label = label; this.errors = []; this.warnings = []; this.info = []; }
  err(msg) { this.errors.push(msg); }
  warn(msg) { this.warnings.push(msg); }
  note(msg) { this.info.push(msg); }
  print() {
    const status = this.errors.length ? "FAIL" : this.warnings.length ? "WARN" : "OK";
    console.log(`[${status}] ${this.label}`);
    for (const e of this.errors) console.log(`   ERROR: ${e}`);
    for (const w of this.warnings) console.log(`   warn:  ${w}`);
    for (const n of this.info) console.log(`   info:  ${n}`);
    totalErrors += this.errors.length;
    totalWarnings += this.warnings.length;
  }
}

function checkCodeString(code, where, r) {
  if (!isStr(code)) { r.err(`${where}: code is missing or empty`); return 0; }
  const lines = code.split("\n");
  lines.forEach((line, i) => {
    if (line.length > 80) r.err(`${where}: line ${i + 1} is ${line.length} chars (max 80)`);
    else if (line.length > 72) r.warn(`${where}: line ${i + 1} is ${line.length} chars (aim for <=72)`);
  });
  return lines.length;
}

function checkMd(field, value, where, r, { allowFences = false } = {}) {
  if (!isStr(value)) { r.err(`${where}: ${field} is missing or empty`); return; }
  if (!allowFences && value.includes("```"))
    r.err(`${where}: ${field} contains a code fence — use a code block instead`);
  if (/<\/?(div|span|img|table|script|style|br|p)\b/i.test(value))
    r.err(`${where}: ${field} contains raw HTML — not supported`);
}

function checkChoices(choices, where, r, { multi = false, min = 3, max = 5 } = {}) {
  if (!Array.isArray(choices) || choices.length < min || choices.length > max) {
    r.err(`${where}: needs ${min}-${max} choices (got ${Array.isArray(choices) ? choices.length : "none"})`);
    return;
  }
  let correctCount = 0;
  choices.forEach((c, i) => {
    const cw = `${where} choice ${i + 1}`;
    checkMd("text", c.text, cw, r);
    if (typeof c.correct !== "boolean") r.err(`${cw}: 'correct' must be true or false`);
    if (c.correct === true) correctCount++;
    checkMd("feedback", c.feedback, cw, r);
  });
  if (multi && correctCount < 2) r.err(`${where}: multi:true requires 2+ correct choices (got ${correctCount})`);
  if (!multi && correctCount !== 1) r.err(`${where}: exactly one choice must be correct (got ${correctCount})`);
}

const blockCheckers = {
  text(b, w, r) { checkMd("body", b.body, w, r); },

  callout(b, w, r) {
    if (!CALLOUT_VARIANTS.includes(b.variant)) r.err(`${w}: variant must be one of ${CALLOUT_VARIANTS.join("/")}`);
    checkMd("body", b.body, w, r);
  },

  code(b, w, r) {
    if (!LANGS.includes(b.lang)) r.err(`${w}: lang '${b.lang}' not in ${LANGS.join("/")}`);
    const n = checkCodeString(b.code, w, r);
    if (b.annotations) {
      if (!Array.isArray(b.annotations)) { r.err(`${w}: annotations must be an array`); return; }
      b.annotations.forEach((a, i) => {
        if (!isInt(a.line) || a.line < 1 || a.line > n)
          r.err(`${w}: annotation ${i + 1} line ${a.line} outside code bounds (1-${n})`);
        checkMd("text", a.text, `${w} annotation ${i + 1}`, r);
      });
    }
  },

  walkthrough(b, w, r) {
    if (!LANGS.includes(b.lang)) r.err(`${w}: lang '${b.lang}' not in ${LANGS.join("/")}`);
    const n = checkCodeString(b.code, w, r);
    if (b.intro !== undefined) checkMd("intro", b.intro, w, r);
    if (!Array.isArray(b.steps) || b.steps.length < 3 || b.steps.length > 10) {
      r.err(`${w}: needs 3-10 steps (got ${Array.isArray(b.steps) ? b.steps.length : "none"})`);
      return;
    }
    b.steps.forEach((s, i) => {
      const sw = `${w} step ${i + 1}`;
      if (!Array.isArray(s.lines) || s.lines.length !== 2 || !isInt(s.lines[0]) || !isInt(s.lines[1]))
        r.err(`${sw}: lines must be [start, end]`);
      else {
        const [a, z] = s.lines;
        if (a < 1 || z > n || a > z) r.err(`${sw}: lines [${a}, ${z}] invalid for ${n}-line code`);
      }
      checkMd("text", s.text, sw, r);
    });
  },

  quiz(b, w, r) {
    if (!Array.isArray(b.questions) || b.questions.length < 3 || b.questions.length > 8) {
      r.err(`${w}: needs 3-8 questions (got ${Array.isArray(b.questions) ? b.questions.length : "none"})`);
      return;
    }
    b.questions.forEach((q, i) => {
      const qw = `${w} question ${i + 1}`;
      checkMd("prompt", q.prompt, qw, r);
      if (q.code !== undefined) {
        checkCodeString(q.code, qw, r);
        if (!LANGS.includes(q.lang)) r.err(`${qw}: question code needs a valid lang`);
      }
      if (typeof q.multi !== "boolean") r.err(`${qw}: 'multi' must be true or false`);
      checkChoices(q.choices, qw, r, { multi: q.multi === true });
      checkMd("explanation", q.explanation, qw, r);
    });
  },

  "predict-output"(b, w, r) {
    if (!LANGS.includes(b.lang)) r.err(`${w}: lang '${b.lang}' not in ${LANGS.join("/")}`);
    checkCodeString(b.code, w, r);
    checkMd("prompt", b.prompt, w, r);
    checkChoices(b.choices, w, r, { multi: false, min: 3, max: 4 });
    checkMd("explanation", b.explanation, w, r);
  },

  "spot-the-bug"(b, w, r) {
    if (!LANGS.includes(b.lang)) r.err(`${w}: lang '${b.lang}' not in ${LANGS.join("/")}`);
    const n = checkCodeString(b.code, w, r);
    checkMd("prompt", b.prompt, w, r);
    if (!Array.isArray(b.buggyLines) || b.buggyLines.length < 1 || b.buggyLines.length > 3)
      r.err(`${w}: buggyLines must list 1-3 line numbers`);
    else b.buggyLines.forEach((ln) => {
      if (!isInt(ln) || ln < 1 || ln > n) r.err(`${w}: buggy line ${ln} outside code bounds (1-${n})`);
    });
    if (b.hint !== undefined) checkMd("hint", b.hint, w, r);
    checkMd("explanation", b.explanation, w, r);
    if (b.fixedCode !== undefined) checkCodeString(b.fixedCode, `${w} fixedCode`, r);
  },

  sandbox(b, w, r) {
    if (b.mode !== "js" && b.mode !== "web") { r.err(`${w}: mode must be 'js' or 'web'`); return; }
    checkMd("instructions", b.instructions, w, r);
    if (b.mode === "js") checkCodeString(b.code, w, r);
    else {
      checkCodeString(b.html, `${w} html`, r);
      if (b.css !== undefined) checkCodeString(b.css, `${w} css`, r);
      if (b.js !== undefined) checkCodeString(b.js, `${w} js`, r);
    }
  },

  compare(b, w, r) {
    for (const side of ["left", "right"]) {
      const p = b[side];
      if (!p || typeof p !== "object") { r.err(`${w}: '${side}' panel missing`); continue; }
      if (!isStr(p.label)) r.err(`${w} ${side}: label required`);
      const hasCode = p.code !== undefined;
      const hasBody = p.body !== undefined;
      if (hasCode === hasBody) r.err(`${w} ${side}: exactly one of code/body required`);
      if (hasCode) {
        checkCodeString(p.code, `${w} ${side}`, r);
        if (!LANGS.includes(p.lang)) r.err(`${w} ${side}: code needs a valid lang`);
      }
      if (hasBody) checkMd("body", p.body, `${w} ${side}`, r);
    }
    if (b.caption !== undefined) checkMd("caption", b.caption, w, r);
  },

  table(b, w, r) {
    if (!Array.isArray(b.headers) || b.headers.length < 2) r.err(`${w}: headers must list 2+ columns`);
    if (!Array.isArray(b.rows) || b.rows.length < 1) { r.err(`${w}: rows required`); return; }
    b.rows.forEach((row, i) => {
      if (!Array.isArray(row) || row.length !== b.headers.length)
        r.err(`${w}: row ${i + 1} has ${row?.length ?? 0} cells, expected ${b.headers?.length}`);
    });
    if (b.caption !== undefined) checkMd("caption", b.caption, w, r);
  },

  mission(b, w, r) {
    if (!isStr(b.title)) r.err(`${w}: title required`);
    if (!isInt(b.estMinutes) || b.estMinutes < 5 || b.estMinutes > 120)
      r.err(`${w}: estMinutes must be an integer 5-120`);
    checkMd("scenario", b.scenario, w, r);
    if (!Array.isArray(b.steps) || b.steps.length < 3 || b.steps.length > 8)
      r.err(`${w}: needs 3-8 steps`);
    else b.steps.forEach((s, i) => checkMd(`step ${i + 1}`, s, w, r, { allowFences: true }));
    if (!Array.isArray(b.checklist) || b.checklist.length < 3 || b.checklist.length > 6)
      r.err(`${w}: checklist needs 3-6 items`);
    else {
      const ids = new Set();
      b.checklist.forEach((c, i) => {
        if (!isStr(c.id) || !/^[a-z0-9-]+$/.test(c.id)) r.err(`${w}: checklist item ${i + 1} needs a kebab-case id`);
        else if (ids.has(c.id)) r.err(`${w}: duplicate checklist id '${c.id}'`);
        else ids.add(c.id);
        if (!isStr(c.text)) r.err(`${w}: checklist item ${i + 1} needs text`);
      });
    }
    checkMd("reflection", b.reflection, w, r);
  },
};

function countProseWords(lesson) {
  let words = 0;
  for (const b of lesson.blocks || []) {
    const bits = [];
    if (b.type === "text" || b.type === "callout") bits.push(b.body);
    if (b.type === "walkthrough") { bits.push(b.intro); (b.steps || []).forEach((s) => bits.push(s.text)); }
    for (const t of bits) if (isStr(t)) words += t.split(/\s+/).length;
  }
  return words;
}

async function validateLesson(entry, { strict }) {
  const r = new Report(`${entry.courseId}:${entry.id} — ${entry.title}`);
  const rel = `courses/${entry.courseId}/modules/module-${entry.moduleId}/lesson-${entry.id}.js`;
  const abs = resolve(CONTENT_DIR, rel);

  if (!existsSync(abs)) {
    if (strict) r.err(`file missing: src/content/${rel}`);
    else r.note(`not written yet (src/content/${rel})`);
    r.print();
    return;
  }

  let lesson;
  try {
    const mod = await import(pathToFileURL(abs).href);
    lesson = mod.default;
  } catch (e) {
    r.err(`file failed to import: ${e.message}`);
    r.print();
    return;
  }

  if (!lesson || typeof lesson !== "object") { r.err("default export is not an object"); r.print(); return; }
  if (lesson.id !== entry.id) r.err(`id '${lesson.id}' does not match expected '${entry.id}'`);
  if (lesson.title !== entry.title) r.err(`title '${lesson.title}' does not match curriculum title '${entry.title}'`);
  if (!isInt(lesson.minutes) || lesson.minutes < 5 || lesson.minutes > 45)
    r.err(`minutes must be an integer 5-45 (got ${lesson.minutes})`);
  if (!Array.isArray(lesson.objectives) || lesson.objectives.length < 2 || lesson.objectives.length > 4)
    r.err("objectives must list 2-4 strings");
  else lesson.objectives.forEach((o, i) => { if (!isStr(o)) r.err(`objective ${i + 1} is empty`); });

  if (!Array.isArray(lesson.blocks) || lesson.blocks.length === 0) {
    r.err("blocks must be a non-empty array");
    r.print();
    return;
  }

  let quizCount = 0;
  lesson.blocks.forEach((b, i) => {
    const w = `block ${i + 1} (${b?.type ?? "?"})`;
    if (!b || typeof b !== "object" || !isStr(b.type)) { r.err(`block ${i + 1}: missing type`); return; }
    const checker = blockCheckers[b.type];
    if (!checker) { r.err(`${w}: unknown block type`); return; }
    if (b.type === "quiz") quizCount++;
    checker(b, w, r);
  });
  if (quizCount === 0) r.err("lesson has no quiz block (at least one required)");

  const words = countProseWords(lesson);
  if (words < 500) r.warn(`prose is thin: ~${words} words (target 700-1600)`);
  else if (words > 2000) r.warn(`prose is heavy: ~${words} words (target 700-1600)`);
  else r.note(`~${words} prose words, ${lesson.blocks.length} blocks, ${quizCount} quiz(es)`);

  r.print();
}

async function validateGlossary(courseId, { strict }) {
  const abs = resolve(CONTENT_DIR, "courses", courseId, "glossary.js");
  const r = new Report(`${courseId}:glossary`);
  if (!existsSync(abs)) {
    if (strict) r.err(`glossary missing: src/content/courses/${courseId}/glossary.js`);
    else r.note("not written yet");
    r.print();
    return;
  }
  try {
    const mod = await import(pathToFileURL(abs).href);
    const items = mod.default;
    if (!Array.isArray(items) || items.length < 10) r.err("glossary must default-export an array of 10+ items");
    else {
      const seen = new Set();
      items.forEach((it, i) => {
        if (!isStr(it.term)) r.err(`item ${i + 1}: term required`);
        else if (seen.has(it.term.toLowerCase())) r.err(`duplicate term '${it.term}'`);
        else seen.add(it.term.toLowerCase());
        if (!isStr(it.def)) r.err(`item ${i + 1} ('${it.term}'): def required`);
      });
      r.note(`${items.length} terms`);
    }
  } catch (e) {
    r.err(`glossary failed to import: ${e.message}`);
  }
  r.print();
}

// Load the course registry, then each course's curriculum, and flatten every
// lesson with its courseId. A course whose curriculum.js is absent is skipped
// (it simply contributes no lessons).
async function loadCourseLessons() {
  const libUrl = pathToFileURL(resolve(CONTENT_DIR, "library.js")).href;
  const library = (await import(libUrl)).default;
  const flat = [];
  const courseIds = [];
  for (const course of library) {
    courseIds.push(course.id);
    const curPath = resolve(CONTENT_DIR, "courses", course.id, "curriculum.js");
    if (!existsSync(curPath)) continue;
    const curriculum = (await import(pathToFileURL(curPath).href)).default;
    for (const m of curriculum.modules || []) {
      for (const l of m.lessons || []) {
        flat.push({ ...l, courseId: course.id, moduleId: m.id });
      }
    }
  }
  return { flat, courseIds };
}

// Parse a target token into { courseId, id }. "gamedev:1-7" → explicit course;
// a bare "1-5" defaults to the web course for back-compat.
function parseTarget(token) {
  const i = token.indexOf(":");
  if (i === -1) return { courseId: DEFAULT_COURSE, id: token };
  return { courseId: token.slice(0, i), id: token.slice(i + 1) };
}

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const targets = args.filter((a) => !a.startsWith("--"));

const { flat: lessons, courseIds } = await loadCourseLessons();

if (targets.length === 0 && !args.includes("--all")) {
  console.log("Usage: node scripts/validate-content.mjs <[course:]lesson-id> [...] | --all [--strict]");
  process.exit(2);
}

let toCheck;
if (args.includes("--all")) {
  toCheck = lessons;
} else {
  toCheck = targets
    .map((t) => {
      const { courseId, id } = parseTarget(t);
      const found = lessons.find((l) => l.courseId === courseId && l.id === id);
      if (!found) {
        console.log(`[FAIL] unknown lesson '${courseId}:${id}' (not in that course's curriculum.js)`);
        totalErrors++;
      }
      return found;
    })
    .filter(Boolean);
}

for (const entry of toCheck) await validateLesson(entry, { strict });
if (args.includes("--all")) {
  for (const courseId of courseIds) await validateGlossary(courseId, { strict });
}

console.log(`\n${toCheck.length} lesson(s) checked — ${totalErrors} error(s), ${totalWarnings} warning(s)`);
process.exit(totalErrors > 0 ? 1 : 0);
