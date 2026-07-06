// Lesson 8-3 — Reading the Wild: Logs and Production Errors
// Module 8: Shipping and Beyond
// Assumes modules 0-7 and lessons 8-1, 8-2. May reference: stack
// traces and try/catch (2-6), the AI failure catalog (5-3), the
// diff review ritual (6-3), the bug-report template (6-6: symptom,
// expected, actual, error text verbatim, when it started), commits
// (8-1), and local vs production environments (8-2). No mission —
// not listed for this lesson in the curriculum.

export default {
  id: "8-3",
  title: "Reading the Wild: Logs and Production Errors",
  minutes: 22,
  objectives: [
    "Read a log line for its timestamp, level, and message",
    "Use a log excerpt to find what actually happened, not guess",
    "Correlate an error's timing against a recent deploy",
    "Turn a user's vague report plus log evidence into an AI-ready bug report",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "A user emails you: \"the booking page is broken.\" That's",
        "the whole message. No screenshot, no browser, no DevTools",
        "console open in front of you like you had back in lesson",
        "3-3. Your app is running on someone else's computer, out in",
        "**production** (the live version real users hit, as opposed",
        "to the private copy on your own machine — the split you met",
        "in lesson 8-2), and you weren't standing there when it broke.",
        "",
        "You aren't blind, though. Your app has been quietly writing",
        "down what it did the whole time. That written record is a",
        "**log**, and reading one well is the difference between",
        "guessing and knowing.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is the lesson that replaces guessing",
      body: [
        "\"It's broken\" is a symptom, not a diagnosis. Without logs,",
        "you're stuck reproducing the bug blind or asking your AI to",
        "fix something neither of you can see. With logs, you can",
        "answer \"what actually happened\" before you write a single",
        "word to your AI — and hand it evidence instead of a guess.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Your app narrates itself, if you tell it to",
        "",
        "A **log** is a running, timestamped list of things your app",
        "says about itself while it works: \"received an order,\"",
        "\"user logged in,\" \"something went wrong here.\" Nothing",
        "writes these automatically — a developer (or an AI, when",
        "you ask it to) adds a line like `console.log(\"order",
        "received\")` at a spot worth remembering. Each one of those",
        "lines is a **breadcrumb**: small, cheap to drop, and useless",
        "alone, but a trail of them shows you exactly where your app",
        "walked.",
        "",
        "Asking your AI to \"add some logging around this\" is a",
        "completely legitimate request — not a sign something's",
        "wrong. You're asking it to leave you breadcrumbs for the day",
        "something breaks where you can't watch it happen live.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Log line anatomy",
      body: [
        "Most log lines share the same three parts, in order:",
        "",
        "- **Timestamp** — when it happened. Your first tool for",
        "lining up an error against everything else going on.",
        "- **Level** — how serious the app thinks this line is.",
        "`INFO` means routine narration; `ERROR` means something",
        "failed. (Some logs also use `WARN`, for \"not broken yet,",
        "but look at this.\")",
        "- **Message** — the actual sentence: what happened, or what",
        "went wrong.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "A real log excerpt, from an online store's checkout",
      code: [
        "09:14:02 INFO  checkout: order=8841 received, 3 items",
        "09:14:02 INFO  checkout: total calculated for order=8841",
        "09:14:02 ERROR checkout: Cannot read properties of",
        "undefined (reading 'toFixed')",
        "    at formatLineTotal (src/checkout.js:22)",
        "    at calculateOrderTotal (src/checkout.js:9)",
        "09:14:02 INFO  checkout: order=8841 not charged",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "A normal `INFO` line: timestamp, level, message. Nothing",
            "is wrong yet — this is just the app narrating.",
          ].join("\n"),
        },
        {
          line: 3,
          text: [
            "The level flips to `ERROR` at the exact same second. That",
            "change from `INFO` to `ERROR` is the signal to stop",
            "skimming and start reading.",
          ].join("\n"),
        },
        {
          line: 4,
          text: [
            "The message (wrapped onto this line) names the failure",
            "precisely: something was `undefined` right when the code",
            "tried to call `.toFixed()` on it. Not \"it crashed\" — a",
            "specific missing value, at a specific method call.",
          ].join("\n"),
        },
        {
          line: 5,
          text: [
            "This is a **stack trace** (the call-by-call trail an",
            "error leaves, from lesson 2-6), shown top to bottom. The",
            "topmost line is your own code, `formatLineTotal`, at the",
            "exact file and line where the bad value was used.",
          ].join("\n"),
        },
        {
          line: 7,
          text: [
            "The log also tells you the consequence: the order was",
            "never charged. One excerpt gives you the cause and the",
            "outcome, without you touching a debugger.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "Read that excerpt as a sentence: \"order 8841 came in with 3",
        "items, the checkout tried to format one item's total, hit a",
        "missing value, and the order never got charged.\" You didn't",
        "need to run the app. You needed to read six lines in order.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Error tracking tools exist so you don't have to hunt",
      body: [
        "Real apps generate thousands of log lines an hour, so most",
        "teams add an **error-tracking tool** (Sentry-class — a",
        "service that watches your logs, groups matching errors",
        "together, and pings you) instead of scrolling through raw",
        "output. If your project has one connected, it's usually the",
        "fastest way to find the exact error and how often it's",
        "firing. If it doesn't yet, the raw logs from your hosting",
        "provider still tell you everything in this lesson.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "Following a log from \"fine\" to \"broken\"",
      intro: [
        "This excerpt is from a booking app. Read it top to bottom",
        "the way you'd read it live — you don't know yet where the",
        "problem starts.",
      ].join("\n"),
      code: [
        "02:47:03 INFO  bookings: booking=5190 confirmed",
        "02:52:18 INFO  bookings: booking=5191 confirmed",
        "02:58:11 INFO  bookings: deploy v214 is now live",
        "03:01:15 ERROR bookings: room.rate is not a function",
        "    at nightlyPrice (src/bookings.js:14)",
        "    at confirmBooking (src/bookings.js:31)",
        "03:01:15 INFO  bookings: booking=5192 not saved",
        "03:02:47 ERROR bookings: room.rate is not a function",
        "    at nightlyPrice (src/bookings.js:14)",
        "    at confirmBooking (src/bookings.js:31)",
        "03:02:47 INFO  bookings: booking=5193 not saved",
      ].join("\n"),
      steps: [
        {
          lines: [1, 2],
          title: "Ordinary traffic, minutes apart",
          text: [
            "Two bookings confirm normally, five minutes apart. Every",
            "line is `INFO`. Nothing here suggests trouble yet — this",
            "is just what a healthy log looks like.",
          ].join("\n"),
        },
        {
          lines: [3, 3],
          title: "A detail worth remembering",
          text: [
            "A **deploy** (a new version of the app going live, from",
            "lesson 8-2) happens at 02:58:11. It's still just an",
            "`INFO` line — nothing failed. Hold onto the timestamp",
            "anyway; you'll need it in a minute.",
          ].join("\n"),
        },
        {
          lines: [4, 4],
          title: "The first failure, minutes after the deploy",
          text: [
            "`ERROR` shows up about three minutes after the deploy.",
            "The message is specific: `room.rate is not a function`.",
            "Something is trying to *call* `room.rate` as if it were",
            "a function, and it isn't one.",
          ].join("\n"),
        },
        {
          lines: [5, 6],
          title: "The stack trace names the exact spot",
          text: [
            "Same idea as lesson 2-6: read the stack top-down. The",
            "topmost line, `nightlyPrice`, is your own code and the",
            "exact file and line where `room.rate` got called wrong.",
          ].join("\n"),
        },
        {
          lines: [7, 7],
          title: "One booking lost, quietly",
          text: [
            "The consequence line again: booking 5192 was never",
            "saved. A real customer's booking just vanished, with no",
            "error shown to them at all.",
          ].join("\n"),
        },
        {
          lines: [8, 10],
          title: "It happens again — this isn't a fluke",
          text: [
            "The identical error, same file, same line, hits again a",
            "minute later on a different booking. One error could be",
            "a one-off. The same error twice in a row means every",
            "booking is now failing the same way.",
          ].join("\n"),
        },
        {
          lines: [3, 4],
          title: "Now connect the two timestamps",
          text: [
            "Look back at line 3 next to line 4: the deploy landed at",
            "02:58:11, the first error at 03:01:15 — three minutes",
            "later, and never before it. Deploy v214 is the prime",
            "suspect. You found that without reading a single file of",
            "actual code.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The protocol: symptom, then evidence, then the AI",
        "",
        "A user's report is a **symptom** — the visible effect,",
        "usually vague (\"it's broken,\" \"my booking disappeared\").",
        "The log is the **evidence** — what the app itself recorded",
        "about what happened. Treat the symptom as the headline and",
        "the log as the story underneath it. Don't hand your AI the",
        "headline alone.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The prod-bug protocol",
      body: [
        "When something breaks in production, gather three things",
        "before you write a word to your AI:",
        "",
        "1. **The symptom** — what the user saw or reported.",
        "2. **The relevant log lines** — the `ERROR` line, its",
        "message, and its stack trace, copied verbatim.",
        "3. **What deployed recently** — a new version is the",
        "single most common thing that changes right before a new",
        "bug appears.",
        "",
        "Then fold all three into the bug-report template from",
        "lesson 6-6: symptom, expected, actual, the error text",
        "verbatim, and when it started. Logs are what fill in",
        "\"actual\" and \"when it started\" with facts instead of",
        "a guess.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Look back at the checkout log excerpt above. What does",
            "the `ERROR` level on line 3 tell you that an `INFO` line",
            "doesn't?",
          ].join("\n"),
          code: [
            "09:14:02 INFO  checkout: order=8841 received, 3 items",
            "09:14:02 INFO  checkout: total calculated for order=8841",
            "09:14:02 ERROR checkout: Cannot read properties of",
            "undefined (reading 'toFixed')",
            "    at formatLineTotal (src/checkout.js:22)",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "That something failed here, so it's worth reading closely",
              correct: true,
              feedback: [
                "Right. The level is a triage signal. `INFO` lines are",
                "routine narration you can skim; `ERROR` marks the spot",
                "where something actually went wrong and deserves a",
                "careful read.",
              ].join("\n"),
            },
            {
              text: "That the whole app has crashed and stopped running",
              correct: false,
              feedback: [
                "One `ERROR` line usually means one request or one",
                "operation failed — in this excerpt, one order didn't",
                "get charged. The app itself kept running and logged",
                "the very next line right after.",
              ].join("\n"),
            },
            {
              text: "That the code has a typo somewhere in this file",
              correct: false,
              feedback: [
                "The level doesn't diagnose the cause, only the",
                "severity. This particular error turns out to be a",
                "missing value, not a typo — you'd only know that from",
                "reading the message and stack trace, not the level",
                "alone.",
              ].join("\n"),
            },
            {
              text: "Nothing extra — INFO and ERROR lines are read the same way",
              correct: false,
              feedback: [
                "They're read the same *format* (timestamp, level,",
                "message), but not with the same attention. The level",
                "is exactly the field that tells you which lines to",
                "skim and which to stop on.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The level is a sorting tool. In a log with thousands of",
            "lines, you don't read every one — you scan for `ERROR`",
            "(and `WARN`) and read the surrounding `INFO` lines for",
            "context once you've found something worth investigating.",
          ].join("\n"),
        },
        {
          prompt: [
            "A user reports \"the app is broken\" with no other detail.",
            "What's the most useful next move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Check the logs from around when they reported it",
              correct: true,
              feedback: [
                "Yes. The report is a symptom — it tells you *that*",
                "something broke, not *what*. The logs are the",
                "evidence that turns a vague headline into a specific,",
                "checkable fact.",
              ].join("\n"),
            },
            {
              text: "Paste \"the app is broken, please fix it\" to your AI",
              correct: false,
              feedback: [
                "That hands your AI the same vague headline you got,",
                "with none of the evidence. It can only guess, the same",
                "way you would — worse, since it can't even see the",
                "logs you can.",
              ].join("\n"),
            },
            {
              text: "Ask the user to describe the bug in more technical detail",
              correct: false,
              feedback: [
                "Users report symptoms in their own words, and that's",
                "fine — it's not their job to diagnose. The logs already",
                "hold the technical detail; go get it yourself before",
                "asking them for something they likely can't give you.",
              ].join("\n"),
            },
            {
              text: "Redeploy the app and see if that fixes it",
              correct: false,
              feedback: [
                "Redeploying without knowing the cause is a coin flip —",
                "it might paper over the symptom or do nothing at all.",
                "Reading the evidence first tells you whether a deploy",
                "is even related.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"It's broken\" is where the investigation starts, not",
            "where it ends. The logs from that time window turn a",
            "vague symptom into a concrete error message, a stack",
            "trace, and a timestamp you can actually act on.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the bookings walkthrough above, which detail is the",
            "most useful clue to hand your AI first?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The error started 3 minutes after deploy v214 went live",
              correct: true,
              feedback: [
                "Exactly right. A new failure that starts right after a",
                "deploy points straight at what changed. That's the",
                "single fact most likely to shorten the AI's search.",
              ].join("\n"),
            },
            {
              text: "The bookings happened at night, in the early morning hours",
              correct: false,
              feedback: [
                "The time of day is incidental here — nothing in the",
                "excerpt suggests bookings only fail overnight. The",
                "detail that matters is the timing *relative to the",
                "deploy*, not the clock.",
              ].join("\n"),
            },
            {
              text: "Booking numbers are increasing, like 5190, 5191, 5192",
              correct: false,
              feedback: [
                "That's just routine sequential IDs — expected and",
                "unremarkable. It has nothing to do with why the calls",
                "started failing.",
              ].join("\n"),
            },
            {
              text: "Two bookings succeeded before the first error appeared",
              correct: false,
              feedback: [
                "That's useful context (it shows the app was healthy",
                "moments earlier), but it's not the strongest clue on",
                "its own. What makes it meaningful is that it's the",
                "\"before\" half of a before/after split around the",
                "deploy.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Recent deploys are the single most common cause of a bug",
            "that starts suddenly in production, from lesson 8-2's",
            "local-vs-prod split. Timestamp evidence that lines an",
            "error up right after a deploy is worth leading with.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which statement about `console.log`-style logging is",
            "accurate?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Asking your AI to add logging around risky code is a legitimate, ordinary request",
              correct: true,
              feedback: [
                "Right. Logging is a deliberate breadcrumb trail you set",
                "up on purpose, so that when something breaks where you",
                "can't watch it, you can still reconstruct what",
                "happened.",
              ].join("\n"),
            },
            {
              text: "It's always leftover debug code an AI should delete before shipping",
              correct: false,
              feedback: [
                "Some logging is throwaway debug noise, but plenty of it",
                "is intentional narration left in on purpose — it's what",
                "makes production bugs readable at all. Don't assume",
                "every log line is trash; ask what it's there for.",
              ].join("\n"),
            },
            {
              text: "It only matters while you're actively coding, not after you ship",
              correct: false,
              feedback: [
                "It's the opposite, if anything — logging matters *most*",
                "after you ship, once you can no longer watch the app",
                "run live and a log excerpt is the only record of what",
                "happened.",
              ].join("\n"),
            },
            {
              text: "It replaces the need to ever look at an error message",
              correct: false,
              feedback: [
                "Logging and error messages work together, not as a",
                "substitute for each other — an `ERROR` line's message",
                "and stack trace are themselves part of the log you're",
                "reading.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Logging is breadcrumbs you leave on purpose, and it earns",
            "its keep specifically once your app is running somewhere",
            "you can't watch — which is exactly what production is.",
          ].join("\n"),
        },
        {
          prompt: [
            "You tell your AI: \"it says undefined somewhere, please",
            "fix it.\" What's the single biggest problem with that",
            "message?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It paraphrases the evidence instead of quoting the actual error and log lines",
              correct: true,
              feedback: [
                "Right. \"Undefined somewhere\" throws away exactly the",
                "detail a real error message and stack trace would have",
                "given — the specific value, the specific file, the",
                "specific line. Paste the real lines verbatim instead.",
              ].join("\n"),
            },
            {
              text: "It's too short — bug reports need to be long to be taken seriously",
              correct: false,
              feedback: [
                "Length isn't the issue. A short report with the exact",
                "error text and log lines pasted in is far more useful",
                "than a long one that only describes the bug in your",
                "own words.",
              ].join("\n"),
            },
            {
              text: "AI tools can't fix bugs involving the word \"undefined\"",
              correct: false,
              feedback: [
                "They handle `undefined`-related bugs all the time —",
                "when they're given the real message and stack trace.",
                "The word itself isn't the obstacle; the missing",
                "evidence is.",
              ].join("\n"),
            },
            {
              text: "It should have asked the AI to redeploy the app first",
              correct: false,
              feedback: [
                "Redeploying isn't part of diagnosing a bug — it's a",
                "separate action that doesn't supply any of the",
                "evidence (error text, stack trace, timing) the AI",
                "needs to find the actual cause.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Undefined somewhere\" is a paraphrase where a quote",
            "belongs. The real error message and stack trace already",
            "name the exact value and location — copying them",
            "verbatim, the way lesson 6-6 teaches, gives your AI the",
            "same evidence you're looking at instead of a vague echo",
            "of it.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before writing to your AI about a production bug, pull",
        "the **log lines from around when it happened** — the",
        "`ERROR` line, its message, and its stack trace, copied",
        "verbatim.",
        "- Always check **what deployed recently**. A bug that",
        "starts suddenly, right after a deploy, points straight at",
        "what changed.",
        "- Treat a user's report as the **symptom**, and go find the",
        "**evidence** in the logs yourself before handing anything",
        "to your AI.",
        "- Don't hesitate to ask your AI to **add logging** around",
        "code you're worried about — breadcrumbs you leave on",
        "purpose are what make the next production bug readable.",
      ].join("\n"),
    },
  ],
};
