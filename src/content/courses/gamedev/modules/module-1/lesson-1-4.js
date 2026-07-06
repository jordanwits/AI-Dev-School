// Lesson 1-4 — Classes: The Blueprint and the Built
// Module 1: Reading C#
// Assumes 0-1..0-3 and 1-1..1-3 only: project structure and .cs
// files (1-1), typed declarations / int / float / string / bool
// (1-2), method signatures / return types / void / parameters /
// arguments / return / public-private at recognition (1-3).
// NO MonoBehaviour, NO lifecycle, NO constructors-with-validation
// depth, NO List/Dictionary, NO properties/null yet — those are
// 1-5, 1-6, and module 2. Constructor is taught at RECOGNITION
// level only, per the brief.

export default {
  id: "1-4",
  title: "Classes: The Blueprint and the Built",
  minutes: 22,
  objectives: [
    "Read a class declaration and separate its fields from its "
      + "methods",
    "Explain the difference between a class (the blueprint) and "
      + "an object (the thing built from it)",
    "Read `new` as the exact moment a blueprint becomes a real "
      + "thing in memory",
    "Predict that two objects made from the same class keep "
      + "separate field values",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI just handed you a script called `ResourceNode.cs`.",
        "You can already read every line inside it — you know",
        "`int` from a `float` (lesson 1-2), and you can dissect a",
        "method's signature into its return type and parameters",
        "(lesson 1-3). But step back and look at the file as a",
        "*whole*, and a bigger question shows up: what even **is**",
        "this thing? Foxfire Valley has a dozen oak trees and twenty",
        "berry bushes scattered across the map. Is there a dozen",
        "copies of this script? Or one script, wearing a dozen",
        "different outfits?",
        "",
        "That question is what this lesson answers. `class` is one",
        "of the most-typed words in any C# file, and until you know",
        "what it actually builds, half of what your AI writes looks",
        "like magic.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "One script, a dozen trees",
      body: [
        "Every oak tree and berry bush in Foxfire Valley runs from",
        "the *same* `ResourceNode` script. If each tree needed its",
        "own hand-written copy, adding a new resource type would mean",
        "editing code twenty times. Instead, one class describes what",
        "*any* resource node is and does, and the game builds as many",
        "separate ones as the level needs. That's the whole payoff:",
        "write the shape once, stamp out as many as you want.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A class is a cookie cutter, not a cookie",
        "",
        "A cookie cutter defines a shape — this much dough, this",
        "outline, this thickness. It isn't edible and you can't eat",
        "it. Press it into dough, though, and you get an actual",
        "cookie: a real thing, sitting on the tray, that you can pick",
        "up. Press it again and you get a second cookie. Same shape,",
        "but two separate cookies — eat one and the other is still on",
        "the tray.",
        "",
        "`public class ResourceNode` is the cutter: a description of",
        "what a resource node *is* — what it remembers, what it can",
        "do. It never sits in the game world by itself. Every oak",
        "tree and berry bush you actually see is a separate cookie",
        "pressed from that one cutter, called an **object** (or an",
        "**instance**) of the class. The cutter defines the shape;",
        "the kitchen fills up with cookies.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Class, object, instance",
      body: [
        "A **class** is the blueprint — the description of fields",
        "and methods, written once in a `.cs` file. An **object** is",
        "one real thing built from that blueprint, sitting in memory",
        "while the game runs. **Instance** means the same thing as",
        "object — you'll hear \"an instance of `ResourceNode`\" and",
        "\"a `ResourceNode` object\" used interchangeably.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's the actual `ResourceNode` class. Read it with the",
        "tools you already have: `resourceType` and `amountLeft` are",
        "typed fields (1-2), `Gather` is a method with a signature",
        "you can dissect (1-3). What's new is the block right after",
        "the fields — a method with no return type, sharing its name",
        "with the class.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "ResourceNode.cs",
      code: [
        "public class ResourceNode",
        "{",
        "    public string resourceType;",
        "    public int amountLeft;",
        "",
        "    public ResourceNode(string type, int startAmount)",
        "    {",
        "        this.resourceType = type;",
        "        this.amountLeft = startAmount;",
        "    }",
        "",
        "    public int Gather(int requestedAmount)",
        "    {",
        "        if (requestedAmount > amountLeft)",
        "        {",
        "            requestedAmount = amountLeft;",
        "        }",
        "        amountLeft = amountLeft - requestedAmount;",
        "        return requestedAmount;",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 3,
          text: "A **field**: what every `ResourceNode` remembers "
            + "for as long as it exists. This one holds its own "
            + "copy of `resourceType`.",
        },
        {
          line: 4,
          text: "A second field. Two fields means every node "
            + "remembers two things: what it is, and how much is "
            + "left.",
        },
        {
          line: 6,
          text: "The **constructor** — same name as the class, no "
            + "return type. It runs exactly once, at the moment a "
            + "node gets built, to set its starting fields.",
        },
        {
          line: 8,
          text: "`this.resourceType` means \"the field on *this "
            + "particular* node,\" as opposed to the `type` that "
            + "just arrived as a parameter.",
        },
        {
          line: 12,
          text: "`Gather` is a method — one of the things every "
            + "`ResourceNode` can *do*, following the same "
            + "signature rules as lesson 1-3.",
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "Constructor",
      body: [
        "A **constructor** is a special method that runs once, the",
        "instant an object gets built, to set up its starting field",
        "values. You spot one by two signs: it shares its name",
        "exactly with the class, and it has no return type at all —",
        "not even `void`. `ResourceNode(string type, int",
        "startAmount)` is `ResourceNode`'s constructor. This lesson",
        "asks you to *recognize* one on sight; you don't need to",
        "write one yet.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## `this.` means \"my own copy\"",
        "",
        "Line 8 reads `this.resourceType = type;`. Two names that",
        "look similar are doing different jobs: `type` is the",
        "parameter that just arrived from whoever called the",
        "constructor — it disappears the moment the constructor",
        "finishes. `this.resourceType` is the permanent field",
        "belonging to *this particular node being built right now*.",
        "The line's whole job is copying a temporary value into a",
        "permanent one. `this` always means \"the specific object",
        "currently running this code\" — never the class in general.",
        "",
        "## `new` is the moment the cutter touches the dough",
        "",
        "A class sitting in a `.cs` file builds nothing by itself —",
        "same as a method that's merely defined does nothing until",
        "called (1-3). The keyword `new` is the exact instruction",
        "\"build one of these, right now,\" and it always calls the",
        "constructor:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "Building two oak trees",
      code: [
        "ResourceNode oak1 =",
        "    new ResourceNode(\"wood\", 10);",
        "ResourceNode oak2 =",
        "    new ResourceNode(\"wood\", 10);",
      ].join("\n"),
      annotations: [
        {
          line: 2,
          text: "`new ResourceNode(\"wood\", 10)` calls the "
            + "constructor, which sets `resourceType` to `\"wood\"` "
            + "and `amountLeft` to `10` on a freshly built object.",
        },
        {
          line: 4,
          text: "Same arguments, same constructor — but this builds "
            + "a completely separate object. `oak1` and `oak2` are "
            + "two different cookies from the same cutter.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Two separate `ResourceNode` objects now exist, each with its",
        "own `resourceType` and `amountLeft`. They start out equal",
        "because you passed the same arguments — but nothing links",
        "them together. Gather from one, and the other never notices.",
        "The walkthrough traces exactly that.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "One tree gathered, one left untouched",
      intro: [
        "Same starting code as above, plus two more lines. Watch",
        "`oak1` and `oak2` start identical and then split apart.",
      ].join("\n"),
      code: [
        "ResourceNode oak1 =",
        "    new ResourceNode(\"wood\", 10);",
        "ResourceNode oak2 =",
        "    new ResourceNode(\"wood\", 10);",
        "",
        "oak1.Gather(4);",
        "",
        "System.Console.WriteLine(oak1.amountLeft);",
        "System.Console.WriteLine(oak2.amountLeft);",
      ].join("\n"),
      steps: [
        {
          lines: [1, 4],
          title: "Two objects, built from one class",
          text: [
            "Both lines call `new ResourceNode(...)` with the same",
            "arguments. That builds two separate objects in memory —",
            "`oak1` and `oak2` — each running the constructor",
            "independently. Right now both have `amountLeft` set "
              + "to `10`.",
          ].join("\n"),
        },
        {
          lines: [6, 6],
          title: "Only oak1 gets touched",
          text: [
            "`oak1.Gather(4)` calls the `Gather` method *on oak1",
            "specifically*. Inside `Gather`, every mention of",
            "`amountLeft` means \"`oak1`'s own `amountLeft`\" — the",
            "same way `this.resourceType` meant \"my own field\"",
            "inside the constructor. `oak2` is never mentioned, so",
            "nothing about it changes.",
          ].join("\n"),
        },
        {
          lines: [6, 6],
          title: "Inside that call: the math",
          text: [
            "Trace the method body from the class listing above.",
            "`requestedAmount` is `4`, which is not greater than",
            "`amountLeft` (`10`), so the check on line 14 is false",
            "and the clamp inside it never runs. Line 18 sets",
            "`amountLeft` to `10 - 4`, which is `6`. The method",
            "returns `4` — but this call throws that return value",
            "away, since nothing captures it.",
          ].join("\n"),
        },
        {
          lines: [8, 8],
          title: "oak1 shows the change",
          text: [
            "`oak1.amountLeft` is now `6`, because line 6 gathered",
            "from `oak1` and only `oak1`. Reading a field off an",
            "object always means \"that specific object's copy of",
            "the field\" — never some value shared across every",
            "`ResourceNode` in the game.",
          ].join("\n"),
        },
        {
          lines: [9, 9],
          title: "oak2 never moved",
          text: [
            "`oak2.amountLeft` still prints `10`. Nothing in this",
            "code ever touched `oak2` after it was built. This is",
            "the core fact of the whole lesson: fields belong to one",
            "object at a time. Two instances of the same class are",
            "as separate as two actual oak trees standing in "
              + "different parts of the valley.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "ResourceNode bush1 =",
        "    new ResourceNode(\"berries\", 5);",
        "ResourceNode bush2 =",
        "    new ResourceNode(\"berries\", 5);",
        "",
        "bush1.Gather(2);",
        "bush2.Gather(2);",
        "bush2.Gather(2);",
        "",
        "System.Console.WriteLine(bush1.amountLeft);",
      ].join("\n"),
      prompt: "What does the last line print?",
      choices: [
        {
          text: "`3`",
          correct: true,
          feedback: [
            "Right. `bush1` only ever gets gathered once, for `2`,",
            "on line 6. Starting from `5`, that leaves `3`. The two",
            "`Gather(2)` calls on `bush2` (lines 7 and 8) touch a",
            "completely separate object and have zero effect on",
            "`bush1`'s field.",
          ].join("\n"),
        },
        {
          text: "`1`",
          correct: false,
          feedback: [
            "This treats all three `Gather` calls as if they drained",
            "one shared pile: `5 - 2 - 2 - 2` would be negative, not",
            "`1`, but the instinct is the same mistake — `bush1` and",
            "`bush2` are separate objects with separate `amountLeft`",
            "fields. Only line 6 ever calls `Gather` on `bush1`.",
          ].join("\n"),
        },
        {
          text: "`5`",
          correct: false,
          feedback: [
            "This would be true if `Gather` never changed anything,",
            "but its body does update the field (`amountLeft =",
            "amountLeft - requestedAmount;`). `bush1.Gather(2)` on",
            "line 6 does take effect — just once, on `bush1` alone.",
          ].join("\n"),
        },
        {
          text: "`0`",
          correct: false,
          feedback: [
            "This assumes `bush1` gets gathered three times, once",
            "for every `Gather` call in the snippet. But two of those",
            "calls — lines 7 and 8 — run on `bush2`, a separate",
            "object. `bush1` is only ever touched by line 6.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Two objects, two separate sets of fields. `bush1` starts at",
        "`5` and is gathered from exactly once, by `bush1.Gather(2)`",
        "on line 6, leaving `3`. The two `bush2.Gather(2)` calls run",
        "the same method, but `this` inside those calls refers to",
        "`bush2` — they change `bush2.amountLeft` from `5` down to",
        "`1` and never touch `bush1` at all. Which object a method",
        "runs on is decided by what's written before the dot.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## One file, one class — and why Unity insists on it",
        "",
        "By convention, one `.cs` file holds one class, and the file",
        "is named after it: `ResourceNode` lives in `ResourceNode.cs`",
        "(you saw the file/folder shape back in lesson 1-1). Plain C#",
        "doesn't force this — you *could* cram three classes in one",
        "file — but nobody does, because finding `CampHealth` inside",
        "a file called `Utilities.cs` wastes everyone's time.",
        "",
        "In Unity specifically, this stops being a style preference",
        "for one common case: any class meant to attach to something",
        "in the game (you'll meet the exact mechanism in module 2)",
        "**must** live in a file with the identical name, or Unity",
        "refuses to attach it. Right now, just bank the rule: **class",
        "name and filename must match.** If your AI ever renames a",
        "class without renaming its file, that's worth a second look.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The one-line summary that catches confused classes",
      body: [
        "After reading any class, try finishing this sentence: \"A",
        "`___` remembers ___ and can ___.\" For `ResourceNode`: *\"A",
        "`ResourceNode` remembers its resource type and how much is",
        "left, and can hand out a gathered amount.\"* If you can't",
        "fill in the blanks, you haven't separated the fields from",
        "the methods yet — go back and sort them first.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What's the clearest way to describe the difference",
            "between a class and an object?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A class is the blueprint written once; an "
                + "object is one real thing built from it",
              correct: true,
              feedback: [
                "Exactly. `class ResourceNode` describes the shape —",
                "fields and methods — once. Every `new ResourceNode(...)`",
                "builds a separate object following that shape, the",
                "same way one cookie cutter presses out many cookies.",
              ].join("\n"),
            },
            {
              text: "A class is a bigger version of an object",
              correct: false,
              feedback: [
                "They're not the same kind of thing at different",
                "sizes — a class is a description that builds",
                "nothing by itself, and an object is an actual thing",
                "sitting in memory while the game runs. Neither is a",
                "bigger or smaller version of the other.",
              ].join("\n"),
            },
            {
              text: "An object is the code; a class is what happens "
                + "when it runs",
              correct: false,
              feedback: [
                "That's backwards. The class IS the code, written",
                "once in a `.cs` file. `new` is what makes it run and",
                "produces the object — a real thing in memory, not a",
                "block of code.",
              ].join("\n"),
            },
            {
              text: "There's no real difference — the words are "
                + "interchangeable",
              correct: false,
              feedback: [
                "They name genuinely different things. A class never",
                "sits in the game world; only objects (instances) do.",
                "Mixing them up is exactly what makes \"how many",
                "`ResourceNode`s are there\" a confusing question.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Class = blueprint, written once. Object (or instance) =",
            "one real thing built from that blueprint by `new`. Every",
            "oak tree in Foxfire Valley is a separate object; they all",
            "share one `ResourceNode` class.",
          ].join("\n"),
        },
        {
          prompt: "Which of these are fields, in this class?",
          code: [
            "public class ResourceNode",
            "{",
            "    public string resourceType;",
            "    public int amountLeft;",
            "",
            "    public int Gather(int requestedAmount)",
            "    { /* ... */ }",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: true,
          choices: [
            {
              text: "`resourceType`",
              correct: true,
              feedback: [
                "Correct — declared directly inside the class body",
                "with a type and a name, no parentheses. That's a",
                "field: something every `ResourceNode` remembers.",
              ].join("\n"),
            },
            {
              text: "`amountLeft`",
              correct: true,
              feedback: [
                "Correct — same shape as `resourceType`: a type and a",
                "name, sitting in the class body. Both fields together",
                "are everything a `ResourceNode` remembers between",
                "method calls.",
              ].join("\n"),
            },
            {
              text: "`Gather`",
              correct: false,
              feedback: [
                "`Gather` has a return type and parentheses holding a",
                "parameter — that's a method's signature (1-3), not a",
                "field. Methods are things the object *does*; fields",
                "are things it *remembers*.",
              ].join("\n"),
            },
            {
              text: "`requestedAmount`",
              correct: false,
              feedback: [
                "That's a parameter of `Gather`, not a field of the",
                "class. It only exists while one `Gather` call is",
                "running, then vanishes — fields live as long as the",
                "object does.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Fields sit directly in the class body as a type plus a",
            "name, no parentheses: `resourceType` and `amountLeft`.",
            "Anything with a return type and a parameter list is a",
            "method (`Gather`) or, inside its parentheses, a parameter",
            "(`requestedAmount`) — neither is remembered by the object",
            "itself.",
          ].join("\n"),
        },
        {
          prompt: [
            "In `public ResourceNode(string type, int startAmount)`,",
            "what marks this as a constructor rather than a regular",
            "method?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It shares the class's exact name and has no "
                + "return type at all",
              correct: true,
              feedback: [
                "Right. Regular methods always have a return type —",
                "even `void` counts as one (1-3). A constructor skips",
                "that spot entirely and reuses the class name instead.",
                "Those two signs together are unmistakable.",
              ].join("\n"),
            },
            {
              text: "It's marked `public`",
              correct: false,
              feedback: [
                "Plenty of ordinary methods are `public` too — access",
                "level doesn't distinguish a constructor from anything",
                "else. The tell is the missing return type paired",
                "with the class's own name.",
              ].join("\n"),
            },
            {
              text: "It takes more than one parameter",
              correct: false,
              feedback: [
                "Parameter count doesn't matter — a constructor can",
                "take zero parameters or several, and ordinary methods",
                "take multiple parameters too. Look at the name and",
                "the missing return type instead.",
              ].join("\n"),
            },
            {
              text: "It's the first thing written in the class",
              correct: false,
              feedback: [
                "Position in the file is just convention, not a rule",
                "the compiler checks. What actually makes it a",
                "constructor is sharing the class's exact name with no",
                "return type — wherever it happens to be written.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Two signs, both required: the method name is identical",
            "to the class name, and there's no return type at all —",
            "not even `void`. Spot both and you've found the",
            "constructor, the code that runs once when `new` builds",
            "an object.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes `new ResourceNode(\"wood\", 10)` three",
            "separate times to place three oak trees. What's the most",
            "accurate way to describe what just happened?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Three separate objects were built, each with "
                + "its own copy of the fields",
              correct: true,
              feedback: [
                "Yes. Every `new` call runs the constructor fresh and",
                "produces an independent object. Even with identical",
                "starting arguments, gathering from one tree later",
                "won't move the other two — they don't share memory.",
              ].join("\n"),
            },
            {
              text: "One `ResourceNode` object got placed in three "
                + "spots in the scene",
              correct: false,
              feedback: [
                "Each `new` is its own construction event — three",
                "calls mean three distinct objects, not one object",
                "showing up three times. Gathering one won't affect",
                "the other two, which wouldn't be true for one shared",
                "object.",
              ].join("\n"),
            },
            {
              text: "The class itself now holds three sets of field "
                + "values",
              correct: false,
              feedback: [
                "The class never holds field values — it's the",
                "unchanging blueprint. The three sets of values live",
                "on the three separate objects that `new` built, not",
                "on the class definition.",
              ].join("\n"),
            },
            {
              text: "This is likely a mistake — a class should only "
                + "be constructed once",
              correct: false,
              feedback: [
                "Building many objects from one class is completely",
                "normal — it's the entire point. A dozen oak trees",
                "from one `ResourceNode` class is the expected shape,",
                "not a red flag.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Every `new` is an independent construction: the",
            "constructor runs, a fresh object appears in memory, and",
            "it keeps its own fields from then on. Calling `new` three",
            "times with the same arguments is the normal way to place",
            "three separate, independently trackable resource nodes.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When your AI hands you a class, ask **\"what does a `___`",
        "remember, and what can it do?\"** before anything else —",
        "sorting fields from methods is the whole skill this lesson",
        "teaches.",
        "- If a bug looks like \"one tree's data leaked into another",
        "tree,\" suspect the fields aren't actually separate per",
        "object — ask your AI to show you exactly where each field",
        "gets its value and confirm it's set inside the constructor,",
        "per instance.",
        "- When you see `new SomeClass(...)`, read it as a literal",
        "construction event happening right there. If your AI's code",
        "builds far more (or fewer) objects than the feature needs,",
        "that's worth asking about directly.",
        "- If your AI renames a class, check that the filename",
        "changed to match. It won't matter yet — but by module 2 it's",
        "the difference between a script that attaches and one Unity",
        "silently refuses.",
      ].join("\n"),
    },
  ],
};
