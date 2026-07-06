// Lesson 7-1 — Steamworks 101: What Steam Gives You
// Module 7: Steam: Shipping on the Platform
// First lesson of module 7. Assumes modules 0-6 only:
// MonoBehaviour lifecycle incl. Awake vs Start/Update/
// OnDestroy (2-2), [SerializeField] and the Inspector-
// override trap (2-3), the reference techniques incl.
// "singletons" named at recognition (2-4),
// DontDestroyOnLoad at recognition ("where AI puts
// managers", 3-1), auto-properties/bool/null (1-6),
// static fields are NOT formally taught before this point
// (no earlier lesson defines "static") — so this lesson
// defines it inline at first use, kept to one sentence.
// NGO/networking content (modules 5-6) is NOT assumed
// here: Steam's networking transport is 7-3, not this
// lesson. This lesson is single-player-shaped: identity,
// init, and the dashboard/code split only.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every
// C# symbol is a real Steamworks.NET API — SteamAPI.Init,
// SteamAPI.RunCallbacks, SteamAPI.Shutdown, and the
// SteamManager singleton pattern (Steamworks.NET's own
// sample code uses this exact shape). No try/catch is
// used — that C# construct isn't taught anywhere in this
// curriculum, so Init's failure is read purely through its
// bool return, which is the real, documented behavior.
// Debug.Log output in the predict-output is exact because
// it comes from the sample's own Debug.Log call, which we
// control, and SteamAPI.Init() returning true under a
// steam_appid.txt of 480 is real, documented Steamworks
// behavior (Valve's own docs describe this exact trick).

