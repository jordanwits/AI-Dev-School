// Lesson 7-3 — Security Basics for AI-Built Apps
// Module 7: Quality and Safety
// Assumes modules 0-6 and 7-1, 7-2 only. Knows: frontend vs
// backend and "could a visitor rewrite this?" (3-4); fetch,
// routes, req/res, status codes incl. 401 vs 403 (3-5);
// databases, schemas, userId-style ownership references
// (3-6); config files, .env, environment variables, API keys
// as secrets, the hardcoded-key spot-the-bug shape (4-4); the
// six-failure catalog incl. "security naivety" named but only
// at recognition level (5-3); reading diffs (6-3); bug
// families (7-1); tests (7-2). Does NOT know injection attacks
// in any depth, CSRF, encryption, or specific auth libraries —
// this lesson stays at recognition level on all of those.

export default {
  id: "7-3",
  title: "Security Basics for AI-Built Apps",
  minutes: 26,
  objectives: [
    "State the one-line threat model: every input is a " +
      "stranger, and the frontend is enemy territory",
    "Run a six-point security pass on an AI-built feature",
    "Tell 'logged in' (authentication) apart from 'allowed to " +
      "do this' (authorization), and spot a route that checks " +
      "one but not the other",
    "Use the pentester prompt to make an AI list its own " +
      "feature's likely attacks",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI built an invoice page. You log in, click an",
        "invoice, and see your total — correct, formatted nicely,",
        "no errors anywhere. It works. Then someone notices that",
        "changing the number at the end of the URL shows *someone",
        "else's* invoice. Nobody hacked anything. Nobody guessed a",
        "password. They just... asked for a different number, and",
        "the app happily handed it over.",
        "",
        "That's the strange thing about security bugs: the feature",
        "demos perfectly. Every test you'd normally run — click the",
        "button, check the number, refresh the page — passes. The",
        "gap only shows up when someone tries something you never",
        "typed in yourself. This lesson gives you a short, repeatable",
        "pass that catches the handful of gaps like this one before",
        "they ship, without asking you to become a security expert.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "This is the failure mode you already know by name",
      body: [
        "Lesson 5-3's failure catalog named **security naivety** as",
        "one of the six ways AI code goes wrong — code that assumes",
        "everyone asking is honest, and that the browser is a safe",
        "place to keep a secret — and promised you a full pass on it",
        "later. This is that lesson. Everything here is recognition,",
        "not deep expertise: six things to check, in order, every",
        "time.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The one-line threat model",
        "",
        "Every other lesson in this school assumed the person using",
        "your app is you, or someone like you, using it the way it",
        "was meant to be used. Security starts by dropping that",
        "assumption entirely: **every piece of input is a stranger,",
        "and the frontend is enemy territory.**",
        "",
        "You already have both halves of this from lesson 3-4. The",
        "frontend runs on a visitor's own machine — it's the card",
        "table where every hand is face-up, DevTools open, values",
        "editable. Anything that only checks something *there* isn't",
        "checking it at all; it's just hoping nobody looks. And any",
        "value arriving from outside your backend — a form field, a",
        "URL, a number in a request — could come from someone",
        "testing exactly how far they can push it, not just from the",
        "polite version of your app you built and tested against.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Threat model",
      body: [
        "A plain statement of who might attack your app and what",
        "they could do. You don't need an elaborate one. This",
        "lesson's whole threat model fits in a sentence: assume any",
        "input might be hostile, and assume the frontend can't keep",
        "a secret or enforce a rule — because a visitor's browser is",
        "theirs to inspect and rewrite, not yours.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Six checks, every time",
        "",
        "Security work sounds bottomless — encryption, attackers,",
        "exotic exploits. For a vibe coder driving an AI, it isn't.",
        "It's six specific checks, run the same way every time you",
        "ship something that touches an account, someone else's",
        "data, or money. Two of them you've already half-learned;",
        "four are new. Here's the whole pass.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "**1. Secrets live in `.env`, never in code — especially",
        "never in frontend code.** You met this fully in lesson 4-4:",
        "an API key or password typed directly into a source file",
        "travels wherever that file goes, and a key sitting in",
        "*frontend* code ships to every visitor's browser, in plain",
        "text, on purpose. Nothing new to learn here — just check it",
        "every single time.",
        "",
        "**2. Never trust input from the client — validate again on",
        "the server.** \"The client\" means anything talking to your",
        "backend from outside it: a browser, a phone app, someone's",
        "terminal. Your frontend might politely stop a visitor from",
        "submitting a negative price or an empty name. That check",
        "only runs in *their* browser, which means it's optional —",
        "a stranger can skip your frontend entirely and send a",
        "request straight to your backend with whatever's inside it.",
        "If the backend doesn't check the price again itself, the",
        "frontend's check protected nothing.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "\"Validated\" means validated twice",
      body: [
        "When an AI says a form is \"validated,\" ask specifically:",
        "on the frontend, the backend, or both? A frontend check is",
        "a nicety for honest users who mistype. A backend check is",
        "the one that actually protects anything, because it can't",
        "be skipped or edited by whoever's sending the request.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "**3. Being logged in and being allowed to do this are two",
        "different questions.** You've actually seen this split",
        "already, in lesson 3-5's status codes: a `401` means the",
        "backend doesn't know who's asking — no valid login. A `403`",
        "means it knows exactly who's asking, and the answer is",
        "still no. Those two ideas have names.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Authentication vs. authorization",
      body: [
        "**Authentication** (often shortened to \"authn\") answers",
        "\"who is this?\" — checking a login, confirming you are",
        "who you claim to be. **Authorization** (\"authz\") answers",
        "a completely different question: \"is *this specific",
        "person* allowed to do *this specific thing*?\" A logged-in,",
        "fully verified, real user can still be authenticated and",
        "still be authorized to see only their own data, not",
        "everyone's. Passing the first check never proves you pass",
        "the second.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "That invoice bug from the top of the lesson is exactly",
        "this gap. Logging in proved who you were — authentication",
        "worked fine. But the route that fetched an invoice by its",
        "id never asked a second question: *does this logged-in",
        "person actually own this particular invoice?* It checked",
        "the first thing and skipped the second, and the two are not",
        "the same check. You'll read the exact code shortly.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "**4. Watch for input being treated as code, not just",
        "data.** This is **injection**: a value a stranger typed",
        "in gets run or interpreted as if it were part of your app's",
        "own instructions, instead of being treated as plain text.",
        "The classic shape is a database query built by pasting a",
        "search box's contents straight into it — type a clever",
        "enough string into that box, and instead of *searching* for",
        "it, the database *executes* part of it as a command. You",
        "don't need to spot every injection trick by eye. The",
        "recognition-level version is: any place user-typed text",
        "gets pasted directly into a query, a command, or a chunk of",
        "HTML deserves a second look, and the fix is almost always",
        "\"use the library's built-in safe way to include this value,",
        "not string-pasting it in yourself.\"",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "You don't have to name the exact attack",
      body: [
        "You're not expected to recognize every injection payload",
        "on sight. The useful habit is narrower: notice *where*",
        "user-typed text flows straight into a query, a command, or",
        "raw HTML, and ask your AI to use the safe, built-in way to",
        "include it instead of string-pasting it in by hand.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "**5. Don't roll your own login system.** Building",
        "authentication correctly — passwords hashed properly,",
        "sessions handled safely, password-reset links that can't",
        "be guessed — is a deep, easy-to-get-subtly-wrong problem",
        "that thousands of engineers have already solved. Ask your",
        "AI to wire up an established auth provider or library",
        "instead of writing login-from-scratch. \"Well-tested and",
        "boring\" beats \"custom and clever\" here every time.",
        "",
        "**6. Basic hygiene: HTTPS, and never log secrets.** Your",
        "site should be served over **HTTPS** — the padlock-in-the-",
        "address-bar version of HTTP (3-5) that encrypts traffic so",
        "nobody snooping on the connection can read it in transit.",
        "Nearly every modern host turns this on by default now, so",
        "it's usually a check, not a build step. And when your AI",
        "adds logging (printing information to help you debug) to a",
        "route, check what it's printing — passwords, API keys, and",
        "full card numbers should never end up in a log file that",
        "someone else might eventually read.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Check", "The question to ask", "Where it hides"],
      rows: [
        [
          "Secrets",
          "Is this key or password only in `.env`?",
          "A string that looks like a key, sitting in a `.js` " +
            "file — especially a frontend one",
        ],
        [
          "Input",
          "Does the server check this again, not just the " +
            "frontend?",
          "A form with frontend validation and no matching " +
            "backend check",
        ],
        [
          "Authn vs. authz",
          "Logged in, sure — but allowed to touch *this* record?",
          "A route that reads an id from the URL with no " +
            "ownership check",
        ],
        [
          "Injection",
          "Is user text pasted straight into a query or command?",
          "String-building a database query by hand instead of " +
            "using safe parameters",
        ],
        [
          "Homegrown auth",
          "Are we using a trusted library, or wrote login " +
            "ourselves?",
          "Custom password hashing or session code with no " +
            "well-known library behind it",
        ],
        [
          "Hygiene",
          "Is this served over HTTPS, and do our logs stay clean?",
          "A `console.log` that includes a password, token, or " +
            "full card number",
        ],
      ],
      caption: [
        "Six checks, six questions, six hiding spots. Run this on",
        "any feature that touches an account, someone else's data,",
        "or money — before you consider it done.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The pentester prompt",
      body: [
        "After the six-point pass, hand the feature back to your",
        "AI with this: **\"Review this feature as a hostile",
        "pentester\" (a pentester — short for penetration tester —",
        "is someone paid to attack software on purpose, to find",
        "holes before a real attacker does). \"List the attacks you'd",
        "try, in order of likelihood.\"** This flips the AI from",
        "builder to attacker for a moment. It won't catch everything",
        "— it's still a confident guesser, from lesson 5-1 — but its",
        "answer is a checklist you can verify line by line against",
        "the six points above, not a claim to take on faith.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading the invoice bug for real",
        "",
        "Here's roughly what an AI wrote for that invoice feature —",
        "two files, shown together: the part that runs in the",
        "browser, and the route that answers it on the backend. Two",
        "different checks from the list above both fail in this one",
        "listing. Read it the way you've been reading code all",
        "along, but now also ask: *whose machine is this on, and who",
        "actually checked what?*",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "js",
      title: "One feature, two of the six checks failing",
      code: [
        "// invoiceView.js — runs in the visitor's browser",
        "const PDF_API_KEY = \"pk_live_8f3a1c9d2e7b4a6f\";",
        "",
        "async function loadInvoice(invoiceId) {",
        "  const res = await fetch(",
        "    `/api/invoices/${invoiceId}`",
        "  );",
        "  return res.json();",
        "}",
        "",
        "// server/routes/invoices.js — runs on the backend",
        "app.get(\"/api/invoices/:id\", (req, res) => {",
        "  const invoice = getInvoiceById(req.params.id);",
        "  res.json(invoice);",
        "});",
      ].join("\n"),
      prompt: [
        "This loads and displays invoices correctly for every user",
        "who tries it — no crash, no visibly wrong data. Click the",
        "two lines that are each a real security problem, one in",
        "the frontend file and one in the backend route.",
      ].join("\n"),
      buggyLines: [2, 13],
      hint: [
        "Line 2 lives in a file served to every visitor's browser",
        "— what happens to any real value written there? Line 13",
        "trusts `req.params.id` (the id typed straight into the",
        "URL) to look up an invoice — but never checks anything",
        "about *who's asking*. What's missing between \"you're",
        "logged in\" and \"you may see this specific invoice\"?",
      ].join("\n"),
      explanation: [
        "Two separate checks fail here, and neither one throws an",
        "error or shows a wrong number — that's exactly what makes",
        "security bugs different from the ones you've spotted",
        "before. Line 2 hardcodes a real API key into",
        "`invoiceView.js`, a file that ships to and runs inside",
        "every visitor's browser (lesson 3-4). The moment this",
        "ships, that key sits in plain text in DevTools for anyone",
        "to copy — check 1 from this lesson, the same failure shape",
        "as lesson 4-4's hardcoded key, just landed on a different",
        "file. Line 13 is check 3: authentication versus",
        "authorization. `getInvoiceById(req.params.id)` happily",
        "fetches *any* invoice whose id shows up in the URL, with",
        "no check that the logged-in person making the request",
        "(`req.user`, the account info the backend already knows",
        "for whoever's currently logged in) actually owns that",
        "invoice. Being logged in got you past authentication. The",
        "route never asked the authorization question — *this*",
        "invoice, *this* person — so incrementing the id in the URL",
        "shows you a stranger's total. The fix moves the key out to",
        "`.env` and adds exactly one comparison before the lookup",
        "returns anything.",
      ].join("\n"),
      fixedCode: [
        "// invoiceView.js — runs in the visitor's browser",
        "async function loadInvoice(invoiceId) {",
        "  const res = await fetch(",
        "    `/api/invoices/${invoiceId}`",
        "  );",
        "  return res.json();",
        "}",
        "",
        "// server/routes/invoices.js — runs on the backend",
        "app.get(\"/api/invoices/:id\", (req, res) => {",
        "  const invoice = getInvoiceById(req.params.id);",
        "  if (invoice.userId !== req.user.id) {",
        "    return res.status(403).send(\"Forbidden\");",
        "  }",
        "  res.json(invoice);",
        "});",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Notice the shape of that fix: `invoice.userId` is the same",
        "ownership reference you read in lesson 3-6's schemas — a",
        "row that names which user it belongs to. The added line",
        "compares that owner against `req.user.id`, the person",
        "actually making this request right now, and answers with a",
        "`403` (from 3-5: logged in, but not allowed) the instant",
        "they don't match. One `if`, and the authorization question",
        "finally gets asked.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "This bug is invisible to the person who ships it",
      body: [
        "Whoever tested this feature was logged in as themselves,",
        "clicked their own invoices, and saw correct totals every",
        "time. Nothing about that test would ever reveal a missing",
        "ownership check — you have to specifically try someone",
        "*else's* id to notice. That's why \"I tested it and it",
        "worked\" isn't enough for anything touching another",
        "person's data. You have to ask the adversarial question on",
        "purpose; it never asks itself.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What's the one-line threat model this lesson opens",
            "with?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Every input is a stranger, and the frontend is " +
                  "enemy territory",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. Assume input might be hostile, and assume",
                "the frontend — visible and editable by whoever's",
                "using it — can't keep a secret or enforce a rule.",
              ].join("\n"),
            },
            {
              text: "Every user is a potential paying customer",
              correct: false,
              feedback: [
                "That's a business framing, not a security one. The",
                "threat model here is about what a visitor's browser",
                "and a request's contents could be hiding, regardless",
                "of who's ultimately behind them.",
              ].join("\n"),
            },
            {
              text: "The backend is slower than the frontend",
              correct: false,
              feedback: [
                "Speed isn't the topic at all. The threat model is",
                "about trust: which half of your app can be tampered",
                "with, and which values arriving at your backend",
                "might not be honest.",
              ].join("\n"),
            },
            {
              text: "AI always writes secure code by default",
              correct: false,
              feedback: [
                "The opposite, actually — lesson 5-3 named \"security",
                "naivety\" as one of AI's six signature failure modes.",
                "That's precisely why this lesson's checklist exists.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The whole lesson rests on one assumption: don't trust",
            "input, and don't trust the frontend to guard anything.",
            "Every one of the six checks is really that same",
            "sentence, applied to a different part of a feature.",
          ].join("\n"),
        },
        {
          prompt: [
            "A signup form shows a red border and won't submit if",
            "the password field is empty. Someone sends a request",
            "straight to the server with an empty password anyway,",
            "skipping the form entirely, and the account gets",
            "created. What does this tell you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "The backend never re-validated the input — the " +
                  "frontend check alone protected nothing",
              ].join("\n"),
              correct: true,
              feedback: [
                "Exactly. A frontend check only runs in a browser",
                "that chooses to run it. Skip the browser entirely",
                "and the check never fires — the server has to check",
                "again on its own.",
              ].join("\n"),
            },
            {
              text: "This is impossible — the red border should have stopped it",
              correct: false,
              feedback: [
                "A red border is frontend code, running only in the",
                "browser that displays it. Sending a request another",
                "way entirely skips that browser, and the border with",
                "it.",
              ].join("\n"),
            },
            {
              text: "The database must be broken",
              correct: false,
              feedback: [
                "Nothing here points at the database misbehaving — it",
                "stored exactly what it was told to. The gap is",
                "upstream: nothing on the server checked the value",
                "before handing it to the database at all.",
              ].join("\n"),
            },
            {
              text: "This is fine, since most users will use the real form",
              correct: false,
              feedback: [
                "\"Most users\" isn't the threat model here — one",
                "person skipping the form is enough to create a bad",
                "account, and the whole point of this lesson is",
                "planning for the one who tries.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Frontend validation is a courtesy for people using your",
            "actual form. Anyone can send a request directly to the",
            "backend with whatever they want inside it, so the",
            "server has to check the same rule again — the only copy",
            "of the check that can't be skipped.",
          ].join("\n"),
        },
        {
          prompt: [
            "A user logs in successfully, then requests",
            "`/api/orders/482` — an order that belongs to someone",
            "else — and the server returns it without complaint.",
            "Which check from this lesson failed?",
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
              text: [
                "Authorization — the route never checked that this " +
                  "logged-in user owns order 482",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. Authentication passed — they really are",
                "logged in. Authorization is the missing question:",
                "does *this* person own *this* order? The route never",
                "asks it.",
              ].join("\n"),
            },
            {
              text: [
                "Authentication — the server doesn't know who's " +
                  "logged in",
              ].join("\n"),
              correct: false,
              feedback: [
                "The scenario says they logged in successfully, so",
                "authentication is fine — the server does know who",
                "they are. The gap is the next question it never",
                "asks: are they allowed to see this specific order?",
              ].join("\n"),
            },
            {
              text: "Injection — the id is being used unsafely",
              correct: false,
              feedback: [
                "Nothing here shows user text being pasted into a",
                "query as code — `getOrderById` is just called with",
                "an id. The problem is what's missing afterward: no",
                "check on who's allowed to see the result.",
              ].join("\n"),
            },
            {
              text: "Secrets — an API key must be exposed somewhere",
              correct: false,
              feedback: [
                "No key or password appears anywhere in this",
                "listing. The failure is a missing ownership check —",
                "the authorization gap — not a leaked secret.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Passing authentication only proves who someone is. This",
            "route hands back any order whose id lands in the URL,",
            "with nothing comparing the order's owner to the logged-",
            "in user — the authorization check this lesson trains you",
            "to look for on every route that reads an id from a URL.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which of these is a genuine reason to flag an AI-built",
            "feature during the six-point pass?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "A payment provider's API key is written directly into a frontend .js file",
              correct: true,
              feedback: [
                "Yes — check 1. That key ships to every visitor's",
                "browser in plain text the moment this file loads.",
              ].join("\n"),
            },
            {
              text: "A route reads an id from the URL and fetches that record with no ownership check",
              correct: true,
              feedback: [
                "Yes — check 3. Authentication isn't authorization;",
                "fetching-by-id with no ownership comparison is",
                "exactly the invoice-bug shape from this lesson.",
              ].join("\n"),
            },
            {
              text: "A button's on-screen label was changed from 'Submit' to 'Send'",
              correct: false,
              feedback: [
                "Pure wording, no security surface at all. Nothing",
                "about what's trusted, checked, or exposed changes",
                "here.",
              ].join("\n"),
            },
            {
              text: "A CSS file now uses a slightly darker shade of blue",
              correct: false,
              feedback: [
                "A color change can't leak a secret or skip a check.",
                "Save your scrutiny for anything touching accounts,",
                "input, or data ownership.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The six-point pass exists to catch changes that touch",
            "secrets, input, or who's allowed to see what. A leaked",
            "key and a missing ownership check both fit that",
            "description exactly; a label tweak and a color change",
            "never touch trust at all.",
          ].join("\n"),
        },
        {
          prompt: [
            "You ask your AI to \"review this feature as a hostile",
            "pentester\" and it hands back a list of five possible",
            "attacks. What's the right next move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Check each claimed attack against the actual code " +
                  "— the six-point pass tells you what to look for",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. The prompt is valuable precisely because you",
                "can verify its answer against real lines of code —",
                "the same way you'd check any AI explanation.",
              ].join("\n"),
            },
            {
              text: "Ship the feature, since the AI already reviewed it for security",
              correct: false,
              feedback: [
                "An AI's self-review is generated text from the same",
                "confident guesser (lesson 5-1) that wrote the",
                "feature — a useful checklist, not proof of safety on",
                "its own.",
              ].join("\n"),
            },
            {
              text: "Ignore the list, since AI can't actually think like an attacker",
              correct: false,
              feedback: [
                "The list is genuinely useful as a set of things to",
                "go check — dismissing it outright throws away a",
                "free, specific starting point for your own review.",
              ].join("\n"),
            },
            {
              text: "Ask a different AI tool the same question and compare answers",
              correct: false,
              feedback: [
                "Two guessers agreeing still isn't verification. The",
                "move that actually confirms anything is checking the",
                "claims against your own code, not collecting more",
                "opinions.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The pentester prompt turns the AI from builder to",
            "attacker for a moment, and its list is a checklist worth",
            "having — but it's still generated text. The value comes",
            "from reading your actual code against each claim, the",
            "same skepticism you'd apply to any AI explanation.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Run the **six-point pass** on anything that touches an",
        "account, someone else's data, or money, before calling it",
        "done: secrets in `.env`, server-side validation, authn vs",
        "authz, injection, trusted auth libraries, and basic",
        "hygiene.",
        "- For any route that reads an id from a URL, ask out loud:",
        "**\"does this check who owns the record, or just that",
        "someone's logged in?\"** Those are two different checks, and",
        "only one of them is usually written by default.",
        "- Use the **pentester prompt** — \"review this as a hostile",
        "pentester; list the attacks in order of likelihood\" — then",
        "verify each claim against the real code, the same way you'd",
        "check any AI explanation.",
        "- Testing a feature by using it correctly proves nothing",
        "about security. The bug only shows up when someone tries",
        "the thing you never typed in yourself.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Run the six-point pass on one of your own features",
      estMinutes: 20,
      scenario: [
        "Pick one feature you've already shipped in one of your own",
        "AI-built projects — ideally one that touches a login, other",
        "people's data, or a payment. You're going to put it through",
        "the exact pass from this lesson, then let the AI attack its",
        "own work.",
      ].join("\n"),
      steps: [
        "Open the feature's code with your AI and go through the " +
          "six checks by name, asking it to point at the relevant " +
          "lines for each: secrets, input validation, authn vs " +
          "authz, injection, homegrown auth, and basic hygiene.",
        "For any route that reads an id from a URL, specifically " +
          "ask: \"does this compare the record's owner to the " +
          "logged-in user before returning anything?\" Read the " +
          "answer against the actual line, don't just take the " +
          "claim.",
        "Now run the pentester prompt:\n\n```\nReview this " +
          "feature as a hostile pentester. List\nthe attacks " +
          "you'd try, in order of likelihood.\n```",
        "Go through the AI's list one attack at a time. For each " +
          "one, check the real code yourself and decide: genuine " +
          "gap, already handled, or not actually possible here?",
        "Triage what you found with the AI: for anything genuine, " +
          "ask it to propose the smallest fix, and read that fix " +
          "the way you learned in lesson 6-3 before accepting it.",
      ],
      checklist: [
        {
          id: "ran-six-point",
          text: "I ran all six checks against the real code, not from memory",
        },
        {
          id: "checked-ownership",
          text: "I specifically checked any id-based route for an ownership comparison",
        },
        {
          id: "ran-pentester-prompt",
          text: "I ran the pentester prompt and read its list against the code",
        },
        {
          id: "triaged-findings",
          text: "I sorted findings into genuine, already-handled, or not possible",
        },
        {
          id: "reviewed-any-fix",
          text: "I read any resulting fix as a diff before accepting it",
        },
      ],
      reflection: [
        "Did the six-point pass or the pentester prompt surface",
        "anything you'd have shipped without a second thought — a",
        "stray key, a missing ownership check? If it found nothing",
        "this time, which of the six checks do you expect to matter",
        "most on your next feature?",
      ].join("\n"),
    },
  ],
};
