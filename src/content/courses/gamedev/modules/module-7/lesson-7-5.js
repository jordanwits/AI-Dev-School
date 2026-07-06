// Lesson 7-5 — The Steam Ship Checklist
// Module 7: Steam: Shipping on the Platform
// Assumes 0-1..0-3, all of modules 1-4, all of module 5, all of
// module 6, and 7-1..7-4: App ID and SteamAPI.Init/SteamManager
// (7-1), the lobby-vs-session split (7-2), the Steam transport
// swap for NGO (7-3), and achievement/stat triggers via
// SetAchievement/StoreStats plus the review sins named there —
// no per-frame spam, server-validated triggers, test-mode reset
// (7-4). This lesson does not teach a new engine mechanism; it
// assembles a checklist out of everything 7-1..7-4 already
// covered plus one new dashboard-half idea: depot/build/branch.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C#
// symbol is a real Steamworks.NET API already whitelisted for
// this course — SteamAPI.Init, SteamAPI.RunCallbacks,
// SteamUserStats.SetAchievement, SteamUserStats.StoreStats. The
// SteamCmd build-script excerpt uses Valve's real, documented
// AppBuild/depots field names (stable across versions, unlike an
// editor click-path), shown at recognition level with a fictional
// App ID and depot ID — never 480. No API is invented anywhere.

