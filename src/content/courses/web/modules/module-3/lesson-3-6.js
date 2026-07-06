// Lesson 3-6 — Databases: Where Data Sleeps
// Module 3: The Web Stack: Where Your App Lives
// Assumes modules 0-2 (variables, types, arrays/objects incl.
// JSON-as-shape from 1-4, functions, control flow, whole-file
// reading, data flow, scope, state from 2-3, events, async/fetch,
// errors) plus 3-1 (HTML), 3-2 (CSS), 3-3 (DOM/DevTools), 3-4
// (frontend vs backend, backend = private and trusted, BaaS is
// still a backend), and 3-5 (fetch/HTTP, GET/POST/PUT/DELETE,
// JSON as the request/response language, status codes). No React,
// no npm packages, no config files, no ORMs as a library concept
// yet — this lesson introduces "ORM" itself, at reading level only.

export default {
  id: "3-6",
  title: "Databases: Where Data Sleeps",
  minutes: 24,
  objectives: [
    "Explain why an app needs a database instead of just " +
      "remembering things in a variable",
    "Read a small schema and name the nouns it stores and how " +
      "they connect",
    "Read a SELECT query and an INSERT query as plain sentences",
    "Recognize the same request written as SQL and as an ORM " +
      "call as one idea in two accents",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI to add \"save my cart so it's still there",
        "tomorrow.\" It ships something, you add three items, you",
        "close the tab feeling good about life — and tomorrow the",
        "cart is empty again. Not a bug, exactly. The AI built",
        "*state* (lesson 2-3: data your app remembers between",
        "moments), but state that lives in a variable only survives",
        "as long as the program keeps running. Close the tab, and",
        "that memory is gone.",
        "",
        "\"Remember this, permanently, for possibly thousands of",
        "people at once\" is a different job than state was built",
        "for. It's the job of a **database**, and this lesson is",
        "about reading one: what it's made of, and how to read the",
        "two or three lines of code that ask it a question.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is the scariest kind of change your AI makes",
      body: [
        "Delete a function and you can ask your AI to write it",
        "again in ten seconds — the code is gone, but nothing real",
        "was lost. Delete a database column and every row's value",
        "in it is gone *forever*, along with every real user's real",
        "data. Code is cheap to regenerate. Data is not. That",
        "asymmetry is the whole reason this lesson exists.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A variable forgets. A database is built not to.",
        "",
        "Picture a whiteboard in a shop. Great for today's specials —",
        "fast to write, fast to erase, and completely fine that it",
        "wipes clean overnight, because nobody needed yesterday's",
        "specials anyway. That whiteboard is a variable holding",
        "state: perfect for \"what's true right now,\" useless for",
        "\"what was true last week.\"",
        "",
        "A database is the shop's actual paper ledger, locked in a",
        "filing cabinet. It survives the shop closing for the night.",
        "It survives the power going out. And crucially, more than",
        "one clerk can read and write it — your app almost certainly",
        "serves many users at once, each expecting their own cart,",
        "their own bookings, their own history, all still there",
        "next time they show up. A whiteboard has one owner. A",
        "ledger is built to be shared and to last.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Database",
      body: [
        "Software that stores data on disk (not just in memory) so",
        "it survives the app restarting, the server rebooting, or",
        "the power going out — and that many users and many parts",
        "of your app can read and write safely at the same time.",
        "Where a variable's state lives and dies with one running",
        "program, a database's data outlives it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Tables, rows, and columns are just a very strict " +
          "spreadsheet",
        "",
        "The most common kind of database — a **relational**",
        "database — organizes data almost exactly like a",
        "spreadsheet with several tabs. Each tab is a **table**:",
        "one kind of thing, like `users` or `orders`. Each table has",
        "**columns** across the top, naming what every entry",
        "records — a `users` table might have columns `id`, `name`,",
        "`email`. And each **row** is one actual entry: one real",
        "user, with a real value under every column.",
        "",
        "That's it. A table is a noun (\"user\"), its columns are the",
        "facts you keep about that noun (\"name,\" \"email\"), and",
        "its rows are the actual instances (\"Ada,\" \"ada@shop.com\").",
        "If you've ever built a spreadsheet to track customers or",
        "inventory, you've already built something shaped exactly",
        "like a database table — just without the machinery that",
        "keeps thousands of people's edits safe at once.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "\"Document\" databases — same job, looser shape",
      body: [
        "Not every database uses strict tables. A **document**",
        "database (MongoDB is the best-known one) stores each",
        "record as something closer to the nested objects from",
        "lesson 1-4 — a JSON-shaped blob — instead of forcing every",
        "row into identical columns. You'll meet both flavors in",
        "the wild. Everything in this lesson about tables/rows/",
        "columns has a rough equivalent in documents: a table is",
        "like a folder of documents, a row is one document, a",
        "column is one field inside it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A schema is your app's noun list, written down",
        "",
        "The full collection of tables, and the columns each one",
        "has, is called a **schema**. Read one and you're reading a",
        "surprisingly honest map of what the app actually believes",
        "exists — its nouns. A todo app's schema has a `todos`",
        "table. A booking app's schema has `bookings`, probably",
        "`rooms`, probably `guests`. If a feature is missing from",
        "the schema, the app has no memory of it, no matter what the",
        "screen claims.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "sql",
      title: "schema.sql — a tiny booking app",
      code: [
        "CREATE TABLE users (",
        "  id INTEGER PRIMARY KEY,",
        "  name TEXT,",
        "  email TEXT",
        ");",
        "",
        "CREATE TABLE bookings (",
        "  id INTEGER PRIMARY KEY,",
        "  user_id INTEGER,",
        "  room_name TEXT,",
        "  nights INTEGER",
        ");",
      ].join("\n"),
      annotations: [
        { line: 1,
          text: "One table, one noun: `users`. Everything below " +
            "line 1's closing `);` describes that one table." },
        { line: 3,
          text: "A column and its type — `name` will always hold " +
            "text, never a number. Same idea as `typeof` from " +
            "lesson 1-3, decided once, up front." },
        { line: 7,
          text: "A second table, a second noun. This schema " +
            "believes in exactly two things: users, and bookings." },
        { line: 9,
          text: "`user_id` doesn't hold a name or an email — it " +
            "holds the `id` of a row over in `users`. That's how " +
            "one table points at another; more on this in a " +
            "moment." },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Read a schema before you read a feature",
      body: [
        "When you open an unfamiliar AI-built project, finding the",
        "schema first (ask your AI \"where's the database schema?\"",
        "if you can't spot it) pays off fast. Two tables named",
        "`users` and `bookings` tell you, in five seconds, that this",
        "is an app about people booking things — before you've read",
        "a single component or route.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Two questions, asked in SQL",
        "",
        "Talking to this kind of database usually means writing",
        "**SQL** — a query language built for exactly this: asking",
        "for rows, and changing rows. It reads closer to English",
        "than most code you've met so far. Here are the two you'll",
        "see constantly: fetch some rows, and add one.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "sql",
      title: "Reading a SELECT and an INSERT as sentences",
      intro: [
        "Same schema as above: `users` and `bookings`, connected",
        "by `user_id`. Read each query the way you'd read a",
        "function signature — as a promise about what it asks for.",
      ].join("\n"),
      code: [
        "SELECT room_name, nights",
        "FROM bookings",
        "WHERE user_id = 7;",
        "",
        "INSERT INTO bookings (user_id, room_name, nights)",
        "VALUES (7, 'Harbor Suite', 3);",
      ].join("\n"),
      steps: [
        {
          lines: [1, 1],
          title: "SELECT names which columns you want back",
          text: [
            "`SELECT room_name, nights` says: \"of whatever rows I",
            "find, only hand me these two columns\" — not every",
            "column that table has, just these. Same instinct as",
            "picking one field off an object with `.roomName` back",
            "in lesson 1-4, just phrased as a request instead of an",
            "access chain.",
          ].join("\n"),
        },
        {
          lines: [2, 2],
          title: "FROM names the table",
          text: [
            "`FROM bookings` says which table to search. Put",
            "together so far: \"from the bookings table, get me the",
            "room name and the nights.\"",
          ].join("\n"),
        },
        {
          lines: [3, 3],
          title: "WHERE is the filter — read it like an if-condition",
          text: [
            "`WHERE user_id = 7` narrows it to rows whose `user_id`",
            "column equals `7` — read it exactly like the comparison",
            "operators from lesson 1-6. Without a WHERE line, a",
            "SELECT hands back every row in the table, which is",
            "rarely what you want once real users exist.",
          ].join("\n"),
        },
        {
          lines: [1, 3],
          title: "Read top to bottom as one sentence",
          text: [
            "\"Get the room name and nights, from bookings, where",
            "the user id is 7.\" That's the whole query — three",
            "lines, one plain sentence, answering \"what does user 7",
            "have booked?\"",
          ].join("\n"),
        },
        {
          lines: [5, 6],
          title: "INSERT adds a brand-new row",
          text: [
            "`INSERT INTO bookings (...)` names the table and which",
            "columns you're filling in; `VALUES (...)` lists the",
            "actual data, in the same left-to-right order as the",
            "column list. Read it as: \"into bookings, create a row",
            "where user_id is 7, room_name is 'Harbor Suite', and",
            "nights is 3.\" Nothing existing is touched — this only",
            "adds.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "SQL",
      body: [
        "Short for **Structured Query Language**: the language most",
        "relational databases use for asking for data (`SELECT`),",
        "adding it (`INSERT`), changing it (`UPDATE`), or removing",
        "it (`DELETE`). You don't need to write it fluently — your",
        "AI will write most of it. You need to *read* it well enough",
        "to know which of those four things a query is doing before",
        "you approve it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Two tables meet through a borrowed id",
        "",
        "Look back at that `user_id` column on `bookings`. It holds",
        "no name, no email — just a number that matches some row's",
        "`id` over in `users`. That's how relational databases link",
        "tables together: not by copying a user's whole record into",
        "every booking, but by having the booking hold a",
        "**reference** — a pointer, by id — back to the user it",
        "belongs to.",
        "",
        "Think of a coat check ticket. The ticket doesn't describe",
        "your coat's color or size — it just carries a number. The",
        "attendant matches that number back to the coat on the rack",
        "when you return. `bookings.user_id` is that ticket number:",
        "small, boring, and enough to find the right `users` row",
        "every time. This is also exactly why deleting a `users`",
        "row is riskier than it looks — every booking still holding",
        "that old id now points at nobody.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Schema changes are the scariest AI changes",
      body: [
        "Renaming a variable is free — every place that used the",
        "old name gets updated and nothing is lost. Renaming or",
        "removing a database column can silently destroy the only",
        "copy of real, already-collected data, or break every query",
        "that still expects the old shape. Code outlives nothing;",
        "data outlives everything. Treat any AI-proposed schema",
        "change — a new column, a renamed one, a dropped table — as",
        "a change that deserves a second look before it runs",
        "anywhere real data lives.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Same request, spoken by a translator",
        "",
        "Writing raw SQL by hand in every backend file gets tedious,",
        "so a lot of AI-generated backend code (the private, trusted",
        "half of the app, from lesson 3-4) reaches for an **ORM** —",
        "a library that lets you write ordinary-looking JavaScript",
        "and quietly turns it into SQL behind the scenes. Read one",
        "and you're reading the exact same request as before, just",
        "translated into a different accent.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "ORM",
      body: [
        "Short for **Object-Relational Mapper**: a library that",
        "translates method calls like `Booking.findMany(...)` into",
        "SQL for you, and turns the rows that come back into",
        "ordinary JavaScript objects. It doesn't change what's being",
        "asked — only the spelling. Reading SQL underneath still",
        "helps, because that's what actually runs against the",
        "database, and that's what an AI's error messages will",
        "sometimes quote.",
      ].join("\n"),
    },
    {
      type: "compare",
      left: {
        label: "Straight SQL",
        code: [
          "SELECT room_name, nights",
          "FROM bookings",
          "WHERE user_id = 7;",
        ].join("\n"),
        lang: "sql",
      },
      right: {
        label: "The same ask, as an ORM call",
        code: [
          "await Booking.findMany({",
          "  where: { userId: 7 },",
          "  select: {",
          "    roomName: true,",
          "    nights: true,",
          "  },",
          "});",
        ].join("\n"),
        lang: "js",
      },
      caption: [
        "Same three ingredients, same order, different packaging:",
        "which table (`Booking`), which filter (`userId: 7`), which",
        "columns to hand back (`roomName`, `nights`). The `await`",
        "(lesson 2-5: pause here until it's back) is there because",
        "asking a database always takes real time, exactly like a",
        "`fetch` call did. If your AI ever hands you an error",
        "mentioning raw SQL when your code only shows ORM calls,",
        "this is why — the ORM's translation is what actually ran.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Your AI stores a shopping cart in a plain JavaScript",
            "variable. What's the most likely symptom a real user",
            "will hit?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Their cart empties out after closing the tab " +
                "or the server restarts",
              correct: true,
              feedback: [
                "Right. A variable's state only lives as long as the",
                "program keeps running. A database is built",
                "specifically so data survives the app stopping and",
                "starting again — that's the whole reason it exists.",
              ].join("\n"),
            },
            {
              text: "The app runs slower for every user",
              correct: false,
              feedback: [
                "Speed isn't the core issue here — plenty of variable",
                "-based code runs fine. The problem is durability:",
                "the data vanishes the moment the program restarts,",
                "which a database is built to prevent.",
              ].join("\n"),
            },
            {
              text: "Other users can see this user's cart",
              correct: false,
              feedback: [
                "That's a real risk in badly-shared state, but it's",
                "not the classic symptom of \"stored in a variable,",
                "not a database.\" The signature symptom is data that",
                "disappears, not data that leaks to strangers.",
              ].join("\n"),
            },
            {
              text: "Nothing — variables and databases behave " +
                "identically for this",
              correct: false,
              feedback: [
                "They don't. A variable's state dies with the running",
                "program; a database's data is written to disk and",
                "survives a restart. That difference is exactly why",
                "\"remember this for next time\" needs a database.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A variable holds state (lesson 2-3) only as long as its",
            "program is running. Restart the server, close the tab,",
            "or crash the process, and that memory is gone. A",
            "database exists to survive exactly those moments — data",
            "written there is still there tomorrow, and reachable by",
            "any number of users at once.",
          ].join("\n"),
        },
        {
          prompt: [
            "In a `bookings` table with a `user_id` column, what",
            "does a value like `user_id = 7` actually store?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A reference — the id of a matching row over in " +
                "the `users` table",
              correct: true,
              feedback: [
                "Exactly. It's a pointer by number, like a coat check",
                "ticket: small and boring on its own, but enough to",
                "find the exact right `users` row when you need the",
                "full details.",
              ].join("\n"),
            },
            {
              text: "A full copy of that user's name and email",
              correct: false,
              feedback: [
                "That would duplicate the same person's details into",
                "every booking they make. Relational databases avoid",
                "that by storing just the id and looking the rest up",
                "in `users` when it's needed.",
              ].join("\n"),
            },
            {
              text: "The total number of bookings that user has made",
              correct: false,
              feedback: [
                "A count like that isn't what `user_id` holds — it's",
                "an id, meant to be matched against `users.id`, not a",
                "tally of anything.",
              ].join("\n"),
            },
            {
              text: "Nothing useful; it's just there for humans " +
                "reading the table",
              correct: false,
              feedback: [
                "It's doing real work: it's how the database links a",
                "booking back to the specific user who made it. Drop",
                "it, and there'd be no way to answer \"whose booking",
                "is this?\"",
              ].join("\n"),
            },
          ],
          explanation: [
            "Relational tables connect to each other through ids, not",
            "by duplicating data. `bookings.user_id` holding `7`",
            "means \"this booking belongs to whichever row in `users`",
            "has `id = 7`\" — the same reference-by-number idea as a",
            "coat check ticket pointing back to a numbered coat.",
          ].join("\n"),
        },
        {
          prompt: [
            "Read this query. What is it asking for?",
          ].join("\n"),
          code: [
            "SELECT name, email",
            "FROM users",
            "WHERE id = 3;",
          ].join("\n"),
          lang: "sql",
          multi: false,
          choices: [
            {
              text: "The name and email of the user whose id is 3",
              correct: true,
              feedback: [
                "Right. SELECT picks the columns (`name`, `email`),",
                "FROM picks the table (`users`), and WHERE narrows it",
                "to one row: the one with `id = 3`.",
              ].join("\n"),
            },
            {
              text: "Every column for every user in the table",
              correct: false,
              feedback: [
                "Two things narrow this down: SELECT names only",
                "`name` and `email` (not every column), and WHERE",
                "limits it to a single row where `id = 3` (not every",
                "user).",
              ].join("\n"),
            },
            {
              text: "A brand-new user row being added with id 3",
              correct: false,
              feedback: [
                "Adding a row is what INSERT does. `SELECT` only asks",
                "for existing data back — it never creates or",
                "changes a row.",
              ].join("\n"),
            },
            {
              text: "Every user's name and email, sorted by id",
              correct: false,
              feedback: [
                "There's no sorting instruction here, and WHERE",
                "`id = 3` returns just the one matching row, not the",
                "whole table in some order.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Read a SELECT top to bottom as one sentence: SELECT says",
            "which columns you want back, FROM says which table,",
            "WHERE filters to matching rows. Here: name and email,",
            "from users, where the id is 3 — one row, two of its",
            "columns.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI proposes deleting a column from a live app's",
            "database because \"nothing in the current code reads",
            "it.\" What should you check before approving it?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "Whether that column holds real, already-" +
                "collected user data",
              correct: true,
              feedback: [
                "Yes — this is the core risk. Dropping a column",
                "destroys every row's value in it, permanently, even",
                "if no code currently reads it.",
              ].join("\n"),
            },
            {
              text: "Whether any other part of the app (a report, an " +
                "export, an older version) still reads it",
              correct: true,
              feedback: [
                "Also yes. \"Nothing in the code I can see reads it\"",
                "isn't the same as \"nothing anywhere reads it\" — an",
                "AI's context is limited to what it was shown (a",
                "later lesson's core idea, but the caution applies",
                "now too).",
              ].join("\n"),
            },
            {
              text: "Whether the column's name uses camelCase or " +
                "snake_case",
              correct: false,
              feedback: [
                "Naming style is a cosmetic detail, not a risk. The",
                "real question with a schema change is always about",
                "data loss and who still depends on the old shape —",
                "not spelling conventions.",
              ].join("\n"),
            },
            {
              text: "Whether removing it could be undone by restoring " +
                "a backup, if one exists",
              correct: true,
              feedback: [
                "A fair thing to confirm. Data outlives code in a way",
                "that a plain \"undo\" or re-generating the function",
                "can't fix — a backup is the actual safety net here.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Schema changes are irreversible in a way most code",
            "changes aren't: a deleted column's data doesn't come",
            "back just by writing the column again. Before approving",
            "one, check what's stored there, who might still depend",
            "on it beyond what's currently in view, and whether a",
            "backup exists — cosmetic details like naming style",
            "aren't the risk.",
          ].join("\n"),
        },
        {
          prompt: [
            "You open an unfamiliar AI-built project and find a",
            "schema with tables named `playlists`, `tracks`, and",
            "`playlist_tracks`. What can you reasonably guess before",
            "reading any other code?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's a music app where playlists are made up " +
                "of tracks",
              correct: true,
              feedback: [
                "Exactly the move — a schema is the app's noun list.",
                "Three tables named this way strongly suggest",
                "playlists, tracks, and something connecting the two.",
              ].join("\n"),
            },
            {
              text: "It's definitely a mobile app, not a website",
              correct: false,
              feedback: [
                "A schema tells you what data the app tracks, not",
                "what kind of interface it's shown through. Nothing",
                "here says mobile versus web.",
              ].join("\n"),
            },
            {
              text: "The app has no way to know which tracks are on " +
                "which playlist",
              correct: false,
              feedback: [
                "A third table named `playlist_tracks` is a strong",
                "signal of exactly the opposite — a table whose job",
                "is linking playlists to tracks, likely holding both",
                "of their ids.",
              ].join("\n"),
            },
            {
              text: "The app must be missing a `users` table, so it " +
                "has a bug",
              correct: false,
              feedback: [
                "Not necessarily a bug — plenty of tools track",
                "playlists without needing user accounts yet. A",
                "missing table means a missing feature, not",
                "automatically a mistake.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A schema is the fastest orientation tool in an",
            "unfamiliar project — its table names are the app's",
            "nouns. `playlists`, `tracks`, and `playlist_tracks` read",
            "like a sentence: playlists contain tracks, and the third",
            "table is very likely how that connection gets stored.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Draw one of your app's schemas in plain text",
      estMinutes: 15,
      scenario: [
        "Pick a real project you've built with an AI tool — ideally",
        "one that saves anything (users, posts, orders, tasks,",
        "anything that outlives a single visit). You're going to",
        "make your AI show you its schema in a form you can actually",
        "read, then check its claims against what you know the app",
        "does.",
      ].join("\n"),
      steps: [
        [
          "Open the project in your AI tool and ask it to find the",
          "schema for you. Try:",
          "```",
          "Find this project's database schema. List every table,",
          "every column in each table, and any column that",
          "references another table.",
          "```",
        ].join("\n"),
        [
          "Then ask it to draw the tables in plain text — no",
          "diagram software needed:",
          "```",
          "Draw this schema as plain text: one table per block, its",
          "columns listed underneath, and an arrow noting any column",
          "that points to another table's id.",
          "```",
        ].join("\n"),
        "For each table it lists, ask yourself: is this a noun " +
          "my app actually has a feature for? If a table's job " +
          "isn't obvious from its name and columns, ask the AI " +
          "to explain that one table's purpose in one sentence.",
        "Pick one column that looks like a reference to another " +
          "table (something like `user_id` or `owner_id`) and ask " +
          "your AI to confirm which table it points to and why.",
        "Ask one honesty-testing question: \"if I deleted a row " +
          "from the table this reference points to, what would " +
          "happen to rows that reference it?\" Read the answer " +
          "against what you learned about schema changes being " +
          "risky.",
        "Write, in your own words, one sentence per table saying " +
          "what real-world thing it stores. Compare your sentences " +
          "against the AI's descriptions — where do they disagree?",
      ],
      checklist: [
        { id: "schema-listed",
          text: "The AI listed every table and its columns, and I " +
            "have the plain-text drawing in front of me" },
        { id: "nouns-match",
          text: "Every table name matched a feature I recognize " +
            "in the actual app" },
        { id: "reference-confirmed",
          text: "I identified at least one id-reference column and " +
            "confirmed which table it points to" },
        { id: "deletion-risk-asked",
          text: "I asked what happens on deletion and can restate " +
            "the answer in my own words" },
        { id: "own-sentences-written",
          text: "I wrote my own one-sentence description of each " +
            "table before comparing it to the AI's" },
      ],
      reflection: [
        "Did any table's job surprise you — something the app " +
          "clearly does, that you didn't expect to need its own " +
          "table? And: now that you've seen the actual schema, is " +
          "there a feature you thought existed that the schema " +
          "has no table for at all?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before trusting \"it remembers now,\" ask whether the data",
        "landed in a **database** or just a variable. If the app",
        "restarting or the tab closing would lose it, it isn't",
        "actually saved yet.",
        "- When you open an unfamiliar project, ask your AI to show",
        "you the **schema** first. The table names are the app's",
        "nouns — five seconds of reading them tells you more than",
        "ten minutes of reading components.",
        "- Treat any AI-proposed change to a table or column —",
        "adding, renaming, or removing — as a change that deserves",
        "a second look. Ask what data is currently stored there and",
        "what happens to it, before it runs anywhere real.",
        "- When a query looks unfamiliar, whether it's SQL or an",
        "ORM call, read it as one sentence: which table, which",
        "filter, which columns come back. That sentence is the same",
        "no matter which accent it's written in.",
      ].join("\n"),
    },
  ],
};
