# Multi-Course Refactor Spec — the portal becomes a library

Goal: the portal hosts multiple courses ("libraries") with symmetric structure, shared
platform, per-course progress and glossaries. Course 1 (`web`) keeps working exactly as
it does — including the user's existing stamped progress. This spec is binding.

## Content layout (symmetric)

```
src/content/library.js                     ← NEW: course registry (data only)
src/content/courses/web/curriculum.js      ← MOVED from src/content/curriculum.js
src/content/courses/web/modules/**         ← MOVED from src/content/modules/**
src/content/courses/web/glossary.js        ← MOVED from src/content/glossary.js
src/content/courses/gamedev/curriculum.js  ← already created (do not modify)
src/content/courses/gamedev/modules/**     ← writers fill later; may be empty now
src/content/courses/gamedev/glossary.js    ← later; absence must not break anything
```

`library.js` default-exports:
```js
[
  { id: "web", title: "Web & AI Foundations",
    tagline: "Read the code your AI writes for the web — and steer it." },
  { id: "gamedev", title: "Unity Game Development",
    tagline: "Read the C#, the scenes, and the netcode behind your AI-built game." },
]
```

`curriculum.js` files keep their current export shape (default object + helper exports),
but helpers move to a shared course-aware module (e.g. `src/lib/courses.js`) exposing:
`getCourse(courseId)`, `allLessons(courseId)`, `findLesson(courseId, lessonId)`,
`adjacentLessons(courseId, lessonId)`, `lessonPath(courseId, lessonId)`. Update the
moved web curriculum.js to re-export or drop its local helpers accordingly — no stale
duplicated logic.

## Routes

- `/` → **Library home** (NEW): the two course cards + combined odometer.
- `/course/:courseId` → course dashboard (today's Dashboard, scoped to the course).
- `/course/:courseId/module/:moduleId` → module page (scoped).
- `/course/:courseId/lesson/:lessonId` → lesson page (scoped).
- `/course/:courseId/glossary` → course glossary.
- `/about` → global, updated to mention two libraries.
- **Legacy redirects** (bookmarks must not break): `/lesson/:id` → `/course/web/lesson/:id`,
  `/module/:m` → `/course/web/module/:m`, `/glossary` → `/course/web/glossary`.
- Unknown course/lesson → the existing friendly not-found treatment.

## Library home design (extends docs/DESIGN.md; same paper world)

Hero: eyebrow "THE LIBRARY", Fraunces headline "Two manuals. One driver's seat." (or
similar in-voice line), one-paragraph promise. Below: one large card per course —
oversized Fraunces numeral ("01", "02"), course title, tagline, "N lessons · M modules",
its own stamp-progress bar and "Continue →" (resumes that course's last lesson or starts
its 0-1). Cards use the established card treatment; gamedev's numeral may tint
`--ok`-green at the same 18% opacity for wayfinding — everything else stays the single
accent. Combined odometer strip under the hero: "N / 94 LOGGED" total plus per-course
mini-counts. Footer keeps export/import progress.

## App shell

- Sidebar: scoped to the ACTIVE course (its module tree, as today) with the course title
  at top and a quiet "⇄ Library" link back to `/`. On the library home, no sidebar.
- Top bar: breadcrumb gains the course ("Logbook / Web / 1-5 …"); odometer chip shows the
  ACTIVE course's count inside a course, the combined count on the library home.

## Progress store v2 (MUST NOT lose the user's real progress)

- New storage key `ai-dev-school:v2`. On first load, if v2 is absent and
  `ai-dev-school:v1` exists, migrate ONCE: prefix every lesson-keyed entry with `web:`
  — stamps `"1-5"` → `"web:1-5"`; quizBest `"1-5:3"` → `"web:1-5:3"`; missionChecks
  likewise; `lastLesson` → `{ courseId: "web", lessonId }` (or `"web:1-5"` — pick one,
  use it consistently). Leave v1 in place (harmless; do not delete).
- Store API becomes course-aware; all read/write sites updated. Export/import handles v2
  (and importing a v1 file migrates it the same way).

## Validator (scripts/validate-content.mjs)

- Course-aware: `--all` iterates every course in library.js (validating each course's
  lessons + glossary; missing gamedev files remain "not written yet" unless `--strict`).
- Single-lesson form: `node scripts/validate-content.mjs gamedev:1-7` (course-prefixed).
  Bare ids (`1-5`) keep working as `web:` for back-compat.
- LANGS: add `"csharp"` and `"yaml"` (CONTENT-SCHEMA.md already updated).
- Keep exit-code semantics and output format.

## Prism / rendering

- Add Prism components `csharp` and `yaml` (they ship inside the existing prismjs
  package — no new dependencies). Ensure the custom theme colors cover both sensibly.
- No other block-renderer changes; gamedev uses the existing block types (no sandbox).

## Web lesson 4-5 (the case study that quotes real files) — keep it honest

The refactor moves `src/content/curriculum.js` and changes routes, which lesson 4-5 of
the web course quotes. After refactoring: re-read
`src/content/courses/web/modules/module-4/lesson-4-5.js`, find every quoted snippet or
prose claim the refactor made stale (old curriculum.js path, route shapes, progress-store
key/shape if quoted), and surgically update those quotes/claims to match the NEW reality
(faithful quotes, re-wrapped ≤72 chars, walkthrough line ranges still valid). Then
`node scripts/validate-content.mjs web:4-5` must pass with zero errors/warnings.

## Constraints & verification

- No new npm dependencies. JS/JSX only. All colors via existing CSS variables.
- Do not modify: `docs/`, `src/content/courses/gamedev/curriculum.js`, gold lessons'
  content (except 4-5's staleness fixes as specified).
- The app must never crash on: unknown course id, gamedev lessons/glossary not yet
  written, legacy URLs, corrupt/absent stored progress (v1 or v2).
- Verify before reporting, fix failures yourself:
  1. `npm run build` — zero errors
  2. `npm run validate` — web course fully green (48 + glossary), gamedev listed as
     not-written-yet, exit 0
  3. `node scripts/validate-content.mjs web:4-5` — zero errors, zero warnings
- Report: file moves/creates, route table, migration behavior, 4-5 edits made, build +
  validate output tails, any spec deviations with reasons.
