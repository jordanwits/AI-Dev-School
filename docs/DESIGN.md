# Design Spec — AI Dev School portal

The build must follow this spec exactly. Where something is unspecified, extrapolate from
the concept — never fall back to generic defaults (no Inter, no purple gradients, no
white-card-on-gray dashboards).

## Concept: "Paper teaches. Screens run."

The portal is a **driver's manual + logbook**. Prose lives on warm paper; every piece of
code lives on a small dark "screen" embedded in the page. The paper world is editorial,
calm, typographic. The screen world is precise, glowing, technical. The tension between
the two IS the brand — it mirrors the school's promise: human understanding wrapped
around machine output.

Progress is a **logbook**: completing a lesson stamps it. The dashboard is the logbook
cover: an odometer of lessons completed, module cards with stamp grids. The learner is
becoming a *driver*; every visual metaphor drives that home (odometer, stamps, "field
order" mission cards).

No dark mode in v1 — the paper concept is the identity. Code panels are already dark.

## Design tokens (CSS custom properties on :root)

Palette — paper world:
- `--paper: #F4EFE4;` page background (warm cream)
- `--paper-raised: #FBF8F0;` cards
- `--paper-sunken: #EAE3D3;` wells, sidebar
- `--ink: #211D16;` primary text
- `--ink-soft: #5C5546;` secondary text
- `--ink-faint: #8A8272;` metadata, hairlines at 30%
- `--rule: #D8CFBB;` hairline borders
- `--accent: #D9480F;` international orange — links, active states, primary buttons, stamps
- `--accent-deep: #A63305;` hover/pressed
- `--ok: #2B7A4B;` success, correct answers, completed
- `--warn: #B45309;` warnings, hints
- `--danger: #B42318;` errors, buggy lines

Palette — screen world (code panels):
- `--screen: #17140E;` panel background (warm near-black)
- `--screen-edge: #2A2519;` panel border
- `--screen-text: #E8E2D0;` default code text
- Syntax (custom Prism theme, warm): keywords `#F2A65A`, strings `#A3C9A8`, numbers `#E8C468`,
  functions `#8FB8DE`, comments `#7A7260` italic, punctuation `#A8A08C`, tags `#E48A6B`,
  attributes `#D9C69A`. Current-line highlight: `rgba(217,72,15,0.16)` with a 3px `--accent`
  left bar. Dimmed lines (walkthrough): opacity 0.35.

Typography (all self-hosted via @fontsource-variable packages — never Google Fonts CDN):
- Display: **Fraunces** (`@fontsource-variable/fraunces`) — h1/h2, module numerals, stat
  numbers. Use high optical size, weight 550–650. Tight letter-spacing (-0.01em).
- Body prose: **Source Serif 4** (`@fontsource-variable/source-serif-4`) — lesson text,
  1.0625rem/1.7, max-width 68ch.
- UI: **Archivo** (`@fontsource-variable/archivo`) — nav, buttons, labels, quiz choices,
  tables, captions. Labels often uppercase, 0.72rem, letter-spacing 0.08em, weight 600.
- Code: **JetBrains Mono** (`@fontsource-variable/jetbrains-mono`) — 0.85rem/1.65 in panels.

Texture & depth:
- Subtle paper grain on the page background: inline SVG feTurbulence noise as a data-URI
  overlay at ~3% opacity via a fixed ::before. Barely visible; adds warmth, never dirt.
- Shadows are ink-tinted and small: `0 1px 2px rgba(33,29,22,.08), 0 4px 16px rgba(33,29,22,.06)`.
  Code panels get a slightly deeper shadow — they "sit" on the paper.
- Radii: paper cards 10px; code panels 8px; buttons 8px; chips/stamps full.
- Hairline rules (`1px solid var(--rule)`) structure the page; dotted rules for playful
  separations (mission cards use 2px dashed `--ink-faint`, coupon style).

Motion (CSS-first; respect `prefers-reduced-motion` by disabling all of these):
- Page load: content children stagger in (opacity + 6px rise, 40ms increments, ≤8 items).
- Walkthrough step change: highlight band and dimming animate 180ms ease-out.
- Quiz answer: correct = small scale pulse on the choice + `--ok` flood; wrong = 4px
  horizontal shake 240ms.
- Lesson complete: an ink stamp effect — a circular "LOGGED ✓ <date>" badge rotates in
  (-8deg) with a squash-settle, like a rubber stamp hitting paper. This is THE signature
  moment; make it satisfying (200–300ms, overshoot ease).
- Odometer digits roll vertically when the count changes.

## Layout

App shell:
- Left sidebar 280px (collapsible; overlay drawer <1000px): wordmark "AI DEV SCHOOL"
  stacked in Archivo caps + module tree (module number in Fraunces, lessons with stamp
  dots: empty circle → orange-filled ✓ when complete). Current lesson highlighted with a
  left accent bar. Sidebar background `--paper-sunken`, hairline right border.
- Top bar: breadcrumb (module / lesson), right side: odometer chip ("12 / 48 LOGGED") +
  glossary link. Sticky, paper background with bottom hairline; backdrop-blur not needed.
- Main column: max-width 760px prose measure, centered in remaining space; code panels
  and compare/table blocks break out to 880px (wider than prose — editorial breakout).

Dashboard `/`:
- Hero: eyebrow label "DRIVER'S MANUAL & LOGBOOK", huge Fraunces headline (the school
  tagline, two lines), one-paragraph promise, primary button "Continue: <next lesson>"
  (or "Start lesson 0-1" fresh) + secondary "How this works" → /about.
- A stat strip: odometer (lessons logged), quizzes taken, modules completed — three big
  Fraunces numbers with Archivo labels, separated by hairlines.
- Module grid: 9 cards. Each card: oversized Fraunces module numeral (0–8) as a graphic
  element (~72px, `--accent` at 18% opacity, overlapping the title block), module title,
  tagline, "N lessons · ~Xh", a row of stamp dots (one per lesson, filled when logged),
  and a thin progress bar. Cards are `--paper-raised`, hairline border, hover: translateY(-2px)
  + shadow deepen + numeral opacity rises. Module 0 card slightly wider (grid-column span 2
  where space allows) — asymmetry, editorial rhythm.
- Footer row: export/import progress (two quiet buttons, JSON download / file picker),
  small print.

Module page `/module/:id`:
- Big Fraunces numeral + title + tagline header, then lesson rows: number chip, title,
  minutes, stamp state (empty / stamped with date). Row hover: paper-raised. Completed
  rows get the stamp mark in the right gutter.

Lesson page `/lesson/:id`:
- Header: module breadcrumb chip, h1 title (Fraunces), meta line (~minutes · module).
- "What you'll be able to do" objectives card: paper-raised, `--accent` top border 3px,
  checklist-style bullets (arrow glyphs, not bullets).
- Blocks render in order (see components). Prose is Source Serif; h2 inside text blocks
  get a small orange section marker (short 20px rule above).
- Footer: big stamp button "Stamp this lesson — LOGGED" (already-stamped state shows the
  stamp badge + unstamp link), then prev/next lesson cards (title + module, arrows).
- If the lesson file is missing (content still being written): a tasteful empty state —
  dashed-border card, "This page of the manual is still at the printer's", back link.
  The app must NEVER crash on a missing/failing lesson module.

Glossary `/glossary`: search field (filters as you type), terms grouped under big
Fraunces letter headers, each term: Archivo bold term + serif definition + optional
"lesson N-N" chip. Two-column on wide screens.

About `/about`: short static page — what this school is, how lessons work, the block
types explained in one line each, how progress/stamps work, how to reset/export.

404/unknown lesson → friendly redirect card to dashboard.

## Component behaviors (the platform's soul — get these right)

**CodeBlock**: dark screen panel. Top bar: traffic-dot trio (decorative, tiny, `--screen-edge`),
filename chip (JetBrains Mono 0.7rem) when `title` given, language tag right-aligned,
copy button (copies raw code, shows "copied" 1.2s). Line numbers in a gutter (`--ink-faint`
equivalent for screen: #6B6350). Syntax via Prism core (custom theme above; import
languages: markup, css, clike, javascript, jsx, json, sql, bash, diff). Annotated lines:
numbered orange dot markers in the gutter; annotations listed below the panel as
"① text" rows in Archivo 0.85rem. Horizontal scroll allowed, never wrap.

**Walkthrough**: CodeBlock variant + a step rail. Non-active-step lines dim to 0.35
opacity; active range gets highlight band + left bar and auto-scrolls into view within
the panel. Below the panel: step card (paper, not screen — the human voice annotating
the machine) with step title, step text (serif), and controls: ← Back / step dots /
Next →. Keyboard ← → work when the walkthrough has focus. Final step's Next becomes
"Done — continue reading" which collapses the rail into a "revisit steps" link.

**Quiz**: paper card titled with a small "CHECKPOINT" Archivo label. Questions stacked,
numbered Q1…Qn. Single-answer: click a choice → locks in, shows per-choice feedback under
the chosen one, colors it `--ok`/`--danger`, reveals the correct choice subtly if wrong,
then shows the explanation card (left orange bar) and increments the running score chip.
Multi-answer: checkboxes + "Check answer" button. After all answered: score line
("4 / 5 — worth a re-read?" phrasing varies by score band: 100% / ≥70% / <70%), "Try again"
resets order-stable. Best score persists to the store (see below) and shows as a chip on
future visits. All feedback via aria-live="polite".

**PredictOutput**: framed as a ritual: label "PREDICT — don't run it yet". Code panel,
prompt, choices (quiz-single behavior), then explanation. After answering, if lang is js,
show a "prove it" hint suggesting they paste it into the nearest sandbox or their own
console (no auto-run here — prediction is the point).

**SpotTheBug**: label "REVIEW — something's wrong in here". Lines are clickable (hover:
faint orange wash + magnifier cursor). Click wrong line: line shakes, quiet note appears
("Not this one — this line does X" is NOT available, so use generic: "That line's clean.").
Click a buggy line: it floods `--danger` at 15%, bug marker appears in gutter, explanation
card reveals, and if fixedCode exists, a "Show the fix" toggle swaps the panel (diff-ish:
fixed lines get `--ok` wash). Hint button (quiet, right-aligned) reveals `hint`. Attempts
count shown ("found in 2 guesses").

**Sandbox js**: split panel — editor above (or left ≥900px), console below/right. Editor:
plain <textarea> styled as the screen world (JetBrains Mono, line numbers via overlay
gutter, Tab inserts two spaces, no external editor dependency). Buttons: RUN (accent),
Reset. Execution: build an iframe srcdoc with <script> wrapping user code; sandbox
attribute "allow-scripts"; console.log/warn/error proxied via postMessage with
JSON-ish serialization (objects via safe stringify, depth 3); uncaught errors reported
with line numbers where possible; kill/replace the iframe on each run; 2s watchdog then
"⏱ stopped — likely an infinite loop" message. Console renders entries with level dots.

**Sandbox web**: tabs HTML / CSS / JS above a textarea (one per tab, state preserved),
live preview iframe right/below, auto-run debounced 700ms + explicit RUN, Reset restores
lesson-provided source. Same sandboxing rules (srcdoc, allow-scripts only).

**Compare**: two panels with chip labels; ≥800px side-by-side (equal columns), below:
stacked. Panels are code (screen) or md (paper card) per content. Caption centered,
Archivo small, below.

**Mission**: the coupon: 2px dashed border, slight -0.4deg rotation on the card (a piece
of paper clipped in), header "FIELD ORDER" Archivo caps + title + "~N min" chip.
Scenario paragraph (serif italic), numbered steps — fenced ``` segments inside a step
render as mini copy-blocks with a copy button. Checklist: real checkboxes, persisted;
when all checked, the card gets a small "ORDER COMPLETE" stamp in the corner. Reflection:
footer, italic, compass glyph.

**Callout**: paper-raised card, 3px left border + glyph by variant: tip (spark, accent),
warning (triangle, `--warn`), why (compass, ink), term (book, `--ok`; title = the term).
Inline SVG glyphs, stroke style, 16px — NO emoji anywhere in the UI chrome.

**Md renderer**: implement the subset from docs/CONTENT-SCHEMA.md as a tiny parser
returning React elements (bold/italic/inline-code/links/h2/h3/ul/ol/blockquote/paragraphs;
plus ``` fences ONLY inside mission steps). No dangerouslySetInnerHTML for md. No
external markdown dependency.

