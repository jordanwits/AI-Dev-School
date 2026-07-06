// Lesson 8-2 — Environments and Deploys
// Module 8: Shipping and Beyond
// Assumes modules 0-7 plus 8-1 only. From 8-1: commit as a named
// snapshot, committing before letting the AI experiment, reverting,
// reading git status/log, branch at recognition level (no push/pull
// detail beyond "sends snapshots to GitHub"). From 4-4: environment
// variable, .env, secrets belong backend-side. From 3-4: frontend
// runs on the visitor's machine, backend runs on yours. No logging/
// error tracking yet (that's 8-3) — deploys and environments only.

export default {
  id: "8-2",
  title: "Environments and Deploys",
  minutes: 22,
  objectives: [
    "Explain the difference between running an app locally and " +
      "running it in production",
    "Describe a deploy as three steps: build, upload, and serve",
    "Explain why the same environment variable holds a different " +
      "value depending on where the app is running",
    "Name the usual suspects behind \"it works on my machine\" bugs",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You finish a feature, click around, everything works. You",
        "text a friend the link so they can see it too — except",
        "there's no link. The thing you've been staring at for an",
        "hour only exists on your own computer. Nobody else's browser",
        "can reach it, no matter how correct the code is.",
        "",
        "That gap — between \"it works when I look at it\" and \"it",
        "works when anyone looks at it\" — is what this lesson closes.",
        "You'll learn what makes your machine different from the one",
        "strangers actually visit, what a **deploy** does to bridge",
        "that gap, and why code that behaves perfectly on your laptop",
        "can misbehave the moment it's live — with nothing wrong in",
        "the code at all.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "\"Works on my machine\" is the oldest excuse in software",
      body: [
        "It's said with a straight face because it's often true — and",
        "useless. Your machine and the machine real visitors use are",
        "two different environments, and an app can be entirely",
        "correct on one and broken on the other. Once you can name",
        "what actually differs between them, \"works on my machine\"",
        "stops being a shrug and starts being a diagnosis.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Your private copy versus the real thing",
        "",
        "When you run your app while building it, it's almost always",
        "running on **localhost** — a special address that means",
        "\"this same computer,\" and only this one. Visiting",
        "`localhost:3000` in your browser talks to a copy of your app",
        "running quietly in the background, on hardware you own. No",
        "one else's computer has any way to reach it. There's no",
        "address for them to type.",
        "",
        "Think of it like a chef rehearsing a new dish in their own",
        "kitchen at home. The stove is real, the ingredients are real,",
        "the dish that comes out is genuinely correct — but nobody is",
        "being served. The restaurant's real dining room, with real",
        "guests placing real orders, is a different building entirely,",
        "with its own kitchen, its own fridge, its own staff. Getting",
        "a dish right at home tells you a great deal. It doesn't yet",
        "tell you it'll survive a Friday night rush somewhere else.",
        "",
        "Here's where the analogy strains a little: a home kitchen is",
        "closed to the public by *choice* — you could invite guests",
        "over if you wanted. Localhost is closed by *architecture* —",
        "there is no door for a stranger's computer to knock on, full",
        "stop, until you take the next step: a deploy.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Localhost",
      body: [
        "The address your own computer uses to refer to itself.",
        "\"localhost:3000\" means \"the app listening on port 3000, on",
        "this same machine.\" Nothing running only on localhost is",
        "reachable by anyone else's computer, anywhere.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## What a deploy actually does",
        "",
        "A **deploy** is the act of taking your app off your own",
        "machine and putting a running copy somewhere the public can",
        "reach — a real address, open to anyone, day or night. That",
        "public, permanent copy is called **production**: the version",
        "real users actually touch, as opposed to the copy on your",
        "laptop that only you touch.",
        "",
        "Underneath, a deploy is three steps, every time:",
        "",
        "1. **Build** — turn your source files into the lean, ready-",
        "to-run form a browser or server actually needs. Modern JS,",
        "shrunk and rearranged for speed, not the exact files you",
        "wrote.",
        "2. **Upload** — send that built output to a machine that",
        "stays on, one you don't have to leave your laptop running",
        "for.",
        "3. **Serve** — have that machine answer every visitor's",
        "request with your app, the same way your local copy answers",
        "yours right now.",
        "",
        "A **host** is a company that owns and runs the always-on",
        "machines your app lives on once deployed. Vercel- and",
        "Netlify-class hosts exist specifically to automate all three",
        "steps: connect your project once, and every future deploy is",
        "one command, or even one save, away.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Deploy / production",
      body: [
        "**Deploy:** building your app and putting a running copy on",
        "a public, always-on address, so anyone can visit it.",
        "",
        "**Production:** the live copy real users touch, as distinct",
        "from your local copy on localhost, which only you can reach.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Notice what a deploy does *not* do: it doesn't touch your",
        "code's logic. The function that totals a cart runs exactly",
        "the same steps, right or wrong, in both places. What changes",
        "is everything *around* the code — which machine it runs on,",
        "what that machine can see, and what values it's handed at",
        "startup. That last one is where a perfectly correct app can",
        "start behaving differently the moment it's live.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "js",
      code: [
        "function getApiUrl(currentEnv) {",
        "  if (currentEnv === \"production\") {",
        "    return \"https://api.myshop.com\";",
        "  }",
        "  return \"http://localhost:4000\";",
        "}",
        "",
        "console.log(getApiUrl(\"development\"));",
        "console.log(getApiUrl(\"production\"));",
      ].join("\n"),
      prompt: [
        "Same function, called twice with a different environment",
        "name each time. What prints to the console?",
      ].join("\n"),
      choices: [
        {
          text: [
            "`http://localhost:4000` then `https://api.myshop.com`",
          ].join("\n"),
          correct: true,
          feedback: [
            "Right. The first call passes `\"development\"`, which",
            "fails the `=== \"production\"` check, so it falls through",
            "to the localhost address. The second call passes",
            "`\"production\"`, matches the check, and returns the real",
            "API address instead.",
          ].join("\n"),
        },
        {
          text: "`https://api.myshop.com` twice, since it's the same function",
          correct: false,
          feedback: [
            "The function is identical both times — but its answer",
            "depends on the argument it's handed, not just which",
            "function it is. `currentEnv` is different on each call,",
            "so the `if` on line 2 takes a different branch each time.",
          ].join("\n"),
        },
        {
          text: "An error, because `currentEnv` changes between calls",
          correct: false,
          feedback: [
            "Nothing here throws. Calling the same function twice",
            "with two different arguments is completely ordinary —",
            "that's exactly what parameters (lesson 1-5) are for. Each",
            "call just gets its own fresh comparison on line 2.",
          ].join("\n"),
        },
        {
          text: "`http://localhost:4000` twice, since that's the default return",
          correct: false,
          feedback: [
            "That's the fallback on line 5, but only when the `if` on",
            "line 2 fails. The second call passes `\"production\"`,",
            "which *does* match, so it takes the line-3 return instead",
            "of falling through to line 5.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace each call on its own. `getApiUrl(\"development\")`:",
        "`currentEnv` is `\"development\"`, the check on line 2 is",
        "false, so line 5 runs and returns the localhost address.",
        "`getApiUrl(\"production\")`: `currentEnv` is `\"production\"`,",
        "the check is true, so line 3 runs and returns the real API",
        "address instead. In a shipped app, `currentEnv` usually isn't",
        "typed by hand like this — it comes from an environment",
        "variable (lesson 4-4) that a host sets automatically, so the",
        "exact same code file reads a different value depending on",
        "where it's currently running.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## \"It works locally but breaks in prod\"",
        "",
        "That sentence gets said in every team, on every project, at",
        "some point. It sounds like a contradiction — the same code,",
        "two different results — but it almost never means the logic",
        "is wrong. It means something *around* the code is different",
        "between your machine and the production one. Three usual",
        "suspects, roughly in order of how often they're the culprit:",
        "",
        "- **A missing or wrong environment variable.** Your `.env`",
        "file (lesson 4-4) never travels with a deploy — hosts",
        "deliberately don't upload it, the same way `.gitignore` keeps",
        "it out of what git shares (lesson 8-1). If the host isn't",
        "separately told the production database address or a live",
        "API key, your code reaches for a setting that isn't",
        "there.",
        "- **The build step changed something.** The built, shrunk",
        "version of your code isn't byte-for-byte what you wrote — a",
        "bug that only appears after that transformation won't show up",
        "while you're running the untransformed source locally.",
        "- **A file path that only exists on your machine.** Code that",
        "assumes a file lives at some exact spot on your laptop finds",
        "no such spot on a host's machine, which has its own,",
        "differently arranged disk.",
        "",
        "All three share a shape: the code is fine, and the two places",
        "it runs are not identical. \"Which environment is this even",
        "happening in?\" is the right first question — before you touch",
        "a single line.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["What differs", "Local (localhost)", "Production"],
      rows: [
        [
          "Who can visit",
          "Only you, on this machine",
          "Anyone, anywhere, any time",
        ],
        [
          "Environment variables",
          "Your `.env` file — test keys, a " +
            "throwaway database",
          "Set on the host — live keys, the " +
            "real database",
        ],
        [
          "If it crashes",
          "You see the error immediately",
          "A real user sees it first, unless " +
            "someone is watching",
        ],
        [
          "How code got there",
          "You edited a file and saved",
          "A deploy: build, upload, serve",
        ],
      ],
      caption: [
        "Same app, same source code — everything in this table is",
        "context around the code, not the code itself.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Never experiment directly on production",
      body: [
        "Production is where real people are mid-checkout, mid-",
        "signup, mid-everything. Trying a risky AI change there for",
        "the first time means any mistake happens live, in front of",
        "them, with no easy way to watch it happen safely first. Keep",
        "the discipline from lesson 8-1 — commit before you let the AI",
        "loose, so you always have a snapshot to fall back to — and",
        "try new things on localhost, or a second deploy nobody but",
        "you visits, before they ever reach the real one.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What's the real difference between your app running on",
            "localhost and the same app in production?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Who can reach it and what machine it's running on — " +
                  "not the code itself",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. The source code can be identical in both",
                "places. What differs is reachability (only you, versus",
                "anyone) and the machine underneath (yours, versus a",
                "host's).",
              ].join("\n"),
            },
            {
              text: "Production always has newer, more correct code",
              correct: false,
              feedback: [
                "Not necessarily — a deploy can ship the exact same",
                "logic you already tested locally, bugs and all. \"In",
                "production\" describes *where* code runs, not how",
                "correct it is.",
              ].join("\n"),
            },
            {
              text: "Localhost is written in a different language than production",
              correct: false,
              feedback: [
                "Same language, same files. The build step reshapes the",
                "code for production, but it doesn't rewrite it into a",
                "different language.",
              ].join("\n"),
            },
            {
              text: "Production doesn't use environment variables",
              correct: false,
              feedback: [
                "Production relies on them just as much as localhost —",
                "often more. The difference is *where* those values",
                "come from: your local `.env` file versus settings",
                "entered on the host.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Local and production can run identical source code. What",
            "changes is the machine underneath and who can reach it —",
            "only you on localhost, anyone at all in production.",
          ].join("\n"),
        },
        {
          prompt: [
            "Put these in the order a deploy actually performs them.",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Build the app, upload it, then serve it to visitors",
              correct: true,
              feedback: [
                "Correct order. You can't upload something that hasn't",
                "been built yet, and nothing can be served to a visitor",
                "until it's actually sitting on a reachable machine.",
              ].join("\n"),
            },
            {
              text: "Serve the app, then upload it, then build it",
              correct: false,
              feedback: [
                "Backwards on every count — you can't serve a visitor",
                "something that isn't uploaded yet, and you can't",
                "upload source files before they've been built into a",
                "runnable form.",
              ].join("\n"),
            },
            {
              text: "Upload the app, build it, then serve it",
              correct: false,
              feedback: [
                "The build has to happen before the upload — hosts",
                "generally expect the already-built, ready-to-run",
                "output, not your raw source files to build themselves.",
              ].join("\n"),
            },
            {
              text: "Build it and serve it at the same time, then upload",
              correct: false,
              feedback: [
                "There's nothing to serve until a copy exists somewhere",
                "reachable — upload has to land before serving can",
                "start, and building comes before either.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Build turns your source into a ready-to-run form, upload",
            "sends that output to an always-on machine, and serve is",
            "that machine answering real visitors. Each step depends on",
            "the one before it.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI deploys a feature that worked perfectly on",
            "localhost. In production, every request to your payment",
            "provider fails immediately. What's the first thing worth",
            "checking?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Whether the live API key is actually set as an " +
                  "environment variable on the host",
              ].join("\n"),
              correct: true,
              feedback: [
                "Exactly the right instinct. `.env` never travels with",
                "a deploy, so a key that worked locally is easy to",
                "forget to add on the host — and a payment call with no",
                "key, or the wrong one, fails immediately and loudly.",
              ].join("\n"),
            },
            {
              text: "Whether the payment provider's logic has a bug",
              correct: false,
              feedback: [
                "The clue that it's fine locally but fails everywhere",
                "in production points at environment, not logic — the",
                "exact same code ran correctly minutes ago. Check what's",
                "different around the code before suspecting the code",
                "itself.",
              ].join("\n"),
            },
            {
              text: "Whether localhost is spelled correctly in the code",
              correct: false,
              feedback: [
                "Localhost worked — that's the part that isn't broken.",
                "The failure only shows up in production, which points",
                "at something that's different there, not a typo that",
                "would have failed locally too.",
              ].join("\n"),
            },
            {
              text: "Whether the browser needs a hard refresh",
              correct: false,
              feedback: [
                "A stale cache can hide an update, but it wouldn't make",
                "every payment request fail outright. \"Fails",
                "immediately, every time, only in production\" is the",
                "signature of a missing setting, not a caching hiccup.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Worked on localhost, fails everywhere in production\" is",
            "the classic fingerprint of an environment difference, and",
            "missing or wrong environment variables are the single most",
            "common cause — a `.env` file deliberately never ships with",
            "a deploy.",
          ].join("\n"),
        },
        {
          prompt: [
            "Here's one line from your app's database setup. Why does",
            "this exact line connect to a different database locally",
            "than it does in production?",
          ].join("\n"),
          code: [
            "const dbUrl = process.env.DATABASE_URL;",
            "connectToDatabase(dbUrl);",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: [
                "The variable's name is the same everywhere, but its " +
                  "value is set separately per environment",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. The code just reads a name, like `DATABASE_URL`",
                "— it never hardcodes the address. Your `.env` gives",
                "that name one value; the host gives it another. Same",
                "line, two different answers, by design.",
              ].join("\n"),
            },
            {
              text: "The code silently rewrites the address when it deploys",
              correct: false,
              feedback: [
                "The code itself doesn't change or generate any",
                "addresses — it just asks for a named value. The",
                "difference lives outside the code, in whichever",
                "settings each environment was given.",
              ].join("\n"),
            },
            {
              text: "Production always ignores environment variables",
              correct: false,
              feedback: [
                "The opposite — production depends on them being set",
                "correctly, usually entered directly on the host, since",
                "there's no local `.env` file to fall back on there.",
              ].join("\n"),
            },
            {
              text: "This can only happen if the AI made a mistake",
              correct: false,
              feedback: [
                "This is the system working as intended, not a bug. The",
                "entire point of an environment variable is letting the",
                "same code connect to a different, appropriate value in",
                "each place it runs.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An environment variable is a name your code reads, with a",
            "value supplied separately by whatever environment it's",
            "running in. Locally that's your `.env` file; in production",
            "it's whatever the host was configured with — a test",
            "database and a real one, under the identical name.",
          ].join("\n"),
        },
        {
          prompt: [
            "You want your AI to try a risky, experimental change to",
            "how checkout calculates shipping. Where should that first",
            "attempt happen?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "On localhost, or a copy of the deploy nobody else visits",
              correct: true,
              feedback: [
                "Right instinct. Anywhere real users aren't mid-",
                "checkout. If it goes wrong, you find out quietly, and",
                "lesson 8-1's commit-first habit gives you a snapshot to",
                "fall back to.",
              ].join("\n"),
            },
            {
              text: "Directly in production, since you can revert if it breaks",
              correct: false,
              feedback: [
                "Reverting fixes the code — it doesn't undo what",
                "happened to real customers while the broken version",
                "was live. \"I can revert\" is not the same guarantee as",
                "\"no one gets hurt while it's wrong.\"",
              ].join("\n"),
            },
            {
              text: "It doesn't matter, since the code is identical either way",
              correct: false,
              feedback: [
                "The code being identical is exactly why *where* it",
                "runs matters so much — a mistake behaves identically",
                "whether one developer sees it on localhost or every",
                "paying customer sees it live.",
              ].join("\n"),
            },
            {
              text: "Wherever the AI suggests, since it will flag anything risky",
              correct: false,
              feedback: [
                "An AI tool has no built-in sense of which environment",
                "it's touching or how many real users are on the other",
                "end right now. That judgment call is yours to make",
                "before you ever ask for the change.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Risky, first-try changes belong somewhere a mistake only",
            "costs you time — localhost, or a deploy real users don't",
            "see. Production is where the cost of being wrong is",
            "highest, so it's the last place a new experiment should",
            "run, not the first.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When a bug only shows up after a deploy, ask **\"what's",
        "different about this environment?\"** before you suspect the",
        "logic. Environment variables, the build step, and file paths",
        "are the first three places to look.",
        "- If your AI adds a new environment variable locally, ask it",
        "**\"does the host also need this set, or it'll be missing in",
        "production?\"** A `.env` file never deploys with the rest of",
        "the code.",
        "- Never let a first attempt at something risky be the",
        "production copy. Try it on localhost, or a deploy nobody but",
        "you visits, with a commit already made (lesson 8-1) in case",
        "it needs undoing.",
        "- When you don't know whether something is a local-only quirk",
        "or a real production bug, ask your AI to state, in one",
        "sentence, which environment it thinks is affected and why —",
        "before asking for a fix.",
      ].join("\n"),
    },
  ],
};
