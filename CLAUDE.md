# AI Dev School — project guide

A self-contained learning portal that teaches "vibe coders" to read code and drive AI
tools. React + Vite SPA, JavaScript only (no TypeScript — the codebase doubles as
teaching material for lesson 4-5). Fully offline after `npm install`.

## Commands
- `npm run dev` — dev server (port 5173; `.claude/launch.json` is set up for preview tools)
- `npm run build` — production build; must always pass
- `npm run validate` — validate all lesson content against the schema
- `node scripts/validate-content.mjs 1-5` — validate one lesson by id

## Architecture
- `src/content/curriculum.js` — master map of 9 modules / 48 lessons. Single source of
  truth for ids and titles. Lesson files must match it exactly (validator enforces).
- `src/content/modules/module-<m>/lesson-<id>.js` — one lesson per file: a default-exported
  data object (NOT JSX). Schema: `docs/CONTENT-SCHEMA.md`. Voice: `docs/STYLE-GUIDE.md`.
- `src/content/glossary.js` — array of {term, def, seeLesson?}.
- `src/components/blocks/` — one React component per block type; `BlockRenderer` switches
  on `block.type`.
- `src/lib/` — markdown-subset renderer (no md dependency), progress store (localStorage
  key `ai-dev-school:v1`), lesson loader (`import.meta.glob`), Prism setup.
- Design system: `docs/DESIGN.md`. All colors/sizes are CSS variables in `src/styles/`.
  Concept: "paper teaches, screens run" — prose on warm paper, code on dark panels.

## Rules
- Adding/renaming a lesson = update `curriculum.js` AND create the matching file, then
  run `npm run validate`.
- Never add dependencies beyond: react, react-dom, react-router-dom, prismjs, the four
  @fontsource packages (+ vite, @vitejs/plugin-react as dev). The app must work offline.
- Lesson content edits must keep the validator green — it enforces `docs/CONTENT-SCHEMA.md`
  (line lengths, quiz key rules, walkthrough line bounds, etc.).
- Content style is governed by `docs/STYLE-GUIDE.md`; reviews use `docs/REVIEW-RUBRIC.md`.
- The app must never crash on a missing/invalid lesson file — the "still at the printer's"
  empty state handles it.