**Progress store**: localStorage key `ai-dev-school:v1`, shape:
`{ stamps: {"1-5": "2026-07-05T…"}, quizBest: {"1-5:3": {correct: 4, total: 5}}, missionChecks: {"1-5:interrogate-函": {"explained": true}} , lastLesson: "1-5" }`
(quiz/mission keys: lessonId + ":" + block index or checklist id — stable given content
files are versioned). React context + `useProgress()` hook; write-through on change;
tolerant of corrupt/absent JSON (falls back to empty). Export = download JSON; import =
file picker + validate + replace + reload.

## Engineering constraints

- Vite + React 18+ (or 19), **JavaScript + JSX only — no TypeScript** (the codebase is
  itself teaching material for lesson 4-5; keep it readable).
- Dependencies allowed: react, react-dom, react-router-dom, prismjs, the four @fontsource
  packages. devDependencies: vite, @vitejs/plugin-react. NOTHING else.
- Plain CSS: `src/styles/tokens.css` (variables), `base.css` (reset+typography),
  `components.css` OR per-component css files — agent's choice, but variables for every
  color/size; zero inline hex values in JSX.
- Lesson loading: `import.meta.glob("./content/modules/**/lesson-*.js")` mapped by id in
  one loader module; lesson route lazy-loads via the map; loading + missing + error states.
- Components small and single-purpose (each block type = one file in `src/components/blocks/`).
  Comment sparsely and only for non-obvious mechanics (this code will be read by learners).
- `npm run build` must pass. Also add script `"validate": "node scripts/validate-content.mjs --all"`.
- Accessibility floor: real <button>s, focus-visible rings (2px accent offset 2px),
  aria-live on quiz/spot-the-bug feedback, alt-less decorative SVGs aria-hidden, keyboard
  operable walkthrough/quiz, prefers-reduced-motion kills animations, color never the
  only signal (stamps also ✓, errors also ✕).
- The app must run fully offline after `npm install` (fonts self-hosted, no CDN, no
  network calls anywhere).
