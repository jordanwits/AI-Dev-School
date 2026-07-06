// Lesson 2-2 — MonoBehaviour and the Lifecycle: The Engine Calls You
// Module 2: How Unity Actually Runs Your Code
// Assumes 0-1..0-3, all of module 1, and 2-1 (GameObjects/components,
// Transform always present, MonoBehaviour as an "eligibility ticket"
// with the lifecycle explicitly deferred to THIS lesson, GetComponent
// scoped to one GameObject, the Fox_Player Inspector listing). Cashes
// in 1-7's cliffhanger ("in Unity the engine is the boss") directly.
// NO List/Dictionary/foreach (1-5) or properties/null/NRE (1-6) —
// those files don't exist yet in curriculum order and aren't relied
// on. NO physics/collision detail (2-5's job) — Rigidbody/FixedUpdate
// appear only at the level 2-1 already used them (recognizable
// component/method names). NO [SerializeField] (2-3's job) — fields
// here are plain public/private exactly as 1-2/1-4 already taught.

export default {
  id: "2-2",
  title: "MonoBehaviour and the Lifecycle",
  minutes: 24,
  objectives: [
    "Put Awake, Start, Update, FixedUpdate, and OnDestroy in the "
      + "order Unity actually calls them",
    "Explain why you never write the line that calls Update — "
      + "the engine does, on its own schedule",
    "Read Time.deltaTime as a per-second correction, not a "
      + "per-frame one",
    "Recognize when code sitting in Update is doing more work "
      + "than it needs to",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Lesson 1-7 ended on a cliffhanger. You'd just read a whole",
        "plain C# class and learned to ask \"who calls this?\" — and",
        "for that class, the honest answer was *nothing, yet*. Then",
        "came the warning: in Unity, your scripts get a caller whether",
        "you wrote one or not. **The engine itself starts calling",
        "methods on its own clock, with no line anywhere in your",
        "files that makes it happen.**",
        "",
        "This is that promise, cashed in. Your AI hands you a script",
        "with a method called `Update`, you never see anything call",
        "`Update(...)`, and yet the fox moves every single frame. That",
        "isn't magic — it's a fixed schedule Unity runs for every",
        "script that signs up for it. Learn the schedule and \"why did",
        "this run *now*?\" stops being a mystery.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## MonoBehaviour is a contract, not just a ticket",
        "",
        "Lesson 2-1 told you `: MonoBehaviour` makes a class eligible",
        "to attach to a GameObject, and promised the rest later.",
        "Here's the rest: attaching is only half a deal. Your half is",
        "writing methods with exact names Unity recognizes — `Awake`,",
        "`Start`, `Update`, and a few others. Unity's half is calling",
        "any of those methods you happen to write, at the right",
        "moment, for as long as the GameObject exists. You never write",
        "the call yourself — just the method, correctly named.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Lifecycle method",
      body: [
        "A **lifecycle method** is a specially named method on a",
        "MonoBehaviour that Unity calls automatically, without your",
        "code ever calling it directly. `Awake`, `Start`, `Update`,",
        "`FixedUpdate`, and `OnDestroy` are five you'll meet constantly.",
        "Spell one wrong — `update` instead of `Update` — and Unity",
        "never calls it, with no error at all. It silently never runs,",
        "because as far as the engine can tell, you never wrote it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Think of the engine as the stage manager, not the actor",
        "",
        "Picture a theater production. The actors and crew don't check",
        "a clock and decide when to act — a **stage manager** runs a",
        "fixed call schedule, and everyone backstage answers to it.",
        "\"House open\" gets called once, before the doors let anyone",
        "in. \"Places, everyone\" gets called once, right before the",
        "curtain rises. Then, for the whole length of the show, the",
        "stage manager calls \"cue lights, go\" and \"cue sound, go\"",
        "over and over, once per beat of the performance — a steady,",
        "repeating cadence nobody backstage controls.",
        "",
        "A MonoBehaviour is a crew member who signed onto this show.",
        "`Awake` is your \"house open\" cue — it fires once, early, for",
        "every crew member before the doors open to anyone. `Start` is",
        "\"places, everyone\" — once, right before the show truly",
        "begins. `Update` is the repeating \"go\" cue, called once per",
        "beat, for as long as the show runs. You never call your own",
        "cue. You just have your line ready, and the stage manager",
        "calls it when it's time.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Where the stage manager comparison breaks",
      body: [
        "A real stage manager can improvise — skip a cue, call one",
        "early if an actor stumbles, adapt to the room. Unity's",
        "schedule has none of that judgment. It calls the same methods",
        "in the same order, every single run, with zero exceptions for",
        "context. That rigidity is a feature, not a limitation: because",
        "the schedule never bends, you can predict it exactly, which is",
        "the entire skill this lesson is building.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The schedule, in order",
        "",
        "Here's the cast of lifecycle methods you'll see constantly,",
        "in the order Unity calls them, with what each one is actually",
        "for. Read this table once now; you'll recognize every row",
        "again the first time an AI-written script uses it.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Method", "When Unity calls it", "What you put there"],
      rows: [
        [
          "`Awake`",
          "Once, when the object first exists — before any "
            + "`Start` runs on anything in the scene",
          "Set up things this object owns by itself: grab your "
            + "own components with `GetComponent`",
        ],
        [
          "`OnEnable`",
          "Every time the object becomes active — right after "
            + "`Awake` the first time, and again on re-enable",
          "Recognize it for now; you'll use it for real once "
            + "events show up in lesson 2-6",
        ],
        [
          "`Start`",
          "Once, after every object's `Awake` has already run, "
            + "but before the first `Update`",
          "Setup that leans on OTHER objects already being "
            + "initialized, not just your own fields",
        ],
        [
          "`Update`",
          "Every frame — commonly around 60 times a second, "
            + "though the exact rate varies by machine",
          "Input checks, per-frame movement, anything that "
            + "needs to react as fast as the screen redraws",
        ],
        [
          "`FixedUpdate`",
          "On a fixed physics clock, independent of how fast "
            + "frames are actually drawing",
          "Physics forces and Rigidbody movement — anything "
            + "handed to Unity's physics system",
        ],
        [
          "`OnDestroy`",
          "Once, when the object is destroyed or its scene "
            + "unloads",
          "Cleanup — the one place you're guaranteed a last "
            + "word before the object is gone",
        ],
      ],
      caption: [
        "Every row is a cue the stage manager calls. Nothing in your",
        "code ever triggers the call itself.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Awake vs. Start is the one row worth slowing down for",
        "",
        "\"Once, before any `Start`\" versus \"once, after every `Awake`\"",
        "sounds like a small wording difference. It's the difference",
        "between a script that works and one that reads a value a",
        "beat too early.",
        "",
        "Say `PlayerGatherer`'s `Awake` needs to read a starting wood",
        "count off `CampInventory`, and `CampInventory` sets that count",
        "in *its own* `Awake`. Which script's `Awake` runs first isn't",
        "something your code controls. If `PlayerGatherer` happens to",
        "go first, it reads `CampInventory`'s count before that count",
        "is set, and gets a stale default instead. The fix is the rule",
        "already hiding in the table above: use `Awake` only for what",
        "*this* object sets up alone, and save anything depending on",
        "*another* object for `Start` — by the time any `Start` runs,",
        "every object's `Awake` already has. This exact bug family gets",
        "its own field guide entry later, in lesson 8-1; for now, just",
        "recognize the shape of it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Watching one script live through its cues",
        "",
        "Here's a trimmed `PlayerGatherer` wired up with three of the",
        "cues from the table. Nothing calls `Awake`, `Start`, or",
        "`Update` anywhere in this file — that absence is the whole",
        "point. Follow it exactly like the stage manager would: once",
        "before the show, once right before curtain, then over and",
        "over for as long as the fox is on stage.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "PlayerGatherer, cue by cue",
      intro: [
        "The full script stays on screen throughout. Each step moves",
        "the spotlight to one moment in its life — first the two",
        "one-time cues, then two passes through the repeating one.",
      ].join("\n"),
      code: [
        "using UnityEngine;",
        "",
        "public class PlayerGatherer : MonoBehaviour",
        "{",
        "    public float moveSpeed = 4f;",
        "",
        "    private CharacterController controller;",
        "    private float distanceMoved = 0f;",
        "",
        "    void Awake()",
        "    {",
        "        controller = GetComponent<CharacterController>();",
        "        Debug.Log(\"Awake: found my CharacterController.\");",
        "    }",
        "",
        "    void Start()",
        "    {",
        "        Debug.Log(\"Start: ready to gather.\");",
        "    }",
        "",
        "    void Update()",
        "    {",
        "        float step = moveSpeed * Time.deltaTime;",
        "        distanceMoved = distanceMoved + step;",
        "        Debug.Log(\"Update: moved \" + step);",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [5, 8],
          title: "Two drawers, and nobody's opened them yet",
          text: [
            "`moveSpeed` starts at `4f` from the moment the script is",
            "written. `controller` and `distanceMoved` are declared but",
            "empty-handed — `controller` has no CharacterController yet,",
            "and `distanceMoved` sits at `0f`. Nothing below has run.",
            "This is just the drawers, unopened.",
          ].join("\n"),
        },
        {
          lines: [9, 13],
          title: "Cue one: Awake, fired once, early",
          text: [
            "The instant this GameObject exists in a loaded scene,",
            "Unity calls `Awake` — no line anywhere asks it to. Line 12",
            "reaches for this object's own CharacterController (2-1's",
            "`GetComponent<T>()`, scoped to this same GameObject) and",
            "stores it in `controller`. This is exactly the table's",
            "advice: `Awake` handles what this object sets up by itself.",
          ].join("\n"),
        },
        {
          lines: [15, 18],
          title: "Cue two: Start, fired once, right before the show",
          text: [
            "By the time `Start` runs, every object in the scene has",
            "already had its `Awake` called — including this one.",
            "`controller` is guaranteed filled in by now, so anything",
            "here could safely lean on it, or on another object's",
            "`Awake` work. This particular `Start` just announces",
            "readiness; it doesn't need to reach for anything yet.",
          ].join("\n"),
        },
        {
          lines: [19, 25],
          title: "Cue three, first time: Update on frame one",
          text: [
            "Now the repeating cue begins. Line 23 multiplies `moveSpeed`",
            "by `Time.deltaTime` — how long this one frame took, in",
            "seconds. Say this frame took a fortieth of a second:",
            "`4f * 0.025f` is `0.1f`. Line 24 adds that `0.1f` onto",
            "`distanceMoved`, taking it from `0f` to `0.1f`, and line 25",
            "logs the step this specific frame took.",
          ].join("\n"),
        },
        {
          lines: [19, 25],
          title: "Cue three, second time: Update fires again",
          text: [
            "Nothing called `Update` a second time on purpose — it's",
            "the stage manager's repeating \"go,\" arriving again on the",
            "very next frame. Say this frame is a touch slower, taking",
            "a thirtieth of a second: `4f * 0.033f` is about `0.133f`.",
            "That gets added to the running `distanceMoved` (now around",
            "`0.233f`), and a fresh `step` value logs. Same code, same",
            "method, two different `Time.deltaTime` readings because",
            "two different frames took two different amounts of time.",
          ].join("\n"),
        },
        {
          lines: [23, 23],
          title: "Why every AI movement script has this exact line",
          text: [
            "Multiply speed by `Time.deltaTime` and the fox covers the",
            "same real-world distance per second no matter how fast or",
            "slow frames are arriving. Drop the multiplication and use",
            "`moveSpeed` alone, and the fox would move a fixed amount",
            "*per frame* — sprinting on a fast machine and crawling on a",
            "slow one, for identical code. This one line is the fix, and",
            "it's why you'll see `speed * Time.deltaTime` in nearly",
            "every AI-written mover, in Foxfire or anywhere else.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "Time.deltaTime",
      body: [
        "**`Time.deltaTime`** is how many seconds the most recent",
        "frame took — usually a small fraction, like `0.016` on a",
        "smooth 60-frames-a-second machine, or `0.033` on a rougher",
        "30-frames-a-second one. It changes almost every frame, which",
        "is exactly the point: multiplying by it converts a *per-frame*",
        "amount into a *per-second* one, automatically correcting for",
        "however fast frames happen to be arriving right now.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Per second, not per frame — the whole point of deltaTime",
      body: [
        "The single most useful sentence in this lesson: **`Time.",
        "deltaTime` measures per second, never per frame.** `moveSpeed",
        "* Time.deltaTime` doesn't mean \"move `moveSpeed` units this",
        "frame\" — it means \"move `moveSpeed` units total across every",
        "frame in one second.\" A `moveSpeed` of `4f` means four units",
        "a second, full stop, regardless of frame rate — this is the",
        "\"fast machine, fast fox\" trap lesson 0-1 warned you games can",
        "fall into, and `deltaTime` is the fix baked into nearly every",
        "script that moves something over time.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Predict the order before you check it",
        "",
        "One fact from the table is worth testing on yourself before",
        "moving on: *every* object's `Awake` runs before *any* object's",
        "`Start`. It's tempting to assume Unity finishes one object",
        "completely — `Awake`, then `Start` — before moving to the",
        "next. It doesn't. Two scripts, two GameObjects, one scene:",
        "trace it below and see which grouping actually happens.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "public class PlayerGatherer : MonoBehaviour",
        "{",
        "    void Awake()",
        "    {",
        "        Debug.Log(\"Gatherer Awake\");",
        "    }",
        "",
        "    void Start()",
        "    {",
        "        Debug.Log(\"Gatherer Start\");",
        "    }",
        "}",
        "",
        "public class CampInventory : MonoBehaviour",
        "{",
        "    void Awake()",
        "    {",
        "        Debug.Log(\"Inventory Awake\");",
        "    }",
        "",
        "    void Start()",
        "    {",
        "        Debug.Log(\"Inventory Start\");",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "`PlayerGatherer` is attached to the fox, `CampInventory` to",
        "the camp — two different GameObjects, both already in the",
        "scene when it loads. Which describes what actually prints,",
        "in order, as the scene starts?",
      ].join("\n"),
      choices: [
        {
          text: [
            "Both `Awake` logs print, in either order — then both ",
            "`Start` logs print, in either order",
          ].join(""),
          correct: true,
          feedback: [
            "Right. Unity runs every object's `Awake` before it runs",
            "any object's `Start` — that grouping is guaranteed. But",
            "which of `PlayerGatherer` or `CampInventory` gets its",
            "`Awake` called first isn't something your script controls",
            "or should assume; Unity doesn't promise an order between",
            "separate objects, only the Awake-before-Start grouping.",
          ].join("\n"),
        },
        {
          text: [
            "\"Gatherer Awake\", \"Gatherer Start\", \"Inventory Awake\", ",
            "\"Inventory Start\"",
          ].join(""),
          correct: false,
          feedback: [
            "This assumes Unity finishes one object completely —",
            "`Awake` then `Start` — before touching the next one. It",
            "doesn't. Every object's `Awake` runs first, as a batch;",
            "only after that batch finishes does any `Start` begin. A",
            "script relying on this exact interleaving would break the",
            "moment object order changed.",
          ].join("\n"),
        },
        {
          text: [
            "\"Gatherer Awake\", \"Inventory Awake\", \"Gatherer Start\", ",
            "\"Inventory Start\" — always in exactly this order",
          ].join(""),
          correct: false,
          feedback: [
            "The *grouping* here is right — both Awakes before both",
            "Starts — but claiming this exact order every single run",
            "goes further than Unity promises. Which object's `Awake`",
            "fires first isn't guaranteed, so code shouldn't depend on",
            "`PlayerGatherer` specifically going before `CampInventory`.",
          ].join("\n"),
        },
        {
          text: "All four logs print in one line, since there's no delay",
          correct: false,
          feedback: [
            "Each `Debug.Log` still runs one at a time and prints its",
            "own line — there's no batching of separate calls into one",
            "line of console output. What's actually uncertain here is",
            "the *order* logs appear in, not whether they appear",
            "separately.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The one guarantee is the grouping: Unity calls `Awake` on",
        "every object in the scene before it calls `Start` on any of",
        "them. That's why a script that reads another object's state",
        "in `Awake` is gambling, but the same read in `Start` is safe —",
        "by then, every `Awake` has already run. What Unity does *not*",
        "promise is which of two separate objects gets its `Awake` (or",
        "its `Start`) called first relative to the other. Code that",
        "quietly depends on that ordering is exactly the lifecycle-race",
        "bug family lesson 8-1 catalogs later.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Update runs whether or not it has anything to do",
        "",
        "One more habit worth building now, before performance becomes",
        "its own lesson (module 8): `Update` fires every frame for",
        "every object that defines it, no exceptions, whether or not",
        "there's anything new to check. Put an expensive search —",
        "reaching across the whole scene for another object, say —",
        "inside `Update`, and you've asked for it sixty times a",
        "second, forever, even while nothing relevant has changed.",
        "",
        "You don't need to fix this today. Just notice it: if an AI",
        "drops a `GetComponent` call or a scene-wide search inside",
        "`Update`, ask whether that lookup could run once, in `Awake`,",
        "and get reused every frame instead of redone.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Your AI writes a script with a method called `Update`,",
            "and you never see any line that calls it. Why does it",
            "still run every frame?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Unity calls it automatically on every "
                + "MonoBehaviour that defines it — that's the whole "
                + "lifecycle contract",
              correct: true,
              feedback: [
                "Exactly. `Update` is a lifecycle method: you write it,",
                "correctly named, and Unity calls it every frame on its",
                "own. No line in your file ever needs to invoke it —",
                "that's the entire deal MonoBehaviour signs you up for.",
              ].join("\n"),
            },
            {
              text: "C# runs every method named Update automatically, "
                + "in any program",
              correct: false,
              feedback: [
                "That's not a general C# rule — a plain, non-Unity C#",
                "method named `Update` would never run on its own,",
                "exactly like `CampInventory`'s methods in lesson 1-7",
                "sat idle until something called them. This automatic",
                "calling is specifically Unity's MonoBehaviour contract.",
              ].join("\n"),
            },
            {
              text: "The compiler inserts a hidden call to Update when "
                + "it builds the script",
              correct: false,
              feedback: [
                "Nothing gets secretly written into your file. Unity's",
                "engine, while the game is running, is the one making",
                "the call directly — it recognizes the method by name",
                "on any attached MonoBehaviour and calls it each frame.",
              ].join("\n"),
            },
            {
              text: "It only runs because moveSpeed is a public field",
              correct: false,
              feedback: [
                "Whether a field is `public` or `private` has nothing",
                "to do with which methods the engine calls automatically.",
                "`Update` runs because of its exact name and its home on",
                "a MonoBehaviour — not because of anything about its",
                "fields.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the cliffhanger from lesson 1-7, resolved: in",
            "Unity, the engine becomes the caller of specially named",
            "methods on any attached MonoBehaviour. You write `Update`;",
            "Unity calls it, every frame, for as long as the object",
            "exists — no call line ever appears in your own files.",
          ].join("\n"),
        },
        {
          prompt: [
            "Put these in the order Unity actually calls them for a",
            "GameObject that's already in the scene when it loads.",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Awake, then Start, then Update (repeating)",
              correct: true,
              feedback: [
                "Right. `Awake` fires once, early. `Start` fires once,",
                "after every object's `Awake` has already run. `Update`",
                "then repeats every frame for the rest of the object's",
                "life. That order never changes.",
              ].join("\n"),
            },
            {
              text: "Start, then Awake, then Update (repeating)",
              correct: false,
              feedback: [
                "This has the two one-time cues backwards. `Awake` is",
                "the earlier one — it's meant for setup this object does",
                "on its own, before anything can safely assume other",
                "objects are ready. `Start` always comes after it.",
              ].join("\n"),
            },
            {
              text: "Update (repeating), then Awake, then Start",
              correct: false,
              feedback: [
                "`Update` can't run before the object has even finished",
                "its one-time setup. Both `Awake` and `Start` complete,",
                "at least once, before the very first `Update` call ever",
                "happens.",
              ].join("\n"),
            },
            {
              text: "Awake and Start fire together, then Update "
                + "(repeating)",
              correct: false,
              feedback: [
                "They're not simultaneous — they're two separate calls",
                "with every object's `Awake` finishing before any",
                "object's `Start` begins. \"Together\" blurs a distinction",
                "that matters: by `Start`, other objects' `Awake` work",
                "is already done; that's not true yet during `Awake`.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The fixed order is Awake, once — Start, once — then Update,",
            "over and over. Awake is for what an object sets up alone;",
            "Start is safe to lean on other objects because every Awake",
            "in the scene has already finished by then.",
          ].join("\n"),
        },
        {
          prompt: [
            "Based on the table, what's `FixedUpdate` for, and how "
              + "is",
            "it different from `Update`?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It runs on a steady physics clock, separate from "
                + "the display frame rate — used for physics forces "
                + "and Rigidbody movement",
              correct: true,
              feedback: [
                "Correct. `Update` ties to however fast frames are",
                "actually drawing, which can vary. `FixedUpdate` runs on",
                "its own fixed clock instead, which is why Unity's",
                "physics system leans on it for anything involving",
                "forces or a Rigidbody.",
              ].join("\n"),
            },
            {
              text: "It's just an older, deprecated name for Update",
              correct: false,
              feedback: [
                "Both are current, active lifecycle methods with",
                "different jobs — neither replaces the other. `Update`",
                "handles frame-rate-tied logic like input; `FixedUpdate`",
                "handles physics on its own separate, steady clock.",
              ].join("\n"),
            },
            {
              text: "It runs once, right before Update starts repeating",
              correct: false,
              feedback: [
                "That description fits `Start`, not `FixedUpdate`.",
                "`FixedUpdate` repeats too — on its own physics clock,",
                "running alongside `Update` for as long as the object",
                "exists, not just once at the start.",
              ].join("\n"),
            },
            {
              text: "It only runs when the object is a UI element, not "
                + "a physics one",
              correct: false,
              feedback: [
                "It's the reverse association — `FixedUpdate` is the",
                "physics-flavored cue, meant for Rigidbody forces and",
                "similar physics work, not UI. UI logic is far more",
                "likely to live in ordinary `Update`.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`Update` and `FixedUpdate` are both repeating cues, but on",
            "different clocks: `Update` follows the display's frame",
            "rate, and `FixedUpdate` runs on physics' own steady",
            "schedule — which is exactly why Rigidbody-based movement",
            "code reaches for `FixedUpdate` instead.",
          ].join("\n"),
        },
        {
          prompt: [
            "A Foxfire mover script reads `transform.position += ",
            "new Vector3(moveSpeed, 0, 0);` inside `Update`, with no",
            "`Time.deltaTime` anywhere. What will you actually see",
            "when you press Play on two different machines?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The fox moves faster on whichever machine runs "
                + "more frames per second",
              correct: true,
              feedback: [
                "Exactly the trap. Without `Time.deltaTime`, this line",
                "moves the fox a fixed amount every single frame,",
                "regardless of how long that frame took. More frames",
                "per second means more of these additions per second,",
                "which means faster movement — purely from hardware",
                "speed, not from any setting in the game.",
              ].join("\n"),
            },
            {
              text: "The fox moves at the same speed everywhere, "
                + "since moveSpeed is a fixed number",
              correct: false,
              feedback: [
                "A fixed `moveSpeed` only guarantees a consistent speed",
                "if it's paired with `Time.deltaTime` to convert it into",
                "a per-second amount. Left bare like this, it's added",
                "once per *frame*, and frame rate is exactly the thing",
                "that varies machine to machine.",
              ].join("\n"),
            },
            {
              text: "The code won't compile without Time.deltaTime "
                + "present",
              correct: false,
              feedback: [
                "This is completely valid, compiling C# — `Time.",
                "deltaTime` is an optional multiplier, not a required",
                "one. The problem here is a behavior bug at runtime, not",
                "anything the compiler would catch or complain about.",
              ].join("\n"),
            },
            {
              text: "Update won't fire at all without deltaTime "
                + "referenced somewhere in it",
              correct: false,
              feedback: [
                "`Update` fires every frame regardless of what's inside",
                "it — its schedule has nothing to do with whether the",
                "method happens to mention `Time.deltaTime`. It'll run",
                "just fine; it'll just move the fox at the wrong,",
                "frame-rate-dependent speed.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the exact bug the deltaTime callout warns about.",
            "Any per-frame movement math with no `Time.deltaTime` moves",
            "a fixed amount every frame instead of a fixed amount every",
            "second — so frame rate, not game design, ends up deciding",
            "how fast the fox actually moves.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reviewing an AI-written script, you spot a scene-wide",
            "object search — the kind of lookup 2-4 will cover in",
            "more depth — sitting inside `Update`. What's the concern,",
            "based on this lesson?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "That search now runs every single frame, forever, "
                + "even when nothing relevant has changed",
              correct: true,
              feedback: [
                "Right instinct. `Update` doesn't ask \"is this worth",
                "doing again?\" — it just runs, every frame, no matter",
                "what. A search that only needed to happen once now",
                "happens dozens of times a second for the entire life of",
                "the object, which is real, avoidable cost.",
              ].join("\n"),
            },
            {
              text: "Nothing — Update is the correct place for any code "
                + "that touches other GameObjects",
              correct: false,
              feedback: [
                "Update is the right place for things that genuinely",
                "need checking every frame, like input. A lookup whose",
                "answer doesn't change is a different case — it's a",
                "candidate for running once, likely in `Awake`, and",
                "reusing the result.",
              ].join("\n"),
            },
            {
              text: "The script won't compile, since Update can't call "
                + "other methods",
              correct: false,
              feedback: [
                "Update can call any method just like any other method",
                "can — there's no restriction like that. This is a",
                "runtime cost concern, not anything the compiler would",
                "flag.",
              ].join("\n"),
            },
            {
              text: "It's a scene-wiring problem, not a code problem, "
                + "so the AI can't be at fault",
              correct: false,
              feedback: [
                "This one's squarely a code choice — where a line of",
                "logic was placed, not anything about missing scene",
                "setup. Which lifecycle method a line of code lives in",
                "is entirely a code-half decision.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Anything inside `Update` pays its cost every frame, for",
            "the whole time the object is alive. Repeated, unchanging",
            "lookups are the classic candidate to move into `Awake`",
            "instead — do the work once, keep the answer, and let",
            "`Update` handle only what genuinely needs re-checking.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When an AI hands you a MonoBehaviour, sort its methods onto",
        "the schedule first: what's in `Awake`, what's in `Start`,",
        "what's in `Update`. That alone tells you when each chunk of",
        "logic actually fires — before you worry about what it does.",
        "- If a script reads another object's data, ask which cue it's",
        "in. Reading in `Awake` is a gamble; reading in `Start` is safe,",
        "because every object's `Awake` has already run by then.",
        "- Read `speed * Time.deltaTime` as \"units per second,\" not",
        "\"units per frame.\" If you see per-frame movement math with no",
        "`Time.deltaTime` anywhere nearby, that's worth flagging —",
        "ask your AI directly whether the motion is frame-rate",
        "independent.",
        "- When you spot an expensive lookup sitting inside `Update`,",
        "ask: \"does this need to happen every frame, or could it run",
        "once and get reused?\" That question alone catches a real",
        "share of AI-written performance mistakes before they ship.",
      ].join("\n"),
    },
  ],
};
