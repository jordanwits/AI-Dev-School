// Lesson 4-2 — The Unity Failure Catalog
// Module 4: How AI Writes Unity Code
// Assumes 0-1..0-3, all of module 1, all of module 2 (GetComponent/
// GameObject 2-1, MonoBehaviour lifecycle incl. Update every frame
// 2-2, [SerializeField]-overrides-code 2-3, FindFirstObjectByType /
// FindObjectOfType-as-stale-spelling / singleton-at-recognition 2-4,
// physics checklist 2-5, coroutines/events 2-6), all of module 3
// (scenes 3-1, prefabs 3-2, ScriptableObjects + overengineering
// smell 3-3, new Input System vs legacy Input.GetKey 3-4, the
// gather-a-resource case study 3-5), and 4-1 immediately before this
// lesson (AI reads .cs well, is blind to the editor half unless told,
// the context checklist, the NRE-from-an-unguarded-GetComponent
// pattern). NOT yet taught: Netcode/NGO (module 5+), RPCs,
// NetworkVariable, Steam — none of the six failure modes here lean
// on multiplayer; "manager sprawl" uses the singleton concept 2-4
// already introduced at recognition level, and "package-brain" uses
// the overengineering framing 3-3 already introduced. 4-3's two-gate
// verification and 4-4's diff ritual are NOT assumed — this lesson
// only teaches the six-mode taxonomy and the smell/question habit,
// not verification or diff review.
//
// Canon check (per docs/GAMEDEV-ADDENDUM.md): PlayerGatherer,
// CampInventory, CampHealth, ResourceNode, WaveSpawner, NightCreature
// all reused exactly as prior lessons named them. No new parallel
// systems invented.
//
// API-fidelity note (the #1 constraint per the addendum): every real
// API named is on the safe list — GetComponent<T>(), Update,
// FindFirstObjectByType<T>(), FindObjectOfType<T>() (flagged legacy),
// Input.GetKey (flagged legacy), CreateAssetMenu (recognition, no
// code). The ONE invented name in this file is
// `GetComponentInParentOrSelf<T>()` inside the spot-the-bug block,
// and it is called out explicitly, twice, as fake: once in the
// prompt's setup framing and once in the explanation, which also
// says why it's a plausible blend (Unity really does ship
// GetComponentInParent<T>() and GetComponentInChildren<T>(), and the
// invented name sits directly between them). It is never used
// outside that one block and never implied to be real anywhere else.

