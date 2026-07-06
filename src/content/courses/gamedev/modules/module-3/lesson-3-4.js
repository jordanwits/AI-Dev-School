// Lesson 3-4 — Input and UI: The Player-Facing Layer
// Module 3: The Unity Project: Scenes, Prefabs, Assets
// Assumes 0-1..0-3, all of module 1, all of module 2 (GameObjects/
// components, GetComponent scoped to one GameObject, the
// MonoBehaviour lifecycle and Awake/Start/Update ordering,
// Time.deltaTime), and 3-1..3-3 (scenes/hierarchy, prefabs as the
// class/instance rhyme, ScriptableObjects at recognition). Does
// NOT assume [SerializeField] gets its own lesson yet in this
// fan-out pass — fields here are plain public, exactly as module 1
// already taught, matching how 2-1/2-2 wrote their samples.
// NO physics/collision detail (2-5 territory) and NO NGO/network
// material (module 5) — CampInventory here is the plain 1-7/1-6
// class, not yet a NetworkBehaviour.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): the new Input
// System is shown via the PlayerInput component's message-sending
// behavior — an OnGather(InputValue value) callback, mirroring the
// curriculum brief's own OnMove(InputValue value) example. This is
// a real, current Unity Input System pattern (ground truth: Unity
// 6, the new Input System). The legacy Input.GetKey sample is
// flagged explicitly as stale training data per the addendum's
// rule 3, and the prose states it only fires if the old Input
// Manager is enabled in Player Settings — a project-level editor
// setting, not a code fact. UI is shown at recognition level: a
// Canvas, a Button component, and a generic "UI label" (no
// TextMeshPro-vs-Text commitment, since that specific naming
// varies and isn't this lesson's point). No invented API names.

