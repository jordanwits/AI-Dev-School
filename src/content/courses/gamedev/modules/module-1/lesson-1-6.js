// Lesson 1-6 — Properties, null, and the Billion-Dollar Bug
// Module 1: Reading C#
// Assumes 0-1..0-3 and 1-1..1-5 only: typed declarations (1-2),
// methods/return types/void (1-3), classes / fields vs methods /
// `new` / `this` (1-4), List/Dictionary/foreach/for/if (1-5).
// NO MonoBehaviour, NO engine lifecycle yet — that's module 2.
// Introduces auto-properties from scratch (1-7 leans on this).

export default {
  id: "1-6",
  title: "Properties, null, and the Billion-Dollar Bug",
  minutes: 22,
  objectives: [
    "Read an auto-property and say who may read it and who may "
      + "write it",
    "Explain what null means for a reference and why it compiles "
      + "fine but crashes at runtime",
    "Read a NullReferenceException stack trace and locate the "
      + "line and the missing reference it's pointing at",
    "Recognize `?.` and `??` as shorthand for a null guard you "
      + "could write by hand",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "In 2009, the computer scientist who invented the very idea",
        "of a reference that can point at nothing stood up and",
        "apologized for it. Tony Hoare called it his \"billion-dollar",
        "mistake\" — a single design decision from 1965 that's been",
        "quietly causing crashes ever since, in every language that",
        "copied it. C# copied it. Unity runs on C#. And the crash it",
        "causes has a name you are going to see: `NullReferenceException`.",
        "",
        "This lesson is about the two ideas that make that crash",
        "possible — and the small habit that stops most of it.",
        "",
        "## Read the contract, not just the type",
        "",
        "You've read fields (lesson 1-4): a class's own drawer, where",
        "it keeps values between calls. A **property** looks like a",
        "field but is really a pair of tiny methods wearing a field's",
        "clothes — one for reading, one for writing — and C# lets you",
        "spell the common case in one compact line. Here's the",
        "Foxfire camp's health, the way your AI is likely to write it.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "CampHealth.cs",
      code: [
        "public class CampHealth",
        "{",
        "    public int Current { get; private set; }",
        "    public int Max { get; private set; }",
        "",
        "    public CampHealth(int max)",
        "    {",
        "        Max = max;",
        "        Current = max;",
        "    }",
        "",
        "    public void TakeDamage(int amount)",
        "    {",
        "        Current = Current - amount;",
        "        if (Current < 0)",
        "        {",
        "            Current = 0;",
        "        }",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 3,
          text: [
            "`{ get; private set; }` is an **auto-property**: `get`",
            "means any code anywhere can read `Current`. `private",
            "set` means only code *inside this class* may assign it.",
            "Outside code gets a locked window, not a doorknob.",
          ].join("\n"),
        },
        {
          line: 9,
          text: [
            "This is code *inside* `CampHealth`, so the `private`",
            "setter doesn't stop it — `private` only blocks *other*",
            "classes, never the class's own methods.",
          ].join("\n"),
        },
        {
          line: 14,
          text: [
            "Same thing here: `TakeDamage` freely writes `Current`",
            "because it's the one method allowed to change health,",
            "which is the entire reason the property is locked down",
            "from outside in the first place.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "CampHealth camp = new CampHealth(100);",
        "camp.TakeDamage(30);",
        "UnityEngine.Debug.Log(camp.Current);",
      ].join("\n"),
      prompt: [
        "Using the `CampHealth` class above, what does line 3 log?",
      ].join("\n"),
      choices: [
        {
          text: "`70`",
          correct: true,
          feedback: [
            "Right. The constructor sets `Current` to `100`.",
            "`TakeDamage(30)` runs `Current = Current - amount`, so",
            "`100 - 30` leaves `Current` at `70`. Reading `camp.Current`",
            "from outside is allowed — it's the *writing* that's",
            "restricted.",
          ].join("\n"),
        },
        {
          text: "`100`",
          correct: false,
          feedback: [
            "This assumes `private set` blocks the change even from",
            "*inside* `CampHealth` — as if `TakeDamage` couldn't touch",
            "its own property. It can. `private` only fences out other",
            "classes; `TakeDamage` is this class's own method, so its",
            "assignment on line 14 of the listing goes through fine.",
          ].join("\n"),
        },
        {
          text: "`30`",
          correct: false,
          feedback: [
            "This treats `TakeDamage` as *replacing* `Current` with",
            "the damage amount, rather than subtracting it. Look at",
            "the method: `Current = Current - amount` reads the",
            "existing value first. It's a decrease, not an overwrite.",
          ].join("\n"),
        },
        {
          text: "This won't compile — `Current` has a private setter",
          correct: false,
          feedback: [
            "It compiles fine. `private set` restricts *who may write*",
            "the property, not whether it can ever be written. The",
            "line that would fail to compile is a *different* one —",
            "some other class trying `camp.Current = 70;` directly.",
            "This code never does that.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Two reads and one write, and the write matters most:",
        "`camp.Current` (the read on line 3) is always legal, from",
        "anywhere. `Current = Current - amount` (the write, inside",
        "`TakeDamage`) is legal because it's written by `CampHealth`",
        "itself. The only assignment `private set` would block is one",
        "written by code *outside* this file — and this sample never",
        "attempts that.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "null",
      body: [
        "**null** means \"this reference points at nothing.\" A",
        "reference (like `CampHealth camp`) is normally a pointer to",
        "some real object sitting in memory — `null` is the special",
        "value meaning that pointer was never aimed at anything.",
        "C# happily lets a variable sit at `null`; it compiles",
        "without complaint. The trouble starts the moment code tries",
        "to *reach through* it — read a field, call a method — because",
        "there's nothing there to reach.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The error you will see the most",
        "",
        "Here's the failure that makes null dangerous instead of just",
        "an edge case: a script that reaches through a reference",
        "before checking whether anything got assigned to it. Below",
        "is `PlayerGatherer` holding a `target` — the `ResourceNode`",
        "it's supposed to gather from. If that reference was never",
        "wired up (dragged into the Inspector, handed back from a",
        "search that came up empty — the how doesn't matter yet),",
        "`target` sits at `null`, and this method walks straight",
        "into it.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "PlayerGatherer.cs",
      code: [
        "public class PlayerGatherer",
        "{",
        "    public ResourceNode target;",
        "",
        "    public void Gather()",
        "    {",
        "        int amount = target.amountLeft;",
        "        UnityEngine.Debug.Log(\"Got \" + amount);",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 3,
          text: [
            "A plain field, no property needed here — `target` just",
            "holds a reference to some `ResourceNode`, or nothing.",
          ].join("\n"),
        },
        {
          line: 7,
          text: [
            "If `target` is `null`, this line reaches for",
            "`.amountLeft` on nothing at all. That's the moment",
            "it breaks — not before, not after.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "code",
      lang: "text",
      title: "Console",
      code: [
        "NullReferenceException: Object reference not set",
        "to an instance of an object",
        "PlayerGatherer.Gather () (at Assets/Scripts/",
        "PlayerGatherer.cs:7)",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "This exact sentence is statistically the error you will",
            "see more than any other in Unity. Memorize its shape, not",
            "its words: some **reference** was never given anything",
            "to point at, and code just tried to use it anyway.",
          ].join("\n"),
        },
        {
          line: 3,
          text: [
            "The stack trace names the method (`Gather`) and the exact",
            "file and line (`PlayerGatherer.cs:7`) where the crash",
            "happened — matching line 7 of the listing above, right",
            "where `target.amountLeft` reaches through `target`.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "Read that trace as an instruction, not a verdict: go to that",
        "file, that line, find the reference being reached through,",
        "and ask who was supposed to assign it and whether they did.",
        "The same shape shows up anywhere a reference goes unchecked —",
        "including code that reaches into the Foxfire camp itself.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "public class NightCreature",
        "{",
        "    public CampHealth camp;",
        "",
        "    public void AttackCamp(int damage)",
        "    {",
        "        camp.TakeDamage(damage);",
        "        UnityEngine.Debug.Log(\"Camp hit!\");",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "This compiles cleanly. In play mode it sometimes throws a",
        "`NullReferenceException` instead of damaging the camp.",
        "Click the line that can fail.",
      ].join("\n"),
      buggyLines: [7],
      hint: [
        "What, in this file, guarantees `camp` was ever assigned",
        "before `AttackCamp` runs?",
      ].join("\n"),
      explanation: [
        "Nothing here checks whether `camp` is `null` before line 7",
        "reaches for `.TakeDamage` on it. If this `NightCreature`",
        "ever spawns without its `camp` reference wired up, `camp`",
        "is `null`, and this line throws before the creature ever",
        "lands a hit — the log on line 8 never even runs. Nothing in",
        "the field declaration on line 3 promises a real object will",
        "show up; it's just a slot that *can* hold one.",
      ].join("\n"),
      fixedCode: [
        "public class NightCreature",
        "{",
        "    public CampHealth camp;",
        "",
        "    public void AttackCamp(int damage)",
        "    {",
        "        if (camp == null)",
        "        {",
        "            return;",
        "        }",
        "        camp.TakeDamage(damage);",
        "        UnityEngine.Debug.Log(\"Camp hit!\");",
        "    }",
        "}",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A shorter way to write the same guard",
        "",
        "The `if (camp == null) return;` fix above is the whole idea",
        "of a null guard, spelled out. C# also gives you two",
        "operators that write it in less space — worth recognizing on",
        "sight, even before you write one yourself.",
        "",
        "`?.` (the **null-conditional operator**) means \"reach",
        "through, but only if this isn't null — otherwise, do",
        "nothing and stop.\" `??` (the **null-coalescing operator**)",
        "means \"use the value on my left, unless it's null, in which",
        "case use the value on my right instead.\" Both are ordinary,",
        "stable parts of the C# language — not something specific to",
        "one Unity version.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      code: [
        "camp?.TakeDamage(damage);",
        "int shown = camp?.Current ?? 0;",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "Same safety as the `if` guard, one line: if `camp` is",
            "`null`, this call is skipped entirely instead of",
            "throwing. If `camp` is a real object, it runs normally.",
          ].join("\n"),
        },
        {
          line: 2,
          text: [
            "`camp?.Current` is either the real health or `null`",
            "(never a crash). `?? 0` then says: if that came back",
            "`null`, use `0` instead. `shown` always ends up with a",
            "usable number.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The one question that catches most of these",
        "",
        "You will never hand-audit every reference in an AI-written",
        "script for null safety — there are too many, and most of",
        "them are fine. What you can do is notice the pattern: any",
        "line that reaches through a dot — `something.DoThing()`,",
        "`something.value` — is a line that assumes `something` is",
        "real. When you're reading a script your AI just handed you,",
        "or a `NullReferenceException` it just handed you an",
        "explanation for, ask one question out loud: **\"and if this",
        "is null?\"** Half the time the AI's own answer is the fix.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A class declares `public int Wood { get; private",
            "set; }`. Code in a *different* class writes",
            "`inventory.Wood = 10;`. What happens?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A compile error — outside code can't assign a "
                + "private-set property",
              correct: true,
              feedback: [
                "Correct. `get` is open to everyone; `private set`",
                "means only `inventory`'s own class may assign `Wood`.",
                "Code living in another class isn't inside that",
                "boundary, so the compiler rejects the assignment",
                "before the game ever runs.",
              ].join("\n"),
            },
            {
              text: "It runs, and `Wood` becomes `10`",
              correct: false,
              feedback: [
                "That's what would happen with a plain public field, or",
                "a property with a public setter. `private set` exists",
                "specifically to prevent this — outside code is limited",
                "to reading `Wood`, never assigning it directly.",
              ].join("\n"),
            },
            {
              text: "It runs, but `Wood` silently stays unchanged",
              correct: false,
              feedback: [
                "`private set` isn't a silent no-op — it's a rule the",
                "compiler enforces before anything runs. This line",
                "wouldn't compile at all, so \"runs and does nothing\"",
                "isn't on the table; the whole build fails to build.",
              ].join("\n"),
            },
            {
              text: "It throws a `NullReferenceException` at runtime",
              correct: false,
              feedback: [
                "That exception is about a reference pointing at",
                "nothing — it has nothing to do with property access",
                "permissions. This particular problem is caught earlier",
                "and more cheaply: the compiler refuses to build it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`get`/`set` are independent permissions. `private set`",
            "restricts writing to code inside the declaring class —",
            "and the compiler checks that boundary at compile time,",
            "the same quality gate lesson 1-2 introduced for types.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI's console shows:",
          ].join("\n"),
          code: [
            "NullReferenceException: Object reference not",
            "set to an instance of an object",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "Somewhere, code reached through a reference "
                + "that was never assigned",
              correct: true,
              feedback: [
                "Exactly. This exception means one thing: some variable",
                "that was supposed to point at a real object was",
                "sitting at `null`, and a line tried to use it — call a",
                "method, read a field — anyway.",
              ].join("\n"),
            },
            {
              text: "The script has a syntax error the AI missed",
              correct: false,
              feedback: [
                "Syntax errors are caught at compile time, before play",
                "mode ever starts (lesson 1-2's compile gate). This is",
                "a *runtime* exception — the build succeeded and the",
                "game was already running when this line executed.",
              ].join("\n"),
            },
            {
              text: "A method returned the wrong number",
              correct: false,
              feedback: [
                "A wrong number is a silent logic bug — no crash, no",
                "console entry, just an answer nobody double-checked.",
                "`NullReferenceException` is loud and specific: a",
                "reference had nothing to point at.",
              ].join("\n"),
            },
            {
              text: "The save file is corrupted",
              correct: false,
              feedback: [
                "This exception says nothing about saved data — it's",
                "about a reference in memory, live, right now, being",
                "null when code assumed otherwise. Don't reach for a",
                "bigger explanation than the message actually gives you.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Read the message literally: an \"object reference\" (some",
            "variable meant to point at an object) was \"not set\"",
            "(never assigned — still `null`). Everything else is a",
            "distraction from the one useful next step: find that",
            "reference and find out why it's empty.",
          ].join("\n"),
        },
        {
          prompt: "If `camp` is `null`, what does this line evaluate "
            + "to?",
          code: [
            "int hp = camp?.Current ?? 0;",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "`0`",
              correct: true,
              feedback: [
                "Right. `camp?.Current` short-circuits to `null`",
                "because `camp` is `null` — it never even tries to",
                "reach `.Current`. Then `?? 0` sees that `null` and",
                "supplies `0` instead. `hp` ends up `0`, no crash.",
              ].join("\n"),
            },
            {
              text: "It throws a `NullReferenceException`",
              correct: false,
              feedback: [
                "That's exactly what `?.` exists to prevent. `?.` stops",
                "and returns `null` the moment it notices `camp` is",
                "`null`, instead of reaching for `.Current` on it. The",
                "crash `.` alone would cause never gets the chance.",
              ].join("\n"),
            },
            {
              text: "`hp` compiles but is left unassigned",
              correct: false,
              feedback: [
                "`??` always produces a value on one side or the",
                "other — that's its whole job. If the left side is",
                "`null`, the expression's value becomes the right",
                "side, `0`. `hp` is always assigned something.",
              ].join("\n"),
            },
            {
              text: "`null`",
              correct: false,
              feedback: [
                "`hp` is declared as `int`, and `int` can't hold",
                "`null` at all — that's exactly why `?? 0` is there:",
                "to guarantee a real number lands in `hp` even when",
                "the left side comes back empty.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Read it right to left through the failure case: `camp`",
            "is `null`, so `camp?.Current` never dereferences anything",
            "and produces `null`. `?? 0` then replaces that `null`",
            "with `0`. Two operators, one guarantee: no crash, always",
            "a usable `int`.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which line throws a `NullReferenceException` if `camp`",
            "was never assigned?",
          ].join("\n"),
          code: [
            "public class WaveSpawner",
            "{",
            "    public CampHealth camp;",
            "    public void Warn()",
            "    {",
            "        UnityEngine.Debug.Log(camp.Current);",
            "    }",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Line 6 — `camp.Current` reaches through `camp` "
                + "before logging it",
              correct: true,
              feedback: [
                "Correct. `camp.Current` has to read `Current` off of",
                "`camp` *before* `Debug.Log` can print anything. If",
                "`camp` is `null`, the crash happens right there, and",
                "`Debug.Log` never even starts running.",
              ].join("\n"),
            },
            {
              text: "Line 3 — declaring `camp` as a `CampHealth` "
                + "reference",
              correct: false,
              feedback: [
                "Declaring a reference never crashes — it just creates",
                "a slot that starts at `null` until something is",
                "assigned. The danger only appears later, when code",
                "tries to *use* that slot.",
              ].join("\n"),
            },
            {
              text: "Line 4 — declaring the `Warn` method",
              correct: false,
              feedback: [
                "Defining a method runs nothing by itself — it's a",
                "recipe, not an action (lesson 1-3). Nothing can throw",
                "here because nothing executes until `Warn()` is",
                "actually called.",
              ].join("\n"),
            },
            {
              text: "None — `Debug.Log` can print a null value safely",
              correct: false,
              feedback: [
                "`Debug.Log` could print `null` fine, if that's what",
                "it were handed. But it's never given the chance:",
                "`camp.Current` has to be evaluated first, and that's",
                "the read that fails when `camp` itself is `null`.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Work outward from the dot. `camp.Current` only makes",
            "sense if `camp` points at something — evaluating it is",
            "the risky step, and it happens *before* `Debug.Log` gets",
            "involved at all. Declarations and unused methods can't",
            "throw; only a line that actually reaches through a",
            "possibly-null reference can.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When your AI's console shows `NullReferenceException`, go",
        "straight to the file and line it names and find the",
        "reference being reached through. Ask *\"what was supposed to",
        "assign this, and did it?\"* before asking the AI to guess.",
        "- When you see `{ get; private set; }`, read it as a rule:",
        "anyone can read this value, only this class can change it.",
        "If a bug looks like \"this value never updates,\" check",
        "whether outside code is trying to write somewhere it's",
        "locked out of.",
        "- Recognize `?.` and `??` as a compressed null guard, not",
        "new magic — they're doing the same check an `if` statement",
        "would, in less space.",
        "- Make asking *\"and if this is null?\"* a reflex whenever",
        "you read a line with a dot in it. It's the single question",
        "that heads off Unity's most common crash before it ships.",
      ].join("\n"),
    },
  ],
};
