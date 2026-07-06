// Lesson 4-5 — Case Study: Reading This School's Own Code
// Module 4: Reading a Real Project
// Assumes modules 0-3 and 4-1 through 4-4: files/project
// structure, variables, types, arrays/objects, functions,
// control flow, whole-file reading (the imports -> constants ->
// functions -> exports ritual from 1-7), data flow, scope,
// state, events/handlers, async, errors, HTML/CSS/DevTools,
// frontend/backend, HTTP, databases, why frameworks exist,
// reading React (components, props, useState, .map + key),
// package.json, and config files. NOTHING from modules 5-8.
// React only at 4-2 reading level. Where the real code reaches
// for a hook the learner hasn't met (useMemo, useContext,
// useCallback, useEffect, useRef), it gets one honest sentence
// naming it and the line is left for later — never taught here.
//
// All quoted code is faithful to the real repo files as of this
// writing; long lines are re-wrapped to fit and uninteresting
// stretches are marked with a bracketed "... trimmed ..." line
// so the learner is never misled about what's really there.

export default {
  id: "4-5",
  title: "Case Study: Reading This School's Own Code",
  minutes: 30,
  objectives: [
    "Read the entry chain of a real app, from index.html to " +
      "the first component that renders",
    "Apply the imports -> constants -> functions -> exports " +
      "ritual to a real component file you've been using all along",
    "Point at the three lines of localStorage code that record " +
      "your own progress in this school",
    "Recognize a hook you haven't formally learned and read " +
      "around it without getting stuck",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You've clicked through dozens of these quizzes by now. You",
        "pick a choice, it turns green or it shakes, a little \"Why\"",
        "card slides open, and a score chip ticks up in the corner.",
        "You've trusted that thing lesson after lesson without ever",
        "once seeing what's behind it.",
        "",
        "Today you read it. The exact quiz component you've been",
        "using — a real file, `src/components/blocks/Quiz.jsx`,",
        "sitting in this project right now — read line by line with",
        "nothing but what modules 1 through 4 already taught you.",
        "This is where the training wheels come off and you find out",
        "they were never load-bearing. You can already read a real",
        "codebase. This one.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why we're pointing the lens at ourselves",
      body: [
        "Every code sample so far has been a teaching example — real",
        "JavaScript, but chosen to make a point. This portal is a",
        "shipped app someone actually built: a framework,",
        "dependencies, config, all the mess of real work. If you can",
        "read *this* — the thing you're literally looking at — you",
        "can read the projects your own AI builds you. Same shapes,",
        "all the way down.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Start where the browser starts",
        "",
        "Lesson 1-1 called it the **entry point**: the one file the",
        "browser opens first, which pulls in everything else. In",
        "this project it's `index.html`, and it is almost aggressively",
        "short. Here is the whole meaningful middle of it, quoted",
        "exactly:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "html",
      title: "index.html — the whole body",
      code: [
        "<body>",
        "  <div id=\"root\"></div>",
        "  <script type=\"module\" src=\"/src/main.jsx\">",
        "  </script>",
        "</body>",
      ].join("\n"),
      annotations: [
        {
          line: 2,
          text: "One empty div with an id of `root`. That's the " +
            "whole visible page — an empty box. Everything you ever " +
            "see gets built and dropped inside it by JavaScript.",
        },
        {
          line: 3,
          text: "This one line hands control to `/src/main.jsx`. The " +
            "HTML's entire job is to load that file; from here on, " +
            "the app is JavaScript.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "That's the whole trick of a modern app's HTML: a near-empty",
        "shell with one hook (`id=\"root\"`) and one script tag that",
        "starts the real program. Go looking for the dashboard or",
        "the lessons in this file and you come up empty — the page",
        "is *assembled at runtime*, the framework idea from lesson",
        "4-1. So follow the thread `index.html` points at, and read",
        "the part of `main.jsx` that actually starts everything.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "jsx",
      title: "src/main.jsx — the moment the app turns on",
      intro: [
        "The real `main.jsx`, trimmed to its spine — a stack of font",
        "and stylesheet imports in the middle is collapsed to one",
        "marked line, since none of it changes what *happens*. Read",
        "it 1-7 style: imports first, then the part that runs.",
      ].join("\n"),
      code: [
        "import { StrictMode } from \"react\";",
        "import { createRoot } from \"react-dom/client\";",
        "import { BrowserRouter } from \"react-router-dom\";",
        "",
        "// ... font + stylesheet imports trimmed ...",
        "",
        "import App from \"./App.jsx\";",
        "import { ProgressProvider } from \"./lib/progress.jsx\";",
        "",
        "createRoot(document.getElementById(\"root\")).render(",
        "  <StrictMode>",
        "    <BrowserRouter>",
        "      <ProgressProvider>",
        "        <App />",
        "      </ProgressProvider>",
        "    </BrowserRouter>",
        "  </StrictMode>",
        ");",
      ].join("\n"),
      steps: [
        {
          lines: [1, 3],
          title: "What it borrows, top of the file",
          text: [
            "The `import` lines are step one of the reading ritual:",
            "what this file borrows. These three pull in pieces of",
            "React and the router (lesson 4-3's packages — code",
            "someone else wrote). You don't need each one deeply yet;",
            "just clock that they're borrowed tools.",
          ].join("\n"),
        },
        {
          lines: [7, 8],
          title: "Two borrowed pieces that are ours",
          text: [
            "These two imports pull in code from *this same project*",
            "(the `./` means \"right here,\" from lesson 1-1): `App`,",
            "which holds the routes, and `ProgressProvider`. Same",
            "`import` keyword, but the source is our own files.",
          ].join("\n"),
        },
        {
          lines: [10, 10],
          title: "Here's the part that actually runs",
          text: [
            "Everything above was borrowing. *This* line is the app",
            "turning on. `document.getElementById(\"root\")` grabs that",
            "empty `root` div from `index.html` — the two files",
            "meeting — and `createRoot(...).render(...)` says \"build",
            "the app and put it inside that box.\"",
          ].join("\n"),
        },
        {
          lines: [11, 17],
          title: "The wrappers, read outside-in",
          text: [
            "The JSX handed to `render` (lesson 4-2) is nested tags.",
            "`StrictMode` and `BrowserRouter` wrap `ProgressProvider`,",
            "which wraps `<App />`. Each wrapper hands something down:",
            "the router hands down navigation, and `ProgressProvider`",
            "hands down your saved progress — hold that thought, its",
            "file, `progress.jsx`, is the last thing you'll read today.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "Provider",
      body: [
        "A component that wraps a chunk of your app and makes some",
        "shared thing — here, your progress — available to everything",
        "inside it, without each screen passing it down by hand.",
        "You've seen props flow down one level (lesson 4-2); a",
        "provider is how one value reaches *many* levels at once. How",
        "it works under the hood is a later topic; \"this wraps the",
        "app and shares progress\" is plenty.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A whole page of the school is just an array of objects",
        "",
        "One payoff worth pausing on before we open the quiz. Every",
        "lesson here — including this one — is a plain JavaScript",
        "file that exports an object with a `blocks` array inside,",
        "and each block is just an object with a `type`: a `text`",
        "block, a `quiz` block, a `walkthrough` block. Objects in a",
        "list, exactly like lesson 1-4.",
        "",
        "One small file, `BlockRenderer.jsx`, turns those objects",
        "into what you see. Its core is a lookup table — an object",
        "mapping each `type` string to the component that draws it:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "jsx",
      title: "src/components/blocks/BlockRenderer.jsx (trimmed)",
      code: [
        "const REGISTRY = {",
        "  text: TextBlock,",
        "  callout: Callout,",
        "  code: CodeBlock,",
        "  walkthrough: Walkthrough,",
        "  quiz: Quiz,",
        "  // ... more block types trimmed ...",
        "};",
        "",
        "export default function BlockRenderer({ block }) {",
        "  const Component = REGISTRY[block.type];",
        "  return <Component block={block} />;",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "`REGISTRY` is an object used as a lookup table " +
            "(lesson 1-4): each key is a block `type`, each value " +
            "is the component that renders it.",
        },
        {
          line: 11,
          text: "`REGISTRY[block.type]` reads that table with the " +
            "block's own type as the key — a `quiz` block finds the " +
            "`Quiz` component. This is the same bracket access as " +
            "`items[0]`, just with a string key.",
        },
        {
          line: 12,
          text: "It renders whichever component it looked up, handing " +
            "the block down as a prop (lesson 4-2). That's the entire " +
            "engine that turns a lesson's data into a page.",
        },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "The real file is a little more careful than this",
      body: [
        "The version above is trimmed to one point. The real",
        "`BlockRenderer.jsx` adds a safety check: if a block's `type`",
        "isn't in the table, it shows a quiet \"unsupported block\"",
        "notice instead of crashing — a defensive habit worth",
        "noticing, refusing to let one bad block take down the page.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading the quiz engine, the way you'd read any file",
        "",
        "So when you answer a quiz, the real chain is: this lesson's",
        "`quiz` object gets looked up in that table, finds the `Quiz`",
        "component, and gets handed to it. That component is",
        "`src/components/blocks/Quiz.jsx`, and it's about 200 lines",
        "— real-file-sized, so we won't read every one. Instead we'll",
        "do what lesson 1-7 trained: walk its **shape** — imports,",
        "constants, functions, exports — and read a few lines closely.",
        "The listing below is trimmed hard, every cut marked. A",
        "confident map of a file this size *without* reading all of",
        "it is the whole skill.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "jsx",
      title: "Quiz.jsx — mapping the file by its four parts",
      intro: [
        "Ignore the bodies and read only the structure. Four parts,",
        "in 1-7 order: what it borrows (imports), the small helpers",
        "up top, the components that do the work, and what it hands",
        "out at the bottom (exports). Each `... trimmed ...` line",
        "stands in for real code we're skimming past on purpose.",
      ].join("\n"),
      code: [
        "import { useMemo, useState } from \"react\";",
        "import { useProgress } from \"../../lib/progress.jsx\";",
        "// ... a few more imports trimmed ...",
        "",
        "function scoreLine(correct, total) {",
        "  const pct = correct / total;",
        "  if (pct === 1) return `${correct} / ${total} — clean`;",
        "  if (pct >= 0.7) return `${correct} / ${total} — solid`;",
        "  return `${correct} / ${total} — worth a re-read`;",
        "}",
        "",
        "function Question({ q, index, onResolve }) {",
        "  // ... one question: choices, locking, feedback ...",
        "}",
        "",
        "export default function Quiz({ block, courseId,",
        "  lessonId, blockIndex }) {",
        "  // ... the whole card: score chips, the list, retry ...",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [1, 3],
          title: "Imports: what the quiz borrows",
          text: [
            "Step one of the ritual. Line 1 borrows two React tools;",
            "line 2 borrows `useProgress` from the progress file — a",
            "first hint that the quiz talks to your saved progress.",
            "`useMemo` on line 1 is a React hook you haven't formally",
            "met; you'll get one honest sentence about it in a moment,",
            "and you can read this whole file without mastering it.",
          ].join("\n"),
        },
        {
          lines: [5, 10],
          title: "A constant helper: the score sentence",
          text: [
            "Step two: the small stuff up top. `scoreLine` is an",
            "ordinary function from lesson 1-5 — takes `correct` and",
            "`total`, returns a string. It's the exact function that",
            "writes \"4 / 5 — solid\" under a finished quiz, and you'll",
            "read its logic closely on the next screen.",
          ].join("\n"),
        },
        {
          lines: [12, 14],
          title: "A component that renders one question",
          text: [
            "Step three: the functions that do the work. `Question` is",
            "a component (lesson 4-2 — a function returning UI), its",
            "name capitalized. Its props `{ q, index, onResolve }` name",
            "what each question needs: the data, its number, and a",
            "function to call when it's answered.",
          ].join("\n"),
        },
        {
          lines: [16, 19],
          title: "The default export: the whole quiz card",
          text: [
            "Step four: what the file hands out. `export default`",
            "(lesson 1-7) marks the one component other files get —",
            "the `Quiz` that `BlockRenderer` looked up, taking props",
            "`{ block, courseId, lessonId, blockIndex }`. That's the",
            "whole 200-line file mapped, most of it skimmed, and you",
            "still know exactly what lives where.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Meeting a hook you were never taught",
      body: [
        "`useMemo` (and `useEffect`, `useRef`) are React **hooks** —",
        "helper functions whose names start with `use`. You've met",
        "one, `useState`, in lesson 4-2. Hit an unfamiliar one mid-",
        "read and don't stall: note \"a React hook doing some setup,",
        "deep reading is beyond today,\" and keep going. `useMemo`",
        "here just remembers a computed value so it isn't recomputed",
        "every render — reading *around* an unknown is as useful as",
        "knowing it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## One real snippet, read cold",
        "",
        "Now zoom all the way in on one snippet from the bottom of",
        "`Quiz.jsx` — the part that renders every question. It's a",
        "`.map` (lesson 4-2: transform every item), and it looks",
        "deeply familiar: the same list-with-a-`key` pattern you",
        "learned to read one lesson ago.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "jsx",
      title: "Quiz.jsx — rendering the list of questions (real)",
      code: [
        "<ol className=\"quiz-list\">",
        "  {block.questions.map((q, i) => (",
        "    <Question",
        "      key={i}",
        "      q={q}",
        "      index={i}",
        "      onResolve={(ok) => resolveQ(i, ok)}",
        "    />",
        "  ))}",
        "</ol>",
      ].join("\n"),
      annotations: [
        {
          line: 2,
          text: "`block.questions` is the array of questions from this " +
            "very lesson's data. `.map` turns each one into a " +
            "`<Question>` — the transform-every-item move from 4-2.",
        },
        {
          line: 4,
          text: "`key={i}` — the list key from lesson 4-2, giving React " +
            "a stable handle on each question. You spotted its " +
            "absence as a bug last lesson; here it is, present.",
        },
        {
          line: 7,
          text: "Each question is handed an `onResolve` callback " +
            "(lesson 2-4) to run when it's answered — that's how one " +
            "question reports its result back up to the whole card.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Let that land: not a teaching toy — the real code that drew",
        "the quiz you're about to take at the bottom of this lesson,",
        "and you can follow every line. A list of question objects,",
        "mapped into components, each tagged with a key and handed a",
        "callback. You learned every piece separately; here they are",
        "working together in a shipped app.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "js",
      code: [
        "function scoreLine(correct, total) {",
        "  const pct = correct / total;",
        "  if (pct === 1) return `${correct}/${total} clean`;",
        "  if (pct >= 0.7) return `${correct}/${total} solid`;",
        "  return `${correct}/${total} re-read`;",
        "}",
        "",
        "console.log(scoreLine(4, 5));",
      ].join("\n"),
      prompt: [
        "This is the real `scoreLine` from `Quiz.jsx`, shortened only",
        "so its wording fits. You got 4 out of 5 on a quiz. What does",
        "line 8 print?",
      ].join("\n"),
      choices: [
        {
          text: "`4/5 solid`",
          correct: true,
          feedback: [
            "Right. `4 / 5` is `0.8`. Line 3's `pct === 1` is false, so",
            "it skips. Line 4's `pct >= 0.7` is true (0.8 is at least",
            "0.7), so it returns there — `4/5 solid` — and the last",
            "line never runs. This is control flow from lesson 1-6:",
            "the first matching branch wins.",
          ].join("\n"),
        },
        {
          text: "`4/5 clean`",
          correct: false,
          feedback: [
            "`clean` only returns when `pct === 1` — a perfect score.",
            "Here `pct` is `0.8`, not `1`, so line 3's condition is",
            "false and that branch is skipped. Read the conditions in",
            "order and stop at the first true one.",
          ].join("\n"),
        },
        {
          text: "`4/5 re-read`",
          correct: false,
          feedback: [
            "The final `re-read` line is a fallback that only runs if",
            "*both* earlier conditions were false. But `pct >= 0.7` is",
            "true at `0.8`, so the function returns on line 4 and never",
            "reaches the last line.",
          ].join("\n"),
        },
        {
          text: "All three lines print, one after another",
          correct: false,
          feedback: [
            "A `return` doesn't just produce a value — it *exits the",
            "function immediately* (lesson 1-5). The first `return`",
            "that runs is the last thing that happens, so exactly one",
            "of these strings comes back, never all three.",
          ].join("\n"),
        },
      ],
      explanation: [
        "`scoreLine` walks its `if` checks top to bottom and returns",
        "at the first true one — `pct >= 0.7` at a score of `0.8` —",
        "so it hands back `4/5 solid` and stops. This is the genuine",
        "logic that picks the sentence under your finished quizzes;",
        "in the real file the strings are just a little longer.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Your stamps are three lines of localStorage",
        "",
        "The meta-payoff this whole lesson was walking toward. Every",
        "lesson you finish gets a stamp; every best quiz score sticks",
        "around when you come back. Where does that memory live? Not",
        "on a server — this school has no backend (lesson 3-4). It",
        "lives in your own browser, in a feature called",
        "**localStorage**.",
        "",
        "The file behind it is `src/lib/progress.jsx`. Read its spine",
        "the same way — constants, then functions — and watch how",
        "little there is to the thing that's remembered your whole",
        "journey.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "localStorage",
      body: [
        "A built-in box the browser gives every website to store",
        "small bits of text on the visitor's own machine, under a",
        "name (a key) you choose. It survives closing the tab. Two",
        "calls are the whole story: `localStorage.setItem(key, text)`",
        "to save, and `localStorage.getItem(key)` to read it back.",
        "It's why your progress here never leaves your browser.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "jsx",
      title: "src/lib/progress.jsx — where your progress actually lives",
      intro: [
        "The real file is longer, but its heart is these few pieces,",
        "quoted faithfully with the surrounding machinery trimmed and",
        "marked: one constant for the storage name, a shape for empty",
        "progress, a save function, and the function that stamps a",
        "finished lesson.",
      ].join("\n"),
      code: [
        "const STORAGE_KEY = \"ai-dev-school:v2\";",
        "",
        "const EMPTY = {",
        "  stamps: {},",
        "  quizBest: {},",
        "  missionChecks: {},",
        "  lastLesson: null,",
        "};",
        "",
        "function writeStore(state) {",
        "  // ... try/catch trimmed ...",
        "  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));",
        "}",
        "",
        "// ... reading, migrating, importing, resetting trimmed ...",
        "",
        "const stampLesson = (courseId, lessonId) => {",
        "  const key = `${courseId}:${lessonId}`;",
        "  setState((s) => ({",
        "    ...s,",
        "    stamps: {",
        "      ...s.stamps,",
        "      [key]: new Date().toISOString(),",
        "    },",
        "  }));",
        "};",
      ].join("\n"),
      steps: [
        {
          lines: [1, 1],
          title: "The name your progress is filed under",
          text: [
            "`STORAGE_KEY` is a plain constant (lesson 1-2) — one fixed",
            "string, `\"ai-dev-school:v2\"`: the label on the box in",
            "localStorage where progress is stored, so every save and",
            "load in this file agrees on where to look.",
          ].join("\n"),
        },
        {
          lines: [3, 8],
          title: "The shape of a brand-new, empty logbook",
          text: [
            "`EMPTY` is an object literal (lesson 1-4) describing zero",
            "progress: no `stamps`, no `quizBest` scores, no",
            "`missionChecks`, `lastLesson` set to `null` — the",
            "\"deliberately nothing\" value from lesson 1-3. Your",
            "progress before you've done a thing.",
          ].join("\n"),
        },
        {
          lines: [10, 13],
          title: "Saving: one line you can now read cold",
          text: [
            "`writeStore` is the save (a real try/catch around it is",
            "trimmed here, guarding against storage being full).",
            "`JSON.stringify(state)` turns your whole progress object",
            "into one string of text (lesson 1-4: JSON is just objects",
            "written down), and `localStorage.setItem(...)` drops it",
            "in the box under `STORAGE_KEY`. That is the entire act of",
            "remembering.",
          ].join("\n"),
        },
        {
          lines: [15, 15],
          title: "Skimming past the parts we don't need today",
          text: [
            "The real file has more here — reading saved progress back,",
            "migrating older saves forward, importing and exporting,",
            "resetting everything. It also leans on a few React hooks",
            "you haven't been taught (`useContext`, `useEffect`,",
            "`useRef`). You can read the rest without any of them, so",
            "we skim past.",
          ].join("\n"),
        },
        {
          lines: [17, 26],
          title: "The lines that are your stamps",
          text: [
            "Here it is — the code that records finishing a lesson. Line",
            "18 builds a `key` like `\"web:4-5\"` from the course and the",
            "lesson id (the school now holds more than one course, so a",
            "stamp says *which* course too). The heart is then `[key]:",
            "new Date().toISOString()` — today's date and time, filed",
            "under that key inside `stamps`. The `...s` and `...s.stamps`",
            "are the spread from lesson 1-4: \"keep everything already",
            "there, add this one dated entry\" — and it gets saved.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "why",
      title: "That's the whole magic trick",
      body: [
        "The stamp you'll earn for finishing this lesson is",
        "`new Date().toISOString()` filed under `\"web:4-5\"`, turned",
        "into text by `JSON.stringify`, handed to",
        "`localStorage.setItem`. No server, no database — a date, an",
        "object, a browser box. Four modules ago that sentence was",
        "noise. Now you can read every word of it, in the real file,",
        "in the app you're in.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Read the real thing",
      questions: [
        {
          prompt: [
            "In this project, what is `index.html` actually",
            "responsible for?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Holding one empty `root` div and a script " +
                "tag that loads the real app",
              correct: true,
              feedback: [
                "Right. Its body is a near-empty shell: one `root` box",
                "for the app to fill, and a script tag that hands off",
                "to `main.jsx`. The visible page is built later, in",
                "JavaScript.",
              ].join("\n"),
            },
            {
              text: "Laying out the dashboard, the lessons, and the " +
                "quizzes as HTML",
              correct: false,
              feedback: [
                "None of that lives in `index.html` — it's assembled at",
                "runtime by React (lesson 4-1). The HTML file is almost",
                "empty on purpose; searching it for the lessons comes",
                "up blank.",
              ].join("\n"),
            },
            {
              text: "Storing your quiz scores and lesson stamps",
              correct: false,
              feedback: [
                "Progress is stored in the browser's localStorage by",
                "`progress.jsx`, not in the HTML. `index.html` just",
                "boots the app; it remembers nothing.",
              ].join("\n"),
            },
            {
              text: "Listing the project's dependencies",
              correct: false,
              feedback: [
                "That's `package.json`'s job (lesson 4-3). `index.html`",
                "loads one script; it doesn't list packages.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A modern app's HTML is a launch pad: an empty mount point",
            "(the `root` div) plus a script tag that starts the",
            "JavaScript. Everything you see is built into that div at",
            "runtime — which is exactly why the file is so short.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading this real line from `BlockRenderer.jsx`, what",
            "does `REGISTRY[block.type]` give back?",
          ].join("\n"),
          code: [
            "const Component = REGISTRY[block.type];",
          ].join("\n"),
          lang: "jsx",
          multi: false,
          choices: [
            {
              text: "The component that renders this block's type — e.g. " +
                "a `quiz` block finds the `Quiz` component",
              correct: true,
              feedback: [
                "Exactly. `REGISTRY` is an object used as a lookup",
                "table, and bracket access with the block's `type`",
                "string pulls out the matching component — the same",
                "`items[key]` reading from lesson 1-4.",
              ].join("\n"),
            },
            {
              text: "The block's data, ready to display",
              correct: false,
              feedback: [
                "The block's data is `block` itself. This line uses",
                "`block.type` only as a *key* to look up which",
                "component should draw it — it returns the component,",
                "not the data.",
              ].join("\n"),
            },
            {
              text: "A brand-new component created on the spot",
              correct: false,
              feedback: [
                "Nothing is created here — `REGISTRY` already holds all",
                "the components, and this line just reads one out by",
                "key. It's a lookup, not a construction.",
              ].join("\n"),
            },
            {
              text: "A list of every block in the lesson",
              correct: false,
              feedback: [
                "It returns exactly one component — the one matching",
                "this single block's `type`. The list of blocks is",
                "handled elsewhere, one block at a time.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`REGISTRY` maps each block `type` string to a component.",
            "Reading it with `REGISTRY[block.type]` is ordinary",
            "bracket access (lesson 1-4) — the block's type is the",
            "key, and the value is the component that knows how to",
            "render that kind of block.",
          ].join("\n"),
        },
        {
          prompt: [
            "This is the real list-rendering code from `Quiz.jsx`.",
            "What is `key={i}` doing on line 3?",
          ].join("\n"),
          code: [
            "{block.questions.map((q, i) => (",
            "  <Question key={i} q={q} index={i} />",
            "))}",
          ].join("\n"),
          lang: "jsx",
          multi: false,
          choices: [
            {
              text: "Giving React a stable handle on each question so it " +
                "can tell them apart across re-renders",
              correct: true,
              feedback: [
                "Right — the exact `key` idea from lesson 4-2. When you",
                "`.map` a list into components, each needs a `key` so",
                "React can track which is which. Here it's the",
                "question's position, `i`.",
              ].join("\n"),
            },
            {
              text: "Setting the text shown on the question",
              correct: false,
              feedback: [
                "`key` is never shown to the user (lesson 4-2) — it's",
                "information for React alone. The question's visible",
                "content comes from `q`, passed on the same line.",
              ].join("\n"),
            },
            {
              text: "Making `.map` run — it wouldn't work without a key",
              correct: false,
              feedback: [
                "`.map` is plain JavaScript (lesson 1-6) and runs fine",
                "either way. A missing `key` doesn't stop rendering; it",
                "just makes React's list tracking unreliable — which is",
                "why it's expected here.",
              ].join("\n"),
            },
            {
              text: "Numbering the questions Q1, Q2, Q3 on screen",
              correct: false,
              feedback: [
                "The visible Q-number comes from `index`, handed down",
                "separately. `key` is behind-the-scenes bookkeeping for",
                "React and isn't rendered at all.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Any time a list is turned into components with `.map`,",
            "each item needs a `key` (lesson 4-2) so React can match",
            "them up from one render to the next. It's invisible to",
            "you and unrelated to the on-screen numbering — pure",
            "identity, exactly as you learned to expect it.",
          ].join("\n"),
        },
        {
          prompt: [
            "In `progress.jsx`, these two lines record that you finished",
            "a lesson. Read them and say what the second one stores.",
          ].join("\n"),
          code: [
            "const key = `${courseId}:${lessonId}`;",
            "// ...",
            "[key]: new Date().toISOString(),",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: "The current date and time, filed under this " +
                "lesson's `key` inside `stamps`",
              correct: true,
              feedback: [
                "Exactly. `new Date().toISOString()` is the moment you",
                "finished, as text, and `[key]:` files it under the",
                "`key` built on the line above — `\"web:4-5\"`, course",
                "and lesson together. That's your stamp: a dated entry",
                "keyed by which lesson it was.",
              ].join("\n"),
            },
            {
              text: "Your quiz score for the lesson",
              correct: false,
              feedback: [
                "Quiz scores live in a separate field, `quizBest`,",
                "recorded by different code. This line only stores a",
                "timestamp under the lesson's `key` — the completion",
                "stamp, not the score.",
              ].join("\n"),
            },
            {
              text: "The lesson's full text, so it can be read offline",
              correct: false,
              feedback: [
                "It stores only a date string, not any lesson content.",
                "The stamp is a tiny record that says \"finished, at",
                "this time\" — nothing more.",
              ].join("\n"),
            },
            {
              text: "A copy of your whole progress object",
              correct: false,
              feedback: [
                "This single line adds just one dated entry to",
                "`stamps`. The surrounding spread (`...s.stamps`) keeps",
                "the rest of your progress intact, but this line itself",
                "writes only the one timestamp.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`new Date().toISOString()` is the finish time as a string",
            "(lesson 1-3), and `[key]:` uses this lesson's `key` —",
            "`\"web:4-5\"` — as where it's stored (lesson 1-4). Together",
            "they're one dated entry in `stamps`, the literal thing that",
            "lets the school show a lesson as done.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're reading a real file and hit `useMemo`, a React",
            "hook this school never formally taught you. Following",
            "this lesson's advice, what's the right move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Note \"a React hook doing some setup — deep reading " +
                "is beyond me today\" and keep reading around it",
              correct: true,
              feedback: [
                "That's the move. Reading around an unknown keeps you",
                "going and still gives you a full map of the file. You",
                "don't need every hook mastered to understand what a",
                "component does.",
              ].join("\n"),
            },
            {
              text: "Stop reading the file until you've fully learned " +
                "`useMemo`",
              correct: false,
              feedback: [
                "Stalling on one unfamiliar helper is exactly what this",
                "lesson warns against. You mapped a 200-line file",
                "without decoding `useMemo` — being able to read around",
                "an unknown is itself the skill.",
              ].join("\n"),
            },
            {
              text: "Delete the `useMemo` line so the file is simpler to " +
                "read",
              correct: false,
              feedback: [
                "Never edit real code just to make reading easier —",
                "`useMemo` is there for a reason, and removing it could",
                "break the file. Reading and changing are different",
                "acts; here you're only reading.",
              ].join("\n"),
            },
            {
              text: "Assume the file is broken, since it uses something " +
                "unfamiliar",
              correct: false,
              feedback: [
                "Unfamiliar to you doesn't mean wrong. `useMemo` is a",
                "standard, correct React tool; not having been taught",
                "it yet says nothing about whether the code works.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Real files use tools you haven't been taught yet, and",
            "that's fine. Name the unknown as \"some React setup I can",
            "learn later,\" read around it, and keep your map of the",
            "file. You proved you could do exactly that with `Quiz.jsx`",
            "today.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Open this very project and read a piece we skipped",
      estMinutes: 20,
      scenario: [
        "You just read three real files from this school using only",
        "modules 1 through 4. Now prove it wasn't the lesson holding",
        "your hand: open this project in your own AI tool and read a",
        "component we deliberately left untouched — checking the AI",
        "against what you can now see for yourself.",
      ].join("\n"),
      steps: [
        "Get this project's folder open in whatever AI tool you use " +
          "(the same one you build with). If you have it locally, " +
          "point your tool at the folder; if not, it's fine to ask " +
          "your AI to walk the files with you from a copy. Either " +
          "way, the goal is to read the *real* code, not a summary " +
          "from memory.",
        "Pick one component this lesson never covered. Two good, " +
          "self-contained choices: `src/components/blocks/" +
          "Walkthrough.jsx` (the guided reader you're using right " +
          "now) or `src/components/Odometer.jsx` (the rolling number " +
          "on your progress).",
        "Before asking the AI anything, open the file yourself and " +
          "map its four parts out loud, 1-7 style: what does it " +
          "import, what constants or small functions sit up top, " +
          "what components does it define, and what does it export?",
        "Now ask your AI to explain it, using the prompt you've " +
          "carried since lesson 0-3:\n\n```\nExplain this file to me " +
          "like I'm a smart non-programmer. Go section by section: " +
          "what it imports, what each function does, and what it " +
          "hands back at the end.\n```",
        "Verify, don't just nod. Where the AI names an import or a " +
          "function, find that exact line yourself and confirm it's " +
          "really there and really does what the AI claims. If the " +
          "AI mentions a React hook you don't know, ask: \"which " +
          "lines can I understand without that hook?\"",
        "If anything the AI said doesn't match what you can see in " +
          "the file, push back: \"line 12 doesn't look like it does " +
          "that — walk me through it again.\" Trust the code you can " +
          "read over the explanation you can't verify.",
      ],
      checklist: [
        {
          id: "opened-real-file",
          text: "I opened a real component file from this project, " +
            "not a description of one",
        },
        {
          id: "mapped-before-asking",
          text: "I mapped the file's four parts (imports, " +
            "constants, functions, exports) myself before asking the AI",
        },
        {
          id: "verified-against-code",
          text: "I checked at least two of the AI's claims against " +
            "the actual lines and confirmed they were true",
        },
        {
          id: "read-around-a-hook",
          text: "When I hit a hook I hadn't been taught, I read " +
            "around it instead of stalling",
        },
      ],
      reflection: [
        "Was there a moment where you understood a line *before* the",
        "AI explained it? And did the AI say anything you were able",
        "to catch as vague or slightly off, just by reading the code",
        "yourself? That gap — between its confidence and what you can",
        "verify — is the whole reason you learned to read.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- To understand any app your AI builds, **start at the entry",
        "point and follow the thread**: the HTML loads one script,",
        "that script starts the app, the app renders components. Same",
        "chain every time.",
        "- Read a real file by its **shape before its details** —",
        "imports, constants, functions, exports (lesson 1-7). A",
        "confident map beats a fuzzy read of every line.",
        "- When you meet a **hook or tool you weren't taught**, name",
        "it \"setup I can learn later,\" read around it, and keep going.",
        "- **Trust the code over the explanation.** When your AI",
        "describes a file, find the lines it points to and confirm",
        "them — you can do that now, and it's the habit this whole",
        "module was built to give you.",
      ].join("\n"),
    },
  ],
};