export default {
  id: "3-4",
  title: "Input and UI: The Player-Facing Layer",
  minutes: 24,
  objectives: [
    "Read a new-Input-System action callback and say which "
      + "editor-half asset it depends on",
    "Recognize legacy Input.GetKey code as stale training data, "
      + "and explain the project setting that decides if it even runs",
    "Trace a UI button's OnClick to the method it calls, whether "
      + "wired in the Inspector or bound in code",
    "Follow one player action across scripts and the UI, and "
      + "name which half each step lives in",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your fox stands next to a tree, you press E, and nothing",
        "happens. You ask your AI to fix it. It reads your gathering",
        "script, finds nothing wrong, and says the code is correct.",
        "It might be telling the truth — because \"press E and gather\"",
        "was never one script. It's a relay race: something has to",
        "notice the key, something has to run the gathering logic,",
        "something has to update the resource count, and something",
        "has to redraw the number on screen. Four handoffs, and any",
        "one of them can be the broken link while the other three",
        "are flawless.",
        "",
        "This lesson reads that whole relay, baton by baton. By the",
        "end you'll be able to look at \"pressing E does nothing\" and",
        "know exactly which handoff to check first — instead of",
        "asking your AI to keep rewriting a script that was never",
        "the problem.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A key press is a rumor until something official reports it",
        "",
        "Think about how a tip reaches a newsroom. Someone on the",
        "street sees something happen — that's the raw event, a",
        "finger touching a key. It's worthless to the newsroom until",
        "a specific desk is assigned to listen for exactly that kind",
        "of tip, write it up in the paper's standard format, and hand",
        "that write-up to an editor who knows what to do with it. The",
        "raw event and the official report are two different things,",
        "and everything downstream only ever reacts to the report.",
        "",
        "Unity's **new Input System** is that assigned desk. It's a",
        "Unity package (installed like any other, per lesson 1-1's",
        "project tree) whose whole job is: listen for raw hardware —",
        "keys, gamepad sticks, mouse clicks — and turn each one into a",
        "clean, named report your scripts can react to. That named",
        "report is called an **action**.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Action",
      body: [
        "An **action** is a named event the Input System reports —",
        "`Gather`, `Move`, `Jump` — completely separate from any one",
        "physical key. An action is bound to whatever hardware you",
        "choose (E on keyboard, a gamepad button, both at once); your",
        "script only ever asks about the action by name, never about",
        "the raw key. Rename the binding from E to F later, and every",
        "script that reacts to `Gather` keeps working untouched.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the desk assignments actually live",
        "",
        "Here's the part that matters for reading AI-written Unity",
        "code: the list of actions, and which physical keys feed each",
        "one, is not written in any `.cs` file. It's an **Input",
        "Actions asset** — a file you build with clicks in the Unity",
        "editor, listing action names and their bindings. That makes",
        "it editor-half, in the same sense as the Inspector values",
        "from lesson 2-3: your AI can often see the asset's raw file",
        "if you paste or share it, but it usually never opens the",
        "editor UI where you actually build one, and can't infer your",
        "bindings from the C# alone.",
        "",
        "A `PlayerInput` **component**, attached to your fox alongside",
        "the components from 2-1, is what connects that asset to your",
        "actual gathering script. One editor-half asset, one component",
        "wiring it in — and then, finally, code.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is worth an editor-half flag at all",
      body: [
        "An AI can write a flawless `OnGather` method and still hand",
        "you a fox that never gathers, because the actions asset has",
        "no `Gather` action, or `PlayerInput` isn't attached, or the",
        "action exists but nothing's bound to E. None of that shows up",
        "as red text. It's 0-2's silent editor-half failure, with a",
        "keyboard for a hinge.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The code side of the handshake",
        "",
        "On the code side, one common pattern is a `PlayerInput`",
        "component that calls a method on your script automatically,",
        "matching the action's name — no manual event subscription",
        "needed. Name an action `Gather` in the asset, name a method",
        "`OnGather` in your script, and `PlayerInput` connects them for",
        "you. Here's that pattern on the Foxfire fox.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "PlayerGatherer.cs — new Input System",
      code: [
        "using UnityEngine;",
        "using UnityEngine.InputSystem;",
        "",
        "public class PlayerGatherer : MonoBehaviour",
        "{",
        "    public float gatherRange = 2f;",
        "",
        "    public void OnGather(InputValue value)",
        "    {",
        "        if (!value.isPressed)",
        "        {",
        "            return;",
        "        }",
        "        Debug.Log(\"Gather action received.\");",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 2,
          text: "A second `using` — this script now borrows from "
            + "the Input System package (1-1's shopping-list idea).",
        },
        {
          line: 8,
          text: "The name is the whole contract: `PlayerInput` "
            + "calls this because an action named `Gather` exists "
            + "in the actions asset. Rename either side and the "
            + "connection breaks silently.",
        },
        {
          line: 10,
          text: "`InputValue` reports the action's current state. "
            + "`isPressed` guards against reacting to the moment "
            + "you *release* E, not just the moment you press it.",
        },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "The name is the wire — and nothing checks it for you",
      body: [
        "`OnGather` only ever runs because a string, `\"Gather\"`,",
        "matches on both sides: the action's name in the asset, and",
        "this method's name in code. Nothing in either half warns you",
        "if they drift — rename the action to `Harvest` in the editor",
        "and forget to rename `OnGather`, and this method stops being",
        "called. No error, no crash. It goes quiet, exactly like the",
        "empty `doorHinge` slot from lesson 0-2.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The version your AI might reach for instead",
        "",
        "Ask an AI for \"input handling in Unity\" without saying which",
        "system, and you have real odds of getting the **old** way",
        "instead — a style still floating around in years of forum",
        "answers, tutorials, and (per this course's addendum) an AI's",
        "own training data. It reads like a short, clean recipe, which",
        "is exactly why it's everywhere:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "PlayerGatherer.cs — legacy Input Manager (stale)",
      code: [
        "void Update()",
        "{",
        "    if (Input.GetKeyDown(KeyCode.E))",
        "    {",
        "        Debug.Log(\"Gather action received.\");",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 3,
          text: "`Input.GetKeyDown` polls a specific hardware key, "
            + "`E`, directly — no action, no asset, no named layer "
            + "of indirection at all.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Both snippets print the same log at the same moment the",
        "player presses E. Read side by side, they look like two",
        "equally valid ways to spell one idea — which is exactly the",
        "trap. They're not interchangeable, and only one of them",
        "reflects how a modern Foxfire project is actually set up.",
      ].join("\n"),
    },
    {
      type: "compare",
      left: {
        label: "Legacy: Input.GetKey (stale training data)",
        code: [
          "void Update()",
          "{",
          "    if (Input.GetKeyDown(KeyCode.E))",
          "    {",
          "        Debug.Log(\"Gathering.\");",
          "    }",
          "}",
        ].join("\n"),
        lang: "csharp",
      },
      right: {
        label: "Current: new Input System action callback",
        code: [
          "public void OnGather(InputValue value)",
          "{",
          "    if (!value.isPressed)",
          "    {",
          "        return;",
          "    }",
          "    Debug.Log(\"Gathering.\");",
          "}",
        ].join("\n"),
        lang: "csharp",
      },
      caption: [
        "Same intent, two eras. The left checks one hardware key by",
        "name, every single frame, inside `Update` — it works only if",
        "the *old* Input Manager is switched on for the project, a",
        "setting in Player Settings (editor half, not a code fact),",
        "and Unity 6 projects on the new system usually don't have it",
        "on. The right reacts to a named action, runs only when",
        "`PlayerInput` reports it, and depends on that action existing",
        "in an actions asset instead of a hardcoded key. If your AI",
        "hands you the left column, that's a strong signal it's",
        "echoing older material — ask it to confirm which input system",
        "your project actually uses before you trust the answer.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## UI is the same relay, one more leg",
        "",
        "Gathering by keyboard is one path onto the same finish line;",
        "clicking a UI button is another. A **Canvas** is the",
        "GameObject that holds all your on-screen UI — buttons,",
        "labels, panels — rendered flat over the game instead of",
        "existing in the 3D world. A **Button** is a component you",
        "attach to a UI GameObject, and like every component from",
        "lesson 2-1, it does nothing by itself. Something has to be",
        "wired to its **OnClick**, the moment it gets pressed.",
        "",
        "That wiring happens one of two ways, and reading which one",
        "an AI used tells you where to go looking when a button seems",
        "dead.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Where OnClick is wired", "What that looks like",
        "Where to check when it's silent"],
      rows: [
        [
          "In the Inspector",
          "A drag-and-dropped GameObject and method name sitting "
            + "in the Button component's OnClick list — you'd see "
            + "it as a filled-in slot, not a line of code",
          "Editor half: is a target object even assigned, and is "
            + "the right method picked from its dropdown?",
        ],
        [
          "In code",
          "A script calls `myButton.onClick.AddListener(...)`, "
            + "usually in `Start` — a real, readable line",
          "Code half: does that line actually run, and on the "
            + "right Button reference?",
        ],
      ],
      caption: [
        "Same event, same OnClick — the only question is which half",
        "did the wiring. An AI reading only your `.cs` files can",
        "usually tell you about the second row and knows nothing",
        "about the first.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "An Inspector-wired button looks like dead code",
      body: [
        "Search a script for anywhere `GatherButton_OnClick` gets",
        "called, find nothing, and it's tempting to assume the method",
        "is unused — a leftover the AI forgot to hook up. If OnClick",
        "was wired in the Inspector instead, the call genuinely lives",
        "in the editor half and will never appear as a line of C#.",
        "\"No caller in the code\" isn't always a bug here; check the",
        "Button's Inspector before you delete anything.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Following one press all the way to the number changing",
        "",
        "Time to run the whole relay, leg by leg. Below is a trimmed",
        "but complete version of the chain: `PlayerGatherer` receives",
        "the `Gather` action, asks `CampInventory` to add wood, and a",
        "small `CampUI` script listens for that change and refreshes",
        "a label. Three scripts, one Inspector-wired reference, and a",
        "UI label — the entire distance from a key press to a number",
        "changing on screen.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "Press E, watch the number move",
      intro: [
        "Read top to bottom once for shape, then follow the steps —",
        "each one is a leg of the relay, in the order it actually",
        "runs at Play, not the order the files happen to sit in your",
        "project.",
      ].join("\n"),
      code: [
        "using UnityEngine;",
        "using UnityEngine.InputSystem;",
        "",
        "public class PlayerGatherer : MonoBehaviour",
        "{",
        "    public CampInventory camp;",
        "",
        "    public void OnGather(InputValue value)",
        "    {",
        "        if (!value.isPressed || camp == null)",
        "        {",
        "            return;",
        "        }",
        "        camp.AddResource(\"wood\", 1);",
        "    }",
        "}",
        "",
        "public class CampInventory : MonoBehaviour",
        "{",
        "    public int Wood { get; private set; }",
        "",
        "    public event System.Action OnWoodChanged;",
        "",
        "    public void AddResource(string kind, int amount)",
        "    {",
        "        if (kind == \"wood\")",
        "        {",
        "            Wood = Wood + amount;",
        "            OnWoodChanged?.Invoke();",
        "        }",
        "    }",
        "}",
        "",
        "public class CampUI : MonoBehaviour",
        "{",
        "    public CampInventory camp;",
        "    public UnityEngine.UI.Text woodLabel;",
        "",
        "    void Start()",
        "    {",
        "        camp.OnWoodChanged += RefreshLabel;",
        "    }",
        "",
        "    void RefreshLabel()",
        "    {",
        "        woodLabel.text = \"Wood: \" + camp.Wood;",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [4, 6],
          title: "Leg 0: the fox already knows its camp",
          text: [
            "`camp` is a plain field, `public` like module 1 taught,",
            "wired in the Inspector — the editor-half connection from",
            "0-2, now doing real work. Before any key is ever pressed,",
            "this reference has to already point at a real",
            "`CampInventory`, or the whole relay stalls at leg one.",
          ].join("\n"),
        },
        {
          lines: [8, 15],
          title: "Leg 1: E is pressed, PlayerInput calls OnGather",
          text: [
            "This is where the last section left off. You press E,",
            "the actions asset reports the `Gather` action,",
            "`PlayerInput` calls `OnGather` by name. Line 10's guard",
            "checks two things at once: is this actually a press (not",
            "a release), and is `camp` actually wired? Only if both",
            "hold does line 14 fire — one method calling another,",
            "exactly the \"who calls what\" thread from lesson 1-7.",
          ].join("\n"),
        },
        {
          lines: [18, 30],
          title: "Leg 2: CampInventory updates and announces it",
          text: [
            "`AddResource` is 1-7's `CampInventory` idea, grown up:",
            "same job, filing a resource by name. New this time is",
            "line 22, `OnWoodChanged` — a C# **event**, a list of",
            "methods to call whenever this camp's wood total changes.",
            "Line 27 bumps `Wood`, then line 28 fires that event.",
            "`CampInventory` doesn't know or care who's listening; it",
            "just announces \"wood changed\" and moves on.",
          ].join("\n"),
        },
        {
          lines: [34, 42],
          title: "Leg 3: CampUI subscribes, once, in Start",
          text: [
            "`CampUI` holds its own reference to the same `camp` and",
            "a `woodLabel` — the on-screen UI text, wired in the",
            "Inspector like the button labels from the table above.",
            "Line 41, in `Start` (2-2's safe cue for leaning on other",
            "objects), reads `camp.OnWoodChanged += RefreshLabel;` —",
            "\"when that event fires, call my RefreshLabel too.\" This",
            "runs once, before any gathering happens.",
          ].join("\n"),
        },
        {
          lines: [44, 48],
          title: "Leg 4: the label actually changes",
          text: [
            "Because of leg 3's subscription, `RefreshLabel` runs the",
            "instant `OnWoodChanged` fires back in `AddResource`. Line",
            "46 rebuilds `woodLabel.text` from the camp's current",
            "`Wood` — not a value it stored itself, but a fresh read",
            "every time. This is the leg a player actually sees: text",
            "on screen ticking up.",
          ].join("\n"),
        },
        {
          lines: [1, 48],
          title: "The whole relay, named",
          text: [
            "Press E (hardware) → `PlayerInput` reports the `Gather`",
            "action (editor-half asset) → `OnGather` runs (code) →",
            "`CampInventory.AddResource` updates `Wood` and fires an",
            "event (code) → `CampUI.RefreshLabel` runs because it",
            "subscribed (code) → the label's `.text` changes (visible",
            "result). Five links; every single one has to hold.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "\"Pressing E does nothing\" spans an actions asset, a",
        "component wiring, three scripts, and an Inspector-dragged",
        "label — most of it invisible to an AI reading only your",
        "`.cs` files. Claude Code paired with the Unity MCP can",
        "inspect the actual GameObjects: is `PlayerInput` attached,",
        "is `camp` filled in on both `PlayerGatherer` and `CampUI`,",
        "is `woodLabel` pointing at a real Text object. That turns",
        "five blind guesses into one targeted look at the scene.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the newsroom picture runs out of road",
        "",
        "One seam worth naming: a real newsroom desk has judgment — it",
        "can decide a tip is worth a follow-up call even if the",
        "write-up format doesn't quite fit. The Input System has none.",
        "It matches action names to method names exactly, or it",
        "doesn't fire the method at all. There's no \"close enough.\"",
        "That rigidity is exactly why a one-character rename on either",
        "side is enough to silently break leg one of the whole relay",
        "— and why reading the *names* on both sides, carefully, is",
        "the actual skill here, not memorizing the API.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "An AI hands you this script, in a brand-new Unity 6",
            "project on the new Input System, with the old Input",
            "Manager left switched off. What happens when you press E?",
          ].join("\n"),
          code: [
            "void Update()",
            "{",
            "    if (Input.GetKeyDown(KeyCode.E))",
            "    {",
            "        Debug.Log(\"Gather action received.\");",
            "    }",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Nothing — that code path is silently inactive "
                + "with the old system off",
              correct: true,
              feedback: [
                "Right. `Input.GetKeyDown` belongs to the old Input",
                "Manager. With that system switched off at the project",
                "level, calls into it don't crash — they just don't",
                "report a real key state, so the `if` never sees `E`",
                "as pressed. Compiles clean, does nothing.",
              ].join("\n"),
            },
            {
              text: "It gathers normally — any key-checking code "
                + "works regardless of settings",
              correct: false,
              feedback: [
                "The old-style API depends on the old Input Manager",
                "being enabled, and that's a project setting, not a",
                "given. A Unity 6 project built for the new system",
                "commonly has that switch off, which quietly strands",
                "any code still written against the old one.",
              ].join("\n"),
            },
            {
              text: "The project fails to compile",
              correct: false,
              feedback: [
                "This is a runtime behavior gap, not a build failure.",
                "`Input.GetKeyDown` is a real, valid method call — it",
                "compiles fine. The problem only shows up in play mode,",
                "as a key that quietly does nothing.",
              ].join("\n"),
            },
            {
              text: "Unity automatically converts it to the new "
                + "Input System at runtime",
              correct: false,
              feedback: [
                "There's no automatic translation between the two",
                "systems. Each one is a separate way of reading input;",
                "code written for one doesn't get rewritten on the fly",
                "to work with the other.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the stale-data trap in miniature. The legacy",
            "call isn't broken syntax — it's a real API that depends",
            "on a project setting (the old Input Manager) many",
            "current projects don't have on. Silent, not loud, which",
            "is exactly why it's worth recognizing on sight.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the walkthrough, why does `CampInventory` fire",
            "`OnWoodChanged` instead of calling `CampUI.RefreshLabel`",
            "directly?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "So CampInventory doesn't need to know CampUI "
                + "exists at all — it just announces a change and "
                + "lets anyone interested react",
              correct: true,
              feedback: [
                "Right. An event is a one-to-many announcement.",
                "`CampInventory` stays focused on inventory and never",
                "mentions UI; `CampUI` is the one that opts in, by",
                "subscribing. Add a second listener later — an",
                "achievement check, say — and `CampInventory` never",
                "has to change.",
              ].join("\n"),
            },
            {
              text: "Because calling a method directly across two "
                + "classes isn't allowed in C#",
              correct: false,
              feedback: [
                "It's completely allowed — lesson 1-7's `CanAfford`",
                "called `CountOf` directly, and that pattern works",
                "across classes too, given a reference. The event is a",
                "design choice for looser coupling, not a language",
                "restriction.",
              ].join("\n"),
            },
            {
              text: "Because RefreshLabel is private and CampInventory "
                + "can't reach it",
              correct: false,
              feedback: [
                "`RefreshLabel`'s privacy isn't the reason — subscribing",
                "with `+=` is exactly how private methods get called",
                "from outside their own class without being made",
                "public. The real reason is keeping CampInventory",
                "ignorant of who's listening.",
              ].join("\n"),
            },
            {
              text: "Events run faster than an ordinary method call",
              correct: false,
              feedback: [
                "Speed isn't the motivation here — an event still just",
                "calls the subscribed methods, with a small amount of",
                "extra bookkeeping, not less. The reason is decoupling:",
                "the inventory doesn't need a reference to the UI.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Events let one class announce a fact without knowing who,",
            "if anyone, cares. `CampInventory` changes; `CampUI`",
            "chose, in `Start`, to listen. That's a looser, more",
            "flexible connection than a hardcoded direct call.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your fox stops gathering. You check the console — no",
            "errors at all, not even a warning. Based on this lesson,",
            "which of these is worth ruling out FIRST, before touching",
            "any code?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Whether the action name in the actions asset "
                + "still matches the method name in the script",
              correct: true,
              feedback: [
                "Exactly the lesson's warning. A mismatch between the",
                "action's name and the callback's name produces zero",
                "console output — it's a silent, editor-half-meets-",
                "code-half failure. \"No errors at all\" is precisely",
                "what a naming drift like this looks like.",
              ].join("\n"),
            },
            {
              text: "Whether AddResource has a typo in its arithmetic",
              correct: false,
              feedback: [
                "A typo in arithmetic usually still runs — it just",
                "computes a wrong number, and you'd typically notice",
                "some change, just an incorrect one. Total silence",
                "with zero console output points earlier in the",
                "relay, at whether OnGather ever gets called.",
              ].join("\n"),
            },
            {
              text: "Whether CampInventory.cs has a compile error",
              correct: false,
              feedback: [
                "A compile error would stop the whole project from",
                "running and would show up as loud red text before",
                "Play even starts. The scenario says no errors at",
                "all — so the code compiles; the failure is silent,",
                "which points at wiring, not syntax.",
              ].join("\n"),
            },
            {
              text: "Whether the CampUI script's class declaration is "
                + "spelled correctly",
              correct: false,
              feedback: [
                "A misspelled class name is a compile error you'd see",
                "immediately, not a silent runtime gap. This symptom —",
                "clean console, dead feature — is the signature of a",
                "name mismatch or missing wiring, not broken syntax.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Silence with zero errors is the fingerprint of a name",
            "or wiring mismatch, not a code bug. The relay's very",
            "first leg — does OnGather even get called — is the",
            "cheapest thing to rule out before chasing anything",
            "downstream.",
          ].join("\n"),
        },
        {
          prompt: [
            "A `Button` component's OnClick list is empty in the",
            "Inspector, but somewhere in a script you find",
            "`myButton.onClick.AddListener(HandleGather);` inside",
            "`Start`. Will clicking the button call `HandleGather`?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Yes — the listener was added from code, so the "
                + "Inspector list staying empty doesn't matter",
              correct: true,
              feedback: [
                "Right. `AddListener` wires OnClick from the code",
                "half, entirely separate from the Inspector's own",
                "OnClick list. An empty-looking Inspector slot doesn't",
                "mean nothing is wired — it means nothing was wired",
                "*that way*.",
              ].join("\n"),
            },
            {
              text: "No — OnClick only fires methods listed in the "
                + "Inspector",
              correct: false,
              feedback: [
                "The Inspector list is one way to wire OnClick, not",
                "the only way. Code can subscribe its own listener via",
                "`AddListener`, and that connection is completely real",
                "even though the Inspector list shows nothing.",
              ].join("\n"),
            },
            {
              text: "It depends on whether the old Input Manager is "
                + "enabled",
              correct: false,
              feedback: [
                "That setting governs `Input.GetKey`-style keyboard",
                "polling, not UI button clicks. A Button's OnClick,",
                "wired either in the Inspector or via `AddListener`,",
                "works independently of which input system a project",
                "uses.",
              ].join("\n"),
            },
            {
              text: "The project won't compile, since OnClick can't be "
                + "empty and wired at the same time",
              correct: false,
              feedback: [
                "Nothing about this fails to compile — both wiring",
                "methods are valid Unity APIs, and a project is free",
                "to use either, or neither, on any given button. This",
                "is purely a \"where do I look\" reading question.",
              ].join("\n"),
            },
          ],
          explanation: [
            "OnClick has two independent front doors: the Inspector",
            "list, and code calling `AddListener`. Checking only one",
            "of them and concluding \"nothing's wired\" is exactly the",
            "mistake the table earlier in this lesson warns about.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When \"pressing a key does nothing\" and the console is",
        "silent, check the **names** before the logic: does the",
        "action in the actions asset still match the callback method",
        "in your script, word for word?",
        "- If your AI hands you `Input.GetKeyDown` or a similar",
        "old-style call in a project built on the new Input System,",
        "treat it as a stale-training-data flag — ask directly which",
        "input system your project actually uses before trusting it.",
        "- When a UI button seems dead, check **both** front doors:",
        "the Inspector's OnClick list, and any `AddListener` calls in",
        "code. An empty Inspector slot doesn't rule out a wired-up",
        "button.",
        "- For any \"press X, thing happens\" feature, ask your AI to",
        "list every handoff in order — input to script, script to",
        "state, state to UI — so you know which one link to test",
        "first instead of re-reading the whole feature every time.",
      ].join("\n"),
    },
  ],
};
