// Lesson 8-3 — Builds: Your Game on Someone Else's Machine
// Module 8: Quality, Performance, Shipping
// Assumes 0-1..0-3, all of modules 1-4 (esp. 3-1's MainCamp.unity
// scene and .unity-file idea, 4-3's two gates/console literacy/
// play-mode-doesn't-save trap), all of module 5-6 (mentioned only
// in one forward-pointing sentence about netcode builds — no new
// netcode mechanism taught or required here), and 7-1..7-5 (7-5
// explicitly points forward to this lesson for "what a build even
// is," and named the four-gates idea this lesson completes: 4-3's
// compiles/plays, 6-5's plays-as-client, 7-5's survives-shipping —
// this lesson's gate is "survives being a REAL BUILD"). Does NOT
// assume 8-1 or 8-2 (sibling lessons, no dependency taken on their
// specific content beyond what the curriculum map already implies
// module 8 generally covers bugs and performance).
//
// Canon check (per docs/GAMEDEV-ADDENDUM.md): MainCamp.unity is
// the established scene file name (1-1, 3-1). MainMenu.unity is a
// NEW scene name introduced here — no earlier lesson named a menu
// scene, and 3-1's closing paragraph already floated "menu to
// gameplay" as its scene-transition example, so this doesn't
// contradict anything. No parallel systems invented.
//
// API-fidelity note: SceneManager.LoadScene is a real, stable API
// used only at the level the addendum whitelists (a call site, not
// an overload quiz). The Build Settings scene-list mechanism and
// "a build always launches its scene at build index 0" are stable,
// long-standing Unity behavior, not version-specific. The console/
// Player.log error text is the real, well-known, recognizable
// shape of that failure; prose flags once that exact wording can
// vary by version (the addendum's "ask your AI to confirm" move).
// Application.persistentDataPath is a real, stable API; the
// Windows LocalLow path shown is accurate for Windows specifically,
// and the prose says plainly that the folder differs per platform.
// IL2CPP is named at one-sentence recognition level only, per the
// curriculum brief, with no click-path or flag syntax claimed.