export default {
  id: "7-1",
  title: "Steamworks 101",
  minutes: 24,
  objectives: [
    "List what Steamworks provides beyond your own game code: "
      + "identity, friends, lobbies, achievements, cloud, workshop",
    "Explain what an App ID is and why 480 is a trap, not a "
      + "placeholder",
    "Read SteamAPI.Init() and the SteamManager pattern and "
      + "explain what each line protects against",
    "Identify which C# wrapper — Steamworks.NET or "
      + "Facepunch.Steamworks — a piece of AI-written code is using",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI just added Steam achievements to Foxfire Valley.",
        "It compiles. It runs in the editor. And the moment you ask",
        "\"will this work when my friend buys the game on Steam?\"",
        "you realize you can't answer, because half of what makes",
        "Steam *Steam* — your identity, your friends list, the",
        "achievement icon and description — isn't in any script your",
        "AI can see. It lives on a website only you can log into.",
        "",
        "This module is about reading the code half of that",
        "partnership clearly enough to know what your AI wired up,",
        "and what you still have to go click yourself. Lesson one",
        "starts at the foundation: what Steam gives your game for",
        "free, how your game proves who it is, and the one line",
        "every Steam-integrated project runs before anything else.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Steam is a living room, not a store shelf",
      body: [
        "Think of Steam less like a shelf your game sits on and more",
        "like a living room your game gets invited into. The living",
        "room already has people in it — your friend's friends,",
        "already sitting there, already able to see who else is home.",
        "It already has a trophy case on the wall. It already has a",
        "way to leave a note for whoever visits next. Your game",
        "doesn't have to build any of that furniture. It has to speak",
        "the house rules well enough to use what's already there.",
        "Steamworks is the C# vocabulary for speaking those rules.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## What's already in the room",
        "",
        "\"Steam integration\" sounds like one big feature. It's",
        "really a handful of separate services, and your AI will",
        "reach for different ones at different points in this module:",
        "",
        "- **Identity** — every Steam user has a SteamID; your game",
        "asks Steam who's playing instead of building its own login.",
        "- **Friends** — the friends list and the invite-a-friend",
        "overlay, both owned by Steam, not your game.",
        "- **Lobbies** — a small shared space where players find each",
        "other before a match starts (the full story in lesson 7-2).",
        "- **Achievements and stats** — the trophy case, plus",
        "counters like \"nights survived\" (lesson 7-4).",
        "- **Cloud saves** — a player's save file follows them to a",
        "different PC automatically.",
        "- **Workshop** — a place for players to publish and download",
        "mods or custom content, if your game supports it.",
        "",
        "None of these are things your game invents. They're things",
        "your game **asks Steam for**, in C#, using a wrapper library.",
        "Which brings up the first reading question: which wrapper is",
        "the code in front of you actually using?",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "The two C# wrappers",
      body: [
        "Steam's actual SDK is a C++ library. Two open-source",
        "wrappers let C# call into it: **Steamworks.NET** is thin — it",
        "mirrors the C++ calls almost one-to-one, and it's what this",
        "course teaches. **Facepunch.Steamworks** is more idiomatic",
        "C#, same features, friendlier names. Neither is wrong;",
        "they're dialects of the same house rules. If a snippet's",
        "names look slightly off from this lesson's, that's usually",
        "the other one — ask your AI which package is actually",
        "installed before you assume.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Every game in the room wears a nametag: the App ID",
        "",
        "Steam needs to know which game is talking to it before it",
        "hands over any of that furniture. That's the **App ID**: a",
        "number Valve assigns your game once you've registered as a",
        "developer. Every Steamworks call happens under that number —",
        "it's how Steam knows which achievements belong to you, which",
        "friends list to check, which store page you're part of.",
        "",
        "Here's the trap. Steam ships a permanent **test App ID, 480",
        "— Spacewar** — a real, working ID meant purely for",
        "developers to test with before their own App ID exists. It's",
        "genuinely useful early on: your AI can wire up",
        "SteamAPI.Init() and it'll succeed using 480, letting you",
        "verify the plumbing works before Valve has even approved",
        "your store page. The trap is that **480 works so well**",
        "developers forget to swap it out. Ship with 480 still in",
        "place and your \"integrated\" achievements are quietly",
        "attached to Spacewar, not your game — nobody notices until a",
        "player reports one that never shows up anywhere.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "480 is a placeholder that never complains",
      body: [
        "A wrong App ID doesn't crash, doesn't log an error, and",
        "doesn't stop your game from launching. It just quietly",
        "attaches everything Steam-related to the wrong identity.",
        "That's what makes it dangerous: nothing in your console ever",
        "tells you to fix it. Treat \"is this still 480?\" as a",
        "standing question every time you or your AI touch anything",
        "Steamworks-related, right up through the ship checklist in",
        "lesson 7-5.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The one call that has to happen before anything else",
        "",
        "Because every Steam feature depends on your game having",
        "proven its identity, there's a single call every",
        "Steam-integrated project makes before touching any of it:",
        "`SteamAPI.Init()`. It's the handshake — your game telling",
        "Steam \"here's my App ID, let me in\" — and it returns a",
        "`bool`: `true` if accepted, `false` if not. Nothing else",
        "Steamworks offers works until this returns `true`.",
        "",
        "Because it has to run once, early, and stay tied to one spot",
        "that survives scene changes, AI tools converge on the same",
        "shape for it: a **SteamManager** — a MonoBehaviour that runs",
        "the handshake in `Awake()` (2-2's \"runs before Start\" slot),",
        "marks itself with `DontDestroyOnLoad` (3-1's \"where AI puts",
        "managers\") so a scene change doesn't kill the connection, and",
        "guards against a second copy existing. That guard makes it a",
        "**singleton** — a class built so only one instance is ever",
        "allowed to exist at a time (2-4 named the term; here's the",
        "code that actually does it).",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "SteamManager, the handshake pattern",
      intro: [
        "The full script your AI would generate for a first Steam",
        "integration. It's short — the whole job is proving identity",
        "once and getting out of the way.",
      ].join("\n"),
      code: [
        "using Steamworks;",
        "using UnityEngine;",
        "",
        "public class SteamManager : MonoBehaviour",
        "{",
        "    public static bool Initialized { get; private set; }",
        "",
        "    private static SteamManager instance;",
        "",
        "    private void Awake()",
        "    {",
        "        if (instance != null)",
        "        {",
        "            Destroy(gameObject);",
        "            return;",
        "        }",
        "        instance = this;",
        "        DontDestroyOnLoad(gameObject);",
        "",
        "        Initialized = SteamAPI.Init();",
        "",
        "        if (!Initialized)",
        "        {",
        "            Debug.LogWarning(",
        "                \"SteamAPI.Init failed - is Steam running?\");",
        "        }",
        "    }",
        "",
        "    private void Update()",
        "    {",
        "        if (Initialized)",
        "        {",
        "            SteamAPI.RunCallbacks();",
        "        }",
        "    }",
        "",
        "    private void OnApplicationQuit()",
        "    {",
        "        if (Initialized)",
        "        {",
        "            SteamAPI.Shutdown();",
        "        }",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [1, 2],
          title: "Borrowing the Steamworks toolbox",
          text: [
            "`using Steamworks;` is the tell that this file is",
            "written against Steamworks.NET — that's the namespace",
            "the wrapper uses. If you ever see `using Steamworks.Data;`",
            "instead, that's Facepunch.Steamworks; same job, different",
            "dialect.",
          ].join("\n"),
        },
        {
          lines: [6, 8],
          title: "One flag, one instance, both shared everywhere",
          text: [
            "`static` (new here) means this value belongs to the",
            "class itself, not to any one object — there's exactly",
            "one `Initialized` and one `instance` for the whole game,",
            "not a separate copy per GameObject. `Initialized` is the",
            "public yes/no other scripts check before calling any",
            "other Steam feature. `instance` is private — only this",
            "class touches it, to enforce the one-copy rule.",
          ].join("\n"),
        },
        {
          lines: [10, 18],
          title: "The singleton guard: refuse to be a second copy",
          text: [
            "If a `SteamManager` already exists (`instance != null`),",
            "this one destroys its own GameObject and bails —",
            "somebody accidentally dragged a second copy into the",
            "scene, and letting both run would mean two competing",
            "handshakes. Only the survivor reaches line 17, claims",
            "`instance = this`, and calls `DontDestroyOnLoad` so it",
            "lives on through every scene change from here on.",
          ].join("\n"),
        },
        {
          lines: [20, 20],
          title: "The handshake itself",
          text: [
            "One line, and it's the whole point of this lesson.",
            "`SteamAPI.Init()` reads your project's App ID, hands it",
            "to Steam, and returns `true` if Steam accepted it. Every",
            "other Steamworks call in this course assumes this line",
            "already ran and returned `true`.",
          ].join("\n"),
        },
        {
          lines: [22, 26],
          title: "\"Steam must be running\" isn't a joke, it's a return value",
          text: [
            "If Steam's own client app isn't running on the machine,",
            "`SteamAPI.Init()` returns `false` — no achievements, no",
            "lobbies, none of it works, and the game itself keeps",
            "running fine otherwise. This is the daily reality of",
            "Steam-integrated development: launch Steam first, or",
            "spend ten minutes debugging a feature that was never",
            "broken.",
          ].join("\n"),
        },
        {
          lines: [29, 35],
          title: "The pump: Steam only talks back if you ask",
          text: [
            "`SteamAPI.RunCallbacks()`, called every frame in",
            "`Update()`, is what actually delivers Steam's answers",
            "back into your game — a friend accepted your invite, an",
            "achievement finished saving, and so on. Skip this line",
            "and the handshake still succeeds, but your game never",
            "hears anything Steam tries to tell it afterward.",
          ].join("\n"),
        },
        {
          lines: [37, 43],
          title: "Hanging up politely",
          text: [
            "`OnApplicationQuit()` runs when the game closes — a",
            "lifecycle moment past `OnDestroy` you haven't needed",
            "until now. `SteamAPI.Shutdown()` closes the handshake",
            "cleanly. Skipping it usually doesn't crash anything",
            "visible, but it's the kind of loose end AI-written code",
            "sometimes drops — worth checking for on any Steam",
            "integration you review.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Claude Code with the Unity MCP can open your project,",
        "confirm which Steamworks package is actually installed, and",
        "watch your Editor console the moment you press Play — so",
        "\"did SteamAPI.Init() return true or false just now\" is a",
        "question it can answer by reading the log instead of you",
        "hunting for it. What it still can't do is anything on the",
        "partner dashboard — no MCP reaches a website. That split is",
        "the whole second half of this lesson.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// steam_appid.txt in the project folder reads: 480",
        "// FoxfireValley.exe is launched directly (not via",
        "// Steam), with steam_appid.txt sitting next to it.",
        "",
        "private void Awake()",
        "{",
        "    Initialized = SteamAPI.Init();",
        "    Debug.Log(\"Steam init: \" + Initialized);",
        "}",
      ].join("\n"),
      prompt: [
        "A `steam_appid.txt` file (a developer trick that lets a",
        "game run outside the Steam client while testing) sits next",
        "to the game's `.exe` and contains `480` — the test App ID,",
        "left over from early development. The game is launched",
        "directly, not through Steam. What does line 8 log?",
      ].join("\n"),
      choices: [
        {
          text: "`Steam init: True`",
          correct: true,
          feedback: [
            "Right, and this is the trap in action. 480 is a real,",
            "working test App ID — Steam accepts the handshake under",
            "Spacewar's identity without complaint. `SteamAPI.Init()`",
            "returns `true`, everything downstream appears to work,",
            "and there's no signal anywhere that it's the wrong App",
            "ID.",
          ].join("\n"),
        },
        {
          text: "`Steam init: False`",
          correct: false,
          feedback: [
            "This assumes 480 is invalid or fake, so the handshake",
            "fails. It's the opposite problem: 480 is a genuine,",
            "permanently working test ID. The danger isn't that it",
            "fails — it's that it succeeds, silently, under the wrong",
            "game's name.",
          ].join("\n"),
        },
        {
          text: "It throws an error before reaching line 8",
          correct: false,
          feedback: [
            "`SteamAPI.Init()` doesn't throw for a valid-but-wrong App",
            "ID like 480 — it returns a plain `bool`, and 480",
            "resolves successfully. Nothing about this crashes, which",
            "is exactly why the mistake ships by accident so often.",
          ].join("\n"),
        },
        {
          text: "Nothing logs — `steam_appid.txt` is ignored when not "
            + "launched via Steam",
          correct: false,
          feedback: [
            "It's the reverse: `steam_appid.txt` exists *specifically*",
            "so a game can prove an App ID while launched outside",
            "Steam, for exactly this kind of local testing. Steam",
            "reads it, accepts 480, and `Awake()` runs to completion",
            "and logs normally.",
          ].join("\n"),
        },
      ],
      explanation: [
        "`SteamAPI.Init()` doesn't know or care whether 480 is",
        "\"supposed\" to be there — it's a legitimate App ID, so the",
        "handshake succeeds and returns `true`. That's the entire",
        "danger this lesson warns about: a leftover 480 doesn't",
        "announce itself with a failure. It quietly keeps working,",
        "attached to Valve's test game instead of yours, until",
        "someone notices an achievement or stat that never shows up",
        "where it should.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the living-room picture stops being furniture",
        "",
        "The living-room analogy earns its keep for identity,",
        "friends, and the trophy case — things that already exist and",
        "your game just gets to use. It breaks down at the App ID:",
        "a real living room doesn't hand out a spare nametag that",
        "quietly lets a stranger wear your host's name all night.",
        "Steam does, on purpose, because 480 is genuinely useful",
        "before your own ID exists. The room is generous, but one",
        "piece of furniture is built to be swapped out — and",
        "forgetting is the single most common Steam-integration",
        "mistake this module will name.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Feature", "What Steam handles for you",
        "What you still write or configure"],
      rows: [
        ["Identity", "SteamIDs, login, ownership checks",
          "Calling SteamAPI.Init() and checking Initialized"],
        ["Friends", "The friends list, the invite overlay",
          "Nothing — you call into it directly (lesson 7-2)"],
        ["Lobbies", "A shared space for players to gather",
          "Create/join calls and reading lobby data (7-2)"],
        ["Achievements", "Storage, the trophy UI, unlock timing",
          "Defining them on the dashboard, triggering "
            + "SetAchievement in code (7-4)"],
        ["Cloud saves", "Uploading/downloading save files",
          "Mostly dashboard configuration, little code (7-4)"],
        ["Workshop", "Hosting and serving mod/content uploads",
          "Dashboard setup plus upload code, if you use it"],
      ],
      caption: [
        "Every row splits the same way: Steam runs the service; you",
        "still write the call that reaches it and, for most rows,",
        "configure something on the partner dashboard first.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The half of this your AI can't touch",
        "",
        "Notice how many rows in that table have dashboard",
        "configuration as part of \"what you still write.\" That's the",
        "**Steamworks partner dashboard** — a website where you",
        "register your App ID, name your achievements, upload store",
        "art, and set pricing. None of it is a `.cs` file. It's the",
        "same split as lesson 0-2's code half and editor half of",
        "Unity — except now there's a *third* half: a web config half",
        "that isn't even part of your project folder.",
        "",
        "Your AI can write every line of `SteamManager` perfectly and",
        "still leave your achievement broken, because its ID has to",
        "exist on the dashboard before",
        "`SetAchievement(\"first_night_survived\")` means anything. No",
        "coding AI can click through that dashboard for you. Reading",
        "the code tells you what your game is *trying* to do; the",
        "dashboard tells you whether Steam is set up to listen.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Which of these does Steamworks give your game "
              + "essentially for free, without you building it "
              + "yourself?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "A friends list and an invite-a-friend overlay",
              correct: true,
              feedback: [
                "Yes — friends and the overlay belong to the Steam",
                "client. Your game calls into them; it doesn't",
                "maintain its own friends system.",
              ].join("\n"),
            },
            {
              text: "Player identity via SteamID instead of your own "
                + "login system",
              correct: true,
              feedback: [
                "Yes — Steam already knows who's playing. Your game",
                "asks for that identity instead of building signup",
                "and login from scratch.",
              ].join("\n"),
            },
            {
              text: "Your game's core gameplay loop and physics",
              correct: false,
              feedback: [
                "That's still entirely yours. Steamworks hands you",
                "identity, social, and platform services — it has no",
                "opinion on how your fox gathers wood or dodges a",
                "night creature.",
              ].join("\n"),
            },
            {
              text: "A trophy case for achievements, once you define "
                + "them",
              correct: true,
              feedback: [
                "Yes, with a catch worth remembering: Steam stores and",
                "displays achievements, but you still define each one",
                "on the dashboard and trigger it from code (7-4).",
              ].join("\n"),
            },
          ],
          explanation: [
            "Steamworks is a bundle of platform services — identity,",
            "friends, lobbies, achievements, cloud, workshop — that",
            "already exist and your game asks for. What it never",
            "supplies is your game itself: the gameplay stays entirely",
            "yours to write.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're reviewing AI-generated code and see `using",
            "Steamworks.Data;` near the top of the file. What does",
            "that tell you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "This file is written against Facepunch.Steamworks, "
                + "not Steamworks.NET",
              correct: true,
              feedback: [
                "Right. `Steamworks.Data` is a Facepunch.Steamworks",
                "namespace. It's the same underlying Steam features,",
                "just the other C# dialect — worth knowing before you",
                "mix its calls with Steamworks.NET code, which won't",
                "match up.",
              ].join("\n"),
            },
            {
              text: "The App ID is misconfigured",
              correct: false,
              feedback: [
                "A `using` line names a wrapper's namespace; it has",
                "nothing to do with your App ID. The App ID lives in",
                "project configuration (or steam_appid.txt), not in",
                "an import statement.",
              ].join("\n"),
            },
            {
              text: "This code will fail to compile without Steam "
                + "running",
              correct: false,
              feedback: [
                "Whether Steam is running affects what `SteamAPI.Init()`",
                "returns at runtime — it has no effect on whether the",
                "code compiles. Compiling only needs the wrapper's",
                "package installed, not the Steam client open.",
              ].join("\n"),
            },
            {
              text: "The developer forgot to import Steamworks.NET as "
                + "well",
              correct: false,
              feedback: [
                "You don't mix the two wrappers in one script — pick",
                "one dialect per file. Seeing `Steamworks.Data` just",
                "identifies which one this file already committed to,",
                "not a missing second import.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The `using` line is the fastest tell for which wrapper",
            "you're reading. Steamworks.NET code says `using",
            "Steamworks;`; Facepunch.Steamworks code says `using",
            "Steamworks.Data;` (among others). Different names for the",
            "same underlying features — know which dialect you're in",
            "before you go hunting for a method that only exists in",
            "the other one.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why does the SteamManager pattern call SteamAPI.Init() "
              + "inside Awake() specifically, rather than Start()?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Awake runs before any other script's Start, so the "
                + "handshake is done before anything else might need it",
              correct: true,
              feedback: [
                "Exactly — this is 2-2's lifecycle ordering put to",
                "work. Any other script's `Start()` might want to check",
                "`SteamManager.Initialized`; putting the handshake in",
                "`Awake()` guarantees it already ran by the time any",
                "`Start()` anywhere fires.",
              ].join("\n"),
            },
            {
              text: "SteamAPI.Init() only exists inside Awake, not Start",
              correct: false,
              feedback: [
                "`SteamAPI.Init()` is a plain method call — it works",
                "identically in either lifecycle method. The reason to",
                "prefer `Awake()` is ordering, not some restriction on",
                "where the method is allowed to run.",
              ].join("\n"),
            },
            {
              text: "Start() doesn't run on objects marked with "
                + "DontDestroyOnLoad",
              correct: false,
              feedback: [
                "DontDestroyOnLoad only protects an object from being",
                "destroyed on a scene change — it doesn't skip any",
                "lifecycle method. `Start()` runs on these objects just",
                "like any other; it's just not the earliest option.",
              ].join("\n"),
            },
            {
              text: "Awake() runs once per frame, so it retries the "
                + "handshake if it fails",
              correct: false,
              feedback: [
                "Awake runs exactly once, when the object first becomes",
                "active — not every frame (that's Update's job, which is",
                "why RunCallbacks lives there instead). A failed",
                "handshake in Awake isn't automatically retried.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is 2-2's Awake-vs-Start ordering, now doing real",
            "work: because Awake runs before any Start in the scene,",
            "putting the handshake there means every other script can",
            "safely assume Steam is already initialized (or cleanly",
            "not) by the time its own Start runs.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI adds an achievement trigger, it compiles, and in "
              + "the editor console you see \"Steam init: True\" every "
              + "time you press Play. Your teammate says the "
              + "achievement still doesn't appear anywhere on the "
              + "Steamworks dashboard. What's the most likely gap?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The achievement was never created on the partner "
                + "dashboard, so the code has nothing to trigger",
              correct: true,
              feedback: [
                "Right — this is the third half in action. A "
                  + "successful SteamAPI.Init() only proves the "
                  + "handshake worked; it says nothing about whether "
                  + "an achievement with that ID exists yet. That "
                  + "piece lives on the dashboard, and no AI can go "
                  + "create it for you.",
              ].join("\n"),
            },
            {
              text: "SteamAPI.RunCallbacks() must be missing from Update",
              correct: false,
              feedback: [
                "A missing RunCallbacks would show up as Steam never",
                "delivering *responses* back to the game — it wouldn't",
                "explain \"Steam init: True\" printing correctly every",
                "single run. Init succeeding tells you the handshake",
                "and the callback pump are fine; the gap is elsewhere.",
              ].join("\n"),
            },
            {
              text: "The App ID must still be 480",
              correct: false,
              feedback: [
                "A leftover 480 is a real trap, but it wouldn't produce",
                "this exact symptom — it would attach data to",
                "Spacewar's dashboard, not to nothing at all. This",
                "scenario is missing dashboard setup, which is a",
                "different (and more common) gap for a brand-new",
                "achievement.",
              ].join("\n"),
            },
            {
              text: "Achievements can only be viewed after the game "
                + "ships, never during development",
              correct: false,
              feedback: [
                "That's not true — the dashboard shows achievement",
                "definitions and test data during development. If",
                "nothing shows up there at all, the achievement",
                "was never defined, not merely hidden until launch.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Init succeeded but the dashboard shows nothing\" is the",
            "signature of the web-config half never being touched.",
            "Code can only trigger an achievement that already exists",
            "by ID on the dashboard — reading the C# tells you the",
            "game is *asking* correctly; only the dashboard tells",
            "you whether Steam has anything to give back.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before trusting any Steam-related bug report, ask \"is",
        "Steam actually running on this machine?\" first — a `false`",
        "from `SteamAPI.Init()` looks exactly like a dozen other",
        "bugs but has the simplest possible fix.",
        "- When you review AI-written Steam code, check the",
        "`using` line before anything else: Steamworks.NET or",
        "Facepunch.Steamworks tells you which method names are even",
        "valid to search for next.",
        "- Treat \"is this still App ID 480?\" as a standing question,",
        "not a one-time check — it never fails loudly, so it has to",
        "be checked on purpose, every time you touch Steam code.",
        "- When a Steam feature seems wired up in code but does",
        "nothing on Steam's side, suspect the partner dashboard",
        "before the C#. Ask your AI to review the code all it wants —",
        "someone still has to go define the thing on the website.",
      ].join("\n"),
    },
  ],
};
