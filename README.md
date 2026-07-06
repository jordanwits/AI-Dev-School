# AI Dev School

A self-contained learning portal that takes you **from passenger to driver**: from
mindlessly accepting the code your AI writes to reading it, questioning it, and steering
it. Built for "vibe coders" — people who ship real things with AI tools and want to
understand what they shipped.

You won't learn to write code by hand here. You'll learn to **read** code, understand
**how it works**, and use that understanding to **drive** an AI: specify what you want,
review what it built, catch its mistakes, and get unstuck when it spirals.

## Quick start

```
npm install
npm run dev
```

Open http://localhost:5173. Everything runs locally and works offline — no accounts, no
servers, no tracking.

## What's inside

**9 modules, 48 lessons** (roughly 20–25 minutes each):

| # | Module | What you get |
|---|--------|--------------|
| 0 | Orientation | Why reading beats writing; what a program actually is |
| 1 | The Anatomy of Code | Line-level JavaScript literacy |
| 2 | Following the Data | Scope, state, events, async, errors — where bugs live |
| 3 | The Web Stack | Browser, server, APIs, databases — the map of the territory |
| 4 | Reading a Real Project | React, packages, config — ends by reading THIS app's own source |
| 5 | How AI Writes Code | What LLMs do, what they can't see, their six failure modes |
| 6 | Driving the AI | Briefs, scoping, diff review, interrogation, debugging, guardrails |
| 7 | Quality and Safety | Bug taxonomy, testing, security pass, smells |
| 8 | Shipping | Git as your safety net, deploys, logs, and the capstone drive |

Every lesson mixes prose with **interactive drills**: guided code walkthroughs,
predict-the-output challenges, spot-the-bug reviews, live sandboxes you can edit and
run, and a checkpoint quiz. Many lessons end with a **field order** — a structured
mission you complete in your own AI tool (Claude Code, Cursor, ChatGPT, anything).

Progress is a **logbook**: stamp a lesson when you've read it, watch the odometer climb.
Stored in your browser's localStorage; export/import it as JSON from the dashboard.

## Commands

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the portal locally |
| `npm run build` | Production build to `dist/` (deployable to any static host) |
| `npm run validate` | Check all lesson content against the schema |

## A library of courses

The portal is a library: multiple courses share one platform, each with its own
curriculum, glossary, and progress. **Web & AI Foundations** (the course described above)
is complete; **Unity Game Development** — reading the C#, scenes, and netcode behind an
AI-built game — is being written lesson by lesson. The home page is the shelf; pick a
course to drop into its logbook.

## For the curious (you, after module 4)

This app is itself a plain React + Vite project you can read: each course's lessons are
data files under `src/content/courses/<course>/modules/`, rendered by the block components
in `src/components/blocks/`; `src/content/library.js` is the course registry and
`src/lib/courses.js` the shared curriculum helpers. The web course's lesson 4-5 gives you
the guided tour. The authoring contracts live in `docs/` (curriculum map, content schema,
style guide, design spec) — the whole school was built against them.