export default {
  id: "7-5",
  title: "The Steam Ship Checklist",
  minutes: 26,
  objectives: [
    "Narrate the path from a build folder to a friend's Steam "
      + "library using depot, build, and branch",
    "Explain what SteamCmd and the partner dashboard each handle, "
      + "and which half your AI can and can't touch",
    "Run a pre-ship review of AI-written Steam code against a "
      + "checklist assembled from 7-1..7-4",
    "Recognize an unguarded Steam call as an offline-crash risk "
      + "before it ships",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your Steam integration works. Init succeeds, the lobby",
        "finds your friends, the night-wave achievement pops at the",
        "right moment. You've tested all of it in the Editor, and",
        "every check from 7-1 through 7-4 passes. So you zip up a",
        "build and email it to a friend to try — and now you're",
        "stuck, because \"it runs in my Editor\" and \"it's on Steam\"",
        "are two completely different claims. Nothing you've built so",
        "far gets a build from your hard drive onto someone else's",
        "Steam library. That's a separate pipeline, with its own",
        "vocabulary, and a separate review pass before you trust it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Shipping is a gate, not a formality",
      body: [
        "Module 4 gave you two gates for any script: compiles,",
        "plays. Module 6 added a third for netcode: plays as a real",
        "client. Shipping on Steam adds a fourth, and it's easy to",
        "skip because your own machine will never trigger it: **does",
        "it survive being someone else's first run, on someone else's",
        "network, with a real App ID?** A build that's only ever run",
        "from the Unity Editor with Steam already open hasn't cleared",
        "that gate yet — even if every other gate is green.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## SteamPipe: the warehouse behind your Steam page",
        "",
        "Picture a warehouse that ships a product to stores. The",
        "warehouse doesn't ship \"the game\" as one vague blob — it",
        "ships **pallets** of specific, labeled goods, and it dates",
        "every shipment, and it decides which loading dock each",
        "shipment leaves from. Valve's upload system for Steam, called",
        "**SteamPipe**, works in exactly that three-part shape, and",
        "once you've got the three nouns, the whole shipping story",
        "clicks into place.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Depot, build, branch",
      body: [
        "A **depot** is a labeled pallet of files — say, your Windows",
        "build's folder, kept separate from a Mac depot or a",
        "downloadable-soundtrack depot, so Steam only downloads what a",
        "player actually needs. A **build** is one dated, numbered",
        "shipment made from one or more depots — version 47 of your",
        "game, frozen at a moment in time. A **branch** is which",
        "loading dock a build ships to: `default` is the dock every",
        "customer picks up from; `beta` is a side dock only people you",
        "invite can reach. You upload builds to depots, then decide",
        "which branch each build lives on.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "All three of these — depots, builds, and branches — are",
        "configured on Valve's **partner dashboard**, a website. It's",
        "the same two-halves idea from lesson 0-2, one more time: your",
        "AI can write everything that touches a `.cs` file, but it",
        "cannot click buttons on a website on your behalf. Reading the",
        "dashboard at recognition level is enough — you're not",
        "memorizing a click path that'll be stale by your next Unity",
        "update.",
        "",
        "## SteamCmd: the part your AI writes for you",
        "",
        "What you do need to read comfortably is the file your AI",
        "actually can write. Uploading a build happens through",
        "**SteamCmd**, a command-line tool Valve provides, driven by a",
        "small text script that says which depot to build, where its",
        "files live on your disk, and which branch to set live. This",
        "is exactly the kind of file your AI is good at drafting for",
        "you — it's plain text with a fixed shape, not a UI. Here's",
        "one, trimmed down, for a Foxfire Valley beta build:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "A build script (recognition level, real field names)",
      code: [
        "\"AppBuild\"",
        "{",
        "    \"AppID\" \"3140010\"",
        "    \"desc\" \"Foxfire Valley 0.9.2 beta\"",
        "    \"buildoutput\" \"..\\builds\\output\\\"",
        "    \"contentroot\" \"..\\builds\\win64\\\"",
        "    \"setlive\" \"beta\"",
        "",
        "    \"depots\"",
        "    {",
        "        \"3140011\" \"depot_build.vdf\"",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 3,
          text: "The real App ID Valve assigned this game — every "
            + "field below is scoped to it. This is the first item "
            + "on the checklist coming up: it must never be `480`.",
        },
        {
          line: 6,
          text: "Where the actual built game files sit on disk — "
            + "this is the depot's contents, produced by a Unity "
            + "build, not by this script.",
        },
        {
          line: 7,
          text: "`setlive` names the branch this build ships to. "
            + "`beta` reaches only invited playtesters; leaving it "
            + "unset (or pointing at the empty string) still "
            + "uploads the build without publishing it anywhere.",
        },
        {
          line: 11,
          text: "One depot ID, matched to a second small script "
            + "describing which files belong to it. Your AI can "
            + "draft both; a human still presses the button that "
            + "runs SteamCmd and reads its output.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Read that shape once and you'll recognize it in any AI-",
        "written upload script from here on: an App ID, a place on",
        "disk, a branch to publish to, and one or more depots. Your",
        "AI can write this file, adjust it, and even draft the",
        "command that runs SteamCmd against it. Running that command",
        "and confirming the dashboard shows a new build, though, is a",
        "step you do yourself — the same division as the whole",
        "dashboard half.",
        "",
        "## Beta branch first, always",
        "",
        "Never point `setlive` at `default` for a build nobody but",
        "you has touched. Set it to `beta`, invite a couple of",
        "friends on the dashboard, and have them install through",
        "Steam like real players would — a different code path than",
        "your Editor ever exercises. This is the first time your game",
        "runs on a machine that has never had your project open in",
        "Unity, on a network you don't control, against the real App",
        "ID. If something's going to surface only in the wild, a beta",
        "branch with a few trusted friends is where you want to find",
        "it, not in a support ticket after `default` goes live.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "What a beta playtest is actually for",
      body: [
        "Don't just watch whether the game runs — watch the things",
        "your Editor never showed you: does a friend's console log",
        "any Steamworks errors on launch? Does an achievement pop for",
        "them at the right moment, not just for you? A beta with a",
        "quiet console and correctly-firing achievements is real",
        "evidence; a beta where you only asked \"did it start?\" isn't.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The pre-ship review",
        "",
        "Every lesson from 7-1 to 7-4 planted one thing your AI's",
        "Steam code has to get right, and it's easy to lose track of",
        "five separate lessons' worth of warnings once you're staring",
        "at one pull request. Before any build goes to even a beta",
        "branch, run down this table against every Steam-touching",
        "script in your project.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Check", "What you're verifying", "Comes from"],
      rows: [
        [
          "Real App ID, not `480`",
          "No script still points at Valve's public test App ID — "
            + "that's a placeholder for learning the API, not a "
            + "number you ship under",
          "7-1",
        ],
        [
          "Init is guarded",
          "Every Steam call after startup checks that "
            + "`SteamAPI.Init()` actually succeeded before running "
            + "— not just logged a warning and carried on",
          "7-1",
        ],
        [
          "Offline degrades gracefully",
          "If Steam isn't running or init fails, the game still "
            + "launches and plays — it skips Steam features instead "
            + "of throwing",
          "7-1",
        ],
        [
          "Achievements are validated",
          "Triggers fire from server-checked game state in "
            + "multiplayer, not raw client input a player could "
            + "fake to self-award",
          "7-4",
        ],
        [
          "No API secrets in client code",
          "Nothing that ships to a player's machine contains a "
            + "secret key or credential a decompiled build could "
            + "expose",
          "general security practice",
        ],
      ],
      caption: [
        "None of these are new mechanisms — they're the five things",
        "7-1 through 7-4 already warned you about, collected into one",
        "pass you run right before a build leaves your machine.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The last row isn't Unity-specific — and that's the point",
      body: [
        "\"No API secrets in client code\" isn't a Steam quirk; it's",
        "the same rule that applies to any web API key handed to a",
        "browser. Anything baked into a build that ships to a",
        "player's machine can be pulled back out of it — a Steam",
        "Web API key, a backend credential, anything meant to stay",
        "server-side. If a script needs a secret, the secret belongs",
        "on a server you control, not in the project your AI just",
        "compiled into an executable.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "That second row — init guarded — is the one that actually",
        "crashes a shipped game, and it's the easiest for an AI to get",
        "half-right: it checks whether init succeeded, logs about it,",
        "and then quietly forgets to check again anywhere else.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "using UnityEngine;",
        "using Steamworks;",
        "",
        "public class SteamManager : MonoBehaviour",
        "{",
        "    public static bool SteamReady { get; private set; }",
        "",
        "    private void Start()",
        "    {",
        "        SteamReady = SteamAPI.Init();",
        "        if (!SteamReady)",
        "        {",
        "            Debug.LogWarning(\"Steam init failed. \"",
        "                + \"Playing offline.\");",
        "        }",
        "    }",
        "",
        "    private void Update()",
        "    {",
        "        SteamAPI.RunCallbacks();",
        "    }",
        "",
        "    public void OnNightSurvived()",
        "    {",
        "        SteamUserStats.SetAchievement(",
        "            \"ACH_FIRST_NIGHT_SURVIVED\");",
        "        SteamUserStats.StoreStats();",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "On your machine, with Steam running, this all works — the",
        "achievement pops right on schedule. A friend on a machine",
        "with Steam closed launches the game anyway: it opens fine,",
        "plays fine, survives a night, and then the console shows a",
        "wall of Steamworks errors the instant the achievement should",
        "fire. Click the line that runs whether or not Steam actually",
        "initialized.",
      ].join("\n"),
      buggyLines: [25],
      hint: [
        "`SteamReady` is set once, in `Start`, and it correctly",
        "records whether init succeeded. Which method reads that",
        "flag before making a Steam call — and which one doesn't?",
      ].join("\n"),
      explanation: [
        "`Start` does its job right: it records the real result of",
        "`SteamAPI.Init()` in `SteamReady` and logs a warning if it's",
        "false. But logging a warning doesn't stop the rest of the",
        "script from running — it's a note, not a guard. `Update`",
        "happens to be safe here only because `RunCallbacks` is a",
        "no-op-ish call when Steam never initialized. The real damage",
        "is line 25: `OnNightSurvived` calls",
        "`SteamUserStats.SetAchievement` unconditionally, with no",
        "check of `SteamReady` anywhere in the method. On your",
        "machine, Steam is always running, so init always succeeds",
        "and this never gets exercised. On your friend's machine, init",
        "failed, `SteamReady` is `false`, and this line calls into a",
        "Steamworks API that was never brought up — which is exactly",
        "the \"offline degrades gracefully\" checklist item failing in",
        "the wild instead of in review. The fix isn't touching",
        "`Start` at all; it's adding the same guard shape this whole",
        "course has used since `IsServer` checks in module 5: check",
        "the flag, and return before the risky call if it's false.",
      ].join("\n"),
      fixedCode: [
        "using UnityEngine;",
        "using Steamworks;",
        "",
        "public class SteamManager : MonoBehaviour",
        "{",
        "    public static bool SteamReady { get; private set; }",
        "",
        "    private void Start()",
        "    {",
        "        SteamReady = SteamAPI.Init();",
        "        if (!SteamReady)",
        "        {",
        "            Debug.LogWarning(\"Steam init failed. \"",
        "                + \"Playing offline.\");",
        "        }",
        "    }",
        "",
        "    private void Update()",
        "    {",
        "        SteamAPI.RunCallbacks();",
        "    }",
        "",
        "    public void OnNightSurvived()",
        "    {",
        "        if (!SteamReady)",
        "        {",
        "            return;",
        "        }",
        "        SteamUserStats.SetAchievement(",
        "            \"ACH_FIRST_NIGHT_SURVIVED\");",
        "        SteamUserStats.StoreStats();",
        "    }",
        "}",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## One honest paragraph on the store page",
        "",
        "Your store page — screenshots, description, tags, system",
        "requirements — lives entirely on the dashboard half too, and",
        "it deserves exactly one honest note here: it's marketing",
        "copy and images, not code, so this course stops at",
        "recognition. Your AI can draft description text or suggest",
        "tags from what your game actually does, but the page itself",
        "is a form on Valve's website, filled in by you, reviewed by",
        "Valve before it goes public. Treat drafting it like drafting",
        "any other text with your AI: useful first pass, your judgment",
        "on what actually ships.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "In SteamPipe's vocabulary, what's the difference between",
            "a **build** and a **branch**?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A build is one dated shipment of files; a branch "
                + "decides which players can reach that shipment",
              correct: true,
              feedback: [
                "Right. A build is the frozen, numbered shipment made",
                "from one or more depots. A branch — `default` or",
                "`beta` — is the loading dock that build is set live",
                "on, which controls who can download it.",
              ].join("\n"),
            },
            {
              text: "They're two names for the same upload step",
              correct: false,
              feedback: [
                "They're separate moves. Uploading creates a build;",
                "separately choosing `setlive` (or the dashboard",
                "equivalent) decides which branch that build reaches.",
                "You can upload a build without publishing it anywhere.",
              ].join("\n"),
            },
            {
              text: "A build is for Windows; a branch is for Mac",
              correct: false,
              feedback: [
                "Platform separation is what **depots** are for — a",
                "Windows depot, a Mac depot, kept apart so players only",
                "download what they need. Build and branch are both",
                "platform-agnostic concepts on top of that.",
              ].join("\n"),
            },
            {
              text: "A branch is uploaded by SteamCmd; a build is set "
                + "on the dashboard",
              correct: false,
              feedback: [
                "It's the other way in practice: SteamCmd uploads the",
                "build (and can set its branch via `setlive`), while",
                "the dashboard is where you review builds and can",
                "reassign a branch afterward.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Depot = labeled pallet of files. Build = one dated",
            "shipment made from depots. Branch = which dock a build",
            "ships to. Confusing build with branch is the most common",
            "mix-up — remember build answers \"which version,\" branch",
            "answers \"who can get it.\"",
          ].join("\n"),
        },
        {
          prompt: [
            "Why upload a new version to the `beta` branch before",
            "ever setting `default` live?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's the first time the build runs outside your "
                + "Editor, on a machine and network you don't control",
              correct: true,
              feedback: [
                "Exactly. Your Editor testing never exercises a fresh",
                "install, a different machine's Steam state, or a",
                "network you don't control. Beta gives you real",
                "players hitting real conditions before everyone can.",
              ].join("\n"),
            },
            {
              text: "Beta builds compile faster than default builds",
              correct: false,
              feedback: [
                "Build speed isn't affected by which branch a build is",
                "set live on — that's purely about your own machine's",
                "compile time. The reason for beta-first is about who",
                "can reach the build, not how fast it builds.",
              ].join("\n"),
            },
            {
              text: "Achievements only work correctly on the beta branch",
              correct: false,
              feedback: [
                "Achievements work identically regardless of branch —",
                "branch only controls who can download a given build,",
                "not which Steam features function inside it.",
              ].join("\n"),
            },
            {
              text: "SteamCmd requires a beta build before accepting a "
                + "default one",
              correct: false,
              feedback: [
                "SteamCmd has no such requirement — you could set",
                "`default` live on your very first upload. Beta-first",
                "is a judgment call this lesson recommends, not a rule",
                "the tooling enforces.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Beta-first is a discipline, not a technical requirement.",
            "It buys you the first real-world run of your build —",
            "someone else's machine, someone else's network, the real",
            "App ID — before the widest audience ever sees it.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading the `SteamManager` script from this lesson,",
            "which line is the one that breaks on a machine where",
            "Steam never initialized?",
          ].join("\n"),
          code: [
            "public void OnNightSurvived()",
            "{",
            "    SteamUserStats.SetAchievement(",
            "        \"ACH_FIRST_NIGHT_SURVIVED\");",
            "    SteamUserStats.StoreStats();",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "The `SetAchievement` call — it runs with no check "
                + "of whether init succeeded",
              correct: true,
              feedback: [
                "Right. `SteamReady` was recorded correctly back in",
                "`Start`, but nothing here reads it. The method calls",
                "straight into Steamworks whether or not the API was",
                "ever brought up.",
              ].join("\n"),
            },
            {
              text: "The `StoreStats` call — it should happen before "
                + "`SetAchievement`, not after",
              correct: false,
              feedback: [
                "Order is fine here — `SetAchievement` marks the",
                "achievement, then `StoreStats` sends it to Steam's",
                "servers, the pair 7-4 taught. The break isn't ordering;",
                "it's that neither call checks init succeeded at all.",
              ].join("\n"),
            },
            {
              text: "The method name — `OnNightSurvived` isn't a real "
                + "Steamworks callback",
              correct: false,
              feedback: [
                "It doesn't need to be a Steamworks callback — it's",
                "just a regular method this game calls when a night",
                "ends, same as any other gameplay trigger. The problem",
                "is what's inside it, not its name.",
              ].join("\n"),
            },
            {
              text: "Nothing in this snippet — the bug is in `Start`",
              correct: false,
              feedback: [
                "`Start` is actually the one part of the file that",
                "does its job correctly: it stores the real init result",
                "and warns if it failed. The missing check is here, in",
                "the method that never looks at what `Start` recorded.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`Start` correctly records success or failure in",
            "`SteamReady`. The bug is that nothing downstream ever",
            "reads it before making a Steam call — the exact gap the",
            "\"offline degrades gracefully\" checklist item exists to",
            "catch, and it only ever shows up on a machine where init",
            "genuinely failed.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI finishes a Steam integration and says \"tested,",
            "achievements fire correctly.\" Based on this lesson,",
            "what should you ask before trusting that?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Was it tested with Steam closed, and does every "
                + "Steam call check that init actually succeeded?",
              correct: true,
              feedback: [
                "That's the pre-ship review in one question. \"Fires",
                "correctly\" tested only with Steam open never proves",
                "the offline path degrades gracefully — you have to ask",
                "specifically about the failure case.",
              ].join("\n"),
            },
            {
              text: "Was the code written in under 50 lines?",
              correct: false,
              feedback: [
                "Line count says nothing about whether a Steam call is",
                "guarded or the App ID is real. Shipping readiness is",
                "about the checklist's specific risks, not brevity.",
              ].join("\n"),
            },
            {
              text: "Does the achievement have a custom icon?",
              correct: false,
              feedback: [
                "Icon art is a dashboard-half detail, unrelated to",
                "whether the trigger code is safe to ship. It's a real",
                "task, just not the review this lesson is training.",
              ].join("\n"),
            },
            {
              text: "Is the achievement name in all capital letters?",
              correct: false,
              feedback: [
                "Naming convention is cosmetic. The pre-ship review",
                "cares about behavior under failure — guarded init,",
                "graceful offline handling, validated triggers — not",
                "capitalization style.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Works on my machine with Steam open\" never exercises",
            "the offline path. The one question that actually tests",
            "the checklist is whether every Steam call is guarded",
            "against a failed or absent init — ask it explicitly,",
            "because your AI's own testing usually won't have.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Dry run: your own depot/branch plan and pre-ship review",
      estMinutes: 25,
      scenario: [
        "You're not uploading anything real today — this is a dry",
        "run so the shipping pipeline stops being a website you've",
        "never opened. Using your own project (or the Foxfire",
        "examples if you don't have Steam code yet), you'll build,",
        "draft a depot/branch plan with your AI, and run the",
        "pre-ship review from this lesson against any Steam-touching",
        "script you have.",
      ].join("\n"),
      steps: [
        "Produce a real build of your project (File > Build in "
          + "Unity, or ask your AI to walk you through it if you "
          + "haven't built one before). It doesn't need Steam "
          + "integration yet; you're practicing the pipeline, not "
          + "shipping today.",
        "Hand your AI this prompt, with your own game's details "
          + "filled in:\n\n```\nDraft a SteamCmd build script for my "
          + "game. App ID: [your real or placeholder ID, NOT 480]. "
          + "One Windows depot. Set it live on the beta branch, not "
          + "default. Explain each field as you write it.\n```",
        "Read the script your AI hands back line by line against "
          + "this lesson's annotated example. Can you say what each "
          + "field does without the AI's explanation open?",
        "Gather every script in your project that calls a Steam "
          + "API (or use the `SteamManager` example from this lesson "
          + "if you have none of your own yet), and run the five-row "
          + "checklist against each one by hand first — App ID, "
          + "guarded init, offline behavior, validated achievements, "
          + "no secrets.",
        "Now ask your AI to run the same review independently: "
          + "\"Review this script against a pre-ship checklist: real "
          + "App ID (not 480), every Steam call guarded by a "
          + "successful init check, graceful behavior if Steam never "
          + "initializes, achievement triggers backed by validated "
          + "state, and no API secrets in the file. Report each item "
          + "as pass or fail.\" Compare its findings to your own.",
        "For anything either of you flagged, decide together on a "
          + "one-line fix and write it down, even if you don't apply "
          + "it today — the deliverable is a clear-eyed list, not a "
          + "shipped build.",
      ],
      checklist: [
        {
          id: "real-build",
          text: "I produced an actual build of my project, not just "
            + "an Editor Play session",
        },
        {
          id: "build-script-drafted",
          text: "My AI drafted a SteamCmd build script targeting "
            + "beta, and I can explain every field in it",
        },
        {
          id: "own-review-first",
          text: "I ran the five-row checklist by hand before asking "
            + "my AI to review anything",
        },
        {
          id: "ai-review-compared",
          text: "I compared my AI's independent checklist review "
            + "against my own findings",
        },
        {
          id: "issues-listed",
          text: "Every issue either of us found is written down with "
            + "a proposed fix, even if unfixed for now",
        },
      ],
      reflection: [
        "Did your own pass or your AI's catch more? Either answer is",
        "useful information about where you still need to lean on",
        "the AI versus where your own eyes are now the faster check —",
        "and that balance is exactly what \"directing\" has meant",
        "since lesson 0-1.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before any build reaches even a beta branch, run the",
        "five-row checklist yourself: **real App ID, guarded init,",
        "graceful offline, validated achievements, no secrets in",
        "client code.** Don't outsource this pass entirely — ask your",
        "AI to run it too, then compare.",
        "- Treat \"tested, it works\" about Steam code the way you",
        "treat it about netcode: ask what it was tested *without* —",
        "specifically, with Steam closed or unreachable.",
        "- Let your AI draft the SteamCmd build script and explain",
        "each field; the dashboard clicks (App ID setup, branch",
        "visibility, the store page itself) stay yours to press.",
        "- Ship your own first build to a **beta branch with a couple",
        "of friends** before default, every time — it's the cheapest",
        "real-world test you'll ever run.",
      ].join("\n"),
    },
  ],
};
