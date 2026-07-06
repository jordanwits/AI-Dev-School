// Lesson 3-4 — Frontend vs Backend: The Two Halves
// Module 3: The Web Stack: Where Your App Lives
// Assumes modules 0-2 (files, variables, types, arrays/objects,
// functions, control flow, whole-file reading, data flow, scope,
// state, events, async/fetch, errors) plus 3-1 (HTML), 3-2 (CSS),
// and 3-3 (DOM, DevTools: Elements/Console/Network). No HTTP verbs
// or status codes yet, no React/components, no databases — those
// start at 3-5, 4-1/4-2, and 3-6.

export default {
  id: "3-4",
  title: "Frontend vs Backend: The Two Halves",
  minutes: 22,
  objectives: [
    "Explain what makes code 'frontend' versus 'backend' — where " +
      "it runs, and who can see or change it",
    "Apply a one-question test to decide which half a given " +
      "feature or rule belongs on",
    "Explain why secrets and trust-sensitive rules must live on " +
      "the backend, using a concrete example",
    "Recognize that a rented backend (Supabase, Firebase, and " +
      "similar) is still a backend, not an exception to the rule",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI just shipped a coupon feature. You test it, type",
        "in a code, watch the discount apply, and move on. Weeks",
        "later someone posts your \"staff discount\" code on a",
        "coupon forum and half your orders come in at 50% off.",
        "Nothing crashed. No error ever fired. The code did exactly",
        "what it was written to do — it just should never have been",
        "written to run *where* it was running.",
        "",
        "That's the whole lesson in one story. Every app you build",
        "with AI is really two apps glued together: one that runs on",
        "the visitor's own machine, and one that runs on a machine",
        "you control. Mixing up which half a piece of logic belongs",
        "on isn't a typo — it's a category of bug that AI tools make",
        "constantly, because the code *looks* completely correct.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is worth twenty minutes",
      body: [
        "You've been reading code as *what it does*. Starting now,",
        "you also read it as *where it runs*. That second question —",
        "frontend or backend? — is how you catch an entire family of",
        "bugs an AI will never flag on its own, because the code",
        "runs fine. It's just trusting the wrong machine.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Two machines, two very different amounts of trust",
        "",
        "In lesson 3-3 you met the DOM — the live version of a page,",
        "built by the browser after it downloads your HTML, CSS, and",
        "JS. Here's the part that matters now: *downloads*. Every",
        "file the browser runs came across the wire and now sits on",
        "the visitor's own computer, in a browser tab they fully",
        "control. That's the **frontend**: all the code and data that",
        "run on the *visitor's* machine.",
        "",
        "The **backend** is everything that runs somewhere else — a",
        "machine you (or a company you pay) own and operate, that",
        "the visitor never gets a copy of. Their browser can *talk*",
        "to it and get answers back, but it can't open it up, read",
        "its files, or watch it think. One half is a guest in someone",
        "else's house. The other half never leaves home.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Frontend and backend",
      body: [
        "**Frontend:** the code that runs on the visitor's own",
        "device — downloaded into their browser, visible in",
        "DevTools, changeable by anyone curious enough to try.",
        "",
        "**Backend:** the code that runs on a machine you control —",
        "never downloaded, never directly visible, the only place a",
        "rule can be *enforced* rather than merely *suggested*.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The card game where everyone can see your hand",
        "",
        "Picture a card game played entirely face-up: every",
        "player's hand sits on the table for the whole room to see.",
        "That's the frontend. Nothing dealt to a visitor's browser is",
        "truly private — with DevTools open (3-3 again), they can",
        "read every line of JS you sent them, inspect every variable,",
        "and even change values while the game is in progress.",
        "",
        "The backend is the dealer standing off to the side, holding",
        "the deck and the actual rulebook. Players can ask the dealer",
        "for a card or ask whether a move is legal, but they can't",
        "reach over and read the dealer's private notes. Any rule",
        "that depends on *not being seen or changed* — the house",
        "edge, who's allowed to see which cards, how much money",
        "someone actually has — has to live with the dealer. Deal a",
        "secret rule face-up on the table, and it isn't a secret",
        "anymore; it's just a rule players will happily bend once",
        "they notice it.",
        "",
        "Where the analogy strains: a card table has one dealer and",
        "one hand of cards. Your backend usually deals with many",
        "visitors' requests at once, each independently. Keep the",
        "core idea, not the headcount.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The one question to ask",
      body: [
        "For any rule, calculation, or piece of data: **\"could a",
        "visitor rewrite or fake this from inside their own",
        "browser?\"** If yes, and it would matter if they did, that",
        "logic belongs on the backend. If a visitor changing it would",
        "only affect what *they themselves* see — nothing shared,",
        "nothing trusted — the frontend is fine.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "That question is the whole test. It's why a menu animation",
        "is a frontend problem (worst case, a visitor breaks their",
        "own view of a menu) and why \"is this password correct\" is",
        "never one (a visitor could just rewrite the check to always",
        "say yes). Run a handful of everyday feature asks through it:",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Feature or task", "Frontend or backend?", "Why"],
      rows: [
        [
          "Show a red outline on an invalid email field",
          "Frontend",
          "Pure display; nothing private or shared is at stake.",
        ],
        [
          "Check that a typed password matches the real one",
          "Backend",
          "The real password must never reach the visitor's " +
            "machine at all.",
        ],
        [
          "Add up a cart's items for an on-screen subtotal",
          "Frontend",
          "Just arithmetic on numbers already shown; nothing " +
            "secret about addition.",
        ],
        [
          "Decide if this user may delete someone else's post",
          "Backend",
          "A rule a visitor could rewrite in their own browser " +
            "can't be the one actually enforcing it.",
        ],
        [
          "Save a new account's email and password",
          "Backend",
          "Data that must persist after the tab closes, and " +
            "must stay private from other visitors.",
        ],
      ],
      caption: [
        "Notice the pattern: display and math-on-visible-numbers",
        "lean frontend; anything private, persistent, or trust-",
        "sensitive lands backend.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Watching the coupon bug happen",
        "",
        "Here's roughly what an AI wrote for that coupon feature",
        "from the top of the lesson. Read it the way you've been",
        "reading code all along — but this time, also ask *where*",
        "each line runs.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "js",
      code: [
        "function applyCoupon(code, subtotal) {",
        "  let discount = 0;",
        "",
        "  if (code === \"STAFF50\") {",
        "    discount = 0.5;",
        "  } else if (code === \"WELCOME10\") {",
        "    discount = 0.1;",
        "  }",
        "",
        "  return subtotal - subtotal * discount;",
        "}",
        "",
        "const total = applyCoupon(\"STAFF50\", 200);",
        "console.log(`You pay $${total}`);",
      ].join("\n"),
      prompt: [
        "This file ships to the browser and runs on every",
        "visitor's own machine as part of the checkout page. It",
        "computes the right discount and has no bug in the usual",
        "sense — it never crashes, never gives a wrong number. Click",
        "the line(s) that are still a serious problem, and think",
        "about *where this code lives* before you decide.",
      ].join("\n"),
      buggyLines: [4, 6],
      hint: [
        "You met DevTools in lesson 3-3. If this file runs in the",
        "visitor's browser, what could a curious visitor do with",
        "their own copy of it before ever clicking \"apply coupon\"?",
      ].join("\n"),
      explanation: [
        "Nothing here is a logic bug — `\"STAFF50\"` really does",
        "produce a 50% discount, correctly. The problem is *where*",
        "lines 4 and 6 run. This whole function ships to and",
        "executes inside every visitor's own browser, which means",
        "the strings `\"STAFF50\"` and `\"WELCOME10\"`, along with the",
        "exact discount each one grants, sit in plain text inside a",
        "file anyone can open with DevTools — no guessing, no",
        "hacking, just reading. Once one person finds it and shares",
        "the code, it stops being a staff-only discount and becomes",
        "a public one. The fix isn't better code; it's a better",
        "*location*. The list of valid codes and the decision of",
        "which one applies needs to live on a backend the visitor",
        "never receives a copy of. The frontend should only ask",
        "that backend \"is this code valid, and by how much?\" and",
        "trust its answer — never decide on its own.",
      ].join("\n"),
      fixedCode: [
        "async function applyCoupon(code, subtotal) {",
        "  const answer = await checkCouponOnServer(code);",
        "  return subtotal - subtotal * answer.discount;",
        "}",
        "",
        "const total = await applyCoupon(\"STAFF50\", 200);",
        "console.log(`You pay $${total}`);",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Notice what moved and what didn't. `applyCoupon` still",
        "takes a code and a subtotal and still hands back a number —",
        "same signature, same job, from lesson 1-5's read on",
        "functions. What changed is that the *decision* — which",
        "codes are real, what each one is worth — now happens inside",
        "`checkCouponOnServer`, a stand-in for a call to your",
        "backend. You'll read exactly how that conversation works in",
        "lesson 3-5. For now, the only thing to take away is *where*",
        "the trust-sensitive part moved to.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "\"I'm using Supabase/Firebase, so I don't have a backend\"",
      body: [
        "You'll hear this a lot, and it's a trap. Services like",
        "Supabase and Firebase (sometimes called \"serverless\" or",
        "\"backend-as-a-service\") run your database and your rules",
        "on machines *they* operate instead of ones you set up",
        "yourself. That's still a backend — you're renting it instead",
        "of running it. Any rule you'd normally protect on your own",
        "server (who can edit which rows, what a discount code is",
        "worth) still has to be configured on that service's side,",
        "not written into the code you ship to the browser. \"I don't",
        "manage a server\" is not the same claim as \"nothing needs",
        "backend-side protection.\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Mapping a request to the halves it touches",
        "",
        "Most feature requests you'll ever hand an AI touch *both*",
        "halves, and knowing that in advance changes what you ask",
        "for. \"Add a coupon field to checkout\" is really two asks:",
        "a frontend piece (a text input, a way to show the resulting",
        "discount) and a backend piece (somewhere that owns the real",
        "list of codes and checks one against it). Naming both halves",
        "out loud when you write the request is often the difference",
        "between an AI quietly doing the easy half only — the",
        "frontend — and building the whole feature correctly.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A site shows \"FREE SHIPPING!\" once a cart hits $50. A",
            "visitor opens DevTools, edits a variable in the console,",
            "and sees that banner appear on a $10 cart — but at",
            "checkout they're still charged full shipping, correctly.",
            "What's the right read on this?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Not a real problem — the banner is frontend " +
                  "display, and the actual charge, decided on the " +
                  "backend, is still correct",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. The visitor only ever fooled their *own*",
                "screen. Nothing shared or trusted moved, because the",
                "real decision — what to charge — happened somewhere",
                "the visitor's console edit can't reach.",
              ].join("\n"),
            },
            {
              text: [
                "It's a critical backend bug — the visitor managed " +
                  "to hack the site",
              ].join("\n"),
              correct: false,
              feedback: [
                "A visitor changing something in *their own browser*",
                "isn't a backend failure by itself — it's expected;",
                "the frontend is theirs to edit. It only becomes a",
                "backend problem if that edit could change what",
                "actually gets charged or stored, and here it didn't.",
              ].join("\n"),
            },
            {
              text: [
                "It's a frontend bug that needs an urgent patch",
              ].join("\n"),
              correct: false,
              feedback: [
                "Urgent implies something of value was lost, and",
                "nothing was — the visitor only changed what their",
                "own screen shows them. Worth a low-priority cleanup",
                "someday, not a fire drill.",
              ].join("\n"),
            },
            {
              text: [
                "Impossible to say anything without seeing the " +
                  "actual source code",
              ].join("\n"),
              correct: false,
              feedback: [
                "You already have the one fact that matters: the",
                "backend still charged the correct shipping. That's",
                "enough to apply the test from this lesson without",
                "reading a single line.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The test is always \"could a visitor changing this",
            "affect anything beyond their own screen?\" Here, no — the",
            "banner is cosmetic frontend state, and the checkout",
            "charge, which actually matters, was decided and enforced",
            "on the backend regardless of what the console edit did.",
          ].join("\n"),
        },
        {
          prompt: [
            "This runs entirely in the browser, as part of a page.",
            "Given where it runs, what's the real risk?",
          ].join("\n"),
          code: [
            "if (user.isAdmin) {",
            "  showDeleteButton();",
            "}",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: [
                "A visitor can edit their own browser's copy of " +
                  "`user.isAdmin` and make the button appear for " +
                  "anyone",
              ].join("\n"),
              correct: true,
              feedback: [
                "Exactly. This check only runs on the visitor's own",
                "machine, on data that lives in their own browser.",
                "Nothing stops them from changing `user.isAdmin` to",
                "`true` before this line runs and seeing the button",
                "regardless of who they actually are.",
              ].join("\n"),
            },
            {
              text: [
                "None — only real admins would think to try editing " +
                  "this",
              ].join("\n"),
              correct: false,
              feedback: [
                "Hoping nobody looks isn't a defense — it's exactly",
                "the trap from this lesson. Once one curious visitor",
                "tries it (or reads about it online), the check",
                "protects nothing.",
              ].join("\n"),
            },
            {
              text: "The code will crash for non-admin users",
              correct: false,
              feedback: [
                "No crash here — `if (user.isAdmin)` is just false for",
                "non-admins, so the button quietly doesn't show. The",
                "danger isn't a crash; it's that a visitor can flip",
                "that condition themselves.",
              ].join("\n"),
            },
            {
              text: "This is fine as long as the button is styled small",
              correct: false,
              feedback: [
                "Visual size has nothing to do with where a check is",
                "trusted from. A tiny button and a huge one are",
                "equally editable by a visitor with DevTools open.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A frontend-only permission check is a suggestion, not a",
            "lock — the browser it runs in belongs to the visitor,",
            "who can change any value in it. Showing or hiding a",
            "button is fine as a convenience, but the actual delete",
            "action must re-check `isAdmin` on the backend before it",
            "does anything real.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI adds a coupon feature and writes the full list",
            "of valid codes and their discount amounts directly into",
            "the file that runs in the visitor's browser. What's the",
            "right fix to ask for?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Move the list of codes and the validity decision to " +
                  "a backend, and have the frontend only ask it for " +
                  "an answer",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right — that's the actual fix. The frontend should",
                "send the code somewhere the visitor can't read, and",
                "trust whatever answer comes back, the same shape as",
                "the checkout example in this lesson.",
              ].join("\n"),
            },
            {
              text: "Nothing — it worked when you tested it",
              correct: false,
              feedback: [
                "\"It ran and gave the right answer\" only tells you",
                "the logic is correct, not that it's running in a",
                "safe place. This code will keep \"working\" right up",
                "until someone reads it and shares the codes.",
              ].join("\n"),
            },
            {
              text: [
                "Rename the variables so the codes are harder to spot",
              ].join("\n"),
              correct: false,
              feedback: [
                "A confusing variable name doesn't hide the actual",
                "string values — DevTools (3-3) still shows the",
                "running code and its data regardless of what",
                "anything is named. This doesn't change where the",
                "code runs, so it doesn't fix anything.",
              ].join("\n"),
            },
            {
              text: [
                "Add a comment warning future developers not to " +
                  "trust this code",
              ].join("\n"),
              correct: false,
              feedback: [
                "A comment is a note for humans reading the source —",
                "it changes nothing about what actually runs in the",
                "visitor's browser. The file still ships with every",
                "code and discount readable in plain text.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The mistake was never in the logic — it's in the",
            "location. Any list or rule you'd be upset to see leaked",
            "belongs on a backend, with the frontend reduced to",
            "asking a question and trusting the answer.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're building on Supabase instead of running your own",
            "server. A rule about who's allowed to edit which rows",
            "needs to be written somewhere. Where?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Still on the backend side of the line — Supabase " +
                  "is a backend you rent instead of one you run " +
                  "yourself, so backend-only rules still belong there",
              ].join("\n"),
              correct: true,
              feedback: [
                "Yes. \"I didn't stand up my own server\" doesn't",
                "change who can see or edit the visitor's browser —",
                "it just changes who operates the machine you're",
                "trusting instead.",
              ].join("\n"),
            },
            {
              text: [
                "In the frontend, since there's no separate server " +
                  "file to write it into",
              ].join("\n"),
              correct: false,
              feedback: [
                "Not having written a server file yourself doesn't",
                "mean there's no backend — Supabase's rules live on",
                "its side of the same trust line, configured through",
                "its own settings rather than a file you wrote.",
              ].join("\n"),
            },
            {
              text: [
                "It doesn't matter — Supabase and similar services " +
                  "handle security automatically",
              ].join("\n"),
              correct: false,
              feedback: [
                "These services give you the tools to enforce rules;",
                "they don't invent the rules for you. An unconfigured",
                "permission is often wide open by default until you",
                "set it.",
              ].join("\n"),
            },
            {
              text: [
                "Split it evenly between frontend and backend for " +
                  "redundancy",
              ].join("\n"),
              correct: false,
              feedback: [
                "Trust isn't about doubling up copies of a rule —",
                "it's about which copy can actually be enforced. A",
                "frontend copy of a permission rule can always be",
                "rewritten by the visitor, no matter how many places",
                "it's repeated.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Serverless\" and \"backend-as-a-service\" describe who",
            "operates the machine, not whether one exists. Supabase,",
            "Firebase, and similar tools are still the backend half",
            "of your app — rented rather than self-hosted — and the",
            "same rule applies: anything trust-sensitive belongs on",
            "their side of the line, configured through their rules,",
            "not shipped in your frontend code.",
          ].join("\n"),
        },
        {
          prompt: [
            "A friend describes it as \"the frontend is just the",
            "pretty part, and the backend is the real code.\" What's",
            "the actual problem with that framing?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Both halves are equally real code doing real jobs " +
                  "— the actual difference is where each one runs " +
                  "and who can see or change it",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. \"Pretty vs real\" isn't the split at all.",
                "Both halves compute, decide, and store things — the",
                "split is purely about location and trust: whose",
                "machine it runs on, and whether it can be tampered",
                "with from there.",
              ].join("\n"),
            },
            {
              text: "Nothing's wrong with it — that's basically accurate",
              correct: false,
              feedback: [
                "It undersells the frontend badly. Frontend code",
                "handles real logic too (validation, formatting,",
                "whole interfaces) — it's just running somewhere the",
                "visitor can see and edit it, which is the point that",
                "actually matters.",
              ].join("\n"),
            },
            {
              text: [
                "The frontend is actually the more important half, " +
                  "since it's what users see",
              ].join("\n"),
              correct: false,
              feedback: [
                "This just swaps which half gets called \"important\"",
                "without fixing the framing. Neither half is more",
                "important in general — they do different jobs, and",
                "the one that matters for a given rule is whichever",
                "one can actually be trusted to enforce it.",
              ].join("\n"),
            },
            {
              text: "Backend code only runs once, frontend runs constantly",
              correct: false,
              feedback: [
                "Not the real distinction — both halves can run",
                "constantly, handling many requests or many clicks.",
                "The difference this lesson cares about is whose",
                "machine each half runs on, not how often it runs.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Pretty\" versus \"real\" isn't the split. Frontend code",
            "does real work — it just does it on a machine the",
            "visitor owns and can inspect or change. Backend code",
            "does real work too, on a machine only you control. The",
            "whole lesson is about that location difference, because",
            "it decides what can safely be trusted where.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before accepting any AI-built feature, ask **which half",
        "each piece belongs on** — display and math-on-visible-data",
        "lean frontend; anything private, persistent, or rule-",
        "enforcing belongs backend. Say both halves out loud in your",
        "request so the AI doesn't quietly build the easy one only.",
        "- Run the test on anything trust-sensitive: **\"could a",
        "visitor rewrite or fake this from their own browser, and",
        "would it matter if they did?\"** If yes, it needs to move",
        "backend-side.",
        "- If you're on Supabase, Firebase, or anything billed as",
        "\"serverless,\" don't let the label fool you — **it's still a",
        "backend**. Rules about who can see or edit what still need",
        "to be configured there, not written into frontend code.",
        "- When you spot a rule, price, or list of \"secret\" values",
        "sitting in a frontend file, don't ask the AI to hide it",
        "better — ask it to **move the decision to the backend** and",
        "have the frontend just ask for the answer.",
      ].join("\n"),
    },
  ],
};
