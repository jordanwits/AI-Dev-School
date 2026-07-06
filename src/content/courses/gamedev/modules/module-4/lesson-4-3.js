// Lesson 4-3 — Compiles ≠ Works: The Play-Mode Gap
// Module 4: How AI Writes Unity Code
// Assumes 0-1..0-3, all of module 1, all of module 2, module 3
// (3-1..3-5), and 4-1 (the AI-can't-see-your-scene idea, the
// knockback/NightCreature transcript, "gate one" = compiles as
// a phrase already introduced there). NOT yet taught: 4-2's
// failure catalog (this lesson doesn't depend on its specific
// content — only on what 4-1 and modules 0-3 established), and
// NOTHING from module 5+ (no NetworkVariable, no host/client
// mechanics — the host-vs-client line near the end is a single
// forward-tease sentence, not a taught mechanism).
//
// Canon check (per docs/GAMEDEV-ADDENDUM.md): CampInventory
// (1-7, wired in 3-5) and its AddResource/CountOf methods are
// used verbatim. ResourceHUD is a NEW script name (not yet used
// anywhere) standing in for "the label the case study in 3-5
// said a HUD script reads CountOf into" — 3-5 described that
// HUD in prose but never gave it a class name or a listing, so
// naming and showing it here doesn't contradict anything.
// WaveSpawner and NightCreature are canon names used only in a
// short console-listing line (no new behavior claimed for them
// beyond "Instantiate can be called with a null prefab
// reference"). No parallel systems invented.
//
// API-fidelity note: GetComponent, [SerializeField], Debug.Log,
// Instantiate, NullReferenceException, and ArgumentException are
// all real, stable Unity/.NET behavior (the addendum's safe
// list). The exact wording of Unity's own console lines is
// approximated in the classic recognizable shape (class.Method
// () (at Assets/Scripts/File.cs:N)); the prose flags once, where
// it matters, that exact formatting can vary slightly by Unity
// version — never presented as a memorizable string. Debug.Log
// output inside the predict-output is exact because it comes
// from that sample's own Debug.Log calls, which we control.

