# Content Schema — the contract between lessons and the platform

Every lesson is a plain JavaScript module at `src/content/modules/module-<m>/lesson-<id>.js`
(e.g. `src/content/modules/module-1/lesson-1-5.js`) with a single default export.
The renderer maps `blocks[*].type` to React components. Anything outside this schema will
fail validation (`npm run validate`).

## Lesson shape

```js
export default {
  id: "1-5",                    // REQUIRED. "<module>-<lesson>". Must match filename lesson-<id>.js
  title: "Functions: Named Recipes", // REQUIRED. No trailing period.
  minutes: 20,                  // REQUIRED. Honest estimate, integer 5–45.
  objectives: [                 // REQUIRED. 2–4 strings. Start with a verb, learner-facing.
    "Identify a function's inputs, output, and job from its signature",
  ],
  blocks: [ /* see block types */ ],  // REQUIRED. Non-empty array.
};
```

## Markdown subset (`md` fields)

Fields marked (md) accept ONLY this subset — the renderer supports nothing else:
- `**bold**`, `*italic*`, `` `inline code` ``
- `## heading` and `### heading` (start of line)
- `- item` unordered lists, `1. item` ordered lists (start of line)
- `> quote` blockquotes (start of line)
- `[text](https://...)` links (external links only; never link to other lessons — use plain text like "see lesson 2-3")
- Blank line = paragraph break.
NO images, NO tables (use the `table` block), NO HTML, NO nested lists, NO code fences
(use `code` blocks — the ONLY exception: fenced code inside `mission` step strings is allowed
and rendered as a copyable snippet: three backticks on their own lines).

## Code strings

