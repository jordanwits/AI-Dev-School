// Lesson 2-6 — Errors: When Things Go Wrong (On Purpose)
// Module 2: Following the Data
// Assumes all of module 0, module 1, and lessons 2-1 through 2-5
// (values/pipelines, scope, state, events, async/await/fetch).
// try/catch and stack traces are introduced fresh in this lesson.

export default {
  id: "2-6",
  title: "Errors: When Things Go Wrong (On Purpose)",
  minutes: 24,
  objectives: [
    "Read a stack trace top to bottom and find the line in your " +
      "own code that actually matters",
    "Read try/catch as \"attempt this, and if it fails, fall back " +
      "to that\"",
    "Recognize an empty catch block as a bug that hides real " +
      "problems instead of fixing them",
    "Hand an AI a verbatim error message instead of a paraphrase",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your app crashes. The screen — or the terminal, or your",
        "AI's chat window — fills with a wall of red text: a word",
        "you don't recognize, a file name, a pile of lines starting",
        "with `at`. Every instinct says *scroll past this and ask",
        "the AI to just fix it*.",
        "",
        "Don't. That wall of text is called a **stack trace**, and",
        "it's the single most useful paragraph your computer will",
        "ever hand you. It names the exact problem and the exact",
        "line it happened on. Learn to read the first few lines of",
        "it, and you'll diagnose more bugs before your AI even",
        "starts typing — and catch it when its diagnosis is wrong.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "An error is a message, not a mystery",
      body: [
        "\"It's broken\" feels like the machine being moody. It",
        "isn't. Somewhere in the code, a specific line decided the",
        "situation was bad enough to stop everything and report it —",
        "on purpose. That report has a name, a location, and a",
        "reason. Reading it is a skill, not a guess, and it's the",
        "fastest path from \"broken\" to \"here's exactly why.\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Errors are thrown — nobody just \"gets\" one",
        "",
        "When code hits a situation it can't sensibly continue from",
        "— dividing by a value that never arrived, asking for",
        "`.email` on something that doesn't exist yet — it can",
        "**throw** an error. Throwing isn't a crash happening *to*",
        "the program; it's the program actively raising its hand and",
        "saying \"stop, this can't be right.\"",
        "",
        "The moment a `throw` fires, the current function stops dead",
        "— not at the next line, immediately. That unfinished business",
        "gets handed up to whoever called that function, then up",
        "again to whoever called *that*, and so on, until either",
        "something catches it (more on that soon) or it reaches the",
        "very top with nobody watching for it — which is what",
        "actually crashes the program.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Throw",
      body: [
        "The moment code decides something has gone wrong enough to",
        "stop right now. `throw new Error(\"some message\")` is the",
        "line that does it. Once it fires, the function it's in",
        "stops immediately — nothing after that line runs — and the",
        "problem gets passed up the chain of callers looking for",
        "someone prepared to handle it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A stack trace is a call chain, printed backward",
        "",
        "When nobody catches a throw, your tool prints a **stack",
        "trace**: the message the error carried, followed by every",
        "function that was \"on the phone\" when it happened, most",
        "recent first. Think of it like a **chain of phone transfers**",
        "gone wrong: you called the front desk, who transferred you",
        "to billing, who transferred you to a specialist — and the",
        "specialist is the one who hung up. The trace lists that",
        "chain in reverse: specialist first, billing next, front desk",
        "last, so you can see exactly who handed the call to whom.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "A real stack trace, worth reading calmly",
      code: [
        "TypeError: Cannot read properties of undefined",
        "  (reading 'total')",
        "    at getOrderSummary (orders.js:14:22)",
        "    at placeOrder (checkout.js:8:16)",
        "    at Object.<anonymous> (checkout.js:22:1)",
        "    at Module._compile (node:internal/modules/cjs/loader:1105:14)",
        "    at Module._extensions..js (node:internal/modules/cjs/loader:1159:10)",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "**The message**, always first. Plain-ish English: some",
            "code tried to read `.total` off a value that turned out",
            "to be `undefined` (the \"never set\" value from lesson",
            "1-3).",
          ].join("\n"),
        },
        {
          line: 3,
          text: [
            "The **topmost frame** — the line where the throw",
            "actually happened. `orders.js:14` means line 14 of that",
            "file. This is almost always the first place to look.",
          ].join("\n"),
        },
        {
          line: 4,
          text: [
            "The next frame up: `placeOrder` in `checkout.js` called",
            "`getOrderSummary`. Reading down the trace shows you who",
            "called whom, one hop at a time.",
          ].join("\n"),
        },
        {
          line: 6,
          text: [
            "Lines mentioning `node:internal` are the tool's own",
            "internals loading your file — not code you wrote or can",
            "fix. This is the noise the curriculum keeps warning you",
            "about: skim past it.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Read top down, stop at your first line",
      body: [
        "You don't need every line of a trace. Read the message",
        "first. Then scan downward until you hit the topmost frame",
        "that names a file *you* wrote — that's almost always where",
        "the real story starts. Everything below it (other files of",
        "yours, then library or `node_modules` internals — the",
        "dependencies from lesson 1-1 you never edit) is context, not",
        "the culprit.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## try/catch: attempt this, fall back to that",
        "",
        "Not every throw should crash the whole app. **try/catch** is",
        "how code says: attempt something risky, and if it throws,",
        "run a fallback instead of dying. Picture a **safety net under",
        "a tightrope walker**: the walker still attempts the crossing",
        "(the `try`); if they slip, the net (the `catch`) is what",
        "actually catches them, and the show goes on instead of",
        "ending in disaster.",
        "",
        "The seam in that analogy: a real net catches *any* fall the",
        "same way. A `catch` block only runs the code you actually",
        "wrote inside it — if that code is empty, the walker still",
        "lands safely, but nobody notices they almost fell at all.",
        "You'll see exactly why that matters in a moment.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "js",
      title: "A throw, caught one level up",
      intro: [
        "A guest checks out without a membership. Watch what happens",
        "the instant the discount function throws — and where",
        "execution actually resumes.",
      ].join("\n"),
      code: [
        "function getDiscount(customer) {",
        "  if (!customer.isMember) {",
        "    throw new Error(\"Not a member\");",
        "  }",
        "  return 0.1;",
        "}",
        "",
        "function checkoutPrice(customer, subtotal) {",
        "  try {",
        "    const rate = getDiscount(customer);",
        "    return subtotal * (1 - rate);",
        "  } catch (error) {",
        "    console.log(`No discount: ${error.message}`);",
        "    return subtotal;",
        "  }",
        "}",
        "",
        "const guest = { isMember: false };",
        "const total = checkoutPrice(guest, 50);",
        "console.log(total);",
      ].join("\n"),
      steps: [
        {
          lines: [1, 6],
          title: "This function can refuse to answer",
          text: [
            "`getDiscount` looks like an ordinary function (lesson",
            "1-5): one input, one job. But line 3 means it can also",
            "throw instead of returning, if the customer isn't a",
            "member.",
          ].join("\n"),
        },
        {
          lines: [18, 19],
          title: "The call that starts everything",
          text: [
            "`guest` is `{ isMember: false }`. Calling",
            "`checkoutPrice(guest, 50)` sends `customer = guest` and",
            "`subtotal = 50` into the function below — nothing risky",
            "has happened yet.",
          ].join("\n"),
        },
        {
          lines: [9, 10],
          title: "The risky call is wrapped in try",
          text: [
            "Line 9 opens a `try` block: \"attempt the code inside",
            "here.\" Line 10 calls `getDiscount(customer)` — the",
            "attempt. If it throws, everything below it in the `try`",
            "is skipped.",
          ].join("\n"),
        },
        {
          lines: [2, 3],
          title: "The throw fires and stops getDiscount cold",
          text: [
            "Inside `getDiscount`, `!customer.isMember` is",
            "`!false`, which is `true`. Line 3 throws immediately —",
            "`getDiscount` stops that instant. It never reaches line",
            "5's `return 0.1`.",
          ].join("\n"),
        },
        {
          lines: [10, 12],
          title: "The throw jumps straight to catch",
          text: [
            "Back at line 10, the throw doesn't quietly hand back",
            "`undefined` — it skips line 11's `return` entirely and",
            "jumps directly into the `catch (error)` block on line",
            "12. `error` now holds the thrown `Error`, message and",
            "all.",
          ].join("\n"),
        },
        {
          lines: [13, 14],
          title: "The fallback runs instead",
          text: [
            "`error.message` is the string from line 3, `\"Not a",
            "member\"`. Line 13 logs `No discount: Not a member`.",
            "Line 14 returns `subtotal` unchanged — the guest still",
            "gets a price, just no discount.",
          ].join("\n"),
        },
        {
          lines: [19, 20],
          title: "Back at the call, nothing crashed",
          text: [
            "`total` becomes `50` — whatever the `catch` returned.",
            "Line 20 prints `50`. From outside `checkoutPrice`, you'd",
            "never know a throw happened at all unless you were",
            "watching the console.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The AI's best clue is the error itself — verbatim",
        "",
        "Here's the habit worth building today: when something",
        "throws, copy the *exact* message and stack trace into your",
        "AI tool. Not \"it says something about undefined,\" not \"there",
        "was an error on the orders page\" — the actual text, spelling",
        "and all.",
        "",
        "A paraphrase throws away the two things that make a trace",
        "useful: the precise wording (different error types mean",
        "different problems) and the file-and-line address of where",
        "it happened. An AI can often diagnose a bug correctly from",
        "the raw trace alone. Handed a vague summary instead, it's",
        "guessing right alongside you — except it will sound just as",
        "confident either way.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Confidence isn't diagnosis",
      body: [
        "An AI given a fuzzy description of an error will still",
        "produce a fluent, specific-sounding explanation — it's just",
        "less likely to be the *right* one. Paste the verbatim error",
        "text and you give it the same evidence you're looking at,",
        "instead of asking it to reconstruct that evidence from your",
        "memory of it.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "js",
      title: "The app didn't crash. That's the problem.",
      code: [
        "function loadCart(cartData) {",
        "  try {",
        "    return JSON.parse(cartData);",
        "  } catch (error) {",
        "  }",
        "}",
        "",
        "const cart = loadCart(\"not valid json\");",
        "console.log(`Your cart:`, cart);",
        "console.log(cart.items.length);",
      ].join("\n"),
      prompt: [
        "This crashes with a confusing error two lines after the",
        "real problem. Click the line hiding what actually went",
        "wrong.",
      ].join("\n"),
      buggyLines: [4],
      hint: [
        "`JSON.parse` (turns a JSON string back into data, from",
        "lesson 1-4) on text that isn't valid JSON really does",
        "throw. Something does catch that throw — but then what",
        "happens inside the catch block? Look at what's between the",
        "curly braces on lines 4 and 5.",
      ].join("\n"),
      explanation: [
        "Line 3's `JSON.parse(\"not valid json\")` throws, because",
        "that text isn't valid JSON. The `catch (error)` on line 4",
        "does catch it — but its block is empty. Nothing logs the",
        "error, nothing returns a fallback value. `loadCart`",
        "reaches its end with no `return` (lesson 1-5), so it hands",
        "back `undefined`. `cart` becomes `undefined`, and two lines",
        "later, `cart.items.length` throws a brand-new, more",
        "confusing error — reading `.items` off `undefined` — with",
        "zero trace of the original JSON problem. An empty catch",
        "doesn't prevent damage; it just moves the crash somewhere",
        "harder to explain, and deletes the one clue that would have",
        "explained it.",
      ].join("\n"),
      fixedCode: [
        "function loadCart(cartData) {",
        "  try {",
        "    return JSON.parse(cartData);",
        "  } catch (error) {",
        "    console.log(",
        "      `Could not load cart: ${error.message}`",
        "    );",
        "    return { items: [] };",
        "  }",
        "}",
        "",
        "const cart = loadCart(\"not valid json\");",
        "console.log(`Your cart:`, cart);",
        "console.log(cart.items.length);",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "An empty catch is the quietest bug there is",
      body: [
        "A `catch` block with nothing in it — or just a stray",
        "comment — compiles fine, runs fine, and never once tells you",
        "it's swallowing errors. It's one of the easiest things for an",
        "AI to write when it's told \"don't let this crash\": it wraps",
        "the risky part in try/catch and technically satisfies the",
        "ask, while quietly deleting the evidence of what went wrong.",
        "Every catch block should do *something* — log it, return a",
        "sensible fallback, or both.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Which best describes what happens the instant a line",
            "of code `throw`s an error?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The current function stops immediately, and " +
                "the error is handed up to whoever called it",
              correct: true,
              feedback: [
                "Right. Throwing isn't a warning that lets execution",
                "continue — the function stops that instant, and the",
                "problem propagates up the chain of callers looking",
                "for a catch.",
              ].join("\n"),
            },
            {
              text: "The program logs a note and continues on the " +
                "next line as if nothing happened",
              correct: false,
              feedback: [
                "That's what a `console.log` does, not a `throw`. A",
                "throw is much more drastic — it stops the current",
                "function cold, and nothing after it in that function",
                "runs, unless something catches it.",
              ].join("\n"),
            },
            {
              text: "The error is written to a file automatically, " +
                "then execution continues",
              correct: false,
              feedback: [
                "Throwing doesn't save anything to disk on its own.",
                "It stops the function and hands the problem upward —",
                "whether it gets logged anywhere depends on whether a",
                "`catch` block chooses to log it.",
              ].join("\n"),
            },
            {
              text: "Only functions with 'error' in their name are " +
                "allowed to throw",
              correct: false,
              feedback: [
                "Any function can throw, regardless of its name. A",
                "throw is a statement (`throw new Error(...)`) you can",
                "write anywhere a function decides it can't sensibly",
                "continue.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A `throw` is immediate and drastic: the function it's in",
            "stops that instant, skipping everything after it, and the",
            "problem gets passed up to whatever called that function —",
            "and up again from there — until something is watching for",
            "it with a `catch`, or it reaches the top and crashes the",
            "program.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI shows you this error. Reading it top to bottom,",
            "which line should you check first?",
          ].join("\n"),
          code: [
            "TypeError: Cannot read properties of null " +
              "(reading 'email')",
            "    at getUserEmail (userUtils.js:9:14)",
            "    at renderProfile (profile.js:31:20)",
            "    at node_modules/ui-kit/dist/render.js:204:11",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "`userUtils.js` line 9 — the topmost frame " +
                "written in the app's own code",
              correct: true,
              feedback: [
                "Right. It's the first frame in the trace, and it",
                "names a file you'd recognize as part of the app —",
                "exactly the \"stop at your first line\" rule from this",
                "lesson.",
              ].join("\n"),
            },
            {
              text: "The `node_modules` line, because it's listed " +
                "last so it must be the deepest, real cause",
              correct: false,
              feedback: [
                "`node_modules` holds a dependency's code (lesson",
                "1-1) — something you installed, not something you",
                "wrote or can fix. Its position at the bottom just",
                "means it was the earliest call in the chain, not that",
                "it's where your bug lives.",
              ].join("\n"),
            },
            {
              text: "`profile.js:31`, because that file was the " +
                "one open most recently",
              correct: false,
              feedback: [
                "The trace doesn't know or care what you had open —",
                "it lists actual function calls. `profile.js:31` is",
                "one hop further from where the throw fired than",
                "`userUtils.js:9` is.",
              ].join("\n"),
            },
            {
              text: "Only the message on line 1 — the file and " +
                "line numbers below it are just decoration",
              correct: false,
              feedback: [
                "The message tells you *what* went wrong; the frames",
                "below it tell you *where*. Skipping them throws away",
                "exactly the information that turns \"something's null\"",
                "into \"line 9 of userUtils.js is null.\"",
              ].join("\n"),
            },
          ],
          explanation: [
            "The message names the problem; the topmost frame in your",
            "own code names the crime scene. Here, `userUtils.js:9` is",
            "that frame — everything above it in the trace (there is",
            "nothing above it) would be code you wrote that's even",
            "closer to the throw, and everything below it is context",
            "about who called whom, ending in a dependency you never",
            "touch.",
          ].join("\n"),
        },
        {
          prompt: [
            "If `riskyStep()` throws, what runs next in this code?",
          ].join("\n"),
          code: [
            "try {",
            "  riskyStep();",
            "  console.log(\"step succeeded\");",
            "} catch (error) {",
            "  fallback();",
            "}",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: "`fallback()` runs immediately; " +
                "`console.log(\"step succeeded\")` is skipped",
              correct: true,
              feedback: [
                "Correct. The throw jumps straight out of the `try`",
                "block the instant it fires — any lines after",
                "`riskyStep()` inside that block, including the",
                "`console.log`, never run. Control lands in `catch`.",
              ].join("\n"),
            },
            {
              text: "Both the console.log line and fallback() run, " +
                "in that order",
              correct: false,
              feedback: [
                "A throw doesn't let the rest of the `try` block",
                "finish first. The instant `riskyStep()` throws,",
                "everything after it in the `try` — including that",
                "`console.log` — is skipped entirely.",
              ].join("\n"),
            },
            {
              text: "Nothing runs — the whole program stops right " +
                "there",
              correct: false,
              feedback: [
                "That's what would happen with no `catch` at all. This",
                "code has one, and its whole job is to keep the",
                "program running by handling the throw — `fallback()`",
                "runs precisely because something is watching.",
              ].join("\n"),
            },
            {
              text: "`riskyStep()` automatically retries until it " +
                "succeeds",
              correct: false,
              feedback: [
                "try/catch never retries anything on its own. It runs",
                "the risky code once; if that throws, it runs whatever",
                "you wrote in `catch` — one attempt, one fallback, no",
                "automatic retrying.",
              ].join("\n"),
            },
          ],
          explanation: [
            "try/catch means \"attempt this, and if it throws, run",
            "that instead\" — not \"attempt this, then also run the",
            "fallback afterward.\" The moment `riskyStep()` throws,",
            "every remaining line in the `try` block is skipped, and",
            "execution jumps straight into `catch`.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI's fix didn't work. It says \"I ran into an",
            "error, let me try a different approach\" but never",
            "shows you the actual error text. What's the smartest",
            "move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Ask it to paste the exact error message and " +
                "stack trace before trying anything else",
              correct: true,
              feedback: [
                "Exactly right. The verbatim error is the best",
                "evidence available — both of you should be looking",
                "at it before guessing at another fix.",
              ].join("\n"),
            },
            {
              text: "Tell it to keep trying different approaches " +
                "until one works",
              correct: false,
              feedback: [
                "That's guessing without evidence, for both of you.",
                "The error text likely says exactly what's wrong; without",
                "it, each new attempt is a shot in the dark instead of",
                "a diagnosis.",
              ].join("\n"),
            },
            {
              text: "Assume the error doesn't matter, since the AI " +
                "is already moving past it",
              correct: false,
              feedback: [
                "An error the AI glosses over is often the one thing",
                "worth stopping on. Moving on without reading it risks",
                "repeating the same mistake, or missing that the real",
                "fix is something else entirely.",
              ].join("\n"),
            },
            {
              text: "Restart the whole project from scratch",
              correct: false,
              feedback: [
                "Wildly disproportionate to \"an error happened once.\"",
                "Reading the actual error is a thirty-second step that",
                "usually points straight at the fix — no need to throw",
                "away working code over it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The error message and stack trace are the single richest",
            "clue in the whole exchange. Asking for it verbatim — not a",
            "summary — gives both you and the AI the same evidence to",
            "reason from, instead of continuing to guess.",
          ].join("\n"),
        },
        {
          prompt: [
            "A function has a try/catch where the catch block is",
            "completely empty. The app never crashes, but a feature",
            "silently does nothing. What's the most likely",
            "explanation?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "An error IS being thrown and caught, but the " +
                "empty catch throws away what it was",
              correct: true,
              feedback: [
                "Right — exactly the pattern from the spot-the-bug.",
                "Something is failing every time; the empty catch just",
                "hides it instead of reporting it.",
              ].join("\n"),
            },
            {
              text: "try/catch always prevents the code inside it " +
                "from running at all",
              correct: false,
              feedback: [
                "The opposite — code inside a `try` runs completely",
                "normally as long as nothing throws. try/catch only",
                "changes what happens *if* something goes wrong.",
              ].join("\n"),
            },
            {
              text: "Empty catch blocks are a sign the try succeeded " +
                "perfectly every time",
              correct: false,
              feedback: [
                "A `catch` block only runs when something in the",
                "`try` throws. If it's silently doing nothing, that's",
                "evidence a throw *is* happening — you just can't see",
                "it, because nothing inside `catch` reports it.",
              ].join("\n"),
            },
            {
              text: "The function must not actually have a catch " +
                "block, since nothing gets printed",
              correct: false,
              feedback: [
                "It can have a catch block and still print nothing —",
                "an empty one does exactly that. \"Nothing printed\"",
                "describes an empty catch perfectly; it doesn't rule",
                "one out.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Silently does nothing\" is the fingerprint of a caught",
            "error nobody reported. The try/catch is doing its job —",
            "preventing a crash — but an empty catch block throws away",
            "the one piece of information that would explain the",
            "silence: the error itself.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Break Something on Purpose",
      estMinutes: 20,
      scenario: [
        "The best way to trust your own reading of a stack trace is",
        "to read a real one before anyone explains it to you. You're",
        "going to cause an actual error in a project, diagnose it",
        "yourself, and only then compare notes with your AI tool.",
      ].join("\n"),
      steps: [
        [
          "Open one of your own AI-built projects. If you don't have",
          "one handy, ask your AI to scaffold a tiny script instead —",
          "a few functions that call each other is plenty.",
        ].join("\n"),
        [
          "Ask your AI to introduce one deliberate error that will",
          "throw when the code runs. Try a prompt like:",
          "",
          "```",
          "Add one small, deliberate bug somewhere in this code that",
          "will throw a real error when I run it. Don't tell me what",
          "it is or where — I want to find it myself.",
          "```",
        ].join("\n"),
        [
          "Run the code and let it crash. Resist the urge to react —",
          "just read the stack trace from the top, calmly, before",
          "doing anything else.",
        ].join("\n"),
        [
          "Write down three things: the error message, the topmost",
          "line of *your own* code in the trace, and your own guess",
          "at what's wrong — before you ask the AI anything.",
        ].join("\n"),
        [
          "Now hand the AI the exact error text and stack trace",
          "(copy-paste, not a summary) and ask it to diagnose the",
          "cause. Something like:",
          "",
          "```",
          "Here's the exact error and stack trace I got. Before",
          "fixing anything, explain what's causing it and point to",
          "the specific line.",
          "```",
        ].join("\n"),
        [
          "Compare your guess to the AI's diagnosis. Did you agree?",
          "If you disagreed, figure out which of you was actually",
          "right by checking the line it points to yourself.",
        ].join("\n"),
      ],
      checklist: [
        {
          id: "read-trace-first",
          text: "I read the stack trace myself before asking the " +
            "AI anything about it",
        },
        {
          id: "found-own-line",
          text: "I found the topmost line in the trace that was " +
            "my own code, not library noise",
        },
        {
          id: "guessed-before-asking",
          text: "I wrote down my own guess at the cause before " +
            "seeing the AI's diagnosis",
        },
        {
          id: "compared-diagnoses",
          text: "I compared my guess to the AI's explanation and " +
            "checked which one actually matched the code",
        },
      ],
      reflection: [
        "Did reading the trace yourself change how you evaluated the",
        "AI's explanation — were you able to tell right away if it",
        "was on the wrong track? And if your guess and the AI's",
        "diagnosis disagreed, how did you settle which one was right?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When something throws, paste the **exact** error message",
        "and stack trace into your AI tool — never a paraphrase. It's",
        "the best evidence either of you has.",
        "- Read a trace top-down and stop at the first line that's",
        "**your own code**. That's almost always where the real",
        "story starts; everything below it is context.",
        "- If a feature \"does nothing\" instead of crashing, suspect a",
        "**caught error nobody reported** — ask your AI to show you",
        "every catch block and confirm each one logs or handles the",
        "error, instead of silently swallowing it.",
        "- Before accepting an AI's fix for an error, ask it to state",
        "the **cause** in one sentence, referencing the actual line.",
        "\"I fixed it\" with no stated cause is a guess wearing a",
        "confident outfit.",
      ].join("\n"),
    },
  ],
};