export default {
  id: "4-2",
  title: "The Unity Failure Catalog",
  minutes: 24,
  objectives: [
    "Name the six Unity-flavored AI failure modes by their smell, "
      + "not just their symptom",
    "Match a bug's fingerprint to the failure mode most likely "
      + "behind it",
    "Ask the one diagnostic question that separates each failure "
      + "mode from the other five",
    "Recognize a plausible but nonexistent Unity API on sight, "
      + "the way you'd catch a typo",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Lesson 4-1 showed you one very specific way an AI gets Unity",
        "wrong: it can't see your scene, so it guesses, and the guess",
        "sometimes misses. That's real, but it's only one entry in a",
        "much longer rap sheet. Ask five different AI tools for five",
        "different Unity features and you'll collect five different",
        "*flavors* of confident wrongness — and \"the AI can't see my",
        "scene\" won't explain most of them.",
        "",
        "This lesson is the field guide. Six failure modes, each with",
        "its own smell and its own fix, so that the next time",
        "something's off you're not staring at a wall of C# hoping",
        "inspiration strikes. You're running down a list.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why a catalog beats a gut feeling",
      body: [
        "\"Something seems off\" isn't a diagnosis — it's the feeling",
        "*before* one. Six named failure modes turn that feeling into",
        "a short checklist: is this old-API rot, or a scene it forgot",
        "to wire, or a script quietly re-running every frame? Each",
        "answer points at a different fix. Naming the mode first is",
        "what keeps you from patching the symptom and meeting the same",
        "bug again next week wearing a different hat.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The six modes, at a glance",
        "",
        "Here's the whole catalog. Don't try to memorize it in one",
        "pass — read it once now for the shape, then let the rest of",
        "the lesson fill in each row with a real Foxfire example.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Failure mode", "Smell", "Question to ask"],
      rows: [
        [
          "1. Hallucinated / deprecated API",
          "A method name that reads perfectly but doesn't exist, or "
            + "one Unity retired years ago",
          "Does this exact method exist on this exact type, in my "
            + "installed version?",
        ],
        [
          "2. Stale-version pattern",
          "Code that would've been correct advice in 2019 and reads "
            + "confidently today",
          "Is this how the *current* system does it, or how the old "
            + "one did?",
        ],
        [
          "3. Editor-blind fix",
          "\"Also go check/add/wire X in the Inspector\" buried in a "
            + "chat reply, easy to skim past",
          "Did I actually go *do* the editor-half step, or just read "
            + "past it?",
        ],
        [
          "4. Update-loop abuse",
          "A search, a lookup, or a log call sitting inside "
            + "`Update`, running 60 times a second for no reason",
          "Does this genuinely need to run *every frame*, or just "
            + "once, or on an event?",
        ],
        [
          "5. Manager sprawl",
          "A fresh singleton GameObject for every new feature, when "
            + "an existing manager already does the job",
          "Is there already a manager that could own this, one "
            + "method bigger?",
        ],
        [
          "6. Package-brain",
          "A third-party asset, plugin, or heavyweight pattern "
            + "suggested for something a 10-line method would solve",
          "What would the plain, boring version of this look like — "
            + "and why isn't that enough?",
        ],
      ],
      caption: [
        "Same shape every time: a smell you can spot without running",
        "anything, and one question that confirms or clears it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Mode 1: Hallucinated or deprecated API",
        "",
        "You ask your AI to grab a component from a NightCreature's",
        "parent in the hierarchy, and it writes",
        "`GetComponentInParentOrSelf<CampHealth>()`. It reads like a",
        "real Unity method — it even *sounds* like two real ones",
        "stitched together. It isn't. Unity ships",
        "`GetComponentInParent<T>()` and `GetComponentInChildren<T>()`.",
        "It does not ship anything with \"OrSelf\" in the name. Your",
        "project won't compile, and the error will look like gibberish",
        "if you don't already know to suspect the method name itself.",
        "",
        "The deprecated half of this mode is gentler but sneakier: a",
        "method that's real, still runs, and Unity has quietly marked",
        "obsolete. You met one already in lesson 2-4 —",
        "`FindObjectOfType<T>()` still compiles and still works, but",
        "`FindFirstObjectByType<T>()` is the current name. Nothing red",
        "warns you unless you know the history.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Hallucination",
      body: [
        "A **hallucination**, in AI terms, is output that's fluent",
        "and confident but not true — a method name, a class, an",
        "argument that was never real, generated because it *looks*",
        "like the pattern the AI has seen a thousand times. Unity code",
        "is especially exposed to this: the engine has hundreds of",
        "similarly-named methods (`GetComponent`, `GetComponentInChildren`,",
        "`GetComponentInParent`, `GetComponents`), and a name that",
        "blends two of them reads as perfectly plausible right up",
        "until the compiler disagrees.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Mode 2: Stale-version pattern",
        "",
        "This one compiles. That's what makes it worse. Your AI writes",
        "`if (Input.GetKey(KeyCode.E))` to check for the gather button",
        "— real code, real API, ran in thousands of shipped games. It's",
        "also the *old* Input Manager's way of asking, and lesson 3-4",
        "already showed you Foxfire runs on the new Input System",
        "instead. `Input.GetKey` only works at all if the legacy system",
        "is still enabled back in Project Settings — an editor-half",
        "toggle the AI has no way of checking. Training data is thick",
        "with years of tutorials written before the new system existed,",
        "and none of that code throws an error to tell you it's dated.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Modes 1 and 2 look identical from a distance",
      body: [
        "Both show up as \"this doesn't behave like current Unity.\"",
        "The split that matters: a hallucinated API usually **won't",
        "compile at all** — the name is simply wrong. A stale-version",
        "pattern usually **compiles and even runs**, because it was",
        "genuinely correct once; it's just answering yesterday's",
        "question. A red compiler error points at mode 1. Code that",
        "builds clean but behaves like an old tutorial points at",
        "mode 2.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Mode 3: Editor-blind fix",
        "",
        "This is 4-1's failure, renamed to take its place in the",
        "catalog. The code itself is often completely correct — the",
        "bug is that the reply buried a step you had to do *outside*",
        "the code, and it was easy to skim past. \"Add a Rigidbody to",
        "NightCreature in the Inspector, then this knockback method",
        "will work\" is one sentence in a longer answer. Copy the code,",
        "skip the sentence, and the feature silently does nothing —",
        "not because the C# is wrong, but because half the fix never",
        "left the chat window.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Mode 4: Update-loop abuse",
        "",
        "You learned in 2-2 that `Update` runs about sixty times a",
        "second, for as long as the GameObject is alive. That makes it",
        "a terrible place for anything expensive done out of habit.",
        "Ask an AI to make a WaveSpawner check the camp's health and it",
        "may write:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "WaveSpawner.cs — a search running every frame",
      code: [
        "private void Update()",
        "{",
        "    CampHealth health =",
        "        FindFirstObjectByType<CampHealth>();",
        "    if (health.CurrentValue <= 0)",
        "    {",
        "        Debug.Log(\"Camp has fallen.\");",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "`Update` (2-2) fires every frame — around 60 times "
            + "a second while this object is active.",
        },
        {
          line: 3,
          text: "A whole-scene search (2-4) that only ever needed to "
            + "run once, now repeated every single frame.",
        },
        {
          line: 6,
          text: "A `Debug.Log` inside that same loop fires the moment "
            + "health hits zero — and keeps firing every frame after, "
            + "flooding the console.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Nothing here is a hallucinated API or a stale pattern — every",
        "call is real and current. The smell is purely about *where*",
        "it's written: a search that should run once now runs sixty",
        "times a second, for a value that barely changes moment to",
        "moment. It'll work. It'll also cost real frame time for no",
        "reason, and the effect compounds the more scripts do it.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// CampHealth.CurrentValue starts at 100 and only",
        "// changes when a night creature deals damage.",
        "// This runs inside WaveSpawner.Update():",
        "CampHealth health = FindFirstObjectByType<CampHealth>();",
        "Debug.Log(\"Checked health: \" + health.CurrentValue);",
      ].join("\n"),
      prompt: [
        "The camp sits untouched at 100 health for a full ten-second",
        "stretch of gameplay — no creature has dealt damage yet. Roughly",
        "how many times does `\"Checked health: 100\"` print to the",
        "console during those ten seconds?",
      ].join("\n"),
      choices: [
        {
          text: "Around 600 times — once per frame, for every frame "
            + "in ten seconds",
          correct: true,
          feedback: [
            "Right. `Update` runs roughly 60 times a second (2-2), so",
            "ten untouched seconds means roughly 600 identical log",
            "lines — for a value that never changed once. The code is",
            "correct C#; the placement is the whole problem.",
          ].join("\n"),
        },
        {
          text: "Once — the value hasn't changed, so it only logs "
            + "the first time",
          correct: false,
          feedback: [
            "`Update` doesn't know or care whether a value changed —",
            "it just runs the method again, every frame, unconditionally",
            "(2-2). This code has no check for \"did anything change\";",
            "it searches and logs every single frame regardless.",
          ].join("\n"),
        },
        {
          text: "Ten times — once per second",
          correct: false,
          feedback: [
            "That would be true if this ran on a once-per-second timer.",
            "`Update` runs once per rendered *frame*, not once per",
            "second — and a frame is far shorter than a second, which",
            "is exactly why logging or searching inside it adds up so",
            "fast.",
          ].join("\n"),
        },
        {
          text: "Zero — FindFirstObjectByType only runs once per scene",
          correct: false,
          feedback: [
            "`FindFirstObjectByType<T>()` (2-4) runs fresh every time",
            "its line of code executes — it has no memory of having",
            "run before. Sitting inside `Update`, that line executes",
            "on every frame, searching the whole scene from scratch",
            "each time.",
          ].join("\n"),
        },
      ],
      explanation: [
        "This is mode 4 in one trace. `Update` fires roughly 60 times",
        "a second no matter what (2-2), so a scene-wide search plus a",
        "log call inside it runs — and prints — that often too, even",
        "while the value it's checking sits perfectly still. The fix",
        "isn't different code, it's a different *home* for this code:",
        "find the CampHealth reference once (Awake or a cached field),",
        "and only log when the value actually changes.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Mode 5: Manager sprawl",
        "",
        "Ask your AI for a fresh feature and its default instinct is",
        "often to build a fresh singleton to run it — a new GameObject",
        "with a script and a static `.Instance`, the pattern lesson 2-4",
        "named at recognition level. One singleton is a reasonable way",
        "to hold a true one-of-a-kind manager. Six of them, each",
        "spawned for a different small feature — a `WaveManager`, a",
        "`UIManager`, an `AudioManager`, a `ScoreManager` — when",
        "`CampInventory` or `CampHealth` could've grown one more method",
        "instead, is a project quietly filling up with tiny fiefdoms",
        "that all have to somehow talk to each other.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The manager-sprawl tell",
      body: [
        "You don't need to read deep logic to spot this one — the",
        "Hierarchy does it for you. Open it and count the objects with",
        "names ending in \"Manager\" or \"Controller.\" A handful of",
        "genuinely singular systems is normal. A dozen, each holding a",
        "handful of fields nobody else touches, is the smell. Ask your",
        "AI directly: \"could this new behavior live as a method on an",
        "existing manager instead of its own GameObject?\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Mode 6: Package-brain",
        "",
        "You ask for a way to save which resources the camp has",
        "gathered between play sessions, and your AI's first suggestion",
        "is a full save-system asset-store package with cloud sync",
        "hooks and a custom serialization pipeline. For Foxfire's",
        "actual need — a handful of ints written to a file — that's",
        "the overengineering smell lesson 3-3 already named for",
        "ScriptableObjects, showing up again in a new costume: reaching",
        "for a heavyweight, general-purpose tool before checking",
        "whether the boring, specific one already covers it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why AI leans toward the heavy answer",
      body: [
        "A big, well-known package shows up constantly in the AI's",
        "training data attached to *some* project that needed exactly",
        "that much power — so it's a genuinely common, plausible",
        "answer to reach for. What the AI can't judge is whether *your*",
        "project needs that much power today. That judgment call —",
        "\"how big is this problem, really?\" — is yours to make, and",
        "the honest first move is always asking for the plain version",
        "before the package.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The one habit that covers all six",
        "",
        "Notice the shape repeating across every row of the table:",
        "spot a smell, then ask one pointed question. You don't need a",
        "different investigation technique for each of the six — you",
        "need to recognize *which* smell you're looking at, because",
        "that tells you which question to ask next. A compile error on",
        "an unfamiliar method name sends you to mode 1's question. Code",
        "that builds but reads like an old forum post sends you to mode",
        "2's. That's the whole catalog: six smells, six questions, one",
        "habit of pausing to ask instead of assuming the AI already did.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "public class NightCreature : MonoBehaviour",
        "{",
        "    [SerializeField] private int contactDamage = 10;",
        "",
        "    private void OnCollisionEnter(Collision collision)",
        "    {",
        "        CampHealth health = collision.gameObject",
        "            .GetComponentInParentOrSelf<CampHealth>();",
        "        if (health == null)",
        "        {",
        "            return;",
        "        }",
        "        health.TakeDamage(contactDamage);",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "You asked your AI for a NightCreature that damages the camp",
        "on contact, whether the collision hits CampHealth directly or",
        "one of its child colliders. This looked right, but your AI",
        "editor immediately underlines one whole line in red — before",
        "you've even pressed Play. Click the line with the method name",
        "that doesn't exist.",
      ].join("\n"),
      buggyLines: [8],
      hint: [
        "Unity really does ship a method for checking a GameObject's",
        "own components AND its parents' — but the name isn't the one",
        "written here. What's it usually called, and what would you",
        "expect for checking children instead of parents?",
      ].join("\n"),
      explanation: [
        "`GetComponentInParentOrSelf<T>()` is not a real Unity API —",
        "it's mode 1, a hallucination, and a well-built one. Unity",
        "genuinely ships `GetComponentInParent<T>()` (checks this",
        "GameObject, then walks up its parents) and",
        "`GetComponentInChildren<T>()` (checks this GameObject, then",
        "walks down its children). The invented name sits exactly",
        "between those two real ones, which is exactly why it reads as",
        "plausible instead of obviously wrong. The fix is simply the",
        "real method that matches the intent — `GetComponentInParent`",
        "already checks the GameObject itself before walking upward,",
        "so no \"OrSelf\" was ever needed. This is the one place in the",
        "whole course this method name appears; don't carry it with",
        "you.",
      ].join("\n"),
      fixedCode: [
        "public class NightCreature : MonoBehaviour",
        "{",
        "    [SerializeField] private int contactDamage = 10;",
        "",
        "    private void OnCollisionEnter(Collision collision)",
        "    {",
        "        CampHealth health = collision.gameObject",
        "            .GetComponentInParent<CampHealth>();",
        "        if (health == null)",
        "        {",
        "            return;",
        "        }",
        "        health.TakeDamage(contactDamage);",
        "    }",
        "}",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Modes 1 and 2 are the two this sidebar actually changes.",
        "Claude Code can check the real signature of a Unity API",
        "against your installed package version instead of trusting",
        "training-data memory — ask it \"does",
        "`GetComponentInParentOrSelf` exist on GameObject in Unity 6?\"",
        "and it can verify rather than guess. It still can't tell you",
        "whether a manager-sprawl or package-brain suggestion is",
        "*right-sized* for your game — that judgment about your actual",
        "project stays yours.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Match the symptom to the failure mode",
      questions: [
        {
          prompt: [
            "Your AI writes `rb.AddForceSafe(direction)` for a",
            "knockback script. The moment you paste it in, your editor",
            "underlines that whole line in red, before you've pressed",
            "Play. Which failure mode is this?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Mode 1 — a hallucinated API",
              correct: true,
              feedback: [
                "Right. `AddForceSafe` doesn't exist on Rigidbody —",
                "`AddForce` does. A method name that reads plausibly but",
                "isn't real, caught by the compiler before anything even",
                "runs, is the fingerprint of mode 1.",
              ].join("\n"),
            },
            {
              text: "Mode 2 — a stale-version pattern",
              correct: false,
              feedback: [
                "A stale pattern is real code that *compiles and runs*,",
                "just answering an old question (like `Input.GetKey`",
                "under the new Input System). This method doesn't exist",
                "at all — the compiler rejects it outright, which is",
                "mode 1's signature, not mode 2's.",
              ].join("\n"),
            },
            {
              text: "Mode 4 — Update-loop abuse",
              correct: false,
              feedback: [
                "Update-loop abuse is about *where* correct code sits —",
                "an expensive call running every frame instead of once.",
                "This bug is about the method name itself never having",
                "existed, which is a compile-time problem, not a",
                "placement one.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A red underline before Play even starts is the cleanest",
            "signal of mode 1: the name itself is wrong, not just",
            "outdated or badly placed.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI's reply ends with: \"...and this will work once",
            "you drag a CampHealth reference into the new slot in the",
            "Inspector.\" You copy the code, skip that sentence, hit",
            "Play, and the feature does nothing — no errors anywhere.",
            "Which mode?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Mode 3 — an editor-blind fix",
              correct: true,
              feedback: [
                "Exactly. The code was fine; the fix needed an editor-",
                "half step stated in prose, easy to skim past. No error",
                "shows because the C# is completely valid — it's just",
                "waiting on a reference nobody ever dragged in.",
              ].join("\n"),
            },
            {
              text: "Mode 6 — package-brain",
              correct: false,
              feedback: [
                "Package-brain is about reaching for an oversized tool",
                "for a small problem — an asset-store plugin where a",
                "short method would do. Nothing here is oversized; it's",
                "a small, correct step that lived in the chat window",
                "instead of your project.",
              ].join("\n"),
            },
            {
              text: "Mode 5 — manager sprawl",
              correct: false,
              feedback: [
                "Manager sprawl is about too many singleton managers",
                "competing to own the same job. There's no new manager",
                "here at all — just a missing Inspector wiring step that",
                "got buried in the reply's last sentence.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Compiles clean, does nothing, no errors anywhere\" almost",
            "always means a step happened in the chat and never made it",
            "into your actual project — the editor-blind fingerprint.",
          ].join("\n"),
        },
        {
          prompt: [
            "You open the Hierarchy and count nine GameObjects whose",
            "names end in \"Manager,\" each holding two or three fields",
            "that only that one script ever touches. Which mode does",
            "this describe?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Mode 5 — manager sprawl",
              correct: true,
              feedback: [
                "Right. Nine tiny singleton managers, each guarding a",
                "sliver of state nobody else needs, is the exact smell:",
                "small features each getting their own fiefdom instead",
                "of joining an existing manager.",
              ].join("\n"),
            },
            {
              text: "Mode 2 — a stale-version pattern",
              correct: false,
              feedback: [
                "Stale-version patterns are about *old APIs* still",
                "working today (legacy Input, deprecated Find calls) —",
                "nothing here is about API age. It's about how many",
                "separate manager GameObjects a project has accumulated.",
              ].join("\n"),
            },
            {
              text: "Mode 1 — a hallucinated API",
              correct: false,
              feedback: [
                "A hallucinated API is a fake method name; this symptom",
                "lives entirely in the Hierarchy's object count, not in",
                "any one method call. Nothing here needs to fail to",
                "compile for this smell to be real.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Manager sprawl is the one mode you can often spot from",
            "the Hierarchy alone, without reading a line of C# — count",
            "the singleton-shaped GameObjects and ask whether each",
            "really needed its own.",
          ].join("\n"),
        },
        {
          prompt: [
            "You asked for a simple daily login streak counter. Your",
            "AI's answer opens with installing a full analytics SDK",
            "and wiring up a cloud dashboard. What's the fastest way to",
            "check whether this is mode 6, package-brain, versus a",
            "genuinely justified suggestion?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Ask what the plain version — one int, one save "
                + "file — would look like, and whether that's really "
                + "not enough",
              correct: true,
              feedback: [
                "Exactly the question from the catalog. If a single int",
                "saved to disk plainly covers a login streak, the SDK is",
                "solving a problem you don't have yet. Asking for the",
                "boring version first is how you find out.",
              ].join("\n"),
            },
            {
              text: "Check whether the SDK is a well-known, popular "
                + "package",
              correct: false,
              feedback: [
                "Popularity tells you the tool is well-built, not that",
                "it's *right-sized* for a one-int counter. Package-brain",
                "isn't about a package being bad — it's about reaching",
                "for something heavyweight before checking if a plain",
                "answer already covers it.",
              ].join("\n"),
            },
            {
              text: "Check whether the SDK's methods actually exist "
                + "in its current version",
              correct: false,
              feedback: [
                "That check matters, but it's mode 1's question,",
                "aimed at a fake API name — a different smell entirely.",
                "Here nothing's alleged to be fake; the SDK is presumably",
                "real. The question is whether it's overkill for what",
                "you asked.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Package-brain's fix is always the same question: what",
            "does the small, boring version look like, and is there a",
            "real reason it's not enough? Most of the time, for a",
            "single counter, there isn't one.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate says: \"this script has run fine for months,",
            "but I just noticed it's been calling",
            "`FindFirstObjectByType<CampInventory>()` inside `Update`",
            "this whole time.\" No errors, no crashes — just a search",
            "running every frame for a reference that never changes.",
            "Which mode, and why isn't it mode 1 or 2?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Mode 4, Update-loop abuse — the API is real and "
                + "current, the problem is only where it's called",
              correct: true,
              feedback: [
                "Exactly right. `FindFirstObjectByType<T>()` is a real,",
                "current API (2-4) — nothing fake, nothing outdated.",
                "The bug is purely placement: a search that only ever",
                "needed to run once is instead running roughly 60 times",
                "a second inside `Update`.",
              ].join("\n"),
            },
            {
              text: "Mode 1, since FindFirstObjectByType is suspicious",
              correct: false,
              feedback: [
                "`FindFirstObjectByType<T>()` is entirely real and is",
                "in fact the *current*, correct spelling (2-4) — it's",
                "the deprecated `FindObjectOfType` that would be worth",
                "flagging. Nothing about the method name itself is the",
                "problem here.",
              ].join("\n"),
            },
            {
              text: "Mode 2, since it's been running for months so it "
                + "must be an old pattern",
              correct: false,
              feedback: [
                "Age of the *bug* isn't the same as age of the *API*.",
                "`FindFirstObjectByType` is current regardless of how",
                "long this script has existed. Stale-version patterns",
                "are about which era an API is from, not how long a bug",
                "has quietly sat in your project.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The API being real and current is exactly what rules out",
            "modes 1 and 2 here — leaving placement as the only",
            "remaining explanation, which is mode 4's whole definition.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Keep the six-mode table nearby, mentally: a red compiler",
        "error on a method name is mode 1; code that builds but reads",
        "like an old tutorial is mode 2; a feature that does nothing",
        "with zero errors is often mode 3.",
        "- Before trusting an unfamiliar method name, ask the mode-1",
        "question out loud: \"does this exact method exist on this",
        "exact type, in my installed version?\" A confident name isn't",
        "proof of a real one.",
        "- Skim the Hierarchy for manager sprawl the way you'd skim a",
        "closet for clothes you never wear — count the singleton-shaped",
        "GameObjects and ask whether each one earned its own script.",
        "- When an AI's first move is a package, a plugin, or a whole",
        "subsystem, ask for the plain version first. Most of the time",
        "the boring answer was already enough.",
      ].join("\n"),
    },
  ],
};