export default {
  id: "8-3",
  title: "Builds: Your Game on Someone Else's Machine",
  minutes: 24,
  objectives: [
    "Explain what a build actually is and how it differs from "
      + "pressing Play in the Editor",
    "Read a Build Settings scene list and predict which scenes "
      + "a build can and can't load",
    "Read a development build's player log as evidence, the way "
      + "you already read the Editor console",
    "Diagnose the 'works in the Editor, breaks in the build' "
      + "family of bugs before a friend finds it for you",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Foxfire Valley has been rock solid for weeks. Every feature",
        "plays clean in the Editor. So you do the obvious next thing:",
        "File > Build, zip the folder, send it to a friend. They",
        "double-click the game, sit through the menu's logo screen,",
        "click **Play**... and nothing happens. No crash they can",
        "screenshot, no red text on their screen at all — because a",
        "build doesn't have a screen full of red text to begin with.",
        "It just sits there.",
        "",
        "You never touched this feature. You never even knew there",
        "was a feature here to break. That's the whole shape of this",
        "lesson: a build isn't a smaller, portable copy of what you've",
        "been testing. It's a different environment, with different",
        "rules, and some of those rules only ever get checked the",
        "first time your game runs outside the one machine you built",
        "it on.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "A fourth gate, for a bug class none of the others catch",
      body: [
        "Lesson 4-3 gave you two gates: compiles, plays. Lesson 6-5",
        "added a third for netcode: plays as a real client, not just",
        "the host. Lesson 7-5 named a fourth without quite teaching",
        "it yet — survives being someone else's first run, on their",
        "machine, for real. That fourth gate is this lesson. Nothing",
        "about passing gates one through three tells you anything",
        "about it, because every one of those tests happened inside",
        "the Editor — the one place a build never runs.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The Editor is a rehearsal room; a build is opening night",
        "",
        "Think about a play that's been rehearsing in a small studio",
        "room for months. The director stops the actors mid-scene to",
        "fix a line. If a prop is missing, someone just hands the",
        "actor a stand-in and rehearsal continues. Nobody in that room",
        "ever experiences the show failing, because the room is built",
        "to absorb problems and keep moving.",
        "",
        "Opening night, on the real stage, none of that exists. If a",
        "prop isn't there, it isn't there — the actor reaches for a",
        "table and finds empty air, in front of the whole audience.",
        "Nobody stops the show to fix it. The Unity Editor is that",
        "rehearsal room: when a script hits a problem, it throws an",
        "exception right onto your screen, in red, with the exact",
        "line number, while the rest of the Editor calmly waits for",
        "you. A **build** is opening night — your compiled, standalone",
        "game, running with no Editor around it and no safety net",
        "under it. If something's missing, the game doesn't pause and",
        "wait for you to notice. It just does whatever an unhandled",
        "problem actually does: freezes, or silently skips the thing,",
        "or closes.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Build",
      body: [
        "A **build** is a standalone, compiled copy of your game — an",
        "`.exe` and its data folder on Windows, for instance — that",
        "runs on its own, with no Unity Editor installed or open.",
        "You produce one from Unity's **Build Settings** window. It's",
        "the actual thing a player launches: not a simulation of your",
        "game inside another program, but the game itself.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's exactly where that gap bit your friend. Foxfire Valley",
        "opens on a menu; clicking Play sends the game into the main",
        "camp scene, `MainCamp.unity` — the same scene you've read",
        "since lesson 1-1. The button's handler is nothing exotic:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "MainMenu.cs",
      code: [
        "using UnityEngine;",
        "using UnityEngine.SceneManagement;",
        "",
        "public class MainMenu : MonoBehaviour",
        "{",
        "    public void OnPlayClicked()",
        "    {",
        "        SceneManager.LoadScene(\"MainCamp\");",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 8,
          text: "Asks Unity to switch to the scene named "
            + "`\"MainCamp\"` — a real, stable API, and this is the "
            + "only line that matters for this lesson.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "That compiles. It even plays perfectly the way you've been",
        "testing it: you open `MainCamp.unity` directly in the",
        "Editor and press Play, so this button's code never runs at",
        "all — you started *inside* the destination. Your friend, on",
        "the built game, has no such shortcut. They start at the menu",
        "and click Play, which is the first time this exact line has",
        "ever actually executed anywhere.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "Why the click did nothing",
      intro: [
        "One artifact, three things layered on top of each other:",
        "the Build Settings window, how you actually tested this",
        "feature, and what a real build does the moment it's",
        "launched. The full listing stays up; each step narrows in.",
      ].join("\n"),
      code: [
        "Build Settings",
        "  Scenes In Build",
        "    [x]  0   Assets/Scenes/MainMenu.unity",
        "    [ ]      Assets/Scenes/MainCamp.unity",
        "",
        "// How you tested it: open MainCamp.unity",
        "// directly in the Editor, press Play.",
        "// Never touches this list. Works fine.",
        "",
        "// How a build starts: always scene 0.",
        "// A build of this list opens MainMenu.",
        "// The Play button there calls:",
        "SceneManager.LoadScene(\"MainCamp\");",
        "",
        "// Player.log, the moment it's clicked:",
        "[Error] Scene 'MainCamp' couldn't be",
        "loaded because it has not been added",
        "to the build settings, or the",
        "AssetBundle has not been loaded.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 4],
          title: "Only a checked scene is really in the game",
          text: [
            "**Build Settings** has a list called Scenes In Build.",
            "Each checked scene gets a build index (`0`, `1`, ...) and",
            "ships inside the build. `MainMenu.unity` is checked, at",
            "index `0`. `MainCamp.unity` sits in the list, unchecked —",
            "which, to a build, means it doesn't exist. Being a real",
            "`.unity` file in your `Assets/Scenes/` folder isn't",
            "enough; it has to be checked here.",
          ].join("\n"),
        },
        {
          lines: [6, 8],
          title: "How you tested it never asked this question",
          text: [
            "You open `MainCamp.unity` in the Editor and press Play —",
            "totally reasonable, and it's how you've tested this scene",
            "since module 3. But that shortcut starts you already",
            "inside the destination. It never runs `MainMenu`'s Play",
            "button, so it never asks Unity to *load* `MainCamp` by",
            "name. The one line that could fail never ran, on your",
            "machine, not once.",
          ].join("\n"),
        },
        {
          lines: [10, 13],
          title: "A build only ever starts at scene 0",
          text: [
            "A finished build has no Editor prompting you to open",
            "whatever scene you feel like. It launches straight into",
            "whichever scene sits at build index `0` — here, the menu.",
            "The player's very first action is clicking Play, which",
            "runs `SceneManager.LoadScene(\"MainCamp\")` for the first",
            "time this project has ever actually executed that line.",
          ].join("\n"),
        },
        {
          lines: [15, 19],
          title: "The build asks for a scene that, to it, doesn't exist",
          text: [
            "`LoadScene` looks up `\"MainCamp\"` in the Scenes In Build",
            "list — the exact same list from step one — and finds no",
            "checked entry with that name. It fails, and this line is",
            "what a **development build**'s log records at that exact",
            "moment (the wording can shift slightly by Unity version;",
            "the shape — scene name, then 'not been added to the build",
            "settings' — is what to read for). No red Editor screen,",
            "no paused rehearsal. Just a click that quietly goes",
            "nowhere.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The fix, and the real lesson under it",
        "",
        "The fix is one checkbox: open Build Settings, tick",
        "`MainCamp.unity` into the list, rebuild. That part's almost",
        "too easy to be the point. The actual lesson is the *habit*",
        "that let this ship in the first place: testing a scene by",
        "opening it directly skips every transition that leads to it.",
        "Nothing about the Editor being more forgiving caused this —",
        "`LoadScene` fails exactly the same way in the Editor if you",
        "genuinely ask it to load an un-added scene. The gap was that",
        "you never asked it to, until a real build forced the",
        "question. Any scene a player reaches only through a button,",
        "a level-complete trigger, or a lobby join needs to be walked",
        "through that actual path at least once — not just opened",
        "and admired on its own.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Editor vs. build difference", "Symptom you'll see"],
      rows: [
        [
          "Only checked scenes in **Build Settings** truly exist",
          "A menu button, level-complete trigger, or lobby join "
            + "does nothing — the scene was never added to the list",
        ],
        [
          "No Console panel; only a **player log** file records "
            + "errors",
          "\"It just closed\" or \"it just sat there\" with no visible "
            + "detail, unless you go find the log",
        ],
        [
          "File paths differ — the Editor uses your project "
            + "folder; a build uses install/user folders instead",
          "A save file, settings, or asset that loaded fine in the "
            + "Editor is missing or unwritable in the build",
        ],
        [
          "**IL2CPP** compiles your C# to native code for the "
            + "shipped platform, instead of running it as-is",
          "Extremely rare, but: code that behaves subtly "
            + "differently only in a build, never in the Editor",
        ],
      ],
      caption: "None of these show up until you actually run a "
        + "build — pressing Play in the Editor tests none of them.",
    },
    {
      type: "text",
      body: [
        "## Reading a build's evidence: the player log",
        "",
        "The Console panel doesn't exist outside the Editor, but a",
        "**development build** (a checkbox in Build Settings) still",
        "writes everything it would have logged into a plain text",
        "file: the **player log**. On Windows it lands under",
        "`%USERPROFILE%\\AppData\\LocalLow\\<Company>\\<Product>\\`",
        "as `Player.log` (macOS and consoles use a different folder —",
        "ask your AI to confirm the right one for your platform and",
        "build target). Reading it is the exact console literacy from",
        "lesson 4-3, aimed at a file instead of a live panel.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "Player.log — the friend's actual build, opened",
      code: [
        "Initialize engine version: 6000.0.32f1",
        "[Subsystems] Discovering subsystems at",
        "path Data/Resources/UnitySubsystems",
        "Player.log opened, dev build",
        "",
        "Setting up 1 worker threads.",
        "",
        "[Error] Scene 'MainCamp' couldn't be",
        "loaded because it has not been added",
        "to the build settings, or the",
        "AssetBundle has not been loaded.",
        "UnityEngine.SceneManagement.",
        "SceneManager:LoadScene (string)",
        "MainMenu:OnPlayClicked ()",
        "(at Assets/Scripts/MainMenu.cs:8)",
        "",
        "[Warning] Persistent data path:",
        "C:/Users/foxplayer/AppData/LocalLow/",
        "FoxfireStudio/FoxfireValley",
      ].join("\n"),
      annotations: [
        {
          line: 4,
          text: "Confirms this is a development build — without that "
            + "checkbox, most of this detail is never written at all.",
        },
        {
          line: 8,
          text: "The exact same error the walkthrough predicted, now "
            + "sitting in a real file instead of a live Console panel.",
        },
        {
          line: 15,
          text: "The stack trace still names your file and line, "
            + "same as the Editor console (4-3) — `MainMenu.cs:8`, "
            + "the exact `LoadScene` call from the code above.",
        },
        {
          line: 17,
          text: "`Application.persistentDataPath`, a real, stable "
            + "API — a build's save-data folder, entirely separate "
            + "from your Editor's project folder.",
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Find the log before you ask what's wrong",
      body: [
        "When an AI is helping you debug \"it doesn't work in the",
        "build,\" the single most useful thing you can hand it is the",
        "actual player log text — not a description of what you saw",
        "on screen. Ask your AI tool to help you find your platform's",
        "log folder, open the file, and paste the last error block in",
        "before asking it to diagnose anything. It can't read a",
        "screen that closed five minutes ago, but it can read a log",
        "exactly the way you just read this one.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A menu's Play button calls",
            "`SceneManager.LoadScene(\"MainCamp\")`. In the Editor, you",
            "always test by opening `MainCamp.unity` directly and",
            "pressing Play — never by clicking the actual button. In a",
            "real build, clicking Play does nothing. What's the most",
            "likely cause?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`MainCamp.unity` was never checked into the Build "
                + "Settings scene list",
              correct: true,
              feedback: [
                "Right. A build can only load scenes that are checked",
                "in Build Settings. Opening `MainCamp.unity` directly",
                "in the Editor never touches that list, so the gap",
                "went untested until the button's actual code path ran",
                "for the first time, in the build.",
              ].join("\n"),
            },
            {
              text: "`SceneManager.LoadScene` only works inside the "
                + "Editor",
              correct: false,
              feedback: [
                "`LoadScene` is a normal runtime API that works "
                  + "identically in a build — that's its whole job.",
                "The failure isn't the method; it's that the scene it",
                "asked for was never added to the build's scene list.",
              ].join("\n"),
            },
            {
              text: "The build silently ignores any `MonoBehaviour` "
                + "method starting with \"On\"",
              correct: false,
              feedback: [
                "Nothing about a method's name affects whether it",
                "runs. `OnPlayClicked` is a plain method some UI "
                  + "button calls, same as it would be called anything",
                "else — this isn't a naming rule.",
              ].join("\n"),
            },
            {
              text: "Build Settings only matters for multiplayer scenes",
              correct: false,
              feedback: [
                "Every scene needs to be checked into Build Settings "
                  + "to ship in a build, single-player or not. This "
                  + "scenario never mentions networking at all — it's",
                "a plain scene-transition bug.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the classic: a scene that's a real file in your",
            "project still doesn't exist to a build unless it's",
            "checked in Build Settings. Testing by opening the scene",
            "directly skips the exact code path — the button's",
            "`LoadScene` call — that a build forces a player through",
            "on their very first click.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading the player log excerpt from this lesson, which",
            "line tells you the exact file and line number where the",
            "failing call was made?",
          ].join("\n"),
          code: [
            "MainMenu:OnPlayClicked ()",
            "(at Assets/Scripts/MainMenu.cs:8)",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "`(at Assets/Scripts/MainMenu.cs:8)`",
              correct: true,
              feedback: [
                "Exactly. Same as the Editor console in lesson 4-3, "
                  + "the `(at path:line)` part of a stack trace names "
                  + "your own file and the exact line — here, line 8 "
                  + "of `MainMenu.cs`, the `LoadScene` call itself.",
              ].join("\n"),
            },
            {
              text: "`MainMenu:OnPlayClicked ()`",
              correct: false,
              feedback: [
                "That names the *method* that was running, which is",
                "useful context — but it doesn't give you a file or a",
                "line number to jump to. The next line down is the one",
                "that actually pinpoints where in the file to look.",
              ].join("\n"),
            },
            {
              text: "Neither line — player logs don't include file or "
                + "line info",
              correct: false,
              feedback: [
                "They do, at least for a development build — that's",
                "exactly what makes them worth reading instead of",
                "guessing. The `(at Assets/...:N)` line is precisely",
                "that file-and-line information, written to the log.",
              ].join("\n"),
            },
            {
              text: "You'd need the Editor console open to know the "
                + "line number",
              correct: false,
              feedback: [
                "A development build's player log carries this same",
                "detail on its own, with no Editor anywhere nearby —",
                "that's the whole point of checking \"Development",
                "Build\" before you hand a build to someone else.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A player log's stack trace reads the same way an Editor",
            "console's does: the method name, then a line naming the",
            "file and number. That habit from 4-3 transfers directly —",
            "you're just reading it from a text file instead of a",
            "live panel.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why did the scene-loading bug never show up while you",
            "were testing in the Editor, even though `LoadScene` "
              + "fails",
            "the same way in the Editor as it does in a build?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "You tested by opening the destination scene "
                + "directly, so the failing `LoadScene` call itself "
                + "never actually ran",
              correct: true,
              feedback: [
                "Right. The Editor isn't more forgiving here — the",
                "call would fail there too. The real gap is that",
                "opening `MainCamp.unity` and pressing Play never",
                "routes through `MainMenu`'s button, so the one line",
                "that could fail simply never executed on your",
                "machine.",
              ].join("\n"),
            },
            {
              text: "The Editor automatically adds every scene to the "
                + "build list while you're testing",
              correct: false,
              feedback: [
                "It doesn't — Build Settings' checked list is the "
                  + "same list a Play-mode `LoadScene` call and a real",
                "build both check. If you'd actually clicked the menu",
                "button in the Editor with `MainCamp` unchecked, you'd",
                "have seen the identical error there too.",
              ].join("\n"),
            },
            {
              text: "The Editor caches the last scene you had open and "
                + "loads that instead",
              correct: false,
              feedback: [
                "Nothing here is a caching trick. `LoadScene(\"MainCamp"
                  + "\")` looks up that name in Build Settings every "
                  + "time it runs. The bug hid because that lookup",
                "was never actually triggered during your testing —",
                "not because something silently substituted a scene.",
              ].join("\n"),
            },
            {
              text: "Exceptions are disabled in the Editor by default",
              correct: false,
              feedback: [
                "The opposite is true — the Editor is where "
                  + "exceptions are loudest, landing right in the "
                  + "Console (4-3). The reason this one stayed quiet "
                  + "isn't suppressed errors; it's that the failing "
                  + "line of code was never run at all.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The honest mechanism matters more than the checkbox fix:",
            "`SceneManager.LoadScene` checks the exact same Build",
            "Settings list everywhere it runs. The bug survived not",
            "because the Editor is lenient, but because a testing",
            "shortcut — opening the destination scene directly — never",
            "exercised the transition that a real player is forced",
            "through.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI adds a feature that reads and writes a save file",
            "using `Application.dataPath` (the folder your Unity",
            "project lives in). It works perfectly every time you",
            "test it in the Editor. What should you suspect before",
            "trusting it in a shipped build?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "In a build, that folder may not exist or may not "
                + "be writable — saves belong in "
                + "`Application.persistentDataPath` instead",
              correct: true,
              feedback: [
                "Exactly the file-path row of this lesson's table. "
                  + "`Application.dataPath` happens to be your project",
                "folder in the Editor, but in a build it points "
                  + "inside the installed game's own files — often "
                  + "read-only, and a bad place to write player saves.",
                "`persistentDataPath` exists specifically for this.",
              ].join("\n"),
            },
            {
              text: "Nothing — file paths behave identically in the "
                + "Editor and in any build",
              correct: false,
              feedback: [
                "They don't, and that's exactly the trap. What a path",
                "API resolves to depends on whether you're running in",
                "the Editor or a build, which is precisely why a save",
                "feature can work every time in one and fail in the",
                "other without a single line of code changing.",
              ].join("\n"),
            },
            {
              text: "The save file will be automatically uploaded to "
                + "Steam Cloud",
              correct: false,
              feedback: [
                "Nothing here mentions Steam, and cloud saves aren't",
                "automatic just because a file exists on disk — that's",
                "a separate, configured feature (7-4's territory), not",
                "a consequence of which path API you used.",
              ].join("\n"),
            },
            {
              text: "The feature will fail to compile once built",
              correct: false,
              feedback: [
                "This is a runtime behavior difference, not a compile",
                "error — `Application.dataPath` is a perfectly valid,",
                "real API in both contexts. It builds and runs fine; "
                  + "it just may point somewhere unwritable once it's "
                  + "not the Editor anymore.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the file-path trap from the table, applied to a",
            "fresh scenario: a path that resolves conveniently inside",
            "the Editor can resolve somewhere read-only, or somewhere",
            "that simply doesn't exist, once the game is a standalone",
            "build. Save data specifically belongs in",
            "`Application.persistentDataPath`, built for exactly this.",
          ].join("\n"),
        },
        {
          prompt: [
            "Based on this lesson, what should happen before your",
            "first Steam upload (7-5's checklist) or before handing a",
            "build to a friend?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Produce a real, standalone build and actually run "
                + "it end to end — not just Play mode in the Editor",
              correct: true,
              feedback: [
                "Right. Every gate before this one — compiles, plays,",
                "plays as a client — happens inside the Editor. This",
                "lesson's gate is the only one that catches a scene",
                "missing from Build Settings, a bad file path, or",
                "anything else that only exists outside the Editor.",
              ].join("\n"),
            },
            {
              text: "Trust the Editor's Play mode, since it's the same "
                + "code running either way",
              correct: false,
              feedback: [
                "It's the same *code*, but not the same *environment* —",
                "no Build Settings check the way a build enforces it,",
                "no separate persistent-data folder, no missing",
                "Console panel. This lesson's whole point is that",
                "those differences hide real bugs.",
              ].join("\n"),
            },
            {
              text: "Skip testing a real build if the game compiled "
                + "with zero warnings",
              correct: false,
              feedback: [
                "A clean compile is gate one (4-3) and says nothing",
                "about Build Settings, file paths, or anything else a",
                "build-specific test catches. None of this lesson's",
                "bug family shows up as a compile warning.",
              ].join("\n"),
            },
            {
              text: "Ask the AI to guarantee the build works before "
                + "running it yourself",
              correct: false,
              feedback: [
                "An AI can't run your build and watch what happens any",
                "more than it can press Play for you (4-3's honesty",
                "rule, extended). It can help you read the log after",
                "you run it — running it is still yours to do.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The ritual this lesson adds to the ones before it: build",
            "the real thing and run it, all the way through, before",
            "you trust it on anyone else's machine. It's the one gate",
            "an Editor Play session can never substitute for.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before handing off a build — to a friend, a playtest, or",
        "a Steam beta branch (7-5) — actually **run the standalone",
        "build yourself**, start to finish, from its real launch",
        "point. Editor Play mode never exercises Build Settings, file",
        "paths, or anything else this lesson covers.",
        "- Any scene a player reaches through a button, trigger, or",
        "menu — not just one you open directly — needs to be walked",
        "through that real path at least once. Ask your AI: \"which",
        "scenes does this feature ever load by name, and are all of",
        "them checked in Build Settings?\"",
        "- Check **Development Build** when testing a build you",
        "didn't personally watch run. It's the difference between a",
        "player log with real error detail and one that tells you",
        "almost nothing.",
        "- When a bug only shows up in a shipped build, suspect a",
        "**file path** or a **missing scene** before you suspect the",
        "logic itself — ask your AI to check every `Application.",
        "dataPath` and every `SceneManager.LoadScene` call by name.",
      ].join("\n"),
    },
  ],
};
