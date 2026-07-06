// Lesson 1-3 — Methods: Functions With Contracts
// Module 1: Reading C#
// Assumes 0-1..0-3 and 1-1..1-2 only: the two-halves split (0-2),
// how drills work here (0-3), the project tree and "a script only
// runs once something uses it" preview (1-1), typed declarations
// int/float/string/bool, the f suffix, = vs ==, and compile errors
// as the first quality gate incl. reading CS0029 (1-2).
// NO classes, fields, `new`, instances, or `this` yet (1-4) — so
// the method here lives in a class shell introduced ONLY as "every
// method needs a home; more on that next lesson," and it's called
// through `static`, glossed in one clause, never as a taught
// concept. NO collections/loops (1-5), NO null (1-6).
//
// API-fidelity note: only Debug.Log and plain C# syntax appear —
// no package APIs, nothing to hedge on version grounds.

export default {
  id: "1-3",
  title: "Methods: Functions With Contracts",
  minutes: 20,
  objectives: [
    "Read a method's signature as a contract: what it takes in, "
      + "what it hands back",
    "Tell a method's definition apart from a call to it",
    "Trace one call from its arguments to the value it returns",
    "Spot a method that computes an answer but never returns it",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI for \"something that figures out how much",
        "wood a fox gathers,\" and it hands back a chunk of C# headed",
        "by a line like `public static int CalculateGatherAmount",
        "(int baseAmount, int bonus)`. Five words before the real",
        "work even starts, and every one of them is a promise about",
        "what this thing does — if you know how to read them.",
        "",
        "This is a **method**: a named, reusable chunk of C# that",
        "takes some inputs, does something, and — sometimes — hands",
        "back an answer. In lesson 1-1 you saw a script sitting in a",
        "drawer, inert, \"like a recipe card that doesn't cook",
        "anything until someone pulls it out.\" A method is that",
        "recipe card, written in actual C#. This lesson teaches you",
        "to read the card before you ever watch it cook.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why the first line is worth reading slowly",
      body: [
        "A method's first line — its **signature** — tells you its",
        "whole deal before you read a single word of what's inside:",
        "what it's called, what it needs from you, and what kind of",
        "answer it gives back, if any. Learn to read a signature and",
        "you can size up code your AI just wrote in seconds, instead",
        "of reading every line of logic to guess what it's for.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The recipe card, written in C#",
        "",
        "Here's the split that matters more than anything else in",
        "this lesson, and it trips up almost everyone reading code",
        "for the first time: **writing a method and running it are",
        "two completely different moments.**",
        "",
        "- **Defining** a method means writing the recipe card: its",
        "name, what it needs, and the steps. Nothing runs yet — the",
        "card just exists, waiting in the file.",
        "- **Calling** a method means cooking it: writing the method's",
        "name followed by parentheses, somewhere else in the code.",
        "*That's* the moment the steps actually run, using whatever",
        "you put inside those parentheses this time.",
        "",
        "You can stare at a method definition for an hour and nothing",
        "in your game will change. Only a call makes anything happen.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Definition vs. call",
      body: [
        "**Definition:** the block that describes what a method does",
        "— its return type, name, and parameters, followed by the",
        "steps in braces. Written once. Runs never, on its own.",
        "",
        "**Call:** the method's name followed by parentheses,",
        "somewhere else in the code — `CalculateGatherAmount(3, 2)`.",
        "Each call runs the steps once, with whatever values sit",
        "inside those parentheses that time.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's a full method plus the call that actually runs it.",
        "Don't worry yet about the outer `public class PlayerGatherer",
        "{ }` wrapping everything — every method in C# needs a class",
        "to live inside, and you'll get the full story on classes",
        "next lesson. For now, treat it as the drawer the recipe card",
        "sits in, and focus on the card itself.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "One call, from arguments to answer",
      intro: [
        "Read the shape first: a method definition on top, one",
        "blank line, then the call that finally runs it. The",
        "listing stays on screen the whole way through.",
      ].join("\n"),
      code: [
        "public class PlayerGatherer",
        "{",
        "    public static int CalculateGatherAmount(",
        "        int baseAmount, int bonus)",
        "    {",
        "        int total = baseAmount + bonus;",
        "        return total;",
        "    }",
        "}",
        "",
        "int wood =",
        "    PlayerGatherer.CalculateGatherAmount(3, 2);",
        "Debug.Log(wood);",
      ].join("\n"),
      steps: [
        {
          lines: [1, 9],
          title: "One method, sitting in its class-shaped drawer",
          text: [
            "Before reading closely, notice the shape: a `public",
            "class PlayerGatherer` wrapper, and inside it exactly one",
            "method. The word `static` on line 3 is a preview of a",
            "later lesson too — for now it just means you can call",
            "this method using the class's name directly, which is",
            "exactly what happens on line 12. Nothing on lines 1–9",
            "runs by itself; it's the card, not the cooking.",
          ].join("\n"),
        },
        {
          lines: [3, 4],
          title: "The signature is the whole contract",
          text: [
            "Read this like a sentence: **gives back an `int`, is",
            "named `CalculateGatherAmount`, and takes two typed",
            "inputs** — an `int` called `baseAmount`, an `int` called",
            "`bonus`. That's the entire deal, stated before a single",
            "step runs. From 1-2 you already know `int` means a whole",
            "number — so before reading further, you know this method",
            "hands back a whole number, not text or a fraction.",
          ].join("\n"),
        },
        {
          lines: [3, 4],
          title: "The blanks have a name: parameters",
          text: [
            "`baseAmount` and `bonus` are **parameters** — named",
            "blanks on the recipe card. They hold no real numbers yet.",
            "They only mean something once a call fills them in, which",
            "is why reading a definition alone never tells you the",
            "actual result — only the shape of what's needed.",
          ].join("\n"),
        },
        {
          lines: [6, 6],
          title: "Inside, the blanks are just regular variables",
          text: [
            "Once a call is underway, `baseAmount` and `bonus` behave",
            "exactly like the typed variables from 1-2 — you can use",
            "them in math right away. `int total = baseAmount + bonus;`",
            "declares a new local variable, `total`, and stores the",
            "sum in it. Nothing has left this method yet.",
          ].join("\n"),
        },
        {
          lines: [7, 7],
          title: "return keeps the contract's promise",
          text: [
            "The signature promised an `int` back, and `return total;`",
            "is where that promise gets kept — it hands `total` to",
            "whoever called this method, and the method stops right",
            "there. Think of `return` as the dish leaving the kitchen:",
            "until this line runs, the answer never gets past the",
            "method's own walls.",
          ].join("\n"),
        },
        {
          lines: [11, 12],
          title: "The call: arguments fill the blanks, in order",
          text: [
            "`PlayerGatherer.CalculateGatherAmount(3, 2)` is the",
            "call — the name with parentheses, finally cooking the",
            "recipe. The values inside the parentheses are called",
            "**arguments**, and they fill the parameters strictly by",
            "position: `3` becomes `baseAmount`, `2` becomes `bonus`,",
            "left to right. Swap the order and the same numbers land",
            "in the opposite blanks — the method can't tell you meant",
            "it the other way.",
          ].join("\n"),
        },
        {
          lines: [11, 13],
          title: "The returned value replaces the call",
          text: [
            "Once `CalculateGatherAmount(3, 2)` finishes, the whole",
            "expression is *replaced* by whatever it returned: `3 + 2`",
            "is `5`, so `wood` becomes `5`. Line 13's `Debug.Log(wood)`",
            "then prints that `5` to the console. Trace it as one",
            "sentence: called with `3` and `2`, the method handed back",
            "`5`, and that's the number that gets logged.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## void: the method that does something, hands back nothing",
        "",
        "Not every method returns an answer. Plenty of them just *do*",
        "something — move a fox, play a sound, log a message — and",
        "have nothing to hand back when they finish. C# makes you say",
        "so, right in the signature, with the keyword `void`:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      code: [
        "public static void LogGatherResult(int amount)",
        "{",
        "    Debug.Log(\"Gathered \" + amount);",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "**`void`** where a return type would go — this "
            + "method hands nothing back.",
        },
        {
          line: 3,
          text: "It still *does* something — logging — just never "
            + "returns a value for it.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Read `void` exactly like a return type, because that's what",
        "it is — it just means \"nothing.\" A method starting with",
        "`void` can never appear on the right side of `int wood =`,",
        "because there's no value there to store. Reading the word in",
        "front of a method's name — `int`, `void`, or something else",
        "— tells you in one glance whether you should expect an",
        "answer back at all.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Order is everything, names are not",
      body: [
        "Arguments match parameters by **position**, never by the",
        "parameter's name. If a method is `Repair(int wood, int",
        "shards)` and your AI calls `Repair(shardCount, woodCount)`",
        "with the variables swapped, C# happily fills `wood` with the",
        "shard count and `shards` with the wood count — no error,",
        "just a repair that costs the wrong resource. When a call",
        "\"compiles fine but the numbers are off,\" check the argument",
        "order against the parameter order before you suspect the",
        "math inside.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Inside PlayerGatherer:",
        "public static int CalculateGatherAmount(",
        "    int baseAmount, int bonus)",
        "{",
        "    int total = baseAmount + bonus;",
        "    return total;",
        "}",
        "",
        "// Elsewhere, this code runs:",
        "int wood =",
        "    PlayerGatherer.CalculateGatherAmount(4, 1);",
        "int berries =",
        "    PlayerGatherer.CalculateGatherAmount(2, 2);",
        "Debug.Log(wood + berries);",
      ].join("\n"),
      prompt: [
        "This uses the same `CalculateGatherAmount` from the",
        "walkthrough. What does the last line print?",
      ].join("\n"),
      choices: [
        {
          text: "`9`",
          correct: true,
          feedback: [
            "Right. The first call returns `4 + 1`, which is `5`, "
              + "stored in `wood`. The second returns `2 + 2`, which "
              + "is `4`, stored in `berries`. `wood + berries` is "
              + "`5 + 4`, which is `9` — a completely separate "
              + "addition happening outside the method entirely.",
          ].join("\n"),
        },
        {
          text: "`5`",
          correct: false,
          feedback: [
            "That's only the first call's result — as if `berries`",
            "never got added on. The last line adds *both* stored",
            "values, `wood` and `berries`, together: `5 + 4`, not `5`",
            "alone.",
          ].join("\n"),
        },
        {
          text: "`4122`",
          correct: false,
          feedback: [
            "This reads the call's arguments as text glued together",
            "— `4`, `1`, `2`, `2` — rather than as numbers being added.",
            "Every value here is an `int` (from 1-2, no quotes means",
            "no text), so `+` does real addition at every step, not",
            "concatenation.",
          ].join("\n"),
        },
        {
          text: "An error, because the method is called twice",
          correct: false,
          feedback: [
            "Calling the same method more than once is completely",
            "normal — that's the entire point of writing it as a",
            "method instead of copy-pasting the math twice. Each call",
            "runs independently and returns its own answer.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace both calls before the final line. First call:",
        "`baseAmount` is `4`, `bonus` is `1`, `total` is `5`,",
        "returned and stored in `wood`. Second call: `baseAmount` is",
        "`2`, `bonus` is `2`, `total` is `4`, returned and stored in",
        "`berries`. Those two calls never talk to each other — each",
        "runs the method fresh. Only the very last line, outside the",
        "method, adds the two stored results: `5 + 4` is `9`.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "public and private, the one-sentence version",
      body: [
        "You'll see `public` in front of almost every method in this",
        "course so far. For now, one sentence is enough: **`public`",
        "means other scripts are allowed to call this method;",
        "`private` means only code inside the same class can.**",
        "That's the whole idea for today — the full story about what",
        "\"the same class\" even means is next lesson's territory.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the recipe-card analogy breaks",
        "",
        "A paper recipe card is completely passive — it never cooks",
        "itself, no matter how long it sits in the drawer. A method",
        "is passive too, right up until something calls it — but then",
        "it can run over and over, with fresh arguments every time,",
        "computing a different answer on each pass. `Calculate",
        "GatherAmount(3, 2)` and `CalculateGatherAmount(9, 4)` cook",
        "the exact same card, back to back, and hand back two",
        "different dishes. The card never changes; only what you feed",
        "it does.",
        "",
        "That's genuinely powerful — one written method, reused",
        "everywhere the same math is needed. It also means a bug in",
        "the method itself shows up on *every* call, all at once,",
        "which is exactly why C# refuses to let a method promise an",
        "answer and then quietly forget to deliver one.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "public class PlayerGatherer",
        "{",
        "    public static int CalculateGatherAmount(",
        "        int baseAmount, int bonus)",
        "    {",
        "        int total = baseAmount + bonus;",
        "        Debug.Log(total);",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "Your AI wrote this version, and the project won't compile.",
        "Click the line that breaks the method's own contract.",
      ].join("\n"),
      buggyLines: [7],
      hint: [
        "Look back at the signature on line 3. What did it promise",
        "to hand back? Now check the last line inside the braces —",
        "does anything actually hand that back?",
      ].join("\n"),
      explanation: [
        "Line 3 promises an `int` back: `public static int",
        "CalculateGatherAmount(...)`. But line 7 only logs `total` —",
        "it never returns it. In C#, this isn't a quiet bug you'd",
        "only notice in play mode; it's a **compile error** (Unity",
        "reports it as CS0161: \"not all code paths return a",
        "value\"). The compiler is holding the method to its own",
        "signature and refuses to build a method that breaks the",
        "promise it just made. That's stricter than plenty of other",
        "languages, and here it's working in your favor — this",
        "particular mistake can never sneak into a running build.",
        "The fix is one line: swap `Debug.Log(total);` for",
        "`return total;`. (A cousin of this bug slips past the",
        "compiler: returning the *wrong type*, like a `float` where",
        "an `int` was promised — that's the CS0029 mismatch from",
        "1-2, and it always compiles into a real, if surprising,",
        "conversion.)",
      ].join("\n"),
      fixedCode: [
        "public class PlayerGatherer",
        "{",
        "    public static int CalculateGatherAmount(",
        "        int baseAmount, int bonus)",
        "    {",
        "        int total = baseAmount + bonus;",
        "        return total;",
        "    }",
        "}",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Reading only this signature, what do you already know",
            "about `Repair`, before seeing a single line inside it?",
          ].join("\n"),
          code: [
            "public void Repair(int woodCost, int shardCost)",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "It takes two ints in and hands nothing back",
              correct: true,
              feedback: [
                "Right. `void` means no return value at all, and the",
                "parentheses list two typed parameters, `woodCost`",
                "and `shardCost`, both `int`. That's the full contract",
                "— two whole numbers in, nothing handed back out.",
              ].join("\n"),
            },
            {
              text: "It returns a bool saying whether the repair worked",
              correct: false,
              feedback: [
                "The return type sits right at the front of the",
                "signature, and here it's `void` — not `bool`, not",
                "anything else. `void` means this method hands back",
                "nothing at all, regardless of what its name suggests.",
              ].join("\n"),
            },
            {
              text: "It takes no inputs — the parentheses are just "
                + "for show",
              correct: false,
              feedback: [
                "The parentheses list two real parameters:",
                "`int woodCost` and `int shardCost`. A method with no",
                "inputs would have empty parentheses, like `Repair()`",
                "— that's not what's written here.",
              ].join("\n"),
            },
            {
              text: "It's a call, not a definition",
              correct: false,
              feedback: [
                "This has a return type, a name, and typed parameters",
                "followed by (presumably) braces — that shape is a",
                "definition. A call would look like `Repair(3, 2);`,",
                "used somewhere else, with no return type in sight.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A signature hands you the contract for free: return type",
            "first (`void` here, meaning nothing comes back), then",
            "the name, then typed parameters in parentheses. You know",
            "all of that before reading one line of the body.",
          ].join("\n"),
        },
        {
          prompt: [
            "What's the key difference between defining a method and",
            "calling it?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Defining writes the steps for later; calling is "
                + "what actually runs them",
              correct: true,
              feedback: [
                "Exactly. A definition is the recipe card — it can",
                "sit in a file forever without doing anything. A call",
                "is the method's name plus parentheses, used",
                "somewhere else, and that's the only thing that",
                "actually executes the steps.",
              ].join("\n"),
            },
            {
              text: "Defining runs the steps once; calling runs them "
                + "every frame",
              correct: false,
              feedback: [
                "Defining a method never runs its steps — not once,",
                "not ever, on its own. How often it runs depends",
                "entirely on how many times something calls it, which",
                "could be zero, once, or constantly.",
              ].join("\n"),
            },
            {
              text: "There's no real difference — both do the same "
                + "thing",
              correct: false,
              feedback: [
                "They're opposite moments. One writes down what a",
                "method does and runs nothing; the other is the",
                "specific line, elsewhere, that makes those written",
                "steps actually execute, once, right then.",
              ].join("\n"),
            },
            {
              text: "Calling only works if you write `void` in the "
                + "signature",
              correct: false,
              feedback: [
                "`void` just means the method returns nothing — it",
                "has nothing to do with whether the method can be",
                "called. Every method, `void` or not, gets run the",
                "same way: its name followed by parentheses.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the split the whole lesson turns on. A",
            "definition is written once and executes never by",
            "itself. A call is what actually runs it — and a method",
            "can be called zero times, once, or thousands of times,",
            "with no change to how it was defined.",
          ].join("\n"),
        },
        {
          prompt: [
            "A method is defined as `int Score(int hits, int",
            "misses)`. Somewhere else, your AI calls it as",
            "`Score(misses, hits)` — the two variables swapped.",
            "What happens?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It compiles and runs, but `hits` and `misses` "
                + "land in the opposite parameters",
              correct: true,
              feedback: [
                "Right. Both are `int`s, so C# has no way to know you",
                "meant them the other way around — arguments fill",
                "parameters strictly by position. The call compiles",
                "cleanly and produces a real number; it's just the",
                "wrong number, computed from swapped inputs.",
              ].join("\n"),
            },
            {
              text: "It won't compile, because the names don't match "
                + "the parameters",
              correct: false,
              feedback: [
                "Argument names never have to match parameter names —",
                "C# never even checks. What matters is *position* and",
                "*type*, and both arguments here are `int`s in the",
                "right count, so the compiler sees nothing wrong.",
              ].join("\n"),
            },
            {
              text: "C# automatically matches them correctly by name",
              correct: false,
              feedback: [
                "That's not how it works for a plain call like this —",
                "there's no name-matching happening at all. Position",
                "is the only rule: the first argument fills the first",
                "parameter, no matter what either one is called.",
              ].join("\n"),
            },
            {
              text: "It throws an error the moment the method runs",
              correct: false,
              feedback: [
                "Nothing about a swapped pair of same-typed arguments",
                "triggers a runtime error — the method just runs with",
                "the values it was given, in the order it received",
                "them. The bug is silent: a plausible number, just the",
                "wrong one.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the \"order is everything\" trap from earlier in",
            "the lesson, at full scale. Swapped same-typed arguments",
            "compile and run without complaint, because C# only ever",
            "checks position and type — never intent. A wrong-but-",
            "plausible number, with no error anywhere, is the",
            "fingerprint to watch for.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI hands you a method that compiles cleanly. Its",
            "signature starts with `void`. Which of these calls could",
            "be valid?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`LogGatherResult(5);` on its own line",
              correct: true,
              feedback: [
                "Right. A `void` method is called exactly like any",
                "other — name, parentheses, arguments — it just never",
                "hands back a value to store or use afterward. Calling",
                "it as its own statement is the normal shape.",
              ].join("\n"),
            },
            {
              text: "`int result = LogGatherResult(5);`",
              correct: false,
              feedback: [
                "`void` means there's no value to store — this line",
                "asks C# to save something that was never handed",
                "back. That's a compile error, not a valid call: you",
                "can only store a return value from a method that",
                "actually has one.",
              ].join("\n"),
            },
            {
              text: "`bool ok = LogGatherResult(5);`",
              correct: false,
              feedback: [
                "Same problem regardless of what type you try to",
                "store it as. `void` means nothing comes back at all",
                "— there's no value here to put into a `bool`, an",
                "`int`, or anything else.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A `void` method is still called the normal way — it",
            "just can never sit on the right side of an `=`, because",
            "there's no returned value to assign. Reading `void` in a",
            "signature tells you immediately: call it for what it",
            "does, never for what it hands back.",
          ].join("\n"),
        },
        {
          prompt: [
            "You ask your AI for a method that adds a repair amount",
            "to the camp's health and hands back the new total. It",
            "gives you a method starting with `public static void",
            "Repair(int amount)`. What's wrong, based on the request?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It should return an int, not be void, since you "
                + "asked for the new total back",
              correct: true,
              feedback: [
                "Exactly. You asked for the method to \"hand back the",
                "new total\" — that means it needs a return value, so",
                "the signature should start with `int`, not `void`.",
                "As written, it can repair the camp, but there's",
                "nowhere for the new total to go.",
              ].join("\n"),
            },
            {
              text: "It should be named something other than `Repair`",
              correct: false,
              feedback: [
                "The name matches the job fine — it's a repair method.",
                "The mismatch is about the *return type* against what",
                "was asked for: a method that's supposed to hand back",
                "a value can't be declared `void`.",
              ].join("\n"),
            },
            {
              text: "`amount` should be a `float` instead of an `int`",
              correct: false,
              feedback: [
                "Nothing in the request said anything about fractional",
                "repair amounts — `int` is a reasonable type here. The",
                "actual gap is the return type: `void` throws away the",
                "\"new total\" the request explicitly asked for.",
              ].join("\n"),
            },
            {
              text: "Nothing — `void` methods can still change values",
              correct: false,
              feedback: [
                "True in general, but it doesn't answer the ask. This",
                "method might update the camp's health just fine — the",
                "problem is specifically that the request wanted the",
                "*new total handed back*, and `void` guarantees",
                "nothing is.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Reading a signature against the brief you gave your AI",
            "is a fast way to catch a mismatch before you ever run",
            "the game. \"Hand back the new total\" is a return-value",
            "request; `void` is a promise of no return value at all.",
            "That gap is visible in the first line, with zero need to",
            "trace the body.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Read a method's **signature first**: return type, name,",
        "then parameters. That one line tells you what it needs and",
        "what — if anything — it hands back, before you read a word",
        "of logic.",
        "- When an AI's method \"compiles but the number's wrong,\"",
        "check the **call's argument order** against the",
        "**definition's parameter order** before you suspect the",
        "math. Same types in the wrong slots is a silent, plausible",
        "bug.",
        "- If you asked for a value back and the AI wrote `void`,",
        "say so directly: \"this needs to return the new total —",
        "right now it's void and hands back nothing.\"",
        "- A method that promises a type and doesn't deliver won't",
        "even compile in C# — that's a gift. When you hit a red",
        "\"not all code paths return a value\" error, go straight to",
        "the method's last line and ask whether it actually returns",
        "what the signature promised.",
      ].join("\n"),
    },
  ],
};
