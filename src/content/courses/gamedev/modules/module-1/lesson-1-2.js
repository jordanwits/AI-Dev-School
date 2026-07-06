// Lesson 1-2 — Variables and Types: C# Is Strict
// Module 1: Reading C#
// Assumes only 0-1..0-3 and 1-1 (the project tree, .cs files,
// what Assets/ holds). No methods, no classes, no collections
// yet — this lesson is the first look at a line of C# itself.

export default {
  id: "1-2",
  title: "Variables and Types: C# Is Strict",
  minutes: 22,
  objectives: [
    "Read a typed declaration and name its three parts: type, "
      + "name, value",
    "Explain why int, float, string, and bool aren't "
      + "interchangeable in C#",
    "Tell assignment (=) apart from comparison (==) on sight",
    "Read a CS0029 compiler error as a type-mismatch sentence, "
      + "not a mystery",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI to add a resupply bonus, it hands back a",
        "one-line change, and before you even reach Play mode Unity",
        "throws up a wall of red text you didn't ask for. No",
        "gameplay ran. No fox moved. The game refused to even start.",
        "",
        "That's not the AI failing you. That's C# doing exactly what",
        "it's built to do: refusing to run code where a value doesn't",
        "match the box it's supposed to live in. This lesson is about",
        "reading those boxes — what a **variable** (a named spot that",
        "holds a value) is declared to hold, and why C# checks that",
        "promise before the game ever plays a single frame.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why strictness is a gift, not a punishment",
      body: [
        "Some languages let you stuff any value into any variable",
        "and only complain when something breaks at runtime — maybe",
        "mid-playtest, maybe in front of a friend. C# checks the",
        "types before your game ever runs, while you're still",
        "sitting in the editor. That red squiggle is C# catching a",
        "mistake at the cheapest possible moment: before it costs you",
        "a broken build. The strictness that feels like friction now",
        "is the reason a whole category of bugs never reaches you.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Every declaration has the same three parts",
        "",
        "Here's a line your AI might drop into a Foxfire script:",
        "",
        "`int wood = 3;`",
        "",
        "Read it left to right and it's a sentence: **type**, then",
        "**name**, then **value**. `int` says what kind of thing this",
        "is allowed to hold — a whole number. `wood` is the name you",
        "use to refer to it everywhere else in the file. `= 3` sets",
        "its starting value. The semicolon ends the sentence, the",
        "same way a period does.",
        "",
        "That order — type first, name second — is fixed. C# reads",
        "`int wood` as \"a whole-number box named wood\" before it even",
        "looks at what you're putting in it. Once it knows the box's",
        "type, it will hold you to that promise for the rest of the",
        "file.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Type",
      body: [
        "A **type** is the category of value a variable is allowed",
        "to hold — a whole number, a decimal number, text, a",
        "yes/no. C# decides once, at the declaration, what a",
        "variable's type is, and it never changes for that",
        "variable's lifetime. That single decision is what lets the",
        "compiler catch mismatches before the game runs.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Four types you'll see constantly, and one sneaky letter",
        "",
        "Foxfire's scripts lean on four types over and over:",
        "",
        "- **`int`** — a whole number, no decimal point. Gathered",
        "wood counts as one, two, three.",
        "- **`float`** — a number with a decimal point. Movement",
        "speeds, gather times, anything that needs fractions.",
        "- **`string`** — text, always in double quotes. A camp",
        "name, a resource's display name.",
        "- **`bool`** — exactly one of two values: `true` or",
        "`false`. Is the camp under attack right now or not.",
        "",
        "Now the sneaky part. Write `float gatherSpeed = 2.5;` and",
        "C# refuses to compile it. Not because `2.5` is a strange",
        "number — because on its own, `2.5` is treated as an even",
        "more precise decimal type than `float`, and C# won't quietly",
        "narrow it down for you. You have to say so yourself, with a",
        "trailing `f`: `float gatherSpeed = 2.5f;`. That single",
        "letter is one of the most common characters an AI drops when",
        "it's rushing, and it's enough to stop your whole script from",
        "compiling.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The missing f is a real, frequent AI slip",
      body: [
        "Watch for `float` fields assigned a plain decimal literal",
        "with no `f` on the end — `float speed = 4.0;` instead of",
        "`float speed = 4.0f;`. It reads as harmless to a skim, and",
        "an AI generating a lot of code fast will drop it. It's",
        "always a compile error, never a silent bug — which is the",
        "good news: you'll never ship it by accident.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's that resupply snippet again, but let's actually",
        "trace it. The walkthrough below declares a handful of",
        "Foxfire values with different types, then changes some of",
        "them. Watch which type each variable keeps for its whole",
        "life, and which line is only a reassignment — a new value,",
        "same box, same type.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "Tracking a camp's stats, line by line",
      intro: [
        "This isn't a full script yet — only declarations and",
        "reassignments, top to bottom, the way you'd read them",
        "inside a longer file.",
      ].join("\n"),
      code: [
        "int woodCount = 3;",
        "float gatherSpeed = 1.5f;",
        "string campName = \"Foxfire Valley\";",
        "bool nightMode = false;",
        "",
        "woodCount = 5;",
        "gatherSpeed = gatherSpeed + 0.5f;",
        "nightMode = true;",
        "",
        "var berryCount = 12;",
      ].join("\n"),
      steps: [
        {
          lines: [1, 1],
          title: "A whole number, declared and set in one line",
          text: [
            "`int woodCount = 3;` reads as: make a whole-number box",
            "named `woodCount`, start it at `3`. From this line on,",
            "`woodCount` can only ever hold whole numbers — C# has",
            "already decided that.",
          ].join("\n"),
        },
        {
          lines: [2, 2],
          title: "A decimal number, with its f",
          text: [
            "`gatherSpeed` is a `float`, and `1.5f` carries the",
            "trailing `f` from the callout above. Drop that letter here",
            "and this single line refuses to compile — the whole file",
            "stops, not just this variable.",
          ].join("\n"),
        },
        {
          lines: [3, 4],
          title: "Text and yes/no, same pattern",
          text: [
            "`string campName` holds text in double quotes — the type",
            "name and the quoting are your two visual cues that this",
            "is a `string`, not a bare word. `bool nightMode = false;`",
            "can only ever be `true` or `false` — nothing else fits in",
            "that box.",
          ].join("\n"),
        },
        {
          lines: [6, 6],
          title: "Reassignment: same box, new value, same type",
          text: [
            "`woodCount = 5;` has no `int` in front of it — that's the",
            "tell that this isn't a new declaration, it's a",
            "**reassignment**. The box named `woodCount` already",
            "exists; this line puts a new whole number in it. The",
            "type never changes — it was locked in on line 1.",
          ].join("\n"),
        },
        {
          lines: [7, 7],
          title: "Float arithmetic still needs its f",
          text: [
            "`gatherSpeed + 0.5f` adds two `float` values together —",
            "`1.5f` and `0.5f` — giving `2f`. That `0.5f` needs its own",
            "`f`; the compiler checks every decimal literal on the",
            "line, not just the one in the original declaration.",
          ].join("\n"),
        },
        {
          lines: [10, 10],
          title: "var: the compiler infers the type for you",
          text: [
            "`var berryCount = 12;` skips writing `int` — but `var`",
            "doesn't mean \"anything goes.\" C# looks at `12`, decides",
            "`berryCount` is an `int`, and locks that in exactly as if",
            "you'd typed `int` yourself. `var` is a shortcut for you",
            "to type less; it is not a loophole in the strictness.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "var",
      body: [
        "`var` tells the compiler \"figure out the type from the",
        "value on the right and use that\" — it does NOT mean the",
        "variable can hold anything from then on. `var berryCount =",
        "12;` is exactly as strict as `int berryCount = 12;`; it",
        "saves you typing, nothing more. Once inferred, the type is",
        "locked for the rest of the variable's life like any other",
        "declaration.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## One equals sign asks; two ask a question",
        "",
        "One more distinction pays for itself constantly: `=` sets a",
        "value, `==` asks whether two values are equal. `woodCount =",
        "5;` is a command — \"make this 5.\" `woodCount == 5` is a",
        "question — \"is this currently 5?\" — and by itself it's not",
        "even a complete statement; you'll always see it inside",
        "something like an `if`, deciding which code runs next.",
        "",
        "They look like near-typos of each other, so train your eye:",
        "single `=` next to a variable name, alone on its line, is a",
        "command. Double `==`, almost always inside parentheses after",
        "an `if`, is a question. Mixing them up is a classic slip —",
        "and one that will read strangely enough to catch your eye",
        "once you know to look for it.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "int berries = 6;",
        "var wood = 3;",
        "berries = berries + wood;",
        "Debug.Log(berries);",
      ].join("\n"),
      prompt: "What does line 4 print to the console?",
      choices: [
        {
          text: "`9`",
          correct: true,
          feedback: [
            "Right. `berries` starts at `6`, `wood` is inferred as",
            "`int` and holds `3`, and line 3 reassigns `berries` to",
            "`berries + wood` — `6 + 3`, which is `9`. `Debug.Log`",
            "prints whatever value `berries` holds at that moment, and",
            "by line 4 that's `9`.",
          ].join("\n"),
        },
        {
          text: "`6`",
          correct: false,
          feedback: [
            "That's `berries`' *starting* value, as if line 3 never",
            "ran. But line 3 reassigns `berries` before line 4 ever",
            "reads it — `Debug.Log` sees the updated value, `9`, not",
            "the original `6`.",
          ].join("\n"),
        },
        {
          text: "`3`",
          correct: false,
          feedback: [
            "This treats line 3 as if it replaced `berries` with",
            "`wood`'s value alone. But `berries + wood` adds both",
            "values together and stores the sum back into `berries` —",
            "it doesn't overwrite `berries` with just `wood`.",
          ].join("\n"),
        },
        {
          text: "`9f`",
          correct: false,
          feedback: [
            "This assumes `var` makes `wood` \"flexible\" enough to",
            "turn the result into a float. It doesn't — `var wood = 3;`",
            "infers `wood` as a plain `int`, exactly like writing",
            "`int wood = 3;` would. `int + int` stays an `int`, so the",
            "printed value is the whole number `9`, with no `f`.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace the types first, then the values. `berries` is `int`",
        "from its declaration. `var wood = 3;` infers `int` too — `var`",
        "changes nothing about how strict the variable is, only how",
        "much you had to type. Line 3 is a reassignment: `berries +",
        "wood` computes `6 + 3 = 9`, and that `9` is stored back into",
        "`berries`. Line 4 reads `berries` at that point and prints",
        "`9`.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The compiler is your first quality gate, before Play",
        "",
        "Every one of these type rules gets checked in the same",
        "place: while you're still looking at the script, before",
        "Unity ever plays a frame. That's the compiler running — the",
        "tool that turns your `.cs` files into something the engine",
        "can execute, and it refuses to finish that job if a type",
        "promise is broken anywhere in the file.",
        "",
        "This is why a type mistake shows up as a **red squiggle** in",
        "your code editor and a matching entry in Unity's",
        "**console** (the panel where errors, warnings, and printed",
        "messages all show up), well before you'd ever see broken",
        "gameplay. It's the earliest, cheapest gate your code passes",
        "through — cheaper than a playtest, cheaper than a bug report",
        "from a friend. Learning to read what it's telling you is",
        "worth more than memorizing every type in C#.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Say your AI wrote this `ResourceNode` and dropped the `f`",
        "on one line. Here's what lands in Unity's console the",
        "moment it tries to compile:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "Console after a failed compile",
      code: [
        "[Error] Assets/Scripts/ResourceNode.cs(5,32):",
        "error CS0029: Cannot implicitly convert type",
        "'double' to 'float'",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "The file and exact line/column where the "
            + "problem starts — always worth opening first.",
        },
        {
          line: 2,
          text: "**CS0029** is C#'s general type-mismatch error — "
            + "read it as \"you tried to hand me the wrong kind "
            + "of value.\"",
        },
        {
          line: 3,
          text: "The two types named are the whole story: a "
            + "plain decimal literal defaults to `double`, and "
            + "`float` won't silently accept it.",
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Reading CS0029 as a sentence",
      body: [
        "Stop treating error codes as noise to scroll past. CS0029",
        "always means the same thing: \"cannot implicitly convert",
        "type X to type Y\" — you handed a value of one type to a",
        "spot declared for another, and C# won't guess what you",
        "meant. Read the two type names in the message and you know",
        "exactly which value and which variable to go look at.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "public class ResourceNode",
        "{",
        "    public string kindName = \"wood\";",
        "    public int gatherAmount = 3;",
        "    public float respawnTime = 8.5;",
        "    public bool isDepleted = false;",
        "}",
      ].join("\n"),
      prompt: [
        "Your AI wrote this and Unity's console shows CS0029 on",
        "this file. Click the line with the bug.",
      ].join("\n"),
      buggyLines: [5],
      hint: [
        "Look at the type name on each line, then look at how its",
        "value is written. One of them doesn't match its type's",
        "usual spelling.",
      ].join("\n"),
      explanation: [
        "Line 5 declares `respawnTime` as a `float` but assigns it",
        "`8.5` with no trailing `f`. A bare decimal literal like `8.5`",
        "defaults to `double` in C#, and there's no automatic",
        "narrowing from `double` down to `float` — you have to say",
        "`8.5f` yourself. Every other line matches its type correctly:",
        "a quoted string, a whole number for `int`, and `true`/`false`",
        "for `bool`.",
      ].join("\n"),
      fixedCode: [
        "public class ResourceNode",
        "{",
        "    public string kindName = \"wood\";",
        "    public int gatherAmount = 3;",
        "    public float respawnTime = 8.5f;",
        "    public bool isDepleted = false;",
        "}",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "In the declaration `float speed = 5f;`, what job does",
            "the word `float` do?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It sets the variable's type, fixing what kind "
                + "of value it can ever hold",
              correct: true,
              feedback: [
                "Right. `float` is the type: a decision, made once,",
                "about what category of value `speed` is allowed to",
                "hold. C# will hold every later line in the file to",
                "that decision.",
              ].join("\n"),
            },
            {
              text: "It's the variable's starting value",
              correct: false,
              feedback: [
                "The starting value is `5f`, after the `=`. `float`",
                "comes before the name and sets the type, not the",
                "value — those are two different parts of the same",
                "line.",
              ].join("\n"),
            },
            {
              text: "It's just a naming convention with no effect on "
                + "the compiler",
              correct: false,
              feedback: [
                "It has a very real effect: it's the type declaration",
                "the compiler checks every later assignment against.",
                "Change it to `int` and `5f` itself would stop",
                "compiling.",
              ].join("\n"),
            },
            {
              text: "It tells Unity to run this line every frame",
              correct: false,
              feedback: [
                "Nothing about a variable declaration says anything",
                "about when code runs — that's a lifecycle question,",
                "not a types question. This line runs once, wherever",
                "it sits in the file.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A declaration reads type, then name, then value. `float`",
            "is the type: the category of value this variable may",
            "hold for its whole life, decided once and enforced by the",
            "compiler from then on.",
          ].join("\n"),
        },
        {
          prompt: "Which of these is a legal C# declaration?",
          code: [
            "float a = 2.0;",
            "float b = 2.0f;",
            "int c = 2f;",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Only line 2",
              correct: true,
              feedback: [
                "Correct. `2.0f` explicitly marks the literal as a",
                "`float`, matching the declared type exactly. Line 1's",
                "`2.0` defaults to `double` with no `f`, and line 3",
                "hands an `int` a `float`-style literal — both are",
                "type mismatches.",
              ].join("\n"),
            },
            {
              text: "Only line 1",
              correct: false,
              feedback: [
                "Line 1 is the classic missing-`f` mistake: `2.0` with",
                "no suffix is a `double`, and C# won't narrow it down",
                "to `float` automatically. It fails to compile with a",
                "CS0029 error, the same one this lesson covers.",
              ].join("\n"),
            },
            {
              text: "Lines 1 and 2",
              correct: false,
              feedback: [
                "Line 2 is fine — `2.0f` matches its `float` type",
                "exactly. But line 1's `2.0` has no `f`, so it's read",
                "as a `double` being forced into a `float` box, which",
                "doesn't compile.",
              ].join("\n"),
            },
            {
              text: "All three",
              correct: false,
              feedback: [
                "Only line 2 is legal. Line 1 is missing its `f`",
                "suffix, and line 3 tries to put an `f`-suffixed",
                "`float` literal into an `int` variable — an `int`",
                "can't hold a value with a decimal point at all.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A `float` variable needs an `f`-suffixed literal, or the",
            "literal defaults to `double` and the assignment fails.",
            "An `int` can't accept a `float`-suffixed literal either,",
            "since `int` has no room for a fractional part. Only",
            "`float b = 2.0f;` matches its declared type cleanly.",
          ].join("\n"),
        },
        {
          prompt: [
            "You see `var maxPlayers = 8;` in a script. What does",
            "`var` mean here?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The compiler looks at `8` and infers "
                + "`maxPlayers` is an `int`, then enforces that "
                + "type from then on",
              correct: true,
              feedback: [
                "Exactly. `var` is shorthand for the compiler figuring",
                "out the type from the value you gave it. Once",
                "inferred, `maxPlayers` is an `int` just as strictly",
                "as if you'd written `int` yourself.",
              ].join("\n"),
            },
            {
              text: "`maxPlayers` can hold any type of value for the "
                + "rest of the script",
              correct: false,
              feedback: [
                "That's the most common misreading of `var`. It infers",
                "one type, once, at this declaration — it does not",
                "make the variable accept anything later. Try assigning",
                "`maxPlayers = \"eight\";` further down and it won't",
                "compile.",
              ].join("\n"),
            },
            {
              text: "It's a warning that this value hasn't been "
                + "checked yet",
              correct: false,
              feedback: [
                "`var` isn't a warning or a marker of uncertainty — the",
                "compiler resolves the real type immediately, before",
                "your code even runs. From that point on it's exactly",
                "as fixed as any other declared type.",
              ].join("\n"),
            },
            {
              text: "It means this line will be skipped until "
                + "runtime decides the type",
              correct: false,
              feedback: [
                "Type inference for `var` happens at compile time, not",
                "runtime — nothing about this line is deferred. By the",
                "time your game runs, `maxPlayers` has already been an",
                "`int` the whole time.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`var` trades typing `int` for letting the compiler infer",
            "it from the value on the right. The inference happens",
            "once, at compile time, and the result is exactly as",
            "strict as a written-out type — `var` is convenience, not",
            "a loophole.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI's script won't compile. Unity's console shows:",
            "`error CS0029: Cannot implicitly convert type 'string'",
            "to 'int'`. What does this tell you to go look for?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A line where a piece of text is being assigned "
                + "to a variable declared as `int`",
              correct: true,
              feedback: [
                "Right. CS0029 always names the value's type and the",
                "target's type. Here, somewhere in the file, a `string`",
                "value is landing on a variable that was declared as",
                "`int` — go find that line and either fix the value or",
                "the declared type.",
              ].join("\n"),
            },
            {
              text: "A missing semicolon somewhere in the file",
              correct: false,
              feedback: [
                "A missing semicolon produces its own distinct",
                "compiler error about a expected statement terminator —",
                "it wouldn't be reported as CS0029. CS0029 is",
                "specifically about a value's type not matching its",
                "target's type.",
              ].join("\n"),
            },
            {
              text: "A variable that was declared but never given a "
                + "starting value",
              correct: false,
              feedback: [
                "An unassigned variable produces its own distinct",
                "compiler complaint about using it before it's set — a",
                "different message than CS0029. CS0029 specifically",
                "means a value of one type landed on a variable declared",
                "for another.",
              ].join("\n"),
            },
            {
              text: "A GameObject in the scene that's missing a "
                + "component",
              correct: false,
              feedback: [
                "That's an editor-half, play-mode kind of problem —",
                "compile errors like CS0029 happen earlier, purely",
                "from reading the code, before Unity ever touches the",
                "scene. This error is about a type mismatch inside a",
                "`.cs` file.",
              ].join("\n"),
            },
          ],
          explanation: [
            "CS0029's message always has the same shape: \"cannot",
            "implicitly convert type X to type Y.\" Reading the two",
            "named types tells you exactly what kind of value showed",
            "up where a different type was expected — here, a `string`",
            "landing on an `int`.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which line is a **comparison**, not an assignment?",
          ].join("\n"),
          code: [
            "bool isNight = true;",
            "if (isNight == true)",
            "{",
            "    isNight = false;",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Line 2, because of the `==`",
              correct: true,
              feedback: [
                "Right. `==` asks a question — \"is `isNight` currently",
                "`true`?\" — rather than setting a value. Lines 1 and 4",
                "both use a single `=`, which sets a value instead of",
                "asking about one.",
              ].join("\n"),
            },
            {
              text: "Line 1, because it sets a starting value",
              correct: false,
              feedback: [
                "Line 1 uses a single `=`, which is an assignment (it",
                "sets `isNight` to `true`), not a comparison. The",
                "double `==` that marks a comparison shows up on",
                "line 2.",
              ].join("\n"),
            },
            {
              text: "Line 4, because it changes `isNight`'s value",
              correct: false,
              feedback: [
                "Line 4 uses a single `=` too — it's an assignment,",
                "setting `isNight` to `false`. Changing a value is what",
                "assignment does; the comparison, with its double `==`,",
                "is on line 2.",
              ].join("\n"),
            },
            {
              text: "None of them — this code has no comparison at all",
              correct: false,
              feedback: [
                "Line 2's `isNight == true` is a comparison — the",
                "double `==` is exactly the signal to look for. It sits",
                "inside the `if`'s parentheses, asking a yes/no question",
                "before the block below it runs.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Single `=` sets a value; double `==` asks whether two",
            "values are equal. Lines 1 and 4 assign with `=`; line 2's",
            "`isNight == true` inside the `if` is the question being",
            "asked before deciding whether to run the block below it.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When your AI's code won't compile, read the error message",
        "as a sentence before asking the AI to fix it blind. CS0029",
        "names both types involved — you can often spot the fix",
        "yourself, or hand the AI a much more precise ask.",
        "- If a `float` field ever gets a plain decimal value, check",
        "for the trailing `f`. It's a one-character fix that an AI",
        "drops constantly when generating a lot of fields fast.",
        "- Don't read `var` as \"this AI wasn't sure what type to use.\"",
        "It's shorthand for a type the compiler already locked in —",
        "ask your AI what type it inferred if you want to know.",
        "- A compile error means the bug was caught for free, before",
        "Play mode. Treat the red console text as your first quality",
        "gate, not as a scary sign something is deeply wrong.",
      ].join("\n"),
    },
  ],
};
