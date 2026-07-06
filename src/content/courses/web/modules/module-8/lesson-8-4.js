// Lesson 8-4 — Capstone: Drive a Real Feature End to End
// Module 8: Shipping and Beyond. The final lesson.
// Assumes ALL prior lessons (0-1 through 8-3). Freely references,
// by id, every tool the playbook chains together:
//   6-1 brief (What/Why/Done-when/Don't-touch)
//   6-2 vertical slice, review-window rule, checkpoint
//   6-3 the diff, the 5-question review ritual, silent breakage
//   6-4 the interrogation prompt bank, the bluff problem
//   6-7 verification artifact, "test that fails without the change"
//   7-3 the six-point security pass, pentester prompt, authz
//   7-5 code smell, the cleanup ask
//   8-1 commit as a snapshot, commit-first, revert
//   8-2 deploy, production, localhost, never experiment on prod
// Introduces no new concept of its own — this lesson only
// assembles ones already taught. Graduation: prose short and
// ceremonial, the mission is the centerpiece.

export default {
  id: "8-4",
  title: "Capstone: Drive a Real Feature End to End",
  minutes: 30,
  objectives: [
    "Name the nine-step playbook that carries a feature from " +
      "idea to shipped",
    "Match each step to the lesson and the move it comes from",
    "Recognize what each step is meant to catch before the next",
    "Ship one real feature producing evidence at every step",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You started this school as a passenger. You could ship",
        "things with an AI, but when someone asked how they worked,",
        "the honest answer was a shrug. That's over. You can read a",
        "function now (lesson 1-5), follow a value through it (2-1),",
        "read a diff (6-3), and tell \"logged in\" from \"allowed\"",
        "(7-3). You have a co-developer you understand and a set of",
        "moves for steering it.",
        "",
        "This last lesson doesn't teach you anything new. It hands",
        "you the whole thing at once — every move you've learned,",
        "chained into a single drive from \"I want a feature\" to",
        "\"it's live, and I can explain it.\" That's the graduation:",
        "not a test you pass and forget, but the loop you run every",
        "time from here on.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "You're not being promised mastery. You have leverage",
      body: [
        "Nobody here becomes a senior engineer in nine steps. What",
        "you have is different and more useful for how you build:",
        "you can recognize good work, catch bad work, and prove the",
        "difference — on code an AI wrote faster than you could",
        "read the brief. That recognition is the whole game. The",
        "playbook below is just the order you apply it in.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The whole playbook, in order",
        "",
        "Every real feature you drive from now on runs the same nine",
        "steps. None of them are new — each is a move from an earlier",
        "lesson, and the point is the *sequence*: each step is",
        "positioned to catch a specific kind of trouble before the",
        "next step can build on top of it.",
        "",
        "Read the list once end to end. The step number isn't sacred",
        "— you'll loop back, re-slice, re-interrogate — but the shape",
        "holds: specify, then build small and check constantly, then",
        "prove it's safe, then ship.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "The nine-step drive",
      code: [
        "1. Brief it.        What / Why / Done-when / Don't-touch",
        "2. Slice it.        one thin vertical slice at a time",
        "3. Commit first.    a snapshot before the AI touches code",
        "4. Read the diff.   the 5-question review ritual, every time",
        "5. Interrogate.     doubt / enumerate / localize anything",
        "6. Demand proof.    a test that fails without the change",
        "7. Security pass.    the six checks, on anything that",
        "                    touches data, accounts, or money",
        "8. Smell check.     is it clean, or just working?",
        "9. Ship it.         deploy, then say what you built",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "Lesson 6-1. Close the gaps before the AI fills them",
            "with its own typical guess.",
          ].join("\n"),
        },
        {
          line: 2,
          text: [
            "Lesson 6-2. Never ask for more than you're willing",
            "to read — the review-window rule.",
          ].join("\n"),
        },
        {
          line: 3,
          text: [
            "Lesson 8-1. The commit is your undo button; it makes",
            "the whole experiment safe to run.",
          ].join("\n"),
        },
        {
          line: 4,
          text: [
            "Lesson 6-3. Read the reds, not just the greens — the",
            "`-` lines are where silent removals hide.",
          ].join("\n"),
        },
        {
          line: 6,
          text: [
            "Lesson 6-7. \"Done\" is a claim; a run is a fact.",
            "Ask for the artifact.",
          ].join("\n"),
        },
        {
          line: 10,
          text: [
            "Lessons 8-2 and 1-7: deploy it, then write the",
            "one-paragraph explanation of how it works.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## Watch one real drive",
        "",
        "Steps on a card are easy to nod along to. Here's what they",
        "look like in motion — one small, real feature (\"let a user",
        "save a search as a favorite\") driven through the whole",
        "playbook. Read it as a log of one afternoon, and watch which",
        "step catches the thing that would have shipped broken.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "One feature, nine steps, one catch",
      intro: [
        "This is a compressed transcript of driving one feature end",
        "to end. Every line is a move you already know. Step 4 is",
        "the one that earns its keep — but it only works because",
        "steps 1 through 3 set it up.",
      ].join("\n"),
      code: [
        "1. BRIEF. What: a \"Save search\" button stores the",
        "   current filters to the user's favorites. Done-when:",
        "   saved searches survive a reload; a signed-out user",
        "   can't save. Don't-touch: checkout, the Search type.",
        "",
        "2. SLICE. Not \"build favorites.\" Just slice one:",
        "   save the current filters and show them in a list.",
        "   Sharing and renaming come later, as their own asks.",
        "",
        "3. COMMIT. git commit -m \"working search, pre-favorites\"",
        "   — a snapshot to fall back to if this goes sideways.",
        "",
        "4. DIFF. The AI returns 2 changed files. Ritual, Q2:",
        "   what was removed? One `-` line deleted the check",
        "   that blocks a signed-out save. Nobody asked for that.",
        "",
        "5. INTERROGATE. \"What inputs would break saveSearch?\"",
        "   AI: an empty filter set saves a blank favorite.",
        "   Real gap. Added to the done-when list.",
        "",
        "6. PROVE IT. \"Write a test that fails without the",
        "   signed-out check and passes with it.\" It fails red,",
        "   the check goes back in, it passes green.",
        "",
        "7. SECURITY. Six-point pass. The save route reads a",
        "   userId from the request body, not the session —",
        "   anyone could save to anyone's account. Authz gap.",
        "",
        "8. SMELL. One working feature, but the filter-reading",
        "   code is copy-pasted in three spots. \"Simplify",
        "   without changing behavior, and list what changed.\"",
        "",
        "9. SHIP. Deploy. Then: \"Favorites saves the active",
        "   filters to the logged-in user; a reload reloads",
        "   them; signed-out users are blocked at the server.\"",
      ].join("\n"),
      steps: [
        {
          lines: [1, 4],
          title: "Step 1 — the brief decides what \"done\" means",
          text: [
            "The Done-when lines (\"survive a reload,\" \"a signed-out",
            "user can't save\") aren't decoration — they become the",
            "checklist you grade against at the end, and, as you're",
            "about to see, one of them is exactly what catches the",
            "AI's mistake. No brief, no catch. This is lesson 6-1.",
          ].join("\n"),
        },
        {
          lines: [6, 8],
          title: "Step 2 — one slice keeps the diff readable",
          text: [
            "\"Build favorites\" would return a pile too big to review",
            "honestly. One vertical slice (6-2) — save and list —",
            "produces a change you can actually read line by line.",
            "Sharing and renaming are separate slices for later, each",
            "with its own small, reviewable diff.",
          ].join("\n"),
        },
        {
          lines: [10, 11],
          title: "Step 3 — the commit makes the rest safe",
          text: [
            "Before the AI writes a line, you snapshot the working",
            "state (8-1). Now every step after this is reversible: if",
            "the interrogation or the security pass turns up something",
            "ugly, `git revert` puts you back here instantly, instead",
            "of leaving you to un-tangle a half-broken change by hand.",
          ].join("\n"),
        },
        {
          lines: [13, 15],
          title: "Step 4 — question 2 catches the silent removal",
          text: [
            "This is the moment. The feature *works* when you click",
            "it — but the ritual's question 2, \"what was removed?\",",
            "surfaces a deleted `-` line you never asked to touch: the",
            "guard that blocks a signed-out save. That's silent",
            "breakage (5-3), invisible in the greens, caught in the",
            "reds. Reading the diff (6-3) is what found it.",
          ].join("\n"),
        },
        {
          lines: [17, 23],
          title: "Steps 5 and 6 — surface a gap, then prove the fix",
          text: [
            "Interrogation (6-4) asks the AI to enumerate what breaks;",
            "it names the empty-filter case, a real hole the diff",
            "didn't show. Then, instead of trusting \"fixed,\" you",
            "demand a verification artifact (6-7): a test that fails",
            "red on the broken code and passes green on the fix. Proof,",
            "not a sentence.",
          ].join("\n"),
        },
        {
          lines: [25, 27],
          title: "Step 7 — the security pass finds a second, worse gap",
          text: [
            "The feature works, is tested, and reads clean — and still",
            "has a hole. The six-point pass (7-3) finds it: the route",
            "trusts a userId from the request body instead of the",
            "session, so anyone could save to anyone's account. That's",
            "the authentication-versus-authorization gap, invisible",
            "until you try someone else's id on purpose.",
          ].join("\n"),
        },
        {
          lines: [29, 35],
          title: "Steps 8 and 9 — clean it, ship it, explain it",
          text: [
            "\"Works\" is the floor. The smell check (7-5) spots the",
            "same filter code copy-pasted three times and commissions",
            "a behavior-preserving cleanup. Then you deploy (8-2) —",
            "and write the one-paragraph explanation. If you can say",
            "plainly what it does and why, the way lesson 1-7 taught",
            "you to summarize a file, you actually understood it.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "What \"done well\" looks like",
      body: [
        "A feature is capstone-done when you can point at evidence,",
        "not just a working demo:",
        "",
        "- A **brief** existed before the build, and you graded the",
        "result against its Done-when list.",
        "- You **read every diff** and can name what each change did",
        "— including anything removed.",
        "- At least one **verification artifact** exists: a test, a",
        "run you watched, a check that can fail.",
        "- The **security pass** ran on anything touching data,",
        "accounts, or money — and you tried the hostile case.",
        "- You can **explain the feature to a friend** in a short",
        "paragraph, in plain language, without the AI's help.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Final exam: the whole playbook",
      questions: [
        {
          prompt: [
            "You type one sentence — \"add a way to favorite a",
            "product\" — and the AI ships fourteen files with total",
            "confidence, including changes to `checkout.js`. Two",
            "different lessons each name a problem here. Which pair?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "The ask was too vague — no brief closed the gaps " +
                "(6-1), so the AI guessed",
              correct: true,
              feedback: [
                "Yes. One sentence carries almost none of your intent,",
                "so the AI fills every gap with its typical guess",
                "(6-1). A brief — What/Why/Done-when/Don't-touch —",
                "is what would have closed them.",
              ].join("\n"),
            },
            {
              text: "The ask was too big to review — it should have been " +
                "sliced (6-2)",
              correct: true,
              feedback: [
                "Yes. Fourteen files in one shot is unreviewable; you",
                "skim, and skimming is how bugs get through. Slicing",
                "(6-2) keeps each change inside your review window.",
              ].join("\n"),
            },
            {
              text: "The AI hallucinated an API, which is why checkout " +
                "changed",
              correct: false,
              feedback: [
                "A hallucinated API (5-3) is an invented method or",
                "package call — not the same as wandering into an",
                "unrelated file. Touching `checkout.js` unasked is",
                "scope creep, a different failure entirely.",
              ].join("\n"),
            },
            {
              text: "Nothing is wrong yet — you can't judge until you " +
                "run it",
              correct: false,
              feedback: [
                "You can judge plenty before running it. A vague ask",
                "and a fourteen-file footprint are both red flags on",
                "their face — \"it might run fine\" isn't the bar",
                "(5-4).",
              ].join("\n"),
            },
          ],
          explanation: [
            "Two independent problems stack here: the input was too",
            "vague (fix with a brief, 6-1) and the ask was too big",
            "(fix by slicing, 6-2). The checkout change is scope",
            "creep (5-3), not a hallucinated API. Both the vagueness",
            "and the size are catchable before a single line runs.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI says \"Done! I fixed the double-discount bug and",
            "everything still works.\" What actually backs that claim",
            "up?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Nothing yet — a test that fails without the fix and " +
                "passes with it would",
              correct: true,
              feedback: [
                "Right. \"Done\" is generated text, as fluent when",
                "wrong as when right (5-4). A verification artifact",
                "(6-7) — a test that can actually fail on the old",
                "code — is what turns the claim into evidence.",
              ].join("\n"),
            },
            {
              text: "The claim itself — it explained the fix in detail, so " +
                "it's reliable",
              correct: false,
              feedback: [
                "Detail and confidence are properties of generated",
                "text, not proof (6-4, the bluff problem). A thorough-",
                "sounding paragraph can still describe a fix that",
                "doesn't hold.",
              ].join("\n"),
            },
            {
              text: "The fact that it ran without an error when you tried " +
                "it once",
              correct: false,
              feedback: [
                "Running once, for the one case you tried, is the",
                "\"compiles and runs\" trap (5-4). It says nothing",
                "about the empty cart, the repeat discount, or the",
                "case you didn't think to click.",
              ].join("\n"),
            },
            {
              text: "Asking it \"are you sure?\" and getting a yes",
              correct: false,
              feedback: [
                "Asking for more certainty just produces another",
                "confident sentence (6-7). It adds no proof — only an",
                "artifact with a real pass/fail outcome does that.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An AI's account of its own work is text generated the",
            "same way as the code — fluent regardless of truth (5-4,",
            "6-4). The reliable move is to demand an artifact with a",
            "real outcome (6-7): a test that fails on the broken",
            "code and passes on the fix.",
          ].join("\n"),
        },
        {
          prompt: [
            "A logged-in user visits `/api/orders/731` — an order",
            "that isn't theirs — and the server hands it over. The",
            "feature demoed perfectly. What failed, and why did the",
            "demo miss it?",
          ].join("\n"),
          code: [
            "app.get(\"/api/orders/:id\", (req, res) => {",
            "  const order = getOrderById(req.params.id);",
            "  res.json(order);",
            "});",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: "Authorization — no check that this user owns order " +
                "731; the demo only ever used the tester's own orders",
              correct: true,
              feedback: [
                "Exactly. Authentication passed (they're logged in);",
                "authorization is the missing question — does *this*",
                "person own *this* order (7-3)? A tester clicking",
                "their own orders never triggers it.",
              ].join("\n"),
            },
            {
              text: "Authentication — the server doesn't know who's asking",
              correct: false,
              feedback: [
                "They logged in successfully, so authentication is",
                "fine — the server knows who they are. The gap is the",
                "next question it never asks: are they allowed to see",
                "this specific order (7-3)?",
              ].join("\n"),
            },
            {
              text: "A state bug — the order data is stale",
              correct: false,
              feedback: [
                "Nothing here is about data being out of sync (2-3).",
                "The route cheerfully returns the *correct* order for",
                "id 731 — it just never checks whether the requester",
                "is allowed to see it.",
              ].join("\n"),
            },
            {
              text: "Injection — `req.params.id` is used unsafely",
              correct: false,
              feedback: [
                "No user text is being run as code here (7-3);",
                "`getOrderById` is just called with an id. The",
                "failure is what's missing after it: an ownership",
                "check.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the authorization gap from lesson 7-3: the route",
            "reads an id from the URL and returns the record with no",
            "check that the logged-in user owns it. Security bugs",
            "hide from demos because the person testing uses their",
            "own data — you have to try the hostile case on purpose.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're three rounds deep fixing one feature: each fix",
            "the AI makes breaks something the last fix repaired, and",
            "the chat is now forty messages long. What's the move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Stop, revert to your last commit, and restart with a " +
                "fresh brief of the desired end state",
              correct: true,
              feedback: [
                "Right. This is the doom loop (6-5): the AI is now",
                "pattern-matching on its own failed attempts in a",
                "polluted context. The exit is a clean restart from a",
                "known-good snapshot (8-1), not a fourth fix.",
              ].join("\n"),
            },
            {
              text: "Ask for a fourth fix, but tell it to be more careful " +
                "this time",
              correct: false,
              feedback: [
                "\"Be more careful\" gives it nothing concrete, and the",
                "context is already poisoned by three failed tries",
                "(6-5). A fourth attempt in the same thread usually",
                "deepens the loop, not escapes it.",
              ].join("\n"),
            },
            {
              text: "Paste the whole forty-message history into a new chat " +
                "so it has full context",
              correct: false,
              feedback: [
                "The history is the problem, not the solution — it's",
                "forty messages of failed attempts for the AI to",
                "pattern-match on (6-5). Bring the *current code* and",
                "a fresh brief, not the saga.",
              ].join("\n"),
            },
            {
              text: "Accept the current broken state and file a bug for " +
                "later",
              correct: false,
              feedback: [
                "You have a clean snapshot one `git revert` away",
                "(8-1). There's no reason to keep a broken state when",
                "restarting from last-known-good is right there.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Three strikes is the doom-loop signal (6-5): fixes",
            "ping-ponging in a context now full of the AI's own",
            "failures. The reliable exit is to revert to the commit",
            "you made before it all started (8-1) and re-specify the",
            "end state you want — not to keep patching in a poisoned",
            "thread.",
          ].join("\n"),
        },
        {
          prompt: [
            "The AI's diff for \"add a promo code\" replaces one line",
            "and adds three. One added line is",
            "`const discount = subtotal * discountRate;`, where",
            "`discountRate` came from `rates[code]`. Which ritual",
            "question flags the biggest risk, and what's the risk?",
          ].join("\n"),
          code: [
            "-  return subtotal;",
            "+  const discountRate = rates[code];",
            "+  const discount = subtotal * discountRate;",
            "+  return subtotal - discount;",
          ].join("\n"),
          lang: "diff",
          multi: false,
          choices: [
            {
              text: "Q4 (touches money) — an unknown code makes " +
                "`discountRate` undefined, so the total becomes NaN",
              correct: true,
              feedback: [
                "Right. This is money, so it gets read twice (6-3, Q4).",
                "If `code` isn't in `rates`, `rates[code]` is",
                "`undefined` (1-3); `subtotal * undefined` is `NaN`",
                "(the not-a-number value), and the customer sees a",
                "broken total. An edge case (5-4) worth a test (6-7).",
              ].join("\n"),
            },
            {
              text: "Q1 (which files) — the change is in the wrong file",
              correct: false,
              feedback: [
                "Nothing here says the file is wrong — a promo-code",
                "change belongs right where the total is computed.",
                "The risk is in the logic on the added lines, which",
                "is Q4's territory (money), not Q1's.",
              ].join("\n"),
            },
            {
              text: "Q2 (what was removed) — removing `return subtotal` " +
                "broke the function",
              correct: false,
              feedback: [
                "That removal is fine — the old `return subtotal` was",
                "legitimately replaced by the discount-aware return",
                "(6-3). The real hazard is what the *added* lines do",
                "when the code is unknown.",
              ].join("\n"),
            },
            {
              text: "None — the math is correct, so there's nothing to " +
                "flag",
              correct: false,
              feedback: [
                "The math is correct only for a *known* code. For an",
                "unknown one, `rates[code]` is `undefined` and the",
                "total silently becomes `NaN` (1-3, 5-4). \"Looks",
                "right\" is exactly the trap this review guards",
                "against.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The change touches money, so ritual question 4 (6-3)",
            "puts it under the microscope. The hidden edge case: an",
            "unrecognized `code` makes `rates[code]` undefined (1-3),",
            "and the arithmetic produces `NaN` (5-4) — a real price",
            "that silently isn't one. The fix is a check for an",
            "unknown code, plus a test that proves it (6-7).",
          ].join("\n"),
        },
        {
          prompt: [
            "A feature works, is tested, passes the security pass —",
            "but the same twelve lines of filter-parsing code appear",
            "in three files. Is there anything left to do, and why",
            "does it matter to *you*, a vibe coder?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Yes — it's duplication (7-5); smelly code makes " +
                "future AI changes fail more often",
              correct: true,
              feedback: [
                "Right. \"Works\" is the floor, not the bar (7-5). The",
                "reason it matters to you specifically: duplicated,",
                "messy code is harder for the *next* AI change to get",
                "right — the smell is a tax on every future edit.",
              ].join("\n"),
            },
            {
              text: "No — it works and it's tested, so the duplication is " +
                "irrelevant",
              correct: false,
              feedback: [
                "Working is necessary, not sufficient (7-5). The same",
                "twelve lines in three places means the next change to",
                "that logic has three spots to get right — a real",
                "source of future breakage, even though it runs fine",
                "today.",
              ].join("\n"),
            },
            {
              text: "Yes, but only performance matters — duplication is " +
                "purely cosmetic",
              correct: false,
              feedback: [
                "Duplication isn't cosmetic and it isn't mainly a",
                "speed issue (7-4 is a separate concern). It's a",
                "maintainability smell (7-5): three copies drift apart",
                "and the next AI edit misses one.",
              ].join("\n"),
            },
            {
              text: "Yes — rewrite it yourself by hand to be safe",
              correct: false,
              feedback: [
                "You don't hand-write the fix (that was never the",
                "skill here). You commission it: \"simplify without",
                "changing behavior, and list what changed\" (7-5),",
                "then review the cleanup diff with the ritual (6-3).",
              ].join("\n"),
            },
          ],
          explanation: [
            "Duplication is a classic code smell (7-5), and it",
            "matters to a vibe coder for a concrete reason: smelly",
            "code makes future AI changes more likely to fail. The",
            "move is the cleanup ask — \"simplify without changing",
            "behavior, and list what changed\" — reviewed as a diff",
            "(6-3), not a hand-written rewrite.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your feature works flawlessly on localhost. You deploy",
            "it, and in production every save silently fails. Nothing",
            "in the code changed between the two. Where do you look",
            "first?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The environment — a missing env var or a build " +
                "difference, not the logic",
              correct: true,
              feedback: [
                "Right. \"Works locally, fails in production, same",
                "code\" is the fingerprint of an environment",
                "difference (8-2). A `.env` file never deploys, so a",
                "missing key or database URL on the host is the",
                "usual suspect — check that before the logic.",
              ].join("\n"),
            },
            {
              text: "The feature's logic — it must have a bug the tests " +
                "missed",
              correct: false,
              feedback: [
                "The exact same logic ran correctly on localhost",
                "moments ago (8-2). When only the *environment*",
                "changed, suspect what's different around the code —",
                "env vars, build, paths — before the code itself.",
              ].join("\n"),
            },
            {
              text: "Nothing — production bugs can't be diagnosed, just " +
                "re-deployed",
              correct: false,
              feedback: [
                "They absolutely can be diagnosed. Production logs",
                "(8-3) are evidence, and \"which environment is this",
                "in?\" (8-2) is a real first question — this isn't a",
                "shrug-and-redeploy situation.",
              ].join("\n"),
            },
            {
              text: "The user's browser — they probably need a hard " +
                "refresh",
              correct: false,
              feedback: [
                "A stale cache can hide an update, but it wouldn't",
                "make *every* save fail for *everyone* in production",
                "only (8-2). That pattern points at a missing",
                "server-side setting, not a client cache.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Works on localhost, breaks in production, identical",
            "code\" is the signature of an environment gap (8-2), and",
            "a missing environment variable is the most common cause",
            "— your `.env` never ships with a deploy. Logs (8-3)",
            "tell you what actually happened; start with the",
            "environment, not the logic.",
          ].join("\n"),
        },
        {
          prompt: [
            "Zooming all the way out: what has this whole school",
            "actually trained you to do?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Read the code an AI writes and direct it — specify, " +
                "review, verify, and steer when it's wrong",
              correct: true,
              feedback: [
                "Exactly. Not writing code from a blank page — reading",
                "it, judging it, and driving the AI that writes it.",
                "That's the promise from lesson 0-1, and the playbook",
                "in this lesson is how you deliver on it.",
              ].join("\n"),
            },
            {
              text: "Write every feature by hand without AI help",
              correct: false,
              feedback: [
                "That was never the goal (0-1). The school upgrades",
                "how you build *with* AI — you still lean on it for",
                "speed; you've just learned to read, check, and steer",
                "what it produces.",
              ].join("\n"),
            },
            {
              text: "Trust the AI more, since you now understand how it " +
                "works",
              correct: false,
              feedback: [
                "Understanding how an AI works (module 5) points the",
                "other way: it's a confident guesser, so you verify",
                "rather than trust. The whole playbook is built on",
                "\"guilty until proven working\" (5-4).",
              ].join("\n"),
            },
            {
              text: "Memorize the syntax of JavaScript",
              correct: false,
              feedback: [
                "Reading isn't memorizing. You learned to recognize",
                "what code is doing and to look things up and check",
                "them — not to recite syntax from memory. Recognition",
                "and leverage were the promise, not recall.",
              ].join("\n"),
            },
          ],
          explanation: [
            "From lesson 0-1: you don't need to be a novelist to read",
            "a contract. This school made you a reader and a driver —",
            "able to specify what you want, review what the AI built,",
            "catch its mistakes, and steer it back on course. The",
            "nine-step playbook is that whole skill, run in order.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Graduation: drive one real feature end to end",
      estMinutes: 90,
      scenario: [
        "This is the one. Pick a real feature you genuinely want in",
        "one of your own projects — big enough to matter, small",
        "enough to finish in a sitting. You're going to drive it",
        "through the full playbook, producing a piece of evidence at",
        "every step, and finish by explaining it in plain English.",
      ].join("\n"),
      steps: [
        "BRIEF (6-1). Write What / Why / Done-when / Don't-touch " +
          "before you prompt anything. Make every Done-when line a " +
          "testable \"when X, then Y\" sentence — this list is your " +
          "rubric at the end.",
        "SLICE + COMMIT (6-2, 8-1). Cut the feature into thin " +
          "vertical slices, and take a snapshot before the AI " +
          "touches anything:\n\n```\ngit commit -m " +
          "\"working state before <feature>\"\n```\nThen ask for " +
          "the first slice only.",
        "READ THE DIFF (6-3). On every slice, run the 5-question " +
          "ritual: which files, what was removed, does each change " +
          "serve the ask, anything touching data/security/money, " +
          "what you'd test first. Read the `-` lines out loud.",
        "INTERROGATE + PROVE (6-4, 6-7). On anything with real " +
          "logic, ask \"what inputs would break this?\", then " +
          "demand the artifact:\n\n```\nWrite a test that fails " +
          "without your change\nand passes with it. Then run it and " +
          "show\nme the real output.\n```",
        "SECURITY + SMELL (7-3, 7-5). If the feature touches " +
          "accounts, other people's data, or money, run the six- " +
          "point pass and the pentester prompt. Then commission a " +
          "cleanup: \"simplify without changing behavior, and list " +
          "what changed.\"",
        "SHIP + EXPLAIN (8-2, 1-7). Deploy it (never experiment " +
          "first on production). Then write one paragraph, in plain " +
          "language with no AI help: what this feature does, and how " +
          "it works — the thing you'd tell a friend.",
      ],
      checklist: [
        {
          id: "brief-first",
          text: "I wrote a brief with a testable Done-when list " +
            "before prompting, and graded the result against it",
        },
        {
          id: "committed-first",
          text: "I committed a working snapshot before letting the " +
            "AI change anything",
        },
        {
          id: "read-every-diff",
          text: "I ran the 5-question ritual on every diff and can " +
            "name what each change did, including removals",
        },
        {
          id: "have-artifact",
          text: "At least one verification artifact exists — a " +
            "test, or a run I watched succeed and fail",
        },
        {
          id: "security-passed",
          text: "I ran the six-point security pass on anything " +
            "touching data, accounts, or money",
        },
        {
          id: "can-explain",
          text: "I wrote a plain-English paragraph explaining how " +
            "the feature works, without the AI's help",
        },
      ],
      reflection: [
        "Read your \"explain it to a friend\" paragraph back. Could",
        "you have written it the day you started this school? Then",
        "the honest one: which step in the playbook did you most",
        "want to skip — and what would it have cost you if you had?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Run the **playbook in order**, every real feature: brief,",
        "slice, commit, read the diff, interrogate, demand proof,",
        "security pass, smell check, ship. Each step exists to catch",
        "something before the next one buries it.",
        "- Treat **\"it works\" as the floor, never the finish.** A",
        "feature isn't done until you've read the diff, proven it",
        "with an artifact, and checked the hostile case.",
        "- When it goes sideways, reach for your **snapshot**, not a",
        "fourth fix. A commit before you start turns any spiral into",
        "a one-command undo.",
        "- The final test is always the same: **can you explain it",
        "to a friend?** If you can say plainly what your feature does",
        "and how, you're driving. That's the whole thing. Go build.",
      ].join("\n"),
    },
  ],
};
