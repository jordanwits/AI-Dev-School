// Lesson 1-7 — Reading a Whole C# Script, Top to Bottom
// Module 1: Reading C#
// Capstone of module 1. Assumes 0-1..0-3 and 1-1..1-6 only:
// usings seen in the project tree (1-1), typed declarations
// (1-2), methods with return types and void (1-3), classes /
// fields vs methods / new / this (1-4), List/Dictionary/
// foreach/for/if (1-5), auto-properties and null (1-6).
// NO MonoBehaviour, NO engine callbacks yet — that's module 2.

export default {
  id: "1-7",
  title: "Reading a Whole C# Script, Top to Bottom",
  minutes: 26,
  objectives: [
    "Read a C# file with a fixed ritual instead of guessing",
    "Separate what a class remembers from what it can do",
    "Trace which methods call which inside one file",
    "Find a class's entry points — and see it does nothing "
      + "until something calls them",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You asked your AI for \"a script that tracks what the camp",
        "has gathered,\" and forty lines of C# landed in your project.",
        "It compiled. No red errors. And you have no idea whether it",
        "does what you asked, because right now it's just a wall of",
        "words.",
        "",
        "By the end of this lesson that wall becomes a paragraph you",
        "can say out loud: *this class remembers a pile of resources,",
        "it can add to the pile and answer whether the camp can afford",
        "something, and nothing runs until some other code asks it to.*",
        "You already know every piece — types, methods, classes,",
        "collections, properties. What's missing is an order to read",
        "them in.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why a ritual beats reading top-to-bottom blind",
      body: [
        "Code isn't prose; reading it front to back like a novel is",
        "the slow way. Every C# file has the same skeleton in the",
        "same order, so you can read it the same way every time and",
        "know what each part is *before* you understand it in detail.",
        "That fixed order is the whole skill — miss it and you drown",
        "in the middle of a method wondering what you're even looking",
        "at.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Read a script like a new teammate's onboarding page",
        "",
        "Imagine a new person joins your team and HR hands you a",
        "single page about them. You don't read it word-by-word from",
        "the top corner. You skim for four things, in order: what",
        "reference tools they're allowed to use, what their job title",
        "is, what they keep at their own desk, and what tasks they",
        "know how to do. Read those four and you know who you're",
        "working with.",
        "",
        "A C# class is that page, and it's laid out in exactly that",
        "order:",
        "",
        "- **The `using` lines** = the reference tools on their desk,",
        "borrowed from elsewhere.",
        "- **The class line** = their job title — what this thing *is*.",
        "- **The fields** = what they keep in their own drawer — what",
        "this thing *remembers*.",
        "- **The methods** = the tasks they know how to perform — what",
        "this thing can *do*.",
        "",
        "Read a script in that order and you're never lost, because",
        "you always know which of the four you're standing in.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The reading ritual, five moves",
      body: [
        "1. **Usings** — what does it borrow?",
        "2. **Class line** — what is it?",
        "3. **Fields** — what does it remember?",
        "4. **Methods** — what can it do?",
        "5. **Who calls what** — which task starts which, and who",
        "sets the whole thing in motion?",
        "",
        "The first four you read straight down the file. The fifth is",
        "the one that turns a list of parts into a story.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's the whole script your AI handed you. It's the",
        "`CampInventory` — the ledger of everything the foxes have",
        "gathered. Don't try to understand it yet. Just notice the",
        "shape: one borrow at the top, one class, a couple of fields,",
        "then three methods. That shape is the ritual made visible.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "CampInventory, read in ritual order",
      intro: [
        "Nine passes over the same file. The first four walk the",
        "ritual straight down; the last few trace who calls whom.",
        "The full listing stays on screen the whole time — each step",
        "just moves the spotlight.",
      ].join("\n"),
      code: [
        "using System.Collections.Generic;",
        "",
        "public class CampInventory",
        "{",
        "    private Dictionary<string, int> stock =",
        "        new Dictionary<string, int>();",
        "",
        "    public int TotalGathered { get; private set; }",
        "",
        "    public void AddResource(string kind, int amount)",
        "    {",
        "        if (amount <= 0)",
        "        {",
        "            return;",
        "        }",
        "        if (stock.ContainsKey(kind))",
        "        {",
        "            stock[kind] = stock[kind] + amount;",
        "        }",
        "        else",
        "        {",
        "            stock[kind] = amount;",
        "        }",
        "        TotalGathered = TotalGathered + amount;",
        "    }",
        "",
        "    public int CountOf(string kind)",
        "    {",
        "        if (stock.ContainsKey(kind))",
        "        {",
        "            return stock[kind];",
        "        }",
        "        return 0;",
        "    }",
        "",
        "    public bool CanAfford(string kind, int cost)",
        "    {",
        "        return CountOf(kind) >= cost;",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [1, 3],
          title: "Move 0: see the skeleton before the flesh",
          text: [
            "Before reading a single line closely, take in the shape.",
            "One `using` up top, one blank line, then `public class",
            "CampInventory`. That's the same skeleton every C# file",
            "has: borrows first, then the thing itself. Knowing the",
            "shape means you're never surprised by what comes next.",
          ].join("\n"),
        },
        {
          lines: [1, 1],
          title: "Move 1: what does it borrow?",
          text: [
            "A `using` line names a toolbox this file is allowed to",
            "reach into. `System.Collections.Generic` is the toolbox",
            "that contains `Dictionary` and `List`. So before you read",
            "another word, this line tells you: *this script keeps a",
            "collection of something.* It's a reference tool on the",
            "desk, not an action — nothing runs here.",
          ].join("\n"),
        },
        {
          lines: [3, 3],
          title: "Move 2: what is it?",
          text: [
            "`public class CampInventory` is the job title. `class`",
            "means this is a blueprint (from lesson 1-4), and the name",
            "tells you its job: it's the camp's inventory. `public`",
            "means other scripts are allowed to use it. One line, and",
            "you already know what role this thing plays in the game.",
          ].join("\n"),
        },
        {
          lines: [5, 8],
          title: "Move 3: what does it remember?",
          text: [
            "The fields are what this class keeps in its own drawer.",
            "`stock` is a `Dictionary<string, int>` — a lookup from a",
            "resource name to a count, so `\"wood\"` might map to `12`.",
            "`TotalGathered` is an int property that anyone can read",
            "but only this class can set (the `private set` from 1-6).",
            "Two things remembered: the per-resource pile, and a",
            "running grand total.",
          ].join("\n"),
        },
        {
          lines: [10, 15],
          title: "Move 4a: the first thing it can do",
          text: [
            "`AddResource` returns `void` — it does something and hands",
            "nothing back. It takes a `kind` and an `amount`. The first",
            "thing inside is a guard: if `amount` is zero or negative,",
            "`return` bails immediately (1-3), so junk input can't",
            "corrupt the stock. Reading a method, always check the top",
            "for a guard like this — it tells you what the method",
            "refuses to do.",
          ].join("\n"),
        },
        {
          lines: [16, 24],
          title: "Move 4a continued: add to the pile",
          text: [
            "`stock.ContainsKey(kind)` asks the dictionary \"do you",
            "already have an entry for this resource?\" If yes, line 18",
            "adds the amount onto the existing count. If no, line 22",
            "starts a fresh entry at `amount`. Either way, line 24 bumps",
            "`TotalGathered`. So this method's whole job is: file the",
            "resources under their name, and keep the grand total in",
            "step.",
          ].join("\n"),
        },
        {
          lines: [27, 34],
          title: "Move 4b: answer how much we have",
          text: [
            "`CountOf` returns an `int` — it hands back an answer. If",
            "the resource is in `stock`, it returns that count; if it",
            "was never gathered, `ContainsKey` is false and it returns",
            "`0` instead of blowing up. That last line is the careful",
            "part: asking for a resource the camp never collected gives",
            "a clean zero, not a crash.",
          ].join("\n"),
        },
        {
          lines: [36, 39],
          title: "Move 5: which task calls which?",
          text: [
            "`CanAfford` returns a `bool` — yes or no. Read line 38",
            "closely: it calls `CountOf(kind)` and compares the result",
            "to `cost`. So `CanAfford` doesn't count anything itself —",
            "it *asks* `CountOf` and reacts. This is the first real",
            "answer to \"who calls what\": inside this file, `CanAfford`",
            "leans on `CountOf`.",
          ].join("\n"),
        },
        {
          lines: [10, 10],
          title: "Move 5 finished: so who calls CampInventory?",
          text: [
            "Now the question that matters most. `CanAfford` calls",
            "`CountOf` — but who calls `AddResource`, `CountOf`, or",
            "`CanAfford`? Scan the whole file: **nothing here does.**",
            "These are the entry points — the doors other code opens",
            "from outside. This class is a job description: it lists",
            "duties but performs none of them on its own. Something",
            "else has to hand it the work.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The summary you can now say out loud",
        "",
        "Put the five moves together and the wall of code becomes one",
        "plain sentence: **`CampInventory` remembers a pile of gathered",
        "resources and a running total; it can add resources, report",
        "how many of a kind it holds, and say whether the camp can",
        "afford a cost — and it sits idle until other code calls one",
        "of those three methods.**",
        "",
        "That sentence is the deliverable. If you can produce it for",
        "any script your AI writes, you can tell whether the AI built",
        "what you asked — before you ever press Play.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Entry point",
      body: [
        "An **entry point** is a method that gets called from outside",
        "the file it lives in — the door other code comes through.",
        "`AddResource`, `CountOf`, and `CanAfford` are the entry",
        "points of `CampInventory`. Finding them answers the question",
        "\"how does this script ever start doing anything?\" — because",
        "on its own, it never does.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "CampInventory camp = new CampInventory();",
        "camp.AddResource(\"wood\", 5);",
        "camp.AddResource(\"wood\", 3);",
        "camp.AddResource(\"berries\", 10);",
        "int woodCount = camp.CountOf(\"wood\");",
        "System.Console.WriteLine(woodCount);",
      ].join("\n"),
      prompt: [
        "This code uses the `CampInventory` from the walkthrough. What",
        "does line 6 print?",
      ].join("\n"),
      choices: [
        {
          text: "`8`",
          correct: true,
          feedback: [
            "Right. Two `AddResource` calls for `\"wood\"` — first `5`,",
            "then `3` — land in the same dictionary entry, so `stock`",
            "holds `8` for wood. `CountOf(\"wood\")` returns that `8`.",
            "The berries call touched a different entry entirely.",
          ].join("\n"),
        },
        {
          text: "`18`",
          correct: false,
          feedback: [
            "This adds up every resource — 5 + 3 + 10. But `CountOf`",
            "looks up one `kind` in the dictionary; it doesn't total",
            "everything. The 10 berries live under `\"berries\"`, a",
            "separate entry `CountOf(\"wood\")` never touches. (The",
            "grand total *is* 18 — but that's `TotalGathered`, not",
            "this.)",
          ].join("\n"),
        },
        {
          text: "`3`",
          correct: false,
          feedback: [
            "This is the *last* wood amount added, as if each",
            "`AddResource` replaced the previous count. But line 18 of",
            "the class reads `stock[kind] + amount` — it adds onto what",
            "was there, so `5` then `3` becomes `8`, not `3`.",
          ].join("\n"),
        },
        {
          text: "`5`",
          correct: false,
          feedback: [
            "This is the *first* wood amount, as if the second",
            "`AddResource(\"wood\", 3)` did nothing. But that second",
            "call runs the same code and adds `3` onto the existing",
            "`5`, giving `8`.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace it with the ritual. `stock` starts empty. First",
        "`AddResource(\"wood\", 5)`: no wood entry yet, so it's created",
        "at `5`. Second `AddResource(\"wood\", 3)`: the entry exists, so",
        "`5 + 3` makes `8`. `AddResource(\"berries\", 10)` creates a",
        "separate entry — irrelevant to wood. `CountOf(\"wood\")` finds",
        "the wood entry and returns `8`. The lesson under the numbers:",
        "a dictionary keeps each key's value apart, and this class",
        "*accumulates* rather than *replaces*.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the onboarding page stops being a person",
        "",
        "Here's the seam in the analogy, and it's the most important",
        "sentence in the lesson. A new teammate reads their own duty",
        "sheet and then *starts working* — they have judgment, they",
        "act on their own. A class never does. `CampInventory` will",
        "sit in your project forever, remembering nothing and doing",
        "nothing, until some *other* code writes `camp.AddResource(...)`",
        "and pulls the trigger.",
        "",
        "So the last question of the ritual — *who calls this?* — is",
        "really the question *who is this class's boss?* In a plain C#",
        "program, the answer is other code you can go read: some",
        "startup method, another class. Hold onto that, because in",
        "Unity the answer changes in a way that explains half the",
        "confusion in this whole course.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The cliffhanger: in Unity, the engine is the boss",
      body: [
        "Everything you just read is plain C#: other code calls the",
        "methods, and you can go find that code. Starting in module 2,",
        "your scripts get attached to things in the game, and then",
        "**Unity itself** becomes the caller — it reaches in and runs",
        "special methods on its own schedule, with no visible call",
        "line anywhere in your files. The ritual still works. But the",
        "answer to \"who calls this?\" stops being *other code you",
        "wrote* and becomes *the engine, on its own clock.* That shift",
        "is what module 2 is about.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "You open a `.cs` file and the first line is `using",
            "System.Collections.Generic;`. Before reading anything",
            "else, what has that line already told you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The file is allowed to use collection types like "
                + "`List` and `Dictionary`",
              correct: true,
              feedback: [
                "Yes. A `using` names a toolbox the file can reach into.",
                "This particular one holds the collection types, so the",
                "script almost certainly keeps a list or dictionary of",
                "something — a useful guess before you've read a method.",
              ].join("\n"),
            },
            {
              text: "The file runs some setup code from that library "
                + "when it loads",
              correct: false,
              feedback: [
                "A `using` doesn't run anything — it's not an action, so",
                "no setup fires. It only says which toolbox the names in",
                "this file are allowed to come from. Reading it costs the",
                "program nothing.",
              ].join("\n"),
            },
            {
              text: "Nothing useful — usings are boilerplate you can skip",
              correct: false,
              feedback: [
                "They're easy to skip, but they're a free clue. The",
                "toolboxes a file borrows hint at what it does before you",
                "read a line of logic — a collections import suggests it",
                "stores a bunch of things.",
              ].join("\n"),
            },
            {
              text: "The file defines a class named "
                + "`System.Collections.Generic`",
              correct: false,
              feedback: [
                "That's the name of the toolbox being borrowed, not a",
                "class this file defines. The class this file defines",
                "shows up on the `public class ...` line further down.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Move 1 of the ritual. A `using` line borrows a toolbox by",
            "name and runs no code. It's the cheapest clue in the file:",
            "the collections toolbox strongly implies the script keeps a",
            "collection of something.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the `CampInventory` class, which part is what the class",
            "*remembers* between calls (as opposed to something it",
            "*does*)?",
          ].join("\n"),
          code: [
            "private Dictionary<string, int> stock =",
            "    new Dictionary<string, int>();",
            "public int TotalGathered { get; private set; }",
            "public void AddResource(string kind, int amount)",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "`stock` and `TotalGathered`",
              correct: true,
              feedback: [
                "Correct. Those two are fields — the class's drawer. They",
                "hold values that persist between calls: the per-resource",
                "counts and the running total. `AddResource` is a method,",
                "a thing it *does*, not a thing it remembers.",
              ].join("\n"),
            },
            {
              text: "`AddResource`",
              correct: false,
              feedback: [
                "`AddResource` is a method — an action the class can",
                "perform. Methods are the verbs; they don't store values",
                "between calls. What's remembered lives in the fields",
                "above it: `stock` and `TotalGathered`.",
              ].join("\n"),
            },
            {
              text: "`string` and `int`",
              correct: false,
              feedback: [
                "Those are types — labels saying what *kind* of value is",
                "involved. They describe the fields and parameters but",
                "aren't themselves what's remembered. The remembered",
                "things are the named fields `stock` and `TotalGathered`.",
              ].join("\n"),
            },
            {
              text: "`kind` and `amount`",
              correct: false,
              feedback: [
                "Those are `AddResource`'s parameters — the blanks filled",
                "in for one call, then gone when the method finishes.",
                "They're temporary inputs, not the class's long-term",
                "memory. The memory is in the fields.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Move 3 versus move 4. Fields (`stock`, `TotalGathered`)",
            "are what the object *remembers* — they persist. Methods",
            "(`AddResource`) are what it *does*, and a method's",
            "parameters vanish when the call ends. Telling these apart",
            "on sight is most of reading a class.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading the class, where does `CanAfford` get its count",
            "from?",
          ].join("\n"),
          code: [
            "public bool CanAfford(string kind, int cost)",
            "{",
            "    return CountOf(kind) >= cost;",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "It calls `CountOf(kind)` and compares the result "
                + "to `cost`",
              correct: true,
              feedback: [
                "Exactly. `CanAfford` doesn't read the dictionary",
                "itself — it calls the other method, `CountOf`, and",
                "compares what comes back to `cost`. That's a method",
                "calling a method: the \"who calls what\" thread inside",
                "one file.",
              ].join("\n"),
            },
            {
              text: "It reads the `stock` dictionary directly",
              correct: false,
              feedback: [
                "It doesn't touch `stock` at all. Look at line 3: it",
                "calls `CountOf(kind)`. `CountOf` is the method that",
                "reads `stock`; `CanAfford` just leans on it and compares",
                "the answer.",
              ].join("\n"),
            },
            {
              text: "It uses `cost` as the current amount in stock",
              correct: false,
              feedback: [
                "`cost` is the *price* being checked, an input to this",
                "method — not what's in stock. The amount in stock comes",
                "from `CountOf(kind)`, and `CanAfford` asks whether that",
                "amount is at least `cost`.",
              ].join("\n"),
            },
            {
              text: "It can't get a count — `CanAfford` returns a bool, "
                + "not a number",
              correct: false,
              feedback: [
                "`CanAfford` does return a bool, but it still uses a",
                "number along the way: `CountOf(kind)` hands back an int,",
                "and the `>=` comparison turns that number into the",
                "true/false this method returns.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is move 5 at the file scale. `CanAfford` calls",
            "`CountOf`, which reads `stock`. Tracing that chain — this",
            "method leans on that one, which touches that field — is",
            "how you follow what a script actually does.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI adds a new rule: a night wave should cost the camp",
            "`emberShards`, and gathering should be blocked if the camp",
            "is out of them. Reading only `CampInventory`, which method",
            "would you look at first to check *whether the camp can",
            "afford* a cost?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`CanAfford` — its whole job is answering "
                + "\"do we have enough?\"",
              correct: true,
              feedback: [
                "Right. You navigate a script by matching intent to",
                "method names and signatures. \"Can the camp afford it?\"",
                "maps straight onto `CanAfford`, which returns a bool",
                "answering exactly that. Reading its one line tells you",
                "the rule.",
              ].join("\n"),
            },
            {
              text: "`AddResource` — affording is about how much was added",
              correct: false,
              feedback: [
                "`AddResource` files resources *into* stock; it doesn't",
                "answer whether there's enough to spend. The",
                "\"do we have enough?\" question is `CanAfford`'s job —",
                "match the question to the method that returns that",
                "answer.",
              ].join("\n"),
            },
            {
              text: "`TotalGathered` — the grand total decides affordability",
              correct: false,
              feedback: [
                "`TotalGathered` is a field, not a method, and it's the",
                "all-time total across every resource — not how many",
                "emberShards are on hand right now. Affordability of one",
                "resource runs through `CanAfford` and `CountOf`.",
              ].join("\n"),
            },
            {
              text: "None of them — affordability logic isn't in this class",
              correct: false,
              feedback: [
                "It is: `CanAfford` exists precisely to answer it. The",
                "point of reading a class first is to notice a method",
                "already does the job before assuming you need a new one.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Where would I change X?\" is answered by matching the",
            "change to a method's job. Names and return types are the",
            "map: `CanAfford` returns the yes/no you care about, so",
            "that's where the affordability rule lives — and noticing it",
            "already exists stops you from asking the AI to build a",
            "duplicate.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI wrote `CampInventory`, it compiles with no errors,",
            "but in play mode the on-screen resource count never moves.",
            "Based on this lesson, what's the first thing to suspect?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Nothing ever calls `AddResource` — the class is "
                + "correct but never told to act",
              correct: true,
              feedback: [
                "Exactly the lesson's punchline. A class does nothing",
                "until something calls its methods. A perfect",
                "`CampInventory` with no caller for `AddResource` sits",
                "idle — the count can't move because the code that would",
                "move it is never invoked. Find the entry point (or its",
                "absence) first.",
              ].join("\n"),
            },
            {
              text: "The math in `AddResource` is wrong, so it computes "
                + "the same number",
              correct: false,
              feedback: [
                "Possible in general, but the walkthrough showed the",
                "math accumulates correctly. And a count stuck at its",
                "*starting* value points less at bad arithmetic than at",
                "arithmetic that never runs — i.e. a method never called.",
              ].join("\n"),
            },
            {
              text: "There's a `using` missing, so the dictionary is null",
              correct: false,
              feedback: [
                "A missing `using` for a type used in the file stops it",
                "*compiling* — but the premise says it compiled cleanly.",
                "So that's ruled out. A clean compile with dead behavior",
                "points at code that never runs, not code that won't",
                "build.",
              ].join("\n"),
            },
            {
              text: "`CountOf` returns 0, which resets the stored count "
                + "to zero",
              correct: false,
              feedback: [
                "`CountOf` only *reads* — it returns a number and changes",
                "nothing in `stock`. Reading a value can't reset it. A",
                "count frozen at its start value is the fingerprint of",
                "`AddResource` never being called.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Compiles but does nothing\" is the signature of a class",
            "whose methods are never called. This lesson's last move —",
            "find the entry points — is exactly the check: is anything",
            "actually calling `AddResource`? A correct class with no",
            "caller is inert, and that's one of the most common gaps in",
            "AI-written code.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Read one of your own scripts, top to bottom",
      estMinutes: 15,
      scenario: [
        "Time to run the ritual on real code — yours. Grab any `.cs`",
        "file from a project (or have your AI generate a ~40-line",
        "gameplay class if you don't have one yet), and read it before",
        "you let the AI read it to you. You lead; the AI confirms.",
      ].join("\n"),
      steps: [
        "Open a C# script of your own that you don't fully understand"
          + " — 30 to 60 lines is the sweet spot. If you have none,"
          + " prompt your AI: \"Write a plain C# class (no"
          + " MonoBehaviour) that tracks a small piece of game state,"
          + " about 40 lines.\"",
        "Before asking the AI anything, run the five moves yourself"
          + " and jot one line each: what it borrows, what it is, what"
          + " it remembers, what it can do, and which method calls"
          + " which.",
        "Now hand the AI the file with this prompt, and read its"
          + " answer against your notes:\n\n```\nExplain this C# script"
          + " section by section, in this order: the using lines, the"
          + " class declaration, the fields, then each method. For"
          + " each method tell me what it returns and which other"
          + " methods or fields it uses. Finally, list which methods"
          + " are entry points — called from outside this file.\n```",
        "Write your own one-sentence summary of the whole script in"
          + " the shape from this lesson: \"This class remembers ___,"
          + " it can ___, and it runs when ___ calls it.\"",
        "Ask the AI to grade your summary: \"Here's my one-sentence"
          + " summary of that script: <paste>. Is it accurate? What"
          + " did I get wrong or leave out?\" Fix your sentence with"
          + " what comes back.",
      ],
      checklist: [
        {
          id: "five-moves",
          text: "I ran all five moves myself before the AI explained "
            + "anything",
        },
        {
          id: "matched",
          text: "The AI's section-by-section explanation matched what "
            + "I found — or I understood every place it didn't",
        },
        {
          id: "entry-points",
          text: "I can name which methods are the script's entry "
            + "points (called from outside)",
        },
        {
          id: "summary",
          text: "I wrote a one-sentence summary and the AI confirmed "
            + "it was accurate",
        },
      ],
      reflection: [
        "Where did the AI's explanation and your own reading diverge —",
        "and when they did, was the AI right, or had it missed",
        "something you could see in the code? That gap, in both",
        "directions, is exactly the reading muscle this module built.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Read any script your AI hands you in ritual order —",
        "**usings, class, fields, methods, who-calls-what** — instead",
        "of front to back. You'll know what each part *is* before you",
        "sweat the details.",
        "- Make the AI summarize on your terms: \"explain this file",
        "section by section — usings, class, fields, then each",
        "method, and list the entry points.\" A tour in ritual order",
        "is far easier to check than a vague paragraph.",
        "- When code compiles but the feature does nothing, suspect a",
        "**missing caller** before you suspect broken logic. Ask:",
        "\"what actually calls this method, and where?\"",
        "- Always end by writing the **one-sentence summary** in your",
        "own words. If you can't, you haven't read it yet — and that's",
        "the signal to keep interrogating before you trust it.",
      ].join("\n"),
    },
  ],
};
