// Lesson 6-3 — Reading the Diff
// Module 6: Driving the AI
// Assumes modules 0-5 and lessons 6-1, 6-2. May reference the
// failure catalog (5-3), the brief/ask (6-1), and slicing (6-2).

export default {
  id: "6-3",
  title: "Reading the Diff",
  minutes: 24,
  objectives: [
    "Read a diff: tell removed, added, and context lines apart",
    "Run a 5-question review ritual on any change the AI makes",
    "Catch scope creep and a silently deleted line before accepting",
    "Use \"explain every line of this diff\" as a review prompt",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You asked your AI to add a discount code to checkout. It",
        "says \"Done!\" and shows you a wall of green and red lines.",
        "The feature works when you try it. So you accept.",
        "",
        "Three days later, empty carts are checking out for $0, and",
        "you have no idea when that started. It started here — in a",
        "line the AI *removed* while you were looking at the line it",
        "added. This lesson is about reading that wall of green and",
        "red well enough that nothing sneaks past you again.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "The diff is the one honest record",
      body: [
        "The AI's chat summary is a story it tells about its work.",
        "The **diff** is the work. It shows every single line that",
        "changed — including the ones the summary didn't mention.",
        "In lesson 6-2 you learned to keep each change small enough",
        "to review. The diff is *what* you review.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## What a diff actually is",
        "",
        "A **diff** (short for \"difference\") is a before-and-after",
        "picture of your code, showing only what changed. Instead of",
        "reprinting whole files, it marks each changed line with a",
        "symbol in the first column. Learn four marks and you can",
        "read any diff your tools produce:",
        "",
        "- A line starting with `-` (red) was **removed** — it was",
        "in the old version, and the AI took it out.",
        "- A line starting with `+` (green) was **added** — it's new",
        "in this change.",
        "- A line starting with a space (plain) is **context** — it",
        "didn't change. It's shown so you can see the neighborhood",
        "the edits landed in.",
        "- Lines with `---`, `+++`, and `@@` are **headers** — they",
        "name the file and point at which part of it you're looking",
        "at. More on those next.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "diff",
      title: "A diff, fully labeled",
      code: [
        "diff --git a/src/checkout.js b/src/checkout.js",
        "index 3a1f4c2..b7e9d10 100644",
        "--- a/src/checkout.js",
        "+++ b/src/checkout.js",
        "@@ -3,7 +3,8 @@ function orderTotal(items) {",
        "   for (const item of items) {",
        "     total += item.price * item.quantity;",
        "   }",
        "-  return total;",
        "+  const shipping = total > 50 ? 0 : 6;",
        "+  return total + shipping;",
        " }",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "The file header: which file changed. `a/` is the old",
            "version, `b/` is the new one — same file here.",
          ].join("\n"),
        },
        {
          line: 5,
          text: [
            "The hunk header. `@@ -3,7 +3,8 @@` means: starting at",
            "line 3, this chunk was 7 lines and is now 8.",
          ].join("\n"),
        },
        {
          line: 7,
          text: [
            "A context line (leading space). Unchanged — it's here",
            "just to show you where the edit sits.",
          ].join("\n"),
        },
        {
          line: 8,
          text: [
            "A removed line. The old code returned the bare total on",
            "this exact line; that line is now gone.",
          ].join("\n"),
        },
        {
          line: 10,
          text: [
            "An added line. Together with line 9, this replaces the",
            "removed `return` with a shipping-aware one.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "Read that diff as a sentence: \"one line that returned the",
        "plain total was removed, and two lines were added that work",
        "out shipping and return the total plus shipping.\" A removal",
        "paired with a nearby addition is the most common shape you'll",
        "see — it's how an edit to an existing line shows up, as an",
        "old line out and a new line in.",
        "",
        "The skill isn't reading the marks. It's knowing what to",
        "*ask* of what you read. That's the ritual.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The 5-question review ritual",
      body: [
        "Run these five questions, in order, on every diff before",
        "you accept it. Say them out loud if it helps — they take",
        "under a minute and catch most of what goes wrong:",
        "",
        "1. **Which files changed** — and did I expect each one?",
        "2. **What was removed?** Read every `-` line on its own.",
        "3. **Does each change serve the ask** — or is it uninvited?",
        "4. **Does anything touch data, security, or money?** Those",
        "lines get read twice.",
        "5. **What would I test first** to prove it works?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Question 2 is the one that saves you",
        "",
        "\"What was removed?\" feels almost too obvious to ask. It's",
        "the most valuable question on the list, because additions",
        "advertise themselves — you asked for them — while removals",
        "hide. The AI took something out to make room, or because it",
        "decided the line was in the way, and it rarely says so in",
        "the summary.",
        "",
        "This is **silent breakage** from the failure catalog in",
        "lesson 5-3: the AI fixed or added the thing you asked for",
        "and quietly broke something you didn't mention. The only",
        "place it shows up is the `-` lines. So read them deliberately,",
        "each one, and ask: *did I want this gone?*",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "diff",
      code: [
        "diff --git a/src/checkout.js b/src/checkout.js",
        "index a1b2c3d..e4f5a6b 100644",
        "--- a/src/checkout.js",
        "+++ b/src/checkout.js",
        "@@ -1,10 +1,9 @@",
        " function checkout(cart, user) {",
        "-  if (cart.length === 0) {",
        "-    throw new Error(\"Cannot check out an empty cart\");",
        "-  }",
        "   let total = 0;",
        "   for (const item of cart) {",
        "     total += item.price * item.quantity;",
        "   }",
        "-  return total;",
        "+  const isMember = user.tier === \"gold\";",
        "+  const discount = isMember ? total * 0.1 : 0;",
        "+  return total - discount;",
        " }",
      ].join("\n"),
      prompt: [
        "You asked for one thing: \"give gold members a 10% discount",
        "at checkout.\" The discount part looks right. Click the",
        "line(s) the AI removed that had nothing to do with your",
        "ask.",
      ].join("\n"),
      buggyLines: [7, 8, 9],
      hint: [
        "Four lines were removed here — three near the top and one",
        "lower down. One removal is a normal part of adding the",
        "discount (it swapped the old `return`). The other three",
        "removed a safety check you never asked to touch.",
      ].join("\n"),
      explanation: [
        "Lines 7–9 deleted a guard clause — the check that stopped an",
        "empty cart from checking out. Nothing in \"give gold members",
        "a discount\" called for removing it, so this is uninvited",
        "scope creep *and* a silent removal at once. And it fails",
        "quietly: with the guard gone, an empty cart no longer",
        "throws. The loop just adds up nothing, `total` stays `0`,",
        "the discount is `0`, and the function returns `0` — a $0",
        "checkout, with no error to warn you. The removal on line 14",
        "(`return total`) is fine; it was legitimately replaced by",
        "the discount-aware return on lines 15–17. This is exactly",
        "what question 2 of the ritual — \"what was removed?\" —",
        "exists to catch.",
      ].join("\n"),
      fixedCode: [
        "diff --git a/src/checkout.js b/src/checkout.js",
        "index a1b2c3d..c9d0e1f 100644",
        "--- a/src/checkout.js",
        "+++ b/src/checkout.js",
        "@@ -1,10 +1,12 @@",
        " function checkout(cart, user) {",
        "   if (cart.length === 0) {",
        "     throw new Error(\"Cannot check out an empty cart\");",
        "   }",
        "   let total = 0;",
        "   for (const item of cart) {",
        "     total += item.price * item.quantity;",
        "   }",
        "-  return total;",
        "+  const isMember = user.tier === \"gold\";",
        "+  const discount = isMember ? total * 0.1 : 0;",
        "+  return total - discount;",
        " }",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When the file list is the first red flag",
        "",
        "You don't always have to read code to catch a problem.",
        "Question 1 — which files changed — often does the work by",
        "itself. You asked to rename a button label, and the diff",
        "touches six files including something called",
        "`auth.js`? Stop there. Either the AI wandered far past the",
        "ask (scope creep, from lesson 5-3), or it knows something",
        "about your project that you don't. Both are worth a pause.",
        "",
        "A change that matches its ask is usually small and lands",
        "where you'd expect. When the footprint is bigger than the",
        "request, that mismatch is information — before you've read",
        "a single line of logic.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "\"Explain every line of this diff\"",
      body: [
        "When a diff is dense or touches something risky, hand it",
        "straight back with: **\"Explain every line of this diff,",
        "including anything you removed and why.\"** It's a legitimate,",
        "high-value prompt. You now read well enough to check the",
        "answer against the actual `-` and `+` lines — and if the",
        "explanation skips a removed line, that's the one to",
        "interrogate. Make it account for the reds, not just the",
        "greens.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "In a diff, what does a line beginning with `-` tell you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "That line was removed — it was in the old version and is now gone",
              correct: true,
              feedback: [
                "Right. A leading `-` marks a line the change took out.",
                "Reading every `-` line is question 2 of the ritual,",
                "and it's where silent removals hide.",
              ].join("\n"),
            },
            {
              text: "That line has a bug the AI flagged for you",
              correct: false,
              feedback: [
                "A diff isn't a bug report — the marks are purely",
                "before-and-after. `-` means \"removed,\" nothing about",
                "whether the line was good or bad. Judging that is your",
                "job.",
              ].join("\n"),
            },
            {
              text: "That line is a comment and gets ignored when the code runs",
              correct: false,
              feedback: [
                "You may be thinking of `//`, which starts a code",
                "comment. In a diff, the leading `-` is in a column to",
                "the left of the code and means the line was removed",
                "from the file.",
              ].join("\n"),
            },
            {
              text: "That line was added in this change",
              correct: false,
              feedback: [
                "Flipped. `+` (green) is added; `-` (red) is removed. An",
                "easy swap to make, and an expensive one — mixing them",
                "up means misreading what the change did.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The four marks: `-` removed, `+` added, leading space is",
            "unchanged context, and `---`/`+++`/`@@` are headers. A",
            "`-` line is code that used to be there and no longer is.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading this diff, what changed?",
          ].join("\n"),
          code: [
            "@@ -4,4 +4,4 @@ function priceLabel(cents) {",
            "   const dollars = cents / 100;",
            "-  return `$${dollars}`;",
            "+  return `$${dollars.toFixed(2)}`;",
            " }",
          ].join("\n"),
          lang: "diff",
          multi: false,
          choices: [
            {
              text: "The return now formats the number to two decimal places instead of returning it raw",
              correct: true,
              feedback: [
                "Correct. The `-` line returned the raw number; the `+`",
                "line runs `.toFixed(2)` first, so `4.5` becomes",
                "`\"4.50\"`. One line out, one line in — an edit to a",
                "single line.",
              ].join("\n"),
            },
            {
              text: "A new function `toFixed` was added to the file",
              correct: false,
              feedback: [
                "`.toFixed(2)` isn't a new function being defined — it's",
                "a built-in method being *called* on `dollars`. The",
                "only change is to the existing return line.",
              ].join("\n"),
            },
            {
              text: "The whole function was deleted and rewritten",
              correct: false,
              feedback: [
                "Only one line has a `-` and one has a `+`. The other",
                "lines (leading space) are unchanged context. A full",
                "rewrite would show every line as removed then added.",
              ].join("\n"),
            },
            {
              text: "Nothing changed — both lines return dollars",
              correct: false,
              feedback: [
                "They differ in a way that matters: the old line could",
                "return `$4.5`, the new one returns `$4.50`. When the",
                "`-` and `+` lines look similar, the difference between",
                "them is exactly the point of the change.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Compare the `-` line against the `+` line directly: the",
            "only difference is `.toFixed(2)`, which formats the",
            "number to two decimals. Everything with a leading space",
            "is untouched context.",
          ].join("\n"),
        },
        {
          prompt: [
            "You asked the AI to change a heading's color. The diff",
            "modifies three files, one of them `api/payments.js`. Which",
            "ritual question just earned its keep?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Question 1 (which files changed) — a color tweak shouldn't touch a payments file",
              correct: true,
              feedback: [
                "Exactly. A styling change landing in a payments file is",
                "a footprint that doesn't match the ask. You caught it",
                "from the file list alone, before reading any logic.",
              ].join("\n"),
            },
            {
              text: "Question 5 (what would I test first) — you'd test the payments page",
              correct: false,
              feedback: [
                "Testing comes after you've decided the change is",
                "plausible. The mismatch here is spotted earlier and",
                "more cheaply: the *file list* is already wrong for a",
                "color change. That's question 1.",
              ].join("\n"),
            },
            {
              text: "None — as long as the color is right, the extra files don't matter",
              correct: false,
              feedback: [
                "An unrequested edit to a payments file matters a great",
                "deal, even if the color also changed correctly. That's",
                "scope creep touching money — two ritual questions",
                "flag it at once. \"It looks right\" is not the bar.",
              ].join("\n"),
            },
            {
              text: "Question 2 (what was removed) — files were deleted",
              correct: false,
              feedback: [
                "Modifying a file isn't the same as removing lines from",
                "it, and nothing here says anything was deleted. The",
                "signal is *which files got touched at all* — that's",
                "question 1.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Question 1 catches scope creep at the coarsest level:",
            "before reading code, check whether the set of changed",
            "files matches the size and subject of your ask. A color",
            "change touching `api/payments.js` fails that check",
            "immediately.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which change in a diff most deserves you reading it twice",
            "and testing it first?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A change to the function that calculates how much a customer is charged",
              correct: true,
              feedback: [
                "Yes. That's money — the highest-stakes category in the",
                "ritual (question 4). A wrong total silently overcharges",
                "or undercharges real people, so it gets read twice and",
                "tested first.",
              ].join("\n"),
            },
            {
              text: "A change to the text on a marketing page",
              correct: false,
              feedback: [
                "Low stakes: if the wording is off, you see it and fix",
                "it, and nothing breaks in the meantime. It's worth a",
                "glance, but it isn't the line that deserves your",
                "closest read.",
              ].join("\n"),
            },
            {
              text: "A change that renames a variable from `x` to `count`",
              correct: false,
              feedback: [
                "A pure rename that doesn't alter behavior is about the",
                "safest change there is — and clearer names help future",
                "reads. Not the one to scrutinize hardest.",
              ].join("\n"),
            },
            {
              text: "A change that adds a blank line for spacing",
              correct: false,
              feedback: [
                "Whitespace can't change what the code does. Real, but",
                "harmless. Question 4 points you at data, security, and",
                "money — not formatting.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Question 4 sorts changes by stakes. Anything touching",
            "data, security, or money can do quiet, expensive damage,",
            "so those lines get a second read and a test before you",
            "accept. Cosmetic changes fail loudly and cheaply — a",
            "glance is enough.",
          ].join("\n"),
        },
        {
          prompt: [
            "You hand a diff back with \"explain every line, including",
            "anything you removed.\" The reply walks through all the",
            "`+` lines but never mentions the `-` line you can see was",
            "removed. What's the right read?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The skipped removal is exactly the line to ask about next",
              correct: true,
              feedback: [
                "Right. You can read the diff yourself, so you know a",
                "line was removed. An explanation that quietly omits it",
                "is a flag, not a reassurance — point at that `-` line",
                "and ask specifically why it went.",
              ].join("\n"),
            },
            {
              text: "The explanation is complete, since only added lines really matter",
              correct: false,
              feedback: [
                "Removed lines matter as much as added ones — a deleted",
                "guard clause is invisible in the `+` lines but can",
                "break your app. An explanation that skips the reds is",
                "incomplete by definition.",
              ].join("\n"),
            },
            {
              text: "The AI's explanation proves the removal was safe",
              correct: false,
              feedback: [
                "An explanation is generated text, not proof — and this",
                "one didn't even address the removal. Never let a",
                "confident summary substitute for the `-` lines you can",
                "read with your own eyes.",
              ].join("\n"),
            },
            {
              text: "You should re-run the whole prompt from scratch",
              correct: false,
              feedback: [
                "No need to start over. You've narrowed it to one",
                "specific line the explanation dodged — the efficient",
                "move is to ask about that exact removal, not redo",
                "everything.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Explain every line\" is only useful because you can check",
            "the answer against the diff. When the explanation covers",
            "the additions but silently skips a removal you can see,",
            "the gap points straight at the line worth interrogating.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Review the **diff**, not the summary. The chat tells you",
        "a story; the `-` and `+` lines are what actually happened.",
        "- Run the **5 questions** every time: which files, what was",
        "removed, does each change serve the ask, anything touching",
        "data/security/money, and what you'd test first.",
        "- Read the **`-` lines** on purpose. Additions were your",
        "idea; removals are where the AI quietly changed something",
        "you didn't ask about.",
        "- When a diff is dense or risky, tell your AI: **\"explain",
        "every line, including anything you removed and why\"** — then",
        "check its answer against the reds and greens you can now",
        "read for yourself.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Run the ritual on your next real change",
      estMinutes: 15,
      scenario: [
        "The next time you have your AI make a real change in one of",
        "your projects, don't accept it on sight. Put the 5-question",
        "ritual between the AI's \"Done!\" and your acceptance, and",
        "keep score of what it catches.",
      ].join("\n"),
      steps: [
        "Ask your AI for a small, real change — ideally one thin " +
          "slice, the way you practiced in lesson 6-2. When it's " +
          "done, open the diff instead of just trying the feature.",
        "Question 1 — files: list every file the diff changed. " +
          "Did you expect each one? Note any that surprise you.",
        "Question 2 — removals: read every `-` line out loud, on " +
          "its own. For each, answer: did I want this gone?",
        "Question 3 — the ask: go change by change and ask " +
          "whether each serves your request, or snuck in uninvited.",
        "Questions 4 and 5 — stakes and proof: flag anything " +
          "touching data, security, or money for a second read, " +
          "then name the one thing you'd test first.",
        "If anything looked off, hand the diff back with this " +
          "prompt and read the reply against the lines you can " +
          "see:\n\n```\nExplain every line of this diff, " +
          "including\nanything you removed and why.\n```",
      ],
      checklist: [
        {
          id: "opened-diff",
          text: "I reviewed the actual diff, not just the AI's summary",
        },
        {
          id: "read-removals",
          text: "I read every removed (-) line and judged each one",
        },
        {
          id: "checked-files",
          text: "I confirmed each changed file was one I expected",
        },
        {
          id: "flagged-stakes",
          text: "I flagged any change touching data, security, or money",
        },
        {
          id: "named-test",
          text: "I named the first thing I'd test before accepting",
        },
      ],
      reflection: [
        "Did the ritual surface anything you'd have accepted on",
        "sight — an extra file, a quiet removal, an uninvited",
        "\"improvement\"? If it caught nothing this time, which of the",
        "five questions do you most expect to earn its keep later?",
      ].join("\n"),
    },
  ],
};
