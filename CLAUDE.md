# AI Dev School — project guide

A self-contained learning portal that teaches "vibe coders" to read code and drive AI
tools. It's a **library of courses** sharing one platform: `web` (Web & AI Foundations)
and `gamedev` (Unity Game Development). React + Vite SPA, JavaScript only (no TypeScript —
the codebase doubles as teaching material for the web course's lesson 4-5). Fully offline
after `npm install`.

## Commands
- `npm run dev` — dev server (port 5173; `.claude/launch.json` is set up for preview tools)
- `npm run build` — production build; must always pass
- `npm run validate` — validate all lesson content against the schema
- `node scripts/validate-content.mjs 1-5` — validate one lesson by id

## Architecture
The portal is a **library of courses**. Two exist: `web` (Web & AI Foundations, 9
modules / 48 lessons, fully written) and `gamedev` (Unity Game Development, 9 modules /
46 lessons, content still being written). Structure is symmetric across courses.
- `src/content/library.js` — the course registry (data only): id, title, tagline per
  course, in shelf order. The library home and the validator read this.
- `src/content/courses/<courseId>/curriculum.js` — a course's master map of modules /
  lessons. Single source of truth for that course's ids and titles (validator enforces).
  Default-exports `{ id, title, tagline, modules }` — structure only, no helpers.
- `src/content/courses/<courseId>/modules/module-<m>/lesson-<id>.js` — one lesson per
  file: a default-exported data object (NOT JSX). Schema: `docs/CONTENT-SCHEMA.md`.
  Voice: `docs/STYLE-GUIDE.md`. (gamedev's lesson files don't exist yet — they render as
  the "still at the printer's" empty state.)
- `src/content/courses/<courseId>/glossary.js` — array of {term, def, seeLesson?}. A
  course may lack one (gamedev does) without breaking anything.
- `src/lib/courses.js` — the course-aware helpers (`getCourse`, `allLessons`,
  `findLesson`, `adjacentLessons`, `lessonPath`), all taking a `courseId`. Everything
  reaches curricula through here, never by importing a course's curriculum.js directly.
- `src/components/blocks/` — one React component per block type; `BlockRenderer` switches
  on `block.type`. `courseId`/`lessonId`/`blockIndex` are threaded to quiz + mission so
  their storage keys are course-scoped.
- `src/lib/` — markdown-subset renderer (no md dependency); progress store (localStorage
  key `ai-dev-school:v2`, course-scoped keys like `web:1-5`, migrates a v1 blob once);
  lesson + glossary loaders (`import.meta.glob` across `courses/*`); Prism setup.
- Routes: `/` = library home (no shell); `/course/:courseId/...` = the scoped course
  shell (dashboard / module / lesson / glossary); `/about` = global. Legacy `/lesson/:id`,
  `/module/:m`, `/glossary` redirect into the web course.
- Design system: `docs/DESIGN.md`. All colors/sizes are CSS variables in `src/styles/`.
  Concept: "paper teaches, screens run" — prose on warm paper, code on dark panels.

## Rules
- Adding/renaming a lesson = update that course's `curriculum.js` AND create the matching
  file under `courses/<courseId>/modules/`, then run `npm run validate`.
- Validate a single lesson course-prefixed: `node scripts/validate-content.mjs gamedev:1-7`
  (a bare id like `1-5` still resolves to the web course).
- Progress is course-scoped and shared across courses in one v2 store. Never write a bare
  lesson-id key — always `courseId:lessonId` (via the store's course-aware API). The
  v1→v2 migration runs once and must not be broken (real user progress depends on it).
- Never add dependencies beyond: react, react-dom, react-router-dom, prismjs, the four
  @fontsource packages (+ vite, @vitejs/plugin-react as dev). The app must work offline.
- Lesson content edits must keep the validator green — it enforces `docs/CONTENT-SCHEMA.md`
  (line lengths, quiz key rules, walkthrough line bounds, etc.). Content langs include
  `csharp` and `yaml` for the gamedev course.
- Content style is governed by `docs/STYLE-GUIDE.md`; reviews use `docs/REVIEW-RUBRIC.md`.
- The app must never crash on: a missing/invalid lesson file (→ "still at the printer's"),
  an unknown course id, gamedev's not-yet-written glossary, legacy URLs, or corrupt/absent
  stored progress.
