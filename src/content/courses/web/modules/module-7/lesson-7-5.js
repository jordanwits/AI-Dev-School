// Lesson 7-5 — Code Smell: Recognizing Bad AI Output
// Module 7: Quality and Safety
// Assumes modules 0-6 and lessons 7-1 through 7-4. Knows:
// functions, return, side effects (1-5), dependencies and
// node_modules (1-1), package.json and "should this be a
// dependency" (4-3), the failure catalog incl. overengineering
// and scope creep (5-3), reading diffs and the 5-question
// ritual (6-3), the cleanup/interrogation habit (6-4), tests as
// tripwires (7-2), the security pass (7-3), and premature
// optimization as an overengineering flavor (7-4). No git yet
// (8-1) — this lesson doesn't ask the learner to commit anything.

export default {
  id: "7-5",
  title: "Code Smell: Recognizing Bad AI Output",
  minutes: 24,
  objectives: [
    "Name seven smells a non-writer can still spot in working code",
    "Explain why smelly-but-working code makes future AI changes " +
      "more likely to fail",
    "Find duplicated logic, dead code, and commented-out corpses " +
      "in a real file",
    "Ask an AI to simplify code without changing what it does",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI finishes a feature. You click through it, the",
        "numbers are right, nothing throws an error. You'd call",
        "that done. But open the file and you find the same three",
        "lines of math copied into two different functions, a",
        "function nobody ever calls, and a chunk of old code sitting",
        "there commented out like a ghost. None of that breaks",
        "anything today. All of it is going to bite you later.",
        "",
        "\"It works\" is the floor. This lesson is about the bar above",
        "it — the handful of things wrong with a file that a human",
        "who has never written a line of code can still learn to",
        "spot by reading alone.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Smelly code is where your next AI change goes to die",
      body: [
        "You're not reading for elegance. You're reading because",
        "messy code makes the *next* AI change worse. A duplicated",
        "block means a future fix that only gets applied to one",
        "copy. A file doing five unrelated jobs means the AI reads",
        "more than it needs to and mixes up what it's touching.",
        "Smell-spotting protects every change you haven't asked for",
        "yet.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## What a \"smell\" actually means",
        "",
        "A **code smell** is something about working code that",
        "signals a problem, without being a bug itself. The word is",
        "deliberate: nothing is technically wrong, the way spoiled",
        "milk hasn't necessarily made you sick yet — but the smell",
        "is a warning worth trusting. A smelly file runs fine today",
        "and turns into a mess the next time anyone, human or AI,",
        "has to change it.",
        "",
        "The reason this matters *especially* for AI output: an",
        "assistant writing new code has to read the old code first",
        "to know where things go and what already exists. Feed it a",
        "clean file and it makes a clean, small change. Feed it a",
        "smelly one and it's reading duplicated logic, a misleading",
        "name, and a dead function — and it's now more likely to",
        "misjudge which copy to edit, or add a *third* copy instead",
        "of noticing there were already two.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Code smell",
      body: [
        "Something about working code that's a warning sign, not a",
        "bug — the code runs and produces the right answer, but its",
        "shape makes future changes more likely to go wrong.",
        "Duplication, dead code, and misleading names are all",
        "smells: harmless right now, expensive later.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Seven smells you can spot without writing a line",
        "",
        "You don't need to know how to fix any of these to catch",
        "them. Each one is recognizable from its *shape* on the",
        "page:",
        "",
        "- **Duplication** — the same few lines, copied into two or",
        "three places instead of written once and reused. The tell:",
        "you can find a near-identical block twice by eye.",
        "- **God files** — one file quietly doing five unrelated",
        "jobs (formatting, math, saving, emailing, logging) instead",
        "of one focused job. The tell: you can't summarize the file",
        "in one sentence.",
        "- **Dead code** — a function that's fully written but that",
        "nothing in the file ever calls. The tell: search the",
        "function's name — it only shows up once, where it's",
        "defined.",
        "- **Magic numbers** — a raw number like `0.0825` or `4.99`",
        "buried in a calculation with nothing saying what it means.",
        "The tell: you'd have to guess, or ask, what the number is",
        "*for*.",
        "- **Misleading names** — a variable or function named",
        "`data`, `getStuff`, or `handleThing` that tells you nothing",
        "about its actual job. The tell: the name could describe",
        "almost anything.",
        "- **Commented-out corpses** — old code left in place behind",
        "`//`, neither running nor deleted. The tell: a block that",
        "looks like code but is grayed out or prefixed with comment",
        "marks.",
        "- **Dependency pile-up** — pulling in a whole external",
        "package (a dependency, from lessons 1-1 and 4-3) for one",
        "tiny thing plain JavaScript already does alone. The tell:",
        "an import at the top that's used for a single, simple",
        "call.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "These are AI leftovers, not AI mistakes",
      body: [
        "Most smells aren't the AI getting something *wrong* — the",
        "code still runs correctly. They're leftovers: an old",
        "attempt it didn't clean up, a name it picked fast, a helper",
        "from a package because that's the typical way similar code",
        "gets written. Recognizing the shape matters more than",
        "judging the cause.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading a real one",
        "",
        "Below is a small order-total file. Try it yourself and the",
        "numbers come out right — for the order shown, the total",
        "prints as `64.95`. It has at least seven of the smells from",
        "the list above sitting in thirty-three lines. Read it before",
        "the interactive below asks you to click on any of them.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "js",
      title: "Working, and full of warning signs",
      code: [
        "import _ from \"lodash\";",
        "",
        "function getStuff(order) {",
        "  const raw = order.price * order.qty;",
        "  const tax = raw * 0.0825;",
        "  const shipping = raw > 50 ? 0 : 4.99;",
        "  return _.round(raw + tax + shipping, 2);",
        "}",
        "",
        "function printReceipt(order) {",
        "  const raw = order.price * order.qty;",
        "  const tax = raw * 0.0825;",
        "  const shipping = raw > 50 ? 0 : 4.99;",
        "  const total = raw + tax + shipping;",
        "  console.log(`Total: $${total.toFixed(2)}`);",
        "}",
        "",
        "function applyGiftCard(order, cardBalance) {",
        "  const total = getStuff(order);",
        "  return total - cardBalance;",
        "}",
        "",
        "// function applyOldDiscount(order) {",
        "//   const raw = order.price * order.qty;",
        "//   return raw * 0.9;",
        "// }",
        "",
        "function logOrder(order) {",
        "  console.log(\"order placed:\", order);",
        "}",
        "",
        "const data = getStuff({ price: 20, qty: 3 });",
        "console.log(data);",
      ].join("\n"),
      prompt: [
        "This file runs correctly — the printed total is right.",
        "It's still full of smells. Click the **worst three**: the",
        "ones most likely to cause a real problem the next time",
        "someone (human or AI) changes this file.",
      ].join("\n"),
      buggyLines: [11, 23, 28],
      hint: [
        "Look for a block of math that appears twice, a whole",
        "function whose name never shows up anywhere else in the",
        "file, and lines that look like code but start with `//`.",
      ].join("\n"),
      explanation: [
        "**Line 11** sits inside a second, near-identical copy of",
        "the tax-and-shipping math already written in",
        "`getStuff` (lines 4–6). That's **duplication**, and it's",
        "the worst smell here: change the tax rate one day and",
        "you'll almost certainly update `getStuff` and forget",
        "`printReceipt` sits right next to it with the old rate",
        "still baked in. Nothing throws an error — the receipt just",
        "quietly starts printing the wrong total.",
        "",
        "**Line 23** opens `applyOldDiscount`, a whole function",
        "that's commented out — not deleted, not running, just",
        "sitting there. That's a **commented-out corpse**. It adds",
        "nothing today, but it clutters every future read of this",
        "file, and it invites confusion about whether it's meant to",
        "come back.",
        "",
        "**Line 28** defines `logOrder`, which nobody in this file",
        "ever calls. That's **dead code** — search for `logOrder(`",
        "as a call and you won't find one. A function you can",
        "define but never see used is a strong signal it's a leftover",
        "from an earlier version of the feature.",
        "",
        "The file has more smells than these three, and they matter",
        "too, even without a click of their own: `0.0825` and `4.99`",
        "are **magic numbers** repeated raw with no name explaining",
        "what they are; `getStuff` and `data` are **misleading",
        "names** that tell you nothing about totals or receipts; and",
        "line 1 pulls in the entire `lodash` package (a dependency,",
        "from lessons 1-1 and 4-3) just to round one number, which",
        "plain JavaScript can round on its own — as the fixed",
        "version shows, with `Math.round` and a small `* 100 / 100`",
        "step, no package needed. None of the seven stopped the file",
        "from working. All seven make the next change to it riskier.",
      ].join("\n"),
      fixedCode: [
        "const TAX_RATE = 0.0825;",
        "const FREE_SHIPPING_THRESHOLD = 50;",
        "const SHIPPING_COST = 4.99;",
        "",
        "function orderTotal(order) {",
        "  const raw = order.price * order.qty;",
        "  const tax = raw * TAX_RATE;",
        "  const shipping =",
        "    raw > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;",
        "  return Math.round((raw + tax + shipping) * 100) / 100;",
        "}",
        "",
        "function printReceipt(order) {",
        "  const total = orderTotal(order);",
        "  console.log(`Total: $${total.toFixed(2)}`);",
        "}",
        "",
        "function applyGiftCard(order, cardBalance) {",
        "  return orderTotal(order) - cardBalance;",
        "}",
        "",
        "const total = orderTotal({ price: 20, qty: 3 });",
        "console.log(total);",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The dependency smell deserves one more sentence",
        "",
        "Line 1 of that file — `import _ from \"lodash\"` — is worth",
        "slowing down on, because it slides right past most reads.",
        "Nothing about importing a package looks wrong; you do it",
        "all the time for real reasons. The smell isn't the import",
        "itself, it's the *ratio*: one huge, general-purpose library",
        "pulled in for a single call that a built-in already",
        "handles. Every dependency is code you didn't write and now",
        "have to trust, download, and keep updated (the",
        "supply-chain caution from lesson 4-3). One unnecessary one",
        "is a rounding error in your project's weight. Ten of them,",
        "across ten small features, is a real cost.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Smell hunting isn't the same as bug hunting",
      body: [
        "Don't confuse this lesson with lesson 7-1's bug families or",
        "7-4's performance sins. A smell doesn't produce a wrong",
        "answer or a slow page today — the file above prints the",
        "correct total. You're not asking \"does this work?\" You're",
        "asking \"will this shape cause a problem the next time",
        "something changes?\" Different question, different lesson.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The one prompt that cleans this up",
        "",
        "You don't have to describe each smell by name to get code",
        "like this fixed. One request does almost all of the work:",
        "**\"Simplify this file without changing its behavior, and",
        "list everything you changed.\"** That second half matters as",
        "much as the first. \"Simplify\" alone invites the AI to",
        "quietly change what the code *does* along the way —",
        "exactly the kind of unrequested change lesson 6-3 taught you",
        "to catch in a diff. Asking it to list every change gives you",
        "something concrete to check against the file you already",
        "read, line by line, the same way you'd review any other",
        "diff.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "After the cleanup, review it like any other change",
      body: [
        "A cleanup diff gets the same treatment as a feature diff.",
        "Run the 5-question ritual from lesson 6-3 on it: which",
        "files changed, what was removed, does each edit serve",
        "\"simplify without changing behavior,\" anything touching",
        "data or money, and what you'd test first to confirm nothing",
        "moved. \"Cleanup\" is not a free pass — it's still a change",
        "you didn't write, reviewed the same way as any other.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A file's total-calculating logic is copied, nearly",
            "identical, into three different functions. What's the",
            "risk, specifically?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A future rule change (like a new tax rate) might " +
                "get updated in some copies and missed in others",
              correct: true,
              feedback: [
                "Right. Duplication's real cost isn't today's output",
                "— it's tomorrow's edit. Three copies means three",
                "places to remember to change, and catching only one",
                "or two happens all the time.",
              ].join("\n"),
            },
            {
              text: "The file will run slower because of the extra lines",
              correct: false,
              feedback: [
                "A few duplicated lines have no meaningful effect on",
                "speed — that's a performance question (lesson 7-4),",
                "and not the reason duplication is a smell. The risk",
                "is future edits missing a copy, not runtime speed.",
              ].join("\n"),
            },
            {
              text: "The code will throw an error the next time it runs",
              correct: false,
              feedback: [
                "Duplicated logic that's currently correct keeps",
                "running correctly — nothing about copying a block",
                "makes it throw. The danger shows up later, as a",
                "silent mismatch, not as an immediate crash.",
              ].join("\n"),
            },
            {
              text: "Nothing — as long as each copy currently gives the " +
                "right answer, it doesn't matter",
              correct: false,
              feedback: [
                "That's the trap of judging by \"it works.\" All three",
                "copies can be correct right now and still be a real",
                "problem, because the next change to the rule they",
                "encode has three places to land instead of one.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Duplication is dangerous precisely because it looks",
            "fine today. Every copy currently agrees. The smell is",
            "about the next change: a human or an AI updates the",
            "rule in one place, has no way of knowing two more copies",
            "exist, and now the app disagrees with itself.",
          ].join("\n"),
        },
        {
          prompt: [
            "You search a file for every place a function's name",
            "appears, and it only shows up once — where it's",
            "defined. What smell is this?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Dead code",
              correct: true,
              feedback: [
                "Right. A function that's fully written but never",
                "called anywhere is dead code — the exact test is",
                "searching its name and finding only the definition,",
                "no calls.",
              ].join("\n"),
            },
            {
              text: "A hallucinated API",
              correct: false,
              feedback: [
                "A hallucinated API (from lesson 5-3) is a call to a",
                "method that doesn't exist at all, and it throws the",
                "moment it runs. A function that exists, is spelled",
                "correctly, and never gets called anywhere is dead",
                "code, not a hallucination.",
              ].join("\n"),
            },
            {
              text: "A magic number",
              correct: false,
              feedback: [
                "A magic number is an unexplained raw value like",
                "`4.99` buried in math — nothing to do with whether a",
                "function gets called. An unused function is dead",
                "code.",
              ].join("\n"),
            },
            {
              text: "Scope creep",
              correct: false,
              feedback: [
                "Scope creep (from lesson 5-3) is extra, unrequested",
                "work riding along with a change you asked for. An",
                "unused function sitting quietly in a file, with no",
                "recent change involved, is dead code instead.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The one-line test for dead code: search the function's",
            "name across the file. If it only appears where it's",
            "defined, with no `functionName(...)` call anywhere,",
            "nothing in the program ever runs it.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which of these is a **magic number**?",
          ].join("\n"),
          code: [
            "const SHIPPING_COST = 4.99;",
            "const total = raw + SHIPPING_COST;",
            "const otherTotal = raw + 4.99;",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: "The bare `4.99` in `raw + 4.99`",
              correct: true,
              feedback: [
                "Right. That `4.99` has no name attached at the spot",
                "it's used — you'd have to guess or go hunting to",
                "know it's a shipping cost. The line above it, using",
                "`SHIPPING_COST`, is the same value with the smell",
                "already fixed.",
              ].join("\n"),
            },
            {
              text: "`SHIPPING_COST` in the first line",
              correct: false,
              feedback: [
                "That's the opposite of a magic number — giving the",
                "value `4.99` a name that says what it means is",
                "exactly how you avoid this smell.",
              ].join("\n"),
            },
            {
              text: "`raw` in either total line",
              correct: false,
              feedback: [
                "`raw` is a named variable, not an unexplained literal",
                "value — nothing magic about it. The smell is about a",
                "bare number sitting in an expression with no label.",
              ].join("\n"),
            },
            {
              text: "Both totals, since they compute the same thing " +
                "twice",
              correct: false,
              feedback: [
                "Computing something twice a different way would be a",
                "duplication question, not this one. Only one of",
                "these three lines has an unexplained raw number sitting",
                "directly in the math.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A magic number is a literal value dropped straight into",
            "a calculation with nothing nearby explaining what it",
            "represents. Giving it a name — `SHIPPING_COST` instead",
            "of a bare `4.99` — is the fix, and you can see both the",
            "smell and its cure sitting side by side in this snippet.",
          ].join("\n"),
        },
        {
          prompt: [
            "You ask your AI to \"simplify this file.\" It comes back",
            "shorter, and also quietly changes the shipping rule for",
            "orders over $50. What should you have asked instead?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "\"Simplify this file without changing its " +
                "behavior, and list everything you changed\"",
              correct: true,
              feedback: [
                "Exactly. \"Without changing behavior\" is the",
                "constraint that rules out a rewritten shipping rule,",
                "and \"list everything you changed\" gives you a",
                "concrete list to check against the file, the same",
                "way you'd read any diff.",
              ].join("\n"),
            },
            {
              text: "\"Rewrite this file completely from scratch\"",
              correct: false,
              feedback: [
                "That's an even wider invitation to change behavior,",
                "not a narrower one — a full rewrite is the last thing",
                "you want when the goal is cleaning up shape while",
                "keeping the answers identical.",
              ].join("\n"),
            },
            {
              text: "\"Make this file shorter\"",
              correct: false,
              feedback: [
                "Length alone doesn't protect behavior — a shorter",
                "file can absolutely compute something different.",
                "You need the explicit constraint that behavior stays",
                "the same, plus a list of changes to check.",
              ].join("\n"),
            },
            {
              text: "Nothing — a shorter file is always an improvement",
              correct: false,
              feedback: [
                "A shorter file that quietly gives different answers",
                "isn't an improvement, it's a new bug wearing a",
                "cleanup's clothes. Fewer lines is not the goal —",
                "identical behavior in a cleaner shape is.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Simplify\" by itself doesn't protect behavior — it just",
            "asks for less code, and less code can compute a",
            "different answer. Naming the constraint (\"without",
            "changing behavior\") and asking for a change list turns",
            "a vague cleanup request into one you can actually check.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI hands back a cleaned-up version of a file you",
            "asked it to simplify. What's the right next move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Run the same 5-question diff ritual you'd use on " +
                "any other change",
              correct: true,
              feedback: [
                "Right. A cleanup is still a change you didn't write",
                "line by line. Which files, what was removed, does",
                "each edit serve \"simplify without changing behavior,\"",
                "anything touching data or money, and what you'd test",
                "first — the ritual from lesson 6-3 applies exactly as",
                "it does to a feature.",
              ].join("\n"),
            },
            {
              text: "Accept it immediately, since cleanups can't " +
                "introduce new bugs",
              correct: false,
              feedback: [
                "A cleanup rewrites logic just like a feature does —",
                "it can absolutely introduce a new bug, or quietly",
                "change an answer, the same as any other AI change.",
                "\"It's just a cleanup\" isn't a reason to skip review.",
              ].join("\n"),
            },
            {
              text: "Skip review, since you already know what the old " +
                "file did",
              correct: false,
              feedback: [
                "Knowing the old behavior is useful, but it doesn't",
                "tell you whether the *new* file still matches it —",
                "you still need to check, the same way you'd check",
                "any diff against your expectations.",
              ].join("\n"),
            },
            {
              text: "Only check that the file is shorter than before",
              correct: false,
              feedback: [
                "Length isn't the measure of a good cleanup — a",
                "shorter file that computes something different is a",
                "regression wearing a cleanup's clothes. Review the",
                "actual changes, not the line count.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Cleanup\" is not a category of change that skips",
            "review — it's still code you didn't write, produced by",
            "the same AI that can hallucinate, creep in scope, or",
            "break something silently. The 5-question ritual from",
            "lesson 6-3 applies to every diff, including this one.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- After any AI feature \"works,\" open the file and skim for",
        "the seven smells: duplication, god files, dead code, magic",
        "numbers, misleading names, commented-out corpses, and an",
        "import that's overkill for what it's used for.",
        "- Ask, plainly: **\"simplify this file without changing its",
        "behavior, and list everything you changed.\"** The second",
        "half of that sentence is what makes the first half safe.",
        "- Review a cleanup diff exactly like a feature diff — run",
        "the 5-question ritual from lesson 6-3. \"It's just a",
        "cleanup\" is not an exemption from reading it.",
        "- Treat duplication as the highest-priority smell to fix",
        "before the next change lands. It's the one most likely to",
        "quietly split into a real bug the moment a rule changes.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Run the smell checklist on your own code",
      estMinutes: 20,
      scenario: [
        "Pick one file from a real project of yours that you know",
        "works — a feature you've already shipped or tested. You're",
        "going to hunt it for smells, commission a cleanup, and",
        "review that cleanup like any other change.",
      ].join("\n"),
      steps: [
        "Open one working file from your own project. Read it " +
          "and, by yourself, list every smell you can find from " +
          "the seven in this lesson: duplication, a god file, " +
          "dead code, magic numbers, misleading names, " +
          "commented-out corpses, dependency pile-up.",
        "Hand the same file to your AI tool with this prompt:\n\n" +
          "```\nReview this file for code smells: duplication,\n" +
          "dead code, magic numbers, misleading names,\n" +
          "commented-out code, and unnecessary dependencies.\n" +
          "List what you find and where.\n```",
        "Compare its list against your own. Note anything it " +
          "found that you missed, and anything you found that " +
          "it didn't mention.",
        "Now ask it to act: \"Simplify this file without " +
          "changing its behavior, and list everything you " +
          "changed.\"",
        "Review the resulting diff using the 5-question ritual " +
          "from lesson 6-3: which files changed, what was " +
          "removed, does each edit serve the \"no behavior " +
          "change\" ask, anything touching data or money, and " +
          "what you'd test first.",
        "Run whatever you'd normally run — the app, a test, a " +
          "manual click-through — and confirm the feature still " +
          "behaves exactly as it did before the cleanup.",
      ],
      checklist: [
        {
          id: "own-list",
          text: "I listed smells myself before asking the AI for its" +
            " list",
        },
        {
          id: "compared-lists",
          text: "I compared my list against the AI's and noted the " +
            "differences",
        },
        {
          id: "asked-no-behavior-change",
          text: "I explicitly asked for simplification without " +
            "changed behavior, plus a change list",
        },
        {
          id: "ran-ritual",
          text: "I reviewed the cleanup diff with the 5-question " +
            "ritual from lesson 6-3",
        },
        {
          id: "verified-behavior",
          text: "I confirmed the feature still works the same way " +
            "after the cleanup",
        },
      ],
      reflection: [
        "Which smell was hardest to spot on your own — the one you",
        "only caught after the AI pointed it out, or vice versa?",
        "Did the cleanup diff change anything you didn't expect,",
        "and did the ritual catch it before you accepted?",
      ].join("\n"),
    },
  ],
};