export default {
  id: "4-3",
  title: "Compiles ≠ Works: The Play-Mode Gap",
  minutes: 24,
  objectives: [
    "Explain why a clean compile is gate one, not the finish "
      + "line, especially in Unity",
    "Read a Unity console entry as evidence: red versus "
      + "yellow, which line threw, whose code it points into",
    "Adopt play-mode testing as the non-negotiable second gate "
      + "for every AI-written feature",
    "Recognize the play-mode-edits-don't-save trap before it "
      + "costs you a real change",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Last lesson, your AI wrote knockback for a Rigidbody",
        "that didn't exist. This time it writes something",
        "smaller: a HUD label that shows how much wood the camp",
        "has gathered. No red squiggles. The Console panel is",
        "silent. You hit Play, feeling good about it — and the",
        "second the scene loads, a wall of red text appears and",
        "the label never shows a number at all.",
        "",
        "The script was never broken as C#. It compiled the first",
        "time, and it would compile the same way in a completely",
        "different project where it works perfectly. What failed",
        "is something a compiler was never built to check. This",
        "lesson is about the gap between those two facts — and",
        "about the console, which is where the second fact",
        "always shows up first.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this gap is wider in Unity than in most software",
      body: [
        "Lesson 4-1 called \"it compiles\" **gate one** and showed",
        "you an AI confidently assuming a Rigidbody that wasn't",
        "there. That wasn't a one-off — it's the shape of nearly",
        "every Unity bug an AI hands you. A script's behavior",
        "depends on scene state — what's dragged into which",
        "field, what component sits on which GameObject — that",
        "lives entirely outside the `.cs` file the AI wrote. The",
        "compiler checks the file. Nothing checks the scene",
        "against the file until the moment you actually run it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A table-read isn't a performance",
        "",
        "Picture a play in rehearsal. At the table-read, the whole",
        "cast sits down and reads the script aloud. That step",
        "catches real problems: a scene that doesn't make sense, a",
        "line nobody can pronounce, a character who's supposed to",
        "be in two places at once. Finish the table-read cleanly",
        "and you know the *script* holds together.",
        "",
        "It tells you nothing about whether the show works on the",
        "actual stage. Does the prop knife open when an actor",
        "flips it? Does the trapdoor drop on cue? Does the actor",
        "playing the ghost actually show up, or did nobody confirm",
        "they were cast? None of that surfaces until dress",
        "rehearsal — the first time the words meet the real set,",
        "the real props, the real cast standing in the real",
        "positions.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "The two gates",
      body: [
        "**Gate one — compiles.** The C# is valid: every type",
        "checks out, every name resolves, nothing is spelled",
        "wrong. This is the table-read. It's checked automatically,",
        "it's fast, and it says nothing about your scene.",
        "",
        "**Gate two — plays.** The feature actually runs against",
        "your real Hierarchy, your real Inspector values, in Play",
        "mode. This is dress rehearsal. It's the only gate that",
        "touches the editor half at all, and it's the one an AI",
        "can never pass on your behalf — it can't press Play for",
        "you and watch what happens.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's the script behind this lesson's opening scene:",
        "`ResourceHUD`, a small component that reads the camp's",
        "wood count (from `CampInventory`, the ledger class you",
        "read in full back in lesson 1-7 and saw wired up in 3-5)",
        "and writes it into an on-screen label. Read it once before",
        "you see it fail.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "ResourceHUD.cs",
      code: [
        "using UnityEngine;",
        "using UnityEngine.UI;",
        "",
        "public class ResourceHUD : MonoBehaviour",
        "{",
        "    [SerializeField] private Text woodLabel;",
        "    [SerializeField] private CampInventory camp;",
        "",
        "    private void Start()",
        "    {",
        "        RefreshLabel();",
        "    }",
        "",
        "    public void RefreshLabel()",
        "    {",
        "        int wood = camp.CountOf(\"wood\");",
        "        woodLabel.text = \"Wood: \" + wood;",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 6,
          text: "A dragged UI reference (2-3) — the on-screen label "
            + "this script writes into.",
        },
        {
          line: 7,
          text: "Another dragged reference, this time to 1-7's "
            + "`CampInventory`, wired the same way 3-5 wired it.",
        },
        {
          line: 17,
          text: "The line that only works if `woodLabel` really got "
            + "dragged in — hold onto this line number.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "This compiles without a single warning — every type",
        "checks out, `Text` and `CampInventory` are real types,",
        "`.text` and `CountOf` are real members. Gate one, passed,",
        "cleanly. Whether it *works* depends entirely on one fact",
        "no `.cs` file can show you: did anyone actually drag a",
        "label into `Wood Label` in the Inspector? Here, nobody",
        "did — it's sitting at `None`. Press Play, and this is",
        "exactly what lands in the Console panel.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "Console — right after pressing Play",
      code: [
        "[Error] NullReferenceException: Object reference not set",
        "to an instance of an object",
        "ResourceHUD.RefreshLabel () (at Assets/Scripts/",
        "ResourceHUD.cs:17)",
        "",
        "[Error] ArgumentException: Instantiate failed because the",
        "passed-in Object is null",
        "UnityEngine.Object.Instantiate (...)",
        "WaveSpawner.SpawnCreature () (at Assets/Scripts/",
        "WaveSpawner.cs:22)",
        "",
        "[Warning] CampInventory: ignored an AddResource call with",
        "an amount of 0 or less",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "Red means the game logic actually broke — not a "
            + "style nitpick, something threw partway through.",
        },
        {
          line: 4,
          text: "The file and line double-clicking this entry jumps "
            + "to. Line 17 is `woodLabel.text = ...` — exactly where "
            + "`woodLabel` turned out to be `None`.",
        },
        {
          line: 8,
          text: "An engine-internal frame — this call happened "
            + "inside Unity's own `Instantiate`, not in your file.",
        },
        {
          line: 9,
          text: "Your own frame, one line below the engine's — this "
            + "is where YOUR code made the call that failed.",
        },
        {
          line: 12,
          text: "Yellow: worth noticing, nothing broke. The camp "
            + "just refused a bad number and moved on.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "## Reading the console like evidence",
        "",
        "Three console entries, three different things to notice.",
        "**Color first.** Red (`[Error]`) means something threw —",
        "an exception interrupted a method partway through. Yellow",
        "(`[Warning]`) means Unity is flagging something odd that",
        "it handled anyway; nothing stopped running. Skimming past",
        "yellow is usually fine. Skimming past red never is.",
        "",
        "**Then the file and line.** Every entry that comes from an",
        "exception ends with `(at Assets/Scripts/File.cs:N)` —",
        "double-clicking that entry in the real Editor jumps you",
        "straight to line `N` of that file. You don't have to guess",
        "which method broke; the console names it. (The exact text",
        "Unity prints varies a little by version — the shape stays",
        "the same, so read for the file and the number, not for a",
        "memorized sentence.)",
        "",
        "**Then whose code is on top.** The first error's only",
        "frame is `ResourceHUD.RefreshLabel` — entirely your own",
        "script. The second error shows `UnityEngine.Object.",
        "Instantiate` *above* `WaveSpawner.SpawnCreature` — the",
        "crash happened inside an engine method, but only because",
        "your code handed it something bad (a null prefab",
        "reference). Reading top to bottom tells you where the",
        "trouble started versus where it was finally noticed.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Gate", "What it verifies", "What it can't tell you"],
      rows: [
        [
          "Gate 1 — compiles",
          "The C# is valid: syntax, types, every name resolves",
          "Whether the scene has what the code assumes — a "
            + "dragged reference, a component, a real prefab",
        ],
        [
          "Gate 2 — plays",
          "The feature actually runs against your real Hierarchy "
            + "and Inspector values, in Play mode",
          "Whether it still behaves once someone else runs it, "
            + "on a different machine, in a multiplayer game — "
            + "a later lesson's job",
        ],
      ],
      caption: "Both gates matter. Neither one substitutes for "
        + "the other.",
    },
    {
      type: "callout",
      variant: "warning",
      title: "The fix you make in Play mode doesn't save",
      body: [
        "Say you catch this bug, and — still in Play mode — you",
        "drag a label straight into `Wood Label` to test the fix",
        "on the spot. It works. You feel done. You stop Play... and",
        "the field is back to `None`.",
        "",
        "Anything you change on a GameObject *while Play mode is",
        "running* is temporary. Unity treats Play mode like a",
        "simulation of the saved scene, not an edit to it — when",
        "you stop, everything snaps back to whatever was saved",
        "before you pressed Play. This is an editor-half trap in",
        "the purest form: the fix felt real, looked real, and",
        "vanished anyway. Always make the real fix — dragging the",
        "reference, changing the value — while **stopped**, then",
        "press Play again to confirm gate two, for real this time.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Inspector on ResourceHUD: Wood Label: None,",
        "// Camp: Camp. The camp has gathered 0 wood so far.",
        "public void RefreshLabel()",
        "{",
        "    int wood = camp.CountOf(\"wood\");",
        "    Debug.Log(\"Read wood count: \" + wood);",
        "    woodLabel.text = \"Wood: \" + wood;",
        "}",
      ].join("\n"),
      prompt: [
        "`RefreshLabel` runs once, with the Inspector state noted",
        "in the comment. What's the last thing the console shows",
        "before the run ends?",
      ].join("\n"),
      choices: [
        {
          text: "`Read wood count: 0`, then a NullReferenceException "
            + "on the next line",
          correct: true,
          feedback: [
            "Right. `camp` is wired, so `CountOf(\"wood\")` runs fine",
            "and returns `0` — nothing gathered yet. The `Debug.Log`",
            "prints `Read wood count: 0` and finishes. Only the very",
            "next line, `woodLabel.text = ...`, reaches for the",
            "unassigned `woodLabel` and throws. The log proves",
            "exactly how far the method got before it broke.",
          ].join("\n"),
        },
        {
          text: "Just a NullReferenceException — the log never runs",
          correct: false,
          feedback: [
            "The log line comes *before* the crashing line. C#",
            "runs a method top to bottom; nothing about `camp` being",
            "wired stops line 6 from executing. The log fires first,",
            "and the method only dies one line later, on the label.",
          ].join("\n"),
        },
        {
          text: "`Read wood count: 0` and nothing else — no error at "
            + "all",
          correct: false,
          feedback: [
            "The comment states `Wood Label: None` — that field was",
            "never dragged in. Line 7 reaches for `.text` on that",
            "unassigned reference, and that throws every time,",
            "regardless of what the log line printed just before it.",
          ].join("\n"),
        },
        {
          text: "A compile error, since `woodLabel` might be null",
          correct: false,
          feedback: [
            "A reference field that *could* be null compiles just",
            "fine in C# — that's a runtime fact, not a syntax one.",
            "This method compiles cleanly regardless of what's in",
            "the Inspector; only running it in Play mode reveals",
            "whether `woodLabel` actually holds anything.",
          ].join("\n"),
        },
      ],
      explanation: [
        "This is gate one versus gate two in miniature. The method",
        "compiles regardless of the Inspector, so it starts",
        "running the instant `RefreshLabel` is called. `camp` is",
        "wired, so the read succeeds and the log prints. Only the",
        "very last line depends on `woodLabel` actually being",
        "assigned — and it isn't, so that's precisely where and",
        "only where it dies. The console's last line before an",
        "error is a direct trace of how far execution actually",
        "got, not a guess.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## \"It ran once\" is not the same claim as \"it works\"",
        "",
        "Once you fix `woodLabel`, press Play, and watch the label",
        "show `Wood: 0` with a clean console — it's tempting to",
        "call the feature done. Hold that thought loosely. You've",
        "confirmed it runs once, on your machine, as the one player",
        "in the scene. Foxfire Valley supports up to eight players",
        "at once, and later in this course you'll meet a whole",
        "family of bugs that only show up for someone who *isn't*",
        "you — running as a different role than the one testing it",
        "usually is. For now, notice the shape of the claim:",
        "\"it ran once, here\" is real evidence, but it's smaller",
        "evidence than it feels like in the moment.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Reading a console cold is exactly the kind of thing Claude",
        "Code with the Unity MCP can do for you directly — it can",
        "enter Play mode and read back what actually landed in the",
        "Console panel, instead of you copy-pasting error text by",
        "hand. Ask it \"enter play mode, then tell me exactly what's",
        "in the console\" after any change your AI makes, and you",
        "get gate two's evidence without ever leaving the chat —",
        "though you still have to be the one who decides whether",
        "what you see on screen actually feels right.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Your AI hands you a script. It compiles with zero",
            "errors. Based on this lesson, what has that actually",
            "confirmed?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The C# is valid — nothing about whether your "
                + "scene has what it needs",
              correct: true,
              feedback: [
                "Exactly gate one. A clean compile means every type",
                "checks out and every name resolves. It says nothing",
                "about whether a dragged reference is actually filled",
                "in, or a component actually exists on the right",
                "GameObject — that's gate two's job, and only Play",
                "mode checks it.",
              ].join("\n"),
            },
            {
              text: "The feature will behave the way you asked for",
              correct: false,
              feedback: [
                "`ResourceHUD` compiled perfectly and still threw the",
                "moment it ran, because `woodLabel` was never dragged",
                "in. Compiling only rules out C# mistakes — it can't",
                "see the Inspector at all.",
              ].join("\n"),
            },
            {
              text: "Every reference field in it is correctly assigned "
                + "in the Inspector",
              correct: false,
              feedback: [
                "The compiler can't see the Inspector, so it has no",
                "way to check this. `woodLabel` sat at `None` in a",
                "script that compiled without a single warning — a",
                "clean compile and a wired scene are two separate",
                "facts.",
              ].join("\n"),
            },
            {
              text: "It has already been tested in Play mode",
              correct: false,
              feedback: [
                "Compiling and playing are different gates that",
                "happen at different times. A script can compile the",
                "instant it's saved, long before anyone has pressed",
                "Play even once.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Gate one only ever proves the code is valid C#. It's a",
            "necessary first check, not a finished one — the scene",
            "half of the bug is invisible to a compiler by",
            "definition.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the Console panel, what does a **yellow** entry mean,",
            "as opposed to a **red** one?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Something worth noticing, but nothing threw — "
                + "execution kept going",
              correct: true,
              feedback: [
                "Right. A warning flags something odd — like",
                "`CampInventory` quietly ignoring a bad amount — but",
                "no exception interrupted anything. Red means a method",
                "died partway through; yellow means everything kept",
                "running.",
              ].join("\n"),
            },
            {
              text: "A less severe kind of compile error",
              correct: false,
              feedback: [
                "It's not about compiling at all here — this warning",
                "fires at runtime, from a method that ran successfully",
                "and chose to log a complaint. Compile errors stop you",
                "from entering Play mode in the first place; this",
                "warning shows up *during* Play mode.",
              ].join("\n"),
            },
            {
              text: "The same as red, just a different color choice",
              correct: false,
              feedback: [
                "The color is doing real work. Red means an exception",
                "interrupted a method; yellow means nothing stopped",
                "running. Treating them the same means missing which",
                "entries actually demand your attention.",
              ].join("\n"),
            },
            {
              text: "A warning that will become a red error the next "
                + "time you press Play",
              correct: false,
              feedback: [
                "Nothing about a warning escalates on its own. It",
                "logs the same way every time the same condition",
                "happens — it's a steady signal, not a countdown to a",
                "future crash.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Console literacy starts with color. Red is an",
            "interruption — a thrown exception, a method that",
            "stopped short. Yellow is a running program telling you",
            "something looks off while it keeps going. Skimming past",
            "red costs you; skimming past yellow rarely does.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading the console listing from this lesson, why does",
            "`UnityEngine.Object.Instantiate` appear *above*",
            "`WaveSpawner.SpawnCreature` in the second error?",
          ].join("\n"),
          code: [
            "[Error] ArgumentException: Instantiate failed "
              + "because the",
            "passed-in Object is null",
            "UnityEngine.Object.Instantiate (...)",
            "WaveSpawner.SpawnCreature () (at Assets/Scripts/",
            "WaveSpawner.cs:22)",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "`SpawnCreature` called `Instantiate`, and the "
                + "throw happened inside that engine method",
              correct: true,
              feedback: [
                "Exactly. A stack trace reads like a chain of calls,",
                "most recent on top. `SpawnCreature` (your code) called",
                "`Instantiate` (an engine method), and passing it a",
                "null prefab is what made *that* method throw — so the",
                "engine frame sits above your own call site.",
              ].join("\n"),
            },
            {
              text: "`Instantiate` is more important than "
                + "`SpawnCreature`, so it's listed first",
              correct: false,
              feedback: [
                "Order in a stack trace isn't about importance — it's",
                "the call chain, most recent call on top. `Instantiate`",
                "is on top because it's the innermost method running",
                "when the exception fired, not because it matters more",
                "than your own code.",
              ].join("\n"),
            },
            {
              text: "This means the bug is Unity's fault, not your "
                + "script's",
              correct: false,
              feedback: [
                "The opposite, actually. `Instantiate` only throws",
                "here because `WaveSpawner.SpawnCreature` handed it a",
                "null prefab reference — a scene-wiring gap in your",
                "own project. The engine frame is a symptom; the cause",
                "is one line below it.",
              ].join("\n"),
            },
            {
              text: "It's random which frame prints first",
              correct: false,
              feedback: [
                "It's a fixed order, not random: a stack trace always",
                "runs from the innermost call (where the exception",
                "actually fired) down to the outermost caller. That",
                "order is exactly what lets you trace a crash back to",
                "its source.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A stack trace is a call chain, innermost on top. Your",
            "code called into the engine, and the engine is where the",
            "null argument finally caused a throw — but the root cause",
            "sits one line down, in your own file, at the exact line",
            "the console names.",
          ].join("\n"),
        },
        {
          prompt: [
            "While testing in Play mode, you drag a missing "
              + "reference",
            "into an empty Inspector field and the bug disappears.",
            "What should you do next, based on this lesson?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Stop Play mode, make the same fix for real, then "
                + "press Play again to confirm it",
              correct: true,
              feedback: [
                "Right. Anything dragged in while Play mode is running",
                "reverts the instant you stop — Unity treats it as a",
                "simulation of the saved scene, not an edit to it. The",
                "real fix has to happen while stopped, then get",
                "re-verified in Play mode afterward.",
              ].join("\n"),
            },
            {
              text: "Nothing — the field is fixed now, and it'll stay "
                + "that way",
              correct: false,
              feedback: [
                "This is exactly the play-mode-edits-don't-save trap.",
                "The field looks fixed while Play mode is running, but",
                "the change is thrown away the instant you press Stop",
                "— the scene reverts to whatever was saved before you",
                "started.",
              ].join("\n"),
            },
            {
              text: "Save the scene immediately, without stopping Play "
                + "mode first",
              correct: false,
              feedback: [
                "Play mode changes don't persist through a save either",
                "— they're tied to the temporary running session, not",
                "the saved scene file. Stop first, so you're editing",
                "the real thing, then make the change.",
              ].join("\n"),
            },
            {
              text: "Ask your AI to write code that assigns the "
                + "reference automatically at runtime",
              correct: false,
              feedback: [
                "That papers over a specific missing wire with new",
                "code, when the actual fix is just dragging the",
                "reference in properly. It also doesn't address the",
                "immediate trap: the field you just fixed in Play mode",
                "is about to revert regardless.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Play mode is a simulation layered on top of the saved",
            "scene, not a live edit to it. Any change made while it's",
            "running vanishes on Stop. The lesson's rule: fix it",
            "stopped, verify it playing.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI says: \"I fixed the HUD bug — pressed Play once "
              + "and",
            "it showed the wood count correctly.\" Based on this",
            "lesson, what's the most honest way to read that claim?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It passed gate two once, on one machine, as the "
                + "only player — real evidence, but smaller than it "
                + "sounds",
              correct: true,
              feedback: [
                "Right. One clean run in Play mode is genuine",
                "evidence — it's gate two, and it matters. But it's",
                "evidence about exactly one run, on your setup, as the",
                "one person testing it — not a guarantee it holds for",
                "every player or every session, a distinction this",
                "course returns to.",
              ].join("\n"),
            },
            {
              text: "It's fully verified — Play mode is the last gate, "
                + "so nothing more is needed",
              correct: false,
              feedback: [
                "Play mode is the gate an AI can never pass for you,",
                "which makes it important — but \"it ran once here\" and",
                "\"it works for everyone, every time\" are different-sized",
                "claims. Treating one run as total proof overstates",
                "what actually got checked.",
              ].join("\n"),
            },
            {
              text: "It means nothing, since only a compiled build "
                + "counts as real testing",
              correct: false,
              feedback: [
                "That overcorrects. Play mode genuinely is where gate",
                "two gets checked — it's real evidence, not a fake",
                "signal. The caution here is about how far one run",
                "generalizes, not about whether Play mode counts at",
                "all.",
              ].join("\n"),
            },
            {
              text: "It's suspicious specifically because AIs can't be "
                + "trusted to press Play honestly",
              correct: false,
              feedback: [
                "The concern isn't honesty — it's scope. A single",
                "clean run is a true, useful fact. The lesson's point",
                "is that \"ran once\" is a narrower claim than \"works,\"",
                "regardless of who pressed Play and reported it",
                "accurately.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Gate two is real and necessary — but one clean run is",
            "evidence about one run, not a blanket guarantee. Holding",
            "that distinction is what keeps \"it ran once\" from",
            "quietly turning into \"it works\" in your own head.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Plant a bug, then read the console cold",
      estMinutes: 15,
      scenario: [
        "The fastest way to trust your own console-reading is to",
        "watch a bug happen that you didn't write and didn't",
        "expect. You're going to have your AI plant one on",
        "purpose, then practice reading the evidence before you",
        "let it explain anything.",
      ].join("\n"),
      steps: [
        "Pick a small script in your own project that reads an "
          + "Inspector-wired reference — a dragged UI element, a "
          + "component reference, anything with a [SerializeField]. "
          + "If you don't have one handy, ask your AI to write a "
          + "short one first.",
        "Ask your AI to plant the bug:\n\n```\nTemporarily "
          + "unassign (or comment out the assignment of) one "
          + "[SerializeField] reference in this script, so it "
          + "still compiles cleanly but throws a "
          + "NullReferenceException the moment it runs in Play "
          + "mode. Don't change anything else, and tell me which "
          + "field you touched only after I ask.\n```",
        "Press Play cold. Before reading a single word of the "
          + "code again, look at the Console panel: is the entry "
          + "red or yellow? What class and line number does it "
          + "name?",
        "Write down your own guess — which field is unassigned, "
          + "and why that particular line is the one that threw — "
          + "before you ask the AI anything.",
        "Now hand the AI the exact console text and your guess:"
          + "\n\n```\nHere's the exact error from my console: "
          + "<paste it>. My guess is that <your guess>. Confirm or "
          + "correct me, then fix it.\n```",
        "Press Play again. Confirm gate two for real: a clean "
          + "console, not just a script that compiles.",
      ],
      checklist: [
        {
          id: "planted",
          text: "I had my AI plant a real NullReferenceException "
            + "I didn't write myself",
        },
        {
          id: "read-cold",
          text: "I read the console entry — color, file, line — "
            + "before asking the AI to explain it",
        },
        {
          id: "guessed-first",
          text: "I wrote down my own guess at the broken "
            + "reference before the AI confirmed it",
        },
        {
          id: "gate-two-clean",
          text: "I re-ran Play mode after the fix and saw a "
            + "clean console, not just a compiling script",
        },
      ],
      reflection: [
        "How close was your cold-read guess to what the console",
        "actually told you — did you have to guess at the broken",
        "field, or did the error message hand it to you directly?",
        "That gap is exactly the skill this lesson is building:",
        "trusting the console as evidence instead of intuition.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Treat a clean compile as **gate one**, never the finish",
        "line. Before you trust a feature, press Play and watch",
        "what actually happens against your real scene — that's",
        "gate two, and nothing else checks it.",
        "- Read every console entry for three things: **color**",
        "(red interrupted something, yellow is just a note),",
        "**file and line** (where to look), and **whose frame is",
        "on top** (your code, or an engine call your code fed bad",
        "data into).",
        "- If you fix anything while Play mode is running, treat it",
        "as a rehearsal, not a save. Stop, make the real change,",
        "then press Play again to confirm it stuck.",
        "- When your AI reports \"it works,\" ask yourself what that",
        "actually means: compiled, or played once, here, as you?",
        "Both are real progress — neither is the whole claim.",
      ].join("\n"),
    },
  ],
};