Multi-line code goes in template literals. Escape backticks (\`) and `${` (\${) inside them.
Keep lines ≤ 72 chars so code never wraps on screen. Plain JavaScript only in runnable
blocks (no imports, no DOM in `predict-output`; DOM allowed in `sandbox` mode "web").

## Block types

### text
```js
{ type: "text", body: "..." }            // body (md) REQUIRED
```

### callout
```js
{ type: "callout",
  variant: "tip" | "warning" | "why" | "term",  // REQUIRED
  title: "The tutor prompt",                     // optional, plain text
  body: "..." }                                  // (md) REQUIRED
```
`tip` = practical advice. `warning` = common trap. `why` = motivation/big picture.
`term` = definition of a term at first use.

### code  — static annotated listing (NOT editable, NOT runnable)
```js
{ type: "code",
  lang: "js" | "jsx" | "html" | "css" | "json" | "sql" | "bash" | "diff" | "text"
      | "csharp" | "yaml",  // REQUIRED ("csharp"/"yaml": gamedev course — see docs/GAMEDEV-ADDENDUM.md)
  title: "utils/formatPrice.js",     // optional, shown as filename chip
  code: `...`,                        // REQUIRED
  annotations: [                      // optional
    { line: 3, text: "..." },         // 1-based line number, text (md, one short sentence)
  ] }
```

### walkthrough — step-by-step guided read; the platform highlights lines per step
```js
{ type: "walkthrough",
  lang: "js",                         // same options as code. REQUIRED
  title: "Tracing the call",          // optional
  code: `...`,                        // REQUIRED. The full listing, shown throughout.
  intro: "...",                       // optional (md), one-liner before step 1
  steps: [                            // REQUIRED. 3–10 steps.
    { lines: [4, 6],                  // REQUIRED. [start, end] inclusive, 1-based. Single line: [4, 4]
      title: "The function is defined, not run",   // optional, short
      text: "..." },                  // REQUIRED (md). 1–4 sentences.
  ] }
```
Every `lines` range MUST be within the code's actual line count (validator checks).

### quiz
```js
{ type: "quiz",
  title: "Check yourself",            // optional
  questions: [                        // REQUIRED. 3–8 questions.
    { prompt: "...",                  // REQUIRED (md). May include short inline code.
      code: `...`, lang: "js",        // optional code listing shown above the choices
      multi: false,                   // REQUIRED. true = multiple answers correct (checkboxes)
      choices: [                      // REQUIRED. 3–5 choices.
        { text: "...",                // REQUIRED (md, keep short)
          correct: true,              // REQUIRED on every choice
          feedback: "..." },          // REQUIRED (md). Shown when this choice is picked.
      ],
      explanation: "..." },           // REQUIRED (md). Shown after answering. Teach, don't just confirm.
  ] }
```
Rules: if `multi: false`, EXACTLY ONE choice has `correct: true`. If `multi: true`, 2+ correct.
Feedback for wrong choices must explain the misconception, not say "wrong."

### predict-output — learner predicts before revealing
```js
{ type: "predict-output",
  code: `...`, lang: "js",            // REQUIRED
  prompt: "What prints to the console?",   // REQUIRED (md)
  choices: [                          // REQUIRED. 3–4. Same shape as quiz choices (correct/feedback).
    { text: "`\"7\"`", correct: false, feedback: "..." },
  ],
  explanation: "..." }                // REQUIRED (md). Walk through WHY, referencing lines.
```

### spot-the-bug — learner clicks the faulty line(s)
```js
{ type: "spot-the-bug",
  code: `...`, lang: "js",            // REQUIRED
  prompt: "This runs but gives the wrong total. Click the line with the bug.",  // REQUIRED (md)
  buggyLines: [7],                    // REQUIRED. 1-based line numbers (1–3 lines).
  hint: "...",                        // optional (md), revealed on request
  explanation: "...",                 // REQUIRED (md). The mechanism: why that line misbehaves.
  fixedCode: `...` }                  // optional but encouraged: the corrected listing
```

### sandbox — editable, runnable
```js
{ type: "sandbox",
  mode: "js" | "web",                 // REQUIRED. js = console output; web = html/css/js + live preview
  title: "Try it",                    // optional
  instructions: "...",                // REQUIRED (md). What to try, what to notice.
  code: `...`,                        // REQUIRED for mode "js" (uses console.log)
  html: `...`, css: `...`, js: `...`  // for mode "web": html REQUIRED, css/js optional
}
```
Sandbox code must be self-contained and produce visible output within ~1s. No network calls, no infinite loops.

### compare — two labeled panels side by side
```js
{ type: "compare",
  left:  { label: "The vague ask", code: `...`, lang: "text" },   // code+lang OR body (md) — one of them
  right: { label: "The brief",     body: "..." },
  caption: "..." }                    // optional (md)
```

### table
```js
{ type: "table",
  headers: ["Failure mode", "Smell", "Question to ask"],  // REQUIRED
  rows: [ ["...", "...", "..."] ],                        // REQUIRED. Cells are (md), keep short.
  caption: "..." }                                        // optional
```

### mission — the AI exercise done in the learner's own tool
```js
{ type: "mission",
  title: "Interrogate one of your own functions",  // REQUIRED
  estMinutes: 15,                     // REQUIRED
  scenario: "...",                    // REQUIRED (md). 1–3 sentences of setup.
  steps: ["...", "..."],              // REQUIRED (md each). 3–7 concrete steps. May contain fenced prompt snippets.
  checklist: [                        // REQUIRED. 3–6 items. Self-verification, checkbox-persisted.
    { id: "explained", text: "The AI's explanation matched what I could see in the code" },
  ],
  reflection: "..." }                 // REQUIRED (md). 1–2 questions to answer in one's head.
```
`checklist[].id`: unique within the mission, kebab-case.

## Hard rules (validator-enforced)
1. File parses as ESM and default-exports an object of the lesson shape.
2. `id` matches the filename and the curriculum map entry.
3. Every block `type` is one of the above; required fields present; enums valid.
4. Walkthrough/spot-the-bug line numbers within code bounds; quiz correct-counts per `multi` rule.
5. Code lines ≤ 72 chars (weak warning at 80: error).
6. Lesson has ≥1 quiz block; quiz question/choice counts within bounds.

## Soft rules (reviewer-enforced)
- Blocks alternate: never two long `text` blocks back-to-back — break with callout/code/interactive.
- 700–1,600 words of prose per lesson (excluding code, quiz, mission).
- At least one interactive block (walkthrough / predict-output / spot-the-bug / sandbox) per lesson.
- Every code sample must be correct, idiomatic, modern JS — a learner may paste it into an AI and ask about it.
