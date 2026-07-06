// Lesson 7-1 — A Field Guide to Bugs
// Module 7: Quality and Safety
// Assumes modules 0-6 in full. Knows: comparison operators and
// branching (1-6), functions/return (1-5), types incl. undefined
// (1-3), arrays/objects (1-4), state as data that survives between
// moments and the screen as its readout (2-3), events/handlers
// (2-4), async/await/Promise (2-5), throw/stack traces/try-catch
// (2-6), frontend vs backend (3-4), APIs/HTTP/status codes (3-5),
// React components/props/useState/setter-triggers-render (4-2),
// .env and environment variables (4-4), the six AI failure modes:
// hallucinated API, stale knowledge, scope creep, silent breakage,
// overengineering, security naivety (5-3), the diff review ritual
// (6-3), and the doom-loop/reset pattern (6-5). Does NOT assume:
// testing (7-2), the security 6-point pass (7-3), N+1/performance
// (7-4), code smells (7-5), the bug-report template (6-6 comes
// after this lesson in the module order, so it's referenced only
// loosely as "report it well" without naming its template), or
// deploy/environments-in-depth (8-2 — env vars here stay at the
// "a setting can differ per place code runs" level from 4-4).

export default {
  id: "7-1",
  title: "A Field Guide to Bugs",
  minutes: 24,
  objectives: [
    "Sort a bug into one of six families: logic, state, async, " +
      "type/shape, integration, or config/env",
    "Match a real symptom to its family before investigating " +
      "further",
    "Ask the one diagnostic question each family answers first",
    "Spot a wrong-condition logic bug at its exact boundary value",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "\"It's broken\" is true of every bug and useless for all of",
        "them. Hand your AI that sentence and it starts guessing —",
        "reading files at random, trying fixes, hoping one lands.",
        "Hand it \"the discount doesn't apply right at the $50",
        "threshold\" and it knows where to look before typing a",
        "single character.",
        "",
        "That gap is this lesson. Bugs aren't infinite and random —",
        "they cluster into a small number of recognizable",
        "**families**, and each family has its own tell and its own",
        "first question. You've met every idea behind all six",
        "already; this lesson sorts them into a mental filing",
        "cabinet you can reach for the instant something breaks.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Naming the family aims the whole investigation",
      body: [
        "\"Something's wrong\" gives you nowhere to start. \"That's a",
        "state bug\" tells you to stare at one variable instead of",
        "the whole file. Classifying a bug isn't paperwork — it",
        "converts a vague feeling into a specific, answerable",
        "question.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Family 1: Logic — the code runs the wrong branch",
        "",
        "A **logic bug** is code that runs without crashing and",
        "produces the wrong answer, because a condition (lesson 1-6:",
        "`if`, `===`, `>=`, and friends) points the wrong direction.",
        "Nothing throws. Nothing looks unusual. The code simply",
        "decided \"no\" where the right answer was \"yes,\" or the",
        "other way around.",
        "",
        "The specimen to remember: a free-shipping rule meant to kick",
        "in \"at $50 or more,\" actually written as *more than* $50.",
        "Every order above $50 behaves perfectly. The one order",
        "sitting at exactly $50 — the boundary the rule is named",
        "after — gets charged shipping it shouldn't. Logic bugs love",
        "boundaries: the edge of a range, the last item in a list,",
        "the very first click. The signature symptom is a wrong",
        "answer for specific, guessable inputs, with everything else",
        "working fine.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Boundary value",
      body: [
        "The exact input sitting at the edge of a rule — the price",
        "that should just barely qualify for a discount, the count",
        "that should just barely trigger a warning. Logic bugs hide",
        "there because the rest of the range works even when the",
        "condition is subtly wrong.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Family 2: State — the screen and the data disagree",
        "",
        "You met **state** in lesson 2-3: data an app holds onto",
        "between moments, with the screen acting as its readout. A",
        "**state bug** is what happens when that readout stops",
        "matching reality — usually because something got changed by",
        "hand instead of through the update a framework actually",
        "watches, like a `useState` setter (lesson 4-2).",
        "",
        "The specimen: click \"mark as read\" on a notification and it",
        "visually disappears, but the unread counter in the corner",
        "still shows the old number. The action *felt* like it",
        "worked — the wrong thing got updated, not nothing. The",
        "signature symptom is a fix that seems to work once, then",
        "drifts wrong again, and a page refresh often \"repairs\" it —",
        "because a refresh forces a fresh readout of the real state.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The state question you already know",
      body: [
        "Lesson 2-3 gave you this move, and it's still the fastest",
        "one here: before touching any display code, ask \"what is",
        "the state right now?\" A wrong screen with correct state",
        "means the readout is broken. A wrong screen with wrong state",
        "means the update never actually landed. Different bugs,",
        "different fixes — and one question tells them apart.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Family 3: Async — it depends on how fast the wifi is",
        "",
        "**Async** code (lesson 2-5) starts a slow task — usually a",
        "network request — and picks up the result later, once an",
        "`await` actually resumes. An **async bug** happens when",
        "something reads that result, or assumes it's ready, before",
        "the wait has actually finished.",
        "",
        "The specimen: a \"save profile\" button that works perfectly",
        "on fast office wifi and silently fails, or shows stale",
        "data, on a slow connection. Nothing about the *code* changed",
        "between those runs — only the *timing* did, and the bug was",
        "hiding in an assumption that a response would already be",
        "back by the next line. The signature symptom is",
        "intermittence: it passes when you test it and fails for",
        "someone else, somewhere else, under worse conditions.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "\"It works for me\" is not evidence, for this family",
      body: [
        "Async bugs are the ones most likely to survive your own",
        "testing and reach users anyway, since your connection is",
        "usually fast and consistent. Anything touching `fetch`,",
        "`await`, or `.then` deserves a deliberate \"what if this",
        "takes three seconds instead of thirty milliseconds?\" pass.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Family 4: Type/shape — the data wasn't what the code expected",
        "",
        "Lesson 1-3 taught you that types matter; lesson 1-4 taught",
        "you that data has a *shape* — an array here, an object",
        "there, a specific set of fields. A **type/shape bug** is",
        "code written for one shape of data that receives a",
        "different one instead, and falls over trying to use it.",
        "",
        "The specimen: a function that expects a *list* of search",
        "results and calls `.map` on it, tested against an API that",
        "always returns an array — until one real search returns",
        "exactly one match, and the backend hands back a single",
        "object instead of a one-item array. `.map` doesn't exist on",
        "a plain object, so the app throws instantly, naming the",
        "exact line. The signature symptom is a hard crash citing",
        "`undefined` or \"is not a function,\" the moment the data",
        "isn't shaped the way the code silently assumed.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "This family often overlaps with 5-3's hallucinated APIs",
      body: [
        "\"Is not a function\" can mean two things: the method never",
        "existed at all (a hallucinated API, lesson 5-3), or it's",
        "real but the value it's called on isn't the shape the code",
        "expected (this family). Check both: does the method exist",
        "on that type, and is the value actually that type here?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Family 5: Integration — the two halves don't agree",
        "",
        "You've read both ends of a request since lesson 3-5: the",
        "frontend sends a shape, the backend answers with a shape,",
        "and both sides have to agree on the exact fields involved.",
        "An **integration bug** is what happens when they quietly",
        "don't — often built by two separate AI sessions that each",
        "guessed at the other side's contract instead of checking",
        "it.",
        "",
        "The specimen: the frontend reads `response.data.items` to",
        "show a list, but the backend route actually sends back",
        "`{ results: [...] }` — no field called `data` or `items`.",
        "The request itself succeeds; the status code (lesson 3-5)",
        "might even say `200`. The list on screen is just",
        "permanently empty, because the frontend asks for a field",
        "that plainly doesn't exist in the response. The signature",
        "symptom is a request that \"works\" — no error, a success",
        "status — but the result is missing, wrong, or empty.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: [
        "Family", "Specimen", "Signature symptom", "First question",
      ],
      rows: [
        [
          "Logic",
          "`>` used where the rule means `>=`",
          "Wrong answer at one exact boundary value; " +
            "everything else is fine",
          "What's the exact input that should flip this, " +
            "and does it?",
        ],
        [
          "State",
          "A counter that doesn't update after the action " +
            "that changed it",
          "Works once, then drifts wrong; a refresh " +
            "\"fixes\" it",
          "What is the state right now, and does the " +
            "screen actually read it?",
        ],
        [
          "Async",
          "A save that works on fast wifi, fails on slow " +
            "wifi",
          "Passes when you test it, fails somewhere else " +
            "under worse conditions",
          "What runs before the `await` finishes, and what " +
            "assumes it already has?",
        ],
        [
          "Type/shape",
          "`.map` called on a single object instead of a " +
            "list",
          "A hard crash naming `undefined` or " +
            "\"is not a function,\" on one exact line",
          "What shape did the code expect here, and what " +
            "shape did it actually get?",
        ],
        [
          "Integration",
          "Frontend reads `data.items`; backend sends " +
            "`results`",
          "The request succeeds, even shows `200` — the " +
            "result is just missing or empty",
          "What does each side send and expect, field for " +
            "field — do they actually match?",
        ],
        [
          "Config/env",
          "An API key set in your `.env` but never set on " +
            "the server",
          "\"Works on my machine,\" fails wherever the AI " +
            "never actually ran it",
          "What setting or environment variable differs " +
            "between where it works and where it doesn't?",
        ],
      ],
      caption: [
        "Six families, six tells, six first questions. This table is",
        "the whole lesson at a glance — the fastest way back into it",
        "later.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Family 6: Config/env — it works on my machine",
        "",
        "Lesson 4-4 introduced `.env` files: settings, including",
        "secrets, that live outside your code and get read at",
        "runtime as **environment variables** — values that can",
        "differ depending on *where* the code is currently running.",
        "A **config/env bug** is code that behaves correctly",
        "wherever it was built and tested, then breaks somewhere",
        "else because a setting it depended on isn't there.",
        "",
        "The specimen: an AI adds a feature that calls a payment",
        "service, reads the API key from an environment variable,",
        "and tests flawlessly — because your own `.env` already has",
        "that key. Ship the same code to a teammate's machine, or a",
        "live server, where that variable was never set, and the",
        "exact same code fails, often with a message about a missing",
        "or `undefined` key. Nothing about the *code* is wrong. The",
        "signature symptom is the phrase every experienced developer",
        "dreads hearing: \"works on my machine.\"",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "This family is easy to misdiagnose as family 4",
      body: [
        "A missing environment variable often *looks* like a",
        "type/shape bug at first — some value is `undefined` where",
        "code expected a real one. The difference is *why*:",
        "type/shape bugs come from fetched data being the wrong",
        "shape; config/env bugs come from a setting never existing",
        "in this environment. Ask where the `undefined` value was",
        "supposed to come from — a response, or a `.env` file —",
        "before assuming which family you're in.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Same six families, every time",
        "",
        "Here's the payoff: these six cover almost everything you'll",
        "report to an AI. When something breaks, you don't need to",
        "understand the whole codebase to say something useful — one",
        "sentence naming the family and the symptom that pointed you",
        "there does the job. \"This looks like a state bug — the",
        "counter isn't matching what I just did\" beats a paragraph",
        "of frustrated description, because it tells the AI exactly",
        "which variable, request, or condition to check first.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "js",
      title: "Free shipping, allegedly, at $50",
      code: [
        "function shippingCost(subtotal) {",
        "  if (subtotal > 50) {",
        "    return 0;",
        "  }",
        "  return 6;",
        "}",
        "",
        "console.log(shippingCost(50));",
      ].join("\n"),
      prompt: [
        "The store's rule is \"orders of $50 or more ship free.\"",
        "This prints `6` for a $50 order — it should print `0`.",
        "Click the line with the bug.",
      ].join("\n"),
      buggyLines: [2],
      hint: [
        "Read the rule out loud: \"$50 *or more*.\" Now read line 2",
        "out loud. Do the two sentences say the same thing at",
        "exactly $50?",
      ].join("\n"),
      explanation: [
        "This is family 1, logic, sitting right at a boundary value.",
        "The rule says $50 should qualify; line 2 checks",
        "`subtotal > 50`, which is only `true` for amounts *strictly",
        "greater than* 50. At exactly `50`, `50 > 50` is `false`, so",
        "the function skips `return 0` and falls through to",
        "`return 6` — a $50 order gets charged shipping the rule",
        "promised it wouldn't. Every order above $50 happens to work",
        "correctly, which is exactly why this kind of bug is easy to",
        "ship: it only misbehaves at the one value the rule is named",
        "after. The fix is `subtotal >= 50`, so \"or more\" actually",
        "includes the boundary it names.",
      ].join("\n"),
      fixedCode: [
        "function shippingCost(subtotal) {",
        "  if (subtotal >= 50) {",
        "    return 0;",
        "  }",
        "  return 6;",
        "}",
        "",
        "console.log(shippingCost(50));",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Test the boundary itself, not just around it",
      body: [
        "When you review a rule with a number in it — a threshold, a",
        "limit, a minimum — don't just try values comfortably above",
        "and below it. Try the exact number the rule names. That",
        "single input catches a disproportionate share of logic bugs,",
        "in AI code and human code alike.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A user says: \"the item count in my cart icon still",
            "says 3 after I deleted an item, but the cart page",
            "itself shows the right 2 items.\" Which family is this?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "State — the icon's count and the real cart " +
                "data have fallen out of sync",
              correct: true,
              feedback: [
                "Right. Two things that should agree — the icon's",
                "number and the actual cart — don't, and one of them",
                "(the cart page) is reading the real state correctly",
                "while the other isn't. That mismatch is the state",
                "family's signature.",
              ].join("\n"),
            },
            {
              text: "Async — the delete request just hasn't finished " +
                "yet",
              correct: false,
              feedback: [
                "If this were purely timing, the cart page would lag",
                "with the old count too, briefly, then catch up once",
                "the delete finished. Here the cart page is already",
                "correct while the icon stays wrong indefinitely — far",
                "longer than a still-resolving request would explain.",
                "The icon is reading state that never got updated, not",
                "waiting on a delete that hasn't landed yet.",
              ].join("\n"),
            },
            {
              text: "Integration — the frontend and backend disagree " +
                "about the cart's shape",
              correct: false,
              feedback: [
                "Nothing here describes two systems disagreeing about",
                "field names or a request format — it's two places in",
                "the *same* running app (an icon and a page) reading",
                "different, disagreeing versions of the same data.",
              ].join("\n"),
            },
            {
              text: "Config/env — the icon's count is set differently " +
                "per environment",
              correct: false,
              feedback: [
                "There's no mention of different machines or",
                "environments here — this is one user, one session,",
                "where two parts of the same page disagree about the",
                "current state.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Two displays of the same underlying data disagreeing —",
            "one correct, one stale — is the state family's exact",
            "shape. The first question to ask is which one is reading",
            "the real state and which one is showing something that",
            "was set by hand and never actually updated.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI adds a \"submit\" button that reads",
            "`form.email.trim()` and works in every test you try. A",
            "user reports it crashing with \"Cannot read properties",
            "of undefined (reading 'trim')\" — but only when they",
            "leave the email field completely blank. Which family?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Type/shape — the code assumed `email` would " +
                "always be a string, and a blank field gave it " +
                "something else",
              correct: true,
              feedback: [
                "Exactly. `.trim()` only exists on strings. The code",
                "was written and tested assuming `form.email` is",
                "always a string worth trimming — and a completely",
                "blank field handed it `undefined` instead, which has",
                "no `.trim()` method at all.",
              ].join("\n"),
            },
            {
              text: "Logic — the condition checking for a blank field " +
                "points the wrong way",
              correct: false,
              feedback: [
                "There's no mention of a comparison or branch running",
                "the wrong way here — the crash is about calling a",
                "string-only method on a value that isn't a string at",
                "all. That's a shape mismatch, not a wrong condition.",
              ].join("\n"),
            },
            {
              text: "Config/env — the form's settings differ between " +
                "testing and production",
              correct: false,
              feedback: [
                "Nothing here involves an environment variable or a",
                "setting that changes per machine. It's one specific",
                "user input (a blank field) producing a value the code",
                "never planned for.",
              ].join("\n"),
            },
            {
              text: "Async — the form data hadn't finished loading yet",
              correct: false,
              feedback: [
                "There's no `await` or network request in this",
                "picture, and the bug is perfectly reproducible any",
                "time the field is left blank — not intermittent the",
                "way a timing bug would be.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Is not a function\" or \"cannot read properties of",
            "undefined\" on one exact, reproducible input is the",
            "type/shape family: code built for one shape of data (a",
            "string, here) meeting a different one (nothing at all)",
            "that it never accounted for.",
          ].join("\n"),
        },
        {
          prompt: [
            "A checkout feature works perfectly in every demo you",
            "run at your desk. A customer on their phone, on a",
            "spotty train wifi connection, reports the total showing",
            "as blank right after clicking \"pay.\" Which family fits",
            "best?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Async — something is being read before its " +
                "network request has actually finished",
              correct: true,
              feedback: [
                "Right. \"Works for me, fails on worse conditions" +
                  " somewhere else\" is the async family's exact",
                "signature — a slower connection exposes a spot where",
                "code assumed a response would already be back.",
              ].join("\n"),
            },
            {
              text: "State — the total isn't reading the real cart " +
                "state",
              correct: false,
              feedback: [
                "A pure state bug would misbehave the same way",
                "regardless of connection speed — it's about data",
                "going stale, not about timing. The detail that this",
                "only shows up on *slow wifi* points specifically at",
                "async.",
              ].join("\n"),
            },
            {
              text: "Config/env — the phone has different settings " +
                "than your desk",
              correct: false,
              feedback: [
                "Nothing here mentions a setting or environment",
                "variable differing between devices — the difference",
                "called out is connection *speed*, which is exactly",
                "the async family's territory.",
              ].join("\n"),
            },
            {
              text: "Logic — the payment condition is checking the " +
                "wrong thing",
              correct: false,
              feedback: [
                "A wrong condition would fail the same way every",
                "time, on any connection. This bug's whole tell is",
                "that it depends on how slow the network is — that's",
                "timing, not a wrong branch.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The detail that does all the work here is \"spotty train",
            "wifi.\" A bug that only appears under worse network",
            "conditions, after working fine in quick local testing, is",
            "the async family's fingerprint: something reads a result",
            "before the wait behind it has actually resumed.",
          ].join("\n"),
        },
        {
          prompt: [
            "The frontend calls `POST /api/bookings` sending",
            "`{ roomId, nights }`. The backend route reads",
            "`req.body.numberOfNights`. Every booking silently saves",
            "with `nights: undefined`, and the response is still a",
            "success. Which family is this?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Integration — the two sides don't agree on the " +
                "field name",
              correct: true,
              feedback: [
                "Yes. The frontend sends `nights`; the backend reads",
                "`numberOfNights`. Neither side is internally broken —",
                "they just never agreed on the contract, so the",
                "backend reads a field that was never sent.",
              ].join("\n"),
            },
            {
              text: "Type/shape — the backend expected an object and " +
                "got something else",
              correct: false,
              feedback: [
                "The request body genuinely is an object here — the",
                "problem is purely which *field names* the two sides",
                "chose. That's a contract mismatch between two",
                "systems, which is the integration family, not a",
                "shape surprise within one.",
              ].join("\n"),
            },
            {
              text: "Config/env — the server's settings differ from " +
                "the frontend's",
              correct: false,
              feedback: [
                "No environment variable or per-machine setting is",
                "involved — this is a straightforward disagreement",
                "about what a field is called, baked into the code",
                "itself.",
              ].join("\n"),
            },
            {
              text: "Async — the booking hadn't finished saving when " +
                "it was read",
              correct: false,
              feedback: [
                "The response is a success and the data really did",
                "save, just with the wrong field missing. Nothing here",
                "is about timing — it's about the two sides expecting",
                "different field names for the same value.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A request that succeeds — no thrown error, a fine status",
            "code — but silently saves or returns the wrong data is",
            "the integration family's tell. The frontend and backend",
            "are each internally consistent; they just never checked",
            "that they agreed with each other, field for field.",
          ].join("\n"),
        },
        {
          prompt: [
            "You push a feature that emails receipts. It works on",
            "your machine every time. On the live server, every",
            "email attempt fails with an error mentioning an",
            "undefined API key. Which family is this?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Config/env — the environment variable holding " +
                "the key was never set on the server",
              correct: true,
              feedback: [
                "Right. Your own `.env` file has the key, so it works",
                "locally; the live server was never given that same",
                "setting, so the exact same code reads an undefined",
                "value there. Classic \"works on my machine.\"",
              ].join("\n"),
            },
            {
              text: "Type/shape — the API key should have been a " +
                "number, not a string",
              correct: false,
              feedback: [
                "There's no mention of the wrong data type — the key",
                "is simply missing entirely on the server, which",
                "points at a setting that was never configured there,",
                "not a shape mismatch in data that was actually sent.",
              ].join("\n"),
            },
            {
              text: "Logic — the email-sending condition is inverted",
              correct: false,
              feedback: [
                "Nothing here describes a wrong branch or comparison",
                "— the code path is identical on both machines. Only",
                "the *environment* differs, which is squarely the",
                "config/env family.",
              ].join("\n"),
            },
            {
              text: "State — the key was cleared out of memory after " +
                "deploying",
              correct: false,
              feedback: [
                "This isn't about data an app remembers between",
                "moments while it runs — it's about a setting that was",
                "simply never provided in one particular place the",
                "code runs. That's config/env, not state.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Fails only on the server, works locally\" plus a",
            "missing setting is the config/env family exactly. The",
            "code is identical in both places; what differs is which",
            "environment variables exist where it's currently running",
            "— and nobody set this one on the server.",
          ].join("\n"),
        },
        {
          prompt: [
            "A \"members save 15%\" rule is meant to apply once",
            "someone hits their fifth purchase. It works for the",
            "6th, 7th, and every later purchase — but the 5th",
            "purchase itself, the one the rule is named after,",
            "doesn't get the discount. Which family, and what's the",
            "first thing to check?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Logic — check whether the condition uses `>` " +
                "where it should use `>=`",
              correct: true,
              feedback: [
                "Exactly this lesson's specimen, in a new outfit.",
                "Working for every value past a threshold but missing",
                "the threshold's own exact value is the logic family's",
                "signature — almost always a `>` sitting where `>=`",
                "belongs.",
              ].join("\n"),
            },
            {
              text: "Integration — check whether the frontend and " +
                "backend agree on the purchase count's field name",
              correct: false,
              feedback: [
                "If the field name were wrong, the discount would",
                "likely never apply at all, at any purchase count —",
                "not \"every purchase past the 5th works fine.\" This",
                "pattern points at a single wrong comparison, not a",
                "naming mismatch between two systems.",
              ].join("\n"),
            },
            {
              text: "State — check whether the purchase counter is " +
                "reading stale data",
              correct: false,
              feedback: [
                "A stale-state bug wouldn't reliably fix itself at",
                "purchase 6 and stay fixed forever after. The fact",
                "that it's *exactly* one specific count that misfires,",
                "consistently, points at a wrong condition rather than",
                "data going out of sync.",
              ].join("\n"),
            },
            {
              text: "Type/shape — check whether the purchase count " +
                "is a string instead of a number",
              correct: false,
              feedback: [
                "A string-vs-number mix-up tends to break comparisons",
                "everywhere, unpredictably, not fail at exactly one",
                "boundary and work correctly on every other count. This",
                "shape is a single wrong comparison operator.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Everything past the named threshold works; the",
            "threshold itself doesn't\" is the logic family's clearest",
            "tell. The first move is always the same: find the exact",
            "condition guarding the rule and check it against the",
            "boundary value by hand.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before describing a bug to your AI, name its **family**:",
        "\"this looks like a state bug\" or \"this smells like",
        "async.\" One correct label aims the investigation before",
        "either of you reads a line of code.",
        "- For anything with a number in its rule — a threshold, a",
        "minimum, a limit — test the **exact boundary value** by",
        "hand. That single input catches a disproportionate share of",
        "logic bugs.",
        "- When a bug only shows up for one user, one device, or one",
        "environment, ask what's actually **different** there:",
        "connection speed points at async; a missing setting points",
        "at config/env; a field name only one side uses points at",
        "integration.",
        "- If two family diagnoses both seem to fit, ask your AI to",
        "check both explicitly rather than guessing — a fast",
        "\"is this `undefined` because the data was the wrong shape,",
        "or because a setting is missing here?\" saves a wrong-family",
        "detour.",
      ].join("\n"),
    },
  ],
};
