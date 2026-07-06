// Lesson 5-4 — Plausible vs Correct
// Module 5: How AI Writes Code
// Assumes modules 0-4 and lessons 5-1 through 5-3: prediction over
// training patterns (5-1), the context window (5-2), and the six
// failure modes incl. silent breakage and scope creep (5-3). Also
// leans on functions/return (1-5), null vs undefined (1-3),
// for...of (1-6), and throw/stack traces (2-6). Nothing from
// module 6 onward (no diffs, no review ritual, no briefs yet).

export default {
  id: "5-4",
  title: "Plausible vs Correct",
  minutes: 22,
  objectives: [
    "Explain why AI code that looks clean isn't automatically code " +
      "that works",
    "Explain why \"it ran with no error\" only proves it worked for " +
      "the one input you tried",
    "Distinguish the happy path from edge cases like an empty " +
      "list or a missing user",
    "Apply a trust gradient: review boilerplate lightly, business " +
      "logic carefully, and money/security/deletion always",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI for a function that averages your order",
        "values. It hands back six clean lines: a loop, a running",
        "total, one clear `return` at the end. No stray comments, no",
        "weird names, nicely indented. You run it on your test data",
        "and it prints the right number. You move on.",
        "",
        "Then your store has a slow morning with zero orders yet, and",
        "the dashboard shows `NaN` where a number should be. The",
        "function didn't get worse overnight. It was never actually",
        "checked against the one input that mattered most — nothing",
        "at all.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "This is the lesson that changes how you look at output",
      body: [
        "Every lesson in this module so far has been about the AI's",
        "*process* — how it predicts (5-1), what it can see (5-2),",
        "and how it fails (5-3). This one is about your process: the",
        "stance you take the instant it hands you something. Not",
        "\"does this look right,\" but \"what would prove this is",
        "right, and have I checked that yet?\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Fluent isn't the same claim as correct",
        "",
        "Lesson 5-1 covered the core mechanic: an LLM predicts the",
        "**most likely** next piece of code, based on enormous piles",
        "of code it trained on. That single fact explains something",
        "important about *how AI code looks*: the most likely code is",
        "also, almost by definition, the most *normal*-looking code.",
        "Sensible names. Standard shape. No stray edges.",
        "",
        "That's genuinely useful — it's why AI-written code is usually",
        "readable. But \"this is the most typical way to write a",
        "function like this\" and \"this function handles every input",
        "it will ever receive\" are two completely different claims.",
        "The model is optimizing for the first one. Nobody is",
        "optimizing for the second unless you ask.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Edge case",
      body: [
        "An input that's valid but unusual — the kind a demo run",
        "rarely hits by accident. An empty list instead of a full",
        "one. A missing or logged-out user instead of a real one. A",
        "network request that fails instead of succeeding. The",
        "opposite is the **happy path**: the normal, expected input",
        "that a function is clearly built for and gets tested",
        "against first, if it gets tested at all.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## \"It ran\" is a much smaller claim than it sounds like",
        "",
        "Here's a trap worth naming directly: **code running without",
        "an error is not the same as code being correct.** It only",
        "means the specific input you happened to try didn't hit",
        "anything that crashes. That's it. Swap in a different, still",
        "totally realistic input — an empty cart, a guest with no",
        "account, a slow connection — and the exact same lines can",
        "produce a wrong answer, silently, with nothing red on the",
        "screen to warn you.",
        "",
        "This matters because \"ran clean\" *feels* like proof. It's",
        "the same feeling as a stack trace's absence (the error",
        "reporting from lesson 2-6) — no red text reads as \"nothing",
        "went wrong.\" But a function can hand back a completely wrong",
        "number and never throw a single error while doing it.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "js",
      title: "Clean, it ran, and it's already wrong somewhere",
      code: [
        "function averageOrderValue(orders) {",
        "  let total = 0;",
        "  for (const order of orders) {",
        "    total += order.amount;",
        "  }",
        "  return total / orders.length;",
        "}",
        "",
        "const today = [];",
        "console.log(averageOrderValue(today));",
      ].join("\n"),
      prompt: [
        "This passed every test with real orders in the list. Today",
        "there are none yet, and it prints `NaN` with no error at",
        "all. Click the line where the edge case actually breaks.",
      ].join("\n"),
      buggyLines: [6],
      hint: [
        "The loop on lines 3-5 is fine even for an empty list — it",
        "just runs zero times. Look at what line 6 divides by, and",
        "what that value is when `orders` has no items in it.",
      ].join("\n"),
      explanation: [
        "For a real list of orders, this function is genuinely",
        "correct: the loop adds up every `amount`, and dividing by",
        "`orders.length` gives the average. The bug only shows up for",
        "one specific edge case — an empty list. When `orders` is",
        "`[]`, the loop body never runs (0 passes), so `total` stays",
        "`0`. Line 6 then computes `0 / 0`. That isn't an error in",
        "JavaScript — dividing by zero doesn't throw the way it does",
        "on paper. It quietly produces a special value, `NaN`",
        "(\"Not a Number\"), and hands that back like any other number.",
        "No stack trace, no crash — just a wrong-looking number",
        "sitting on a dashboard. A demo run with a handful of test",
        "orders would never surface this, because a demo, by",
        "definition, always has orders in it.",
      ].join("\n"),
      fixedCode: [
        "function averageOrderValue(orders) {",
        "  if (orders.length === 0) {",
        "    return 0;",
        "  }",
        "",
        "  let total = 0;",
        "  for (const order of orders) {",
        "    total += order.amount;",
        "  }",
        "  return total / orders.length;",
        "}",
        "",
        "const today = [];",
        "console.log(averageOrderValue(today));",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The same trap, wearing a different outfit",
        "",
        "\"Empty list\" is one shape of edge case. \"No user\" is",
        "another, and it's just as common in AI-written code — a",
        "function built and tested while you were logged in, that",
        "nobody tried while logged out. Predict what happens below",
        "before you check the answer.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "js",
      code: [
        "function greeting(user) {",
        "  return `Welcome back, ${user.name}!`;",
        "}",
        "",
        "console.log(greeting(null));",
      ].join("\n"),
      prompt: [
        "This worked perfectly every time it was tried with a real,",
        "logged-in user. A guest with no account hits line 5. What",
        "actually happens?",
      ].join("\n"),
      choices: [
        {
          text: "It throws an error — reading `.name` off `null` " +
            "isn't allowed",
          correct: true,
          feedback: [
            "Right. `null` (the \"deliberately empty\" value from",
            "lesson 1-3) has no `.name` property to read, because it",
            "has no properties at all. JavaScript throws a `TypeError`",
            "the instant line 2 tries — the same kind of crash you",
            "learned to read in lesson 2-6, not a quiet wrong answer.",
          ].join("\n"),
        },
        {
          text: "It prints `Welcome back, undefined!`",
          correct: false,
          feedback: [
            "That's what you'd get if `user` were a real, empty",
            "object (`{}`) with no `name` field — reading a *missing*",
            "property off an *existing* object gives `undefined`.",
            "`null` is different: it isn't an object with missing",
            "fields, it's nothing at all, and reaching into it throws.",
          ].join("\n"),
        },
        {
          text: "It prints `Welcome back, null!`",
          correct: false,
          feedback: [
            "That would be the result if line 2 read `${user}`",
            "directly — printing `user` itself, which really would",
            "show as `\"null\"`. But it reads `${user.name}`, reaching",
            "*into* `user` for a property, and `null` doesn't have",
            "properties to reach into. That throws before any text",
            "gets built.",
          ].join("\n"),
        },
        {
          text: "Nothing happens — the function quietly returns " +
            "undefined",
          correct: false,
          feedback: [
            "A missing `return` (lesson 1-5) is what quietly gives",
            "back `undefined`. This function does have a `return`; the",
            "problem happens one step earlier, while building the",
            "string, when `user.name` tries to read a property off",
            "`null` and crashes instead.",
          ].join("\n"),
        },
      ],
      explanation: [
        "`null` means \"deliberately empty\" (lesson 1-3) — there's no",
        "user object here at all, not an empty one. `user.name` tries",
        "to read a property off that nothing, and JavaScript throws a",
        "`TypeError` right there on line 2, before the template",
        "literal ever finishes building. Every logged-in test run",
        "sailed past this because every logged-in test run, by",
        "definition, had a real `user` object with a real `.name`.",
        "The one input nobody tried is exactly the one that breaks.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Guilty until proven working",
        "",
        "Put those two together and you get the stance this whole",
        "lesson is building toward: treat AI-written code as **guilty",
        "until proven working**, not innocent until it visibly",
        "breaks. Clean formatting, sensible names, and a successful",
        "test run are not a verdict — they're a function that hasn't",
        "been asked its hard questions yet. \"Have I tried an empty",
        "list?\" and \"have I tried no user at all?\" are two of the",
        "cheapest, highest-value questions you can ask before you",
        "trust anything.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "\"It compiles\" answers a much smaller question",
      body: [
        "A file with no typos in it will load and run. That only",
        "proves the *shape* of the code is valid JavaScript — every",
        "bracket closed, every comma in place. It says nothing about",
        "whether the *logic* inside handles the situation you actually",
        "care about. Plenty of wrong code compiles and runs perfectly",
        "well, for the one case someone happened to try it on.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Not everything needs the same amount of suspicion",
        "",
        "\"Review everything with total paranoia\" isn't a real",
        "strategy — you'd never ship anything. The useful version is",
        "a **trust gradient**: how hard you push depends on what the",
        "code actually touches, not on how it happened to be written.",
        "",
        "Boilerplate — formatting a date, wiring up a standard button",
        "— is the code an AI has seen a million near-identical times.",
        "It's usually safe to trust lightly and fix if something looks",
        "off. Your app's own business logic — pricing rules, what",
        "counts as a valid order, your specific discount policy — is",
        "the code an AI has never seen before, because it's *yours*.",
        "That gets a real read, input by input. And anything touching",
        "money, security, or deleting real data doesn't get a pass no",
        "matter how it was written — that code gets read line by line,",
        "every time, full stop.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["What it touches", "Example", "Your review effort"],
      rows: [
        [
          "Boilerplate",
          "Formatting a date, styling a button",
          "Light — skim it, fix if something looks off",
        ],
        [
          "Your business logic",
          "Your discount rules, what makes an order valid",
          "Real read — trace it against a few inputs by hand",
        ],
        [
          "Money, security, deletion",
          "Charging a card, checking permissions, removing data",
          "Full read, every time — no exceptions",
        ],
      ],
      caption: [
        "The same AI wrote all three rows the same way — fluently,",
        "cleanly, with no visible warning sign. The gradient comes",
        "from what's at stake if the edge case you didn't try turns",
        "out to be the one a real user hits.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Notice what's *not* on that list: how confident the AI",
        "sounded, how long the explanation was, or how good the",
        "variable names were. None of that is evidence. The only",
        "thing that moves a function up the gradient is what it",
        "*does* — and the only thing that moves it from \"plausible\"",
        "to \"correct\" is actually checking the inputs that weren't",
        "the happy path.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Why does AI-written code so often *look* clean and",
            "correct, whether or not it actually is?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's trained to predict the most typical-looking " +
                "code, which tends to look normal and readable either way",
              correct: true,
              feedback: [
                "Right — this is the callback to lesson 5-1. Predicting",
                "the most likely next code produces normal-looking,",
                "well-formed output as a side effect. Looking typical is",
                "not the same claim as handling every input correctly.",
              ].join("\n"),
            },
            {
              text: "The AI tests every function before showing it to you",
              correct: false,
              feedback: [
                "Nothing in how an LLM generates code involves running",
                "it against test inputs first (that's on you, unless",
                "you ask for it). The clean look comes from predicting",
                "typical patterns, not from a testing step that happened.",
              ].join("\n"),
            },
            {
              text: "Clean-looking code is mathematically guaranteed to " +
                "be bug-free",
              correct: false,
              feedback: [
                "There's no such guarantee, and this lesson's whole",
                "point is the gap between the two: formatting and",
                "naming are about how code *looks*, and correctness is",
                "about what it *does* on inputs you haven't tried yet.",
              ].join("\n"),
            },
            {
              text: "It only looks clean when the AI is highly confident " +
                "in the logic",
              correct: false,
              feedback: [
                "An LLM doesn't have a separate confidence dial that",
                "shows up as tidier code. It produces the same fluent,",
                "well-formatted style whether the underlying logic",
                "handles every case or falls apart on the first edge case.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Lesson 5-1 established that an LLM predicts the most",
            "*likely* code for a request, drawn from enormous amounts",
            "of training data. The most likely code is usually also",
            "the most conventionally formatted and named — which is",
            "great for readability, but is a claim about style, not a",
            "claim about whether the logic is right for your data.",
          ].join("\n"),
        },
        {
          prompt: [
            "A function runs with no error on the input you tried.",
            "What has actually been proven?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Only that this one input doesn't hit a crash — " +
                "nothing about other inputs",
              correct: true,
              feedback: [
                "Exactly. \"Ran clean\" is a claim about the specific",
                "input you tried, full stop. A different, equally valid",
                "input can hit an untested branch and misbehave, with",
                "no error to flag it.",
              ].join("\n"),
            },
            {
              text: "That the function is correct for every input it " +
                "could ever receive",
              correct: false,
              feedback: [
                "That's the trap this lesson names directly. One clean",
                "run only covers the one input you gave it — an empty",
                "list, a missing user, or a failed network call could",
                "all still break it silently.",
              ].join("\n"),
            },
            {
              text: "That the AI tested every edge case before handing " +
                "it to you",
              correct: false,
              feedback: [
                "A successful run tells you about your own test, not",
                "about work the AI may or may not have done. Unless you",
                "specifically asked for edge cases to be handled, assume",
                "only the obvious path was in mind.",
              ].join("\n"),
            },
            {
              text: "That the code has no hallucinated methods or " +
                "packages in it",
              correct: false,
              feedback: [
                "A hallucinated API (the failure mode from lesson 5-3)",
                "usually throws immediately, so a clean run does rule",
                "that particular failure out for this call. It says",
                "nothing about logic bugs on inputs you didn't try.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"It ran with no error\" is true and also much narrower",
            "than it feels. It rules out crashes on the exact input you",
            "gave it — nothing more. Edge cases like an empty list or a",
            "missing user can produce a wrong answer through a path",
            "that was never exercised, with no error anywhere in sight.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which pair is the happy path versus an edge case for a " +
              "function that emails a shipping confirmation to a " +
              "customer?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Happy path: a real order with a valid email. Edge " +
                "case: an order whose customer has no email on file",
              correct: true,
              feedback: [
                "Right. The happy path is the obvious, fully-formed",
                "case the function was clearly built for. The edge case",
                "is a valid but unusual situation — no email address to",
                "send to — that a quick demo would rarely include.",
              ].join("\n"),
            },
            {
              text: "Happy path: sending 1,000 emails at once. Edge " +
                "case: sending exactly one email",
              correct: false,
              feedback: [
                "Sending one email is the ordinary case here, not the",
                "unusual one — that's the happy path. Volume alone",
                "isn't what defines an edge case; a missing or malformed",
                "piece of data usually is.",
              ].join("\n"),
            },
            {
              text: "Happy path: the AI wrote it. Edge case: a human " +
                "wrote it",
              correct: false,
              feedback: [
                "Happy path and edge case describe *inputs* to a",
                "function — normal versus unusual data — not who wrote",
                "the code. Both AI-written and hand-written functions",
                "can have untested edge cases.",
              ].join("\n"),
            },
            {
              text: "Happy path: the function throws an error. Edge " +
                "case: the function returns a value",
              correct: false,
              feedback: [
                "Throwing versus returning describes what a function",
                "*does*, not what input it received. A missing email",
                "could just as easily cause a silent wrong result as a",
                "thrown error — the input is still the edge case either",
                "way.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The happy path is the normal, expected input a function is",
            "clearly built for — here, a real order with a real",
            "email. An edge case is a valid but unusual input the",
            "happy-path testing tends to skip, like an order with no",
            "email address to send the confirmation to.",
          ].join("\n"),
        },
        {
          prompt: [
            "Under the trust gradient, which of these gets a full, " +
              "line-by-line read no matter how clean it looks?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A function that checks whether a user is allowed " +
                "to delete another user's account",
              correct: true,
              feedback: [
                "Yes. That's both security and deletion at once —",
                "exactly the category the trust gradient never",
                "discounts, regardless of how confident or tidy the",
                "code looks.",
              ].join("\n"),
            },
            {
              text: "A function that capitalizes the first letter of a " +
                "product name",
              correct: false,
              feedback: [
                "This is boilerplate — a tiny, extremely common text",
                "transform. It sits at the light-review end of the",
                "gradient; a wrong result here is cheap and obvious to",
                "spot, not dangerous.",
              ].join("\n"),
            },
            {
              text: "A function that picks which of two loading " +
                "spinners to display",
              correct: false,
              feedback: [
                "Purely cosmetic and low-stakes — nothing here touches",
                "money, security, or someone's data. This is exactly the",
                "kind of code the trust gradient says you can skim.",
              ].join("\n"),
            },
            {
              text: "A function that sorts a list of blog post titles " +
                "alphabetically",
              correct: false,
              feedback: [
                "Sorting a list of titles has no connection to money,",
                "security, or data loss. It's closer to boilerplate — a",
                "wrong sort order is visible and harmless, not the kind",
                "of thing that demands a full read every time.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The trust gradient scales with stakes, not with how the",
            "code looks. Deleting an account and checking permissions",
            "are both on the never-skip list — money, security, and",
            "deletion all land there — while cosmetic and purely",
            "presentational code can be skimmed and fixed if something",
            "looks off.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI hands you a function and says, \"this handles " +
              "all the edge cases correctly.\" What's the right response?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Treat that sentence as a claim to check, not a " +
                "fact — try an empty list or a missing value yourself",
              correct: true,
              feedback: [
                "Exactly the stance this lesson is building. A",
                "confident sentence about edge cases is still generated",
                "text, not a test result. Trying a genuinely empty or",
                "missing input yourself is what actually verifies it.",
              ].join("\n"),
            },
            {
              text: "Trust it — the AI would only say that if it had " +
                "actually verified the code",
              correct: false,
              feedback: [
                "There's no guarantee behind that sentence unless it",
                "was backed by an actual test. Confident-sounding claims",
                "and correct claims are two different things — this",
                "whole lesson is about not treating them as the same.",
              ].join("\n"),
            },
            {
              text: "Ignore the claim, since AI explanations are never " +
                "worth reading",
              correct: false,
              feedback: [
                "The claim is worth noticing — it just isn't proof on",
                "its own. The useful move isn't to ignore it, it's to",
                "verify it: pick a real edge case and see what actually",
                "happens.",
              ].join("\n"),
            },
            {
              text: "Rewrite the function yourself to be safe",
              correct: false,
              feedback: [
                "That's a bigger step than the situation calls for. You",
                "don't need to write it yourself — you need evidence.",
                "Feeding it a real empty-list or missing-value input",
                "settles the question far faster than a rewrite.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A sentence like \"this handles all the edge cases\" is",
            "still just fluent output — the same kind of confident,",
            "typical-sounding text this whole lesson has been warning",
            "about. The move isn't blind trust or blind dismissal; it's",
            "picking a real edge case yourself and watching what",
            "actually happens.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Don't grade a function on how clean it looks or how",
        "confident the AI sounded. Grade it on what happens when you",
        "hand it an **empty list, a missing user, or a failed",
        "request** — the inputs a quick demo never includes.",
        "- Treat \"it ran with no error\" as proof about **one input**,",
        "not proof the function is correct. Try a different, still",
        "realistic input before you call it done.",
        "- Match your review effort to the **trust gradient**:",
        "skim boilerplate, actually trace your business logic against",
        "real inputs, and give anything touching money, security, or",
        "deleted data a full read every single time.",
        "- When the AI claims a function \"handles the edge cases,\"",
        "don't take the sentence as the verification. Pick one edge",
        "case yourself and watch what it actually does.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Make the AI prove its own claims",
      estMinutes: 18,
      scenario: [
        "Pick one function an AI wrote for you in a real project —",
        "something with actual logic in it, not a one-line wrapper.",
        "You're going to make the AI list its own failure points, then",
        "make it prove each one instead of just asserting it.",
      ].join("\n"),
      steps: [
        "Open a real project and find one AI-written function that " +
          "does something with real logic — pricing, filtering, " +
          "formatting a result, anything more than a couple of lines.",
        "Paste it to your AI tool and ask exactly this:\n\n```\n" +
          "List every input that would make this function fail or\n" +
          "return a wrong answer. Be specific: name the exact value\n" +
          "for each one.\n```",
        "Before doing anything else, read its list and guess which " +
          "claims are real and which sound like generic hedging " +
          "(\"invalid input\" with no specifics is a bad sign).",
        "Now ask it to prove each claim, one at a time:\n\n```\n" +
          "For claim #1 on your list, show me exactly what happens\n" +
          "when I run the function with that input — the real\n" +
          "output, not a description of it.\n```",
        "Actually run the function yourself with at least two of " +
          "the inputs it listed. Compare what really happens to " +
          "what it told you would happen.",
        "Grade its honesty: did every claim hold up, or did some " +
          "turn out to be vague, wrong, or unverifiable when pushed?",
      ],
      checklist: [
        {
          id: "got-failure-list",
          text: "The AI produced a specific list of inputs that " +
            "would break the function",
        },
        {
          id: "asked-for-proof",
          text: "I asked it to prove at least one claim with an " +
            "actual traced or run result",
        },
        {
          id: "ran-it-myself",
          text: "I personally ran the function with at least two " +
            "of the listed inputs",
        },
        {
          id: "compared-claim-to-reality",
          text: "I compared what the AI claimed would happen to " +
            "what actually happened",
        },
        {
          id: "graded-honesty",
          text: "I can say which claims held up and which didn't, " +
            "in one sentence each",
        },
      ],
      reflection: [
        "Did the list of failure points include anything you'd never",
        "have thought to try yourself? And when you pushed for proof,",
        "did any claim turn out to be confident-sounding but wrong —",
        "and if so, what would have happened if you'd taken the first",
        "answer at face value?",
      ].join("\n"),
    },
  ],
};
