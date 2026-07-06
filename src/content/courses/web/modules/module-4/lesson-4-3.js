// Lesson 4-3 — Packages and Dependencies: Code You Didn't Write
// Module 4: Reading a Real Project
// Assumes modules 0-3 (files/project structure, variables, types,
// arrays/objects, functions, control flow, whole-file reading, data
// flow, scope, state, events, async, errors, HTML, CSS, DevTools,
// frontend/backend, HTTP/APIs, databases) plus 4-1 (why frameworks
// exist) and 4-2 (reading React components/props/state). No config
// files beyond package.json yet — vite.config, .env, .gitignore,
// and friends are 4-4. No git yet (that's module 8).

export default {
  id: "4-3",
  title: "Packages and Dependencies: Code You Didn't Write",
  minutes: 22,
  objectives: [
    "Read a package.json and tell dependencies apart from " +
      "devDependencies",
    "Explain what npm install actually does when you run it",
    "Explain why node_modules is safe to delete and never worth " +
      "editing",
    "Reason about whether a new package is worth adding, and " +
      "apply a basic supply-chain check before trusting one",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Ask your AI for \"a nicer date picker\" and watch what",
        "happens next. It doesn't just write you a date picker. It",
        "runs a command, a new folder half a gigabyte in size shows",
        "up on your machine, and a file called `package.json` grows",
        "a new line. You didn't review a single character of the",
        "code that just arrived. Most of it, you never will.",
        "",
        "That's not a red flag — it's normal, and it's most of how",
        "real apps get built. The vast majority of the code running",
        "in any project you'll ever touch was written by strangers,",
        "not by you and not by your AI. This lesson is about reading",
        "the one file that tells you exactly which strangers, and",
        "knowing enough to ask a smart question before trusting a",
        "new one.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this matters more than it sounds like it should",
      body: [
        "Open any real AI-built project and count the files you",
        "and your AI actually wrote versus the files that showed",
        "up from outside. The outside files usually win by a huge",
        "margin — often a hundred to one. \"Reading a real project\"",
        "mostly means knowing what's yours, what's borrowed, and",
        "where the seam between them is. That seam is one file:",
        "`package.json`.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Standing on strangers' shoulders",
        "",
        "A **package** is a chunk of code someone else wrote,",
        "wrapped up so any project can pull it in and use it — a",
        "way to format dates, talk to a server, draw a chart,",
        "whatever. A **dependency** is any package your project",
        "needs in order to run. The name is literal: your app",
        "*depends* on that code existing and working.",
        "",
        "Think of it like a restaurant kitchen. Your app is the",
        "dish you're plating. Some ingredients you make from scratch",
        "in-house — that's the code you and your AI write. Almost",
        "everything else, though, arrives from suppliers: flour,",
        "spices, the sauce base. You didn't grow the wheat. You",
        "trust the supplier, use the ingredient, and focus your own",
        "effort on the dish only you can make. Every real project",
        "runs on hundreds of ingredients it didn't grow.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Dependency",
      body: [
        "A package of someone else's code that your project needs",
        "in order to run — a piece you install instead of writing",
        "yourself. Almost every real app has dozens to hundreds of",
        "them: a framework like React, a date-formatting helper, a",
        "library for talking to a database. Depending on code isn't",
        "a shortcut you should feel bad about — it's how software",
        "has been built for decades.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The ingredient list has a name: package.json",
        "",
        "Every JavaScript project has a file called `package.json`",
        "sitting at its root — the same level as `src/`. It's the",
        "project's ingredient list: every dependency it needs,",
        "spelled out by name and version, plus a few basic facts",
        "about the project itself. Below is the real one for this",
        "school — the actual file this portal runs on, with one",
        "field left out: a plain-English `description` sentence",
        "that runs too long for a single line on this page.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "json",
      title: "package.json — this school's own ingredient list",
      code: [
        "{",
        "  \"name\": \"ai-dev-school\",",
        "  \"private\": true,",
        "  \"version\": \"0.1.0\",",
        "  \"type\": \"module\",",
        "  \"scripts\": {",
        "    \"dev\": \"vite\",",
        "    \"build\": \"vite build\",",
        "    \"preview\": \"vite preview\",",
        "    \"validate\": \"node scripts/validate-content.mjs --all\"",
        "  },",
        "  \"dependencies\": {",
        "    \"@fontsource-variable/archivo\": \"^5.2.8\",",
        "    \"@fontsource-variable/fraunces\": \"^5.2.9\",",
        "    \"@fontsource-variable/jetbrains-mono\": \"^5.2.8\",",
        "    \"@fontsource-variable/source-serif-4\": \"^5.2.9\",",
        "    \"prismjs\": \"^1.30.0\",",
        "    \"react\": \"^18.3.1\",",
        "    \"react-dom\": \"^18.3.1\",",
        "    \"react-router-dom\": \"^6.30.4\"",
        "  },",
        "  \"devDependencies\": {",
        "    \"@vitejs/plugin-react\": \"^4.7.0\",",
        "    \"vite\": \"^5.4.21\"",
        "  }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 2,
          text: "The project's own name — matches this file's " +
            "own directory when it's shared or installed elsewhere.",
        },
        {
          line: 3,
          text: "`private: true` means \"never publish this as a " +
            "package for other projects to install.\" Nearly every " +
            "app you build has this set — it's a safety flag, not " +
            "a technical requirement.",
        },
        {
          line: 6,
          text: "`scripts` are shortcut commands, not dependencies " +
            "— typing `npm run dev` runs the `vite` command listed " +
            "here. Nothing in this block gets installed.",
        },
        {
          line: 12,
          text: "`dependencies`: packages this app needs to actually " +
            "run for a real user — React, the router, the fonts. " +
            "Ship the app, and these ship with it.",
        },
        {
          line: 13,
          text: "The `^` before a version number is a version " +
            "range, not an exact pin — more on that in a moment.",
        },
        {
          line: 22,
          text: "`devDependencies`: packages only needed while " +
            "building or developing the app — never shipped to a " +
            "real user. Vite (the tool that runs and bundles this " +
            "project) belongs here, not above.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Two lists, one distinction: will a real user's browser ever",
        "need this code to run, or is it purely a tool you use while",
        "building? `react` renders the actual pages a learner sees —",
        "`dependencies`. `vite` bundles your files into something a",
        "browser can load, but a learner never runs Vite itself —",
        "`devDependencies`. When your AI adds a package, that split",
        "is worth a glance: a testing tool or a code formatter",
        "belongs in `devDependencies`; anything the running app",
        "reaches for belongs in `dependencies`.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "\"Should this be a dependency?\"",
      body: [
        "Before letting your AI add a package for something small —",
        "capitalizing a string, formatting one date, a single icon —",
        "ask it directly: \"could we write this ourselves in a few",
        "lines instead of adding a dependency?\" Every package is a",
        "small commitment: more code to trust, more to update, more",
        "that can break. Worth it for a real framework. Often not",
        "worth it for something you could write in an afternoon.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Running npm install: where the ingredients actually land",
        "",
        "`package.json` only *lists* what's needed — it's the",
        "ingredient list, not the pantry. The command `npm install`",
        "(run once when you first open a project, and again anytime",
        "the list changes) is what actually goes and fetches every",
        "package named in `dependencies` and `devDependencies` and",
        "puts real code for them on your machine.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "bash",
      title: "Tracing one npm install, start to finish",
      intro: [
        "Here's a real terminal session in a folder that has only",
        "a `package.json` so far — no code has been fetched yet.",
        "Read it the way you'd read any transcript: top to bottom,",
        "one command and its result at a time.",
      ].join("\n"),
      code: [
        "$ ls",
        "package.json",
        "",
        "$ npm install",
        "",
        "added 47 packages in 3s",
        "",
        "$ ls",
        "node_modules  package.json  package-lock.json",
        "",
        "$ ls node_modules | wc -l",
        "47",
      ].join("\n"),
      steps: [
        {
          lines: [1, 2],
          title: "Before install: just the ingredient list",
          text: [
            "`ls` lists the files in this folder, and right now",
            "there's exactly one: `package.json`. The ingredient",
            "list exists, but nothing it names has been fetched",
            "yet. This is what a freshly downloaded project often",
            "looks like before its first install.",
          ].join("\n"),
        },
        {
          lines: [4, 6],
          title: "npm install reads the list and fetches everything",
          text: [
            "`npm install` opens `package.json`, reads every name " +
              "under `dependencies` and `devDependencies`, and " +
              "downloads real, working code for each one — plus " +
              "whatever *those* packages themselves depend on. " +
              "\"47 packages\" here already includes those indirect " +
              "ones, which is why the number is bigger than the " +
              "8 + 2 named directly in the file.",
          ].join("\n"),
        },
        {
          lines: [8, 9],
          title: "Two new things appear",
          text: [
            "`ls` now shows two new arrivals. `node_modules` is a",
            "folder holding the actual downloaded code for every",
            "package — the real ingredients, not just their names.",
            "`package-lock.json` is a second file that got written",
            "automatically; you'll meet its job in a moment.",
          ].join("\n"),
        },
        {
          lines: [11, 12],
          title: "Inside node_modules, the count lines up",
          text: [
            "Counting the folders inside `node_modules` gives 47 —",
            "matching the number `npm install` reported. Every",
            "package named in `package.json`, plus everything",
            "*those* packages quietly needed, is sitting right",
            "there on disk now, ready for your code to use.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "That folder, `node_modules`, is the single biggest thing",
        "in almost every JavaScript project — often hundreds of",
        "megabytes for what looked like eight or nine lines in",
        "`package.json`. That's normal: each dependency drags in its",
        "own dependencies, and those drag in more. It's also exactly",
        "why lesson 1-1 told you never to edit or hand-write anything",
        "inside it. `node_modules` is **generated**, entirely, from",
        "`package.json` — think of it as a receipt printout, not a",
        "document you'd ever compose by hand. Delete the whole",
        "folder by mistake and there's no data lost: run",
        "`npm install` again and it rebuilds from the same list,",
        "identical.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Lockfile",
      body: [
        "`package-lock.json` records the *exact* version of every",
        "package (direct and indirect) that got installed, down to",
        "the last digit. `package.json` only says \"something",
        "compatible with 18.3.1 or later\" — the lockfile pins down",
        "precisely which version you actually got, so a teammate",
        "who installs later gets the identical setup instead of",
        "whatever happens to be newest that day.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Why \"it broke after I installed\" happens",
        "",
        "Look back at `\"react\": \"^18.3.1\"` in the listing above.",
        "That's not one exact version — it's a **version range**.",
        "The caret (`^`) means \"18.3.1, or any later version that",
        "keeps the same first number.\" Package authors use a",
        "shared numbering convention (major.minor.patch) where a",
        "changed first number signals \"this might break things",
        "that used the old version\" — so `^18.3.1` happily accepts",
        "18.9.0 but stops before 19.0.0.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Ranges mean two installs aren't always identical",
      body: [
        "Because `^18.3.1` matches a range, not one exact build,",
        "running `npm install` today can quietly fetch a slightly",
        "newer version than it fetched last month — even though",
        "`package.json` never changed. That's one real cause of",
        "\"it worked yesterday, it's broken today, and nobody",
        "touched the code.\" The lockfile softens this (it tries to",
        "reuse the exact versions it already recorded), but a",
        "brand-new install on a fresh machine can still land",
        "slightly differently. If something breaks right after an",
        "install with no code changes, a version drift like this is",
        "worth naming out loud to your AI.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "An AI-suggested package is a stranger's code",
      body: [
        "When your AI says \"I'll add a package for that,\" it just",
        "proposed pulling in code from someone you've never met,",
        "with the same access to your project as anything you wrote",
        "yourself. Before accepting, ask your AI (or check yourself)",
        "three quick things: is this package **real** (not a",
        "plausible-sounding name it invented — AI tools do",
        "occasionally suggest packages that don't exist)? Is it",
        "**popular** (millions of downloads versus a dozen)? Is it",
        "**maintained** (updated in the last year or two, not",
        "abandoned since 2019)? Thin on all three isn't automatically",
        "dangerous, but it's a reason to slow down before installing.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Your AI adds a testing tool that a real user's browser",
            "never runs — it's only used while you're building the",
            "app. Which part of `package.json` should it land in?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`devDependencies`",
              correct: true,
              feedback: [
                "Right. The dividing question is \"does a real user's",
                "running app ever need this?\" A testing tool doesn't",
                "— it only runs on your machine while you build, so",
                "it belongs in `devDependencies`.",
              ].join("\n"),
            },
            {
              text: "`dependencies`",
              correct: false,
              feedback: [
                "`dependencies` is for code the running app itself",
                "needs — things like React that a real user's browser",
                "actually executes. A build-time-only testing tool",
                "never runs for a user, so it belongs in",
                "`devDependencies` instead.",
              ].join("\n"),
            },
            {
              text: "`scripts`",
              correct: false,
              feedback: [
                "`scripts` holds shortcut commands (like `\"dev\":",
                "\"vite\"`), not packages. A testing tool is a package",
                "you install; it belongs in one of the two",
                "dependency lists, not `scripts`.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The split isn't about importance — it's about whether a",
            "real user's running app ever needs the code. React ships",
            "with the app, so it's a `dependency`. A tool you only",
            "run yourself while developing — a test runner, a code",
            "formatter, Vite itself — is a `devDependency`.",
          ].join("\n"),
        },
        {
          prompt: [
            "What does running `npm install` actually do?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Reads package.json and downloads real code for " +
                "every package it lists, into node_modules",
              correct: true,
              feedback: [
                "Exactly. `package.json` only names what's needed —",
                "`npm install` is the step that goes and fetches",
                "actual, working code for each of those names and",
                "places it in `node_modules`.",
              ].join("\n"),
            },
            {
              text: "Writes new code for your app based on the " +
                "package names",
              correct: false,
              feedback: [
                "It doesn't write anything new for your app. It",
                "downloads existing code that already exists —",
                "written by the package's own authors, not generated",
                "for your project.",
              ].join("\n"),
            },
            {
              text: "Checks your code for bugs related to the listed " +
                "packages",
              correct: false,
              feedback: [
                "That's not what install does — it doesn't inspect",
                "your code at all. It only fetches the packages named",
                "in `package.json` so your code has something to",
                "actually import and run.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`package.json` is the list; `npm install` is the errand",
            "that fulfills it. It fetches real code for every named",
            "dependency (plus whatever those depend on) and drops it",
            "all into `node_modules`, ready for your code to use.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate deletes the entire `node_modules` folder by",
            "accident. What's the sensible response?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Run `npm install` again — it rebuilds from " +
                "package.json",
              correct: true,
              feedback: [
                "Right. `node_modules` is generated, not authored.",
                "Nothing was actually lost — `package.json` (and the",
                "lockfile) still describe exactly what belongs there,",
                "and `npm install` fetches it all again.",
              ].join("\n"),
            },
            {
              text: "Manually recreate the missing files by hand",
              correct: false,
              feedback: [
                "Nobody hand-writes the contents of node_modules —",
                "it's downloaded code from package authors, often",
                "hundreds of megabytes across dozens of packages. The",
                "fix is to re-run `npm install`, not to type it back.",
              ].join("\n"),
            },
            {
              text: "Treat it as a data-loss incident and restore " +
                "from backup",
              correct: false,
              feedback: [
                "There's nothing irreplaceable in `node_modules` — it",
                "holds no original work, only downloaded copies of",
                "public packages. A fresh `npm install` reproduces it",
                "exactly; no backup needed.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`node_modules` is entirely generated from `package.json`",
            "(and pinned precisely by the lockfile). Deleting it loses",
            "nothing that a single `npm install` doesn't restore —",
            "npm install fetches the same packages again and the",
            "folder returns.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI wants to add a package to format a single date",
            "as \"3 days ago\" — a feature you could write yourself in",
            "about five lines. What's the sharpest question to ask",
            "before agreeing?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "\"Could we just write this ourselves instead of " +
                "adding a dependency?\"",
              correct: true,
              feedback: [
                "That's the right instinct. Every dependency is a",
                "small ongoing cost — one more thing to trust, update,",
                "and hope stays maintained. For something this small,",
                "it's worth asking whether the cost is worth it.",
              ].join("\n"),
            },
            {
              text: "\"Should this go in dependencies or " +
                "devDependencies?\"",
              correct: false,
              feedback: [
                "That question matters once you've decided to add",
                "the package at all. It skips the more useful earlier",
                "question here: for something this tiny, do you need",
                "a package in the first place?",
              ].join("\n"),
            },
            {
              text: "\"What version number should we use?\"",
              correct: false,
              feedback: [
                "Version numbers matter once a package is worth",
                "adding. For a five-line feature, the bigger question",
                "is whether to add a dependency at all — not which",
                "version of it to pin.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Dependencies aren't free — each one is more code to",
            "trust, more updates to track, more that can break for",
            "reasons outside your control. Worth it for a real",
            "framework like React; often not worth it for something",
            "you could write yourself in a few lines.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI suggests installing a package you've never",
            "heard of, with a plausible-sounding name, to solve a",
            "small problem. What's the first thing worth checking?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Whether it's a real, popular, actively " +
                "maintained package — not one the AI invented",
              correct: true,
              feedback: [
                "Right instinct. AI tools occasionally suggest",
                "packages that sound plausible but don't exist, or",
                "exist but are obscure and abandoned. A quick look at",
                "its download count and last update date tells you",
                "a lot before you ever run install.",
              ].join("\n"),
            },
            {
              text: "Whether the package name is easy to spell",
              correct: false,
              feedback: [
                "Spelling has nothing to do with trustworthiness. The",
                "real question is whether the package genuinely",
                "exists and is widely used and maintained — not how",
                "its name reads.",
              ].join("\n"),
            },
            {
              text: "Whether it would go in dependencies or " +
                "devDependencies",
              correct: false,
              feedback: [
                "That's a real question, but a later one. Before",
                "sorting a package into the right list, confirm it's",
                "a real, trustworthy package worth installing at all.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An AI-suggested package is a stranger's code with the",
            "same access as anything you wrote by hand. Before",
            "installing, a quick check — is it real, is it popular,",
            "is it maintained — catches both invented package names",
            "and genuinely risky, abandoned ones.",
          ].join("\n"),
        },
        {
          prompt: [
            "This line sits in a real `package.json`. Which versions",
            "of React does it actually accept when you run",
            "`npm install`?",
          ].join("\n"),
          code: [
            "\"react\": \"^18.3.1\"",
          ].join("\n"),
          lang: "json",
          multi: false,
          choices: [
            {
              text: "Any 18.x version at or above 18.3.1, but not 19.0.0",
              correct: true,
              feedback: [
                "Right. The `^` allows the version to climb as high as",
                "it wants within the same first number — so 18.4.0 and",
                "18.9.2 are both fine, but 19.0.0 is out, since a",
                "changed first number signals a possible breaking",
                "change.",
              ].join("\n"),
            },
            {
              text: "Exactly version 18.3.1, and nothing else",
              correct: false,
              feedback: [
                "That's what you'd get with no `^` at all — a plain",
                "`\"18.3.1\"` pins one exact version. The caret is",
                "there specifically to allow a range above it, not to",
                "lock it down.",
              ].join("\n"),
            },
            {
              text: "Any version of React at all, including 19.x or later",
              correct: false,
              feedback: [
                "The caret doesn't open the door that wide. It stops",
                "at the next change to the first number — `^18.3.1`",
                "accepts 18.9.0 but refuses 19.0.0, precisely because",
                "that first-number jump can break things.",
              ].join("\n"),
            },
            {
              text: "Only versions older than 18.3.1",
              correct: false,
              feedback: [
                "It's the opposite direction — `^18.3.1` is a floor,",
                "not a ceiling. It accepts 18.3.1 and anything newer",
                "within the same first number, never anything older.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The caret (`^`) marks a version range, not one exact",
            "pin: \"this version, or any later one that keeps the",
            "same first number.\" `^18.3.1` happily accepts 18.9.0",
            "but stops before 19.0.0 — the exact reading skill that",
            "explains why an install today can quietly differ from",
            "one run last month.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before your AI installs anything, ask **\"could we write",
        "this ourselves instead?\"** for anything small. Every",
        "dependency is a standing cost, not a one-time favor.",
        "- When you review a new package in `package.json`, check",
        "**which list it landed in** — `dependencies` if a real user",
        "needs it running, `devDependencies` if it's purely a build",
        "or testing tool.",
        "- If something breaks right after an install with **no code",
        "changes**, suspect a version drift from a `^` range before",
        "assuming the AI's last change was the cause.",
        "- When an AI proposes an unfamiliar package, ask it to",
        "confirm the package is **real, popular, and maintained**",
        "before you let it install — treat a new dependency like",
        "you'd treat any other stranger's code running in your app.",
      ].join("\n"),
    },
  ],
};
