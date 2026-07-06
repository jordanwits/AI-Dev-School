// Lesson 1-1 — Scripts and Projects: What You're Looking At
// Module 1: Reading C#
// Opens module 1. Assumes only 0-1..0-3: the director framing
// (0-1), the two-halves split of code vs editor state (0-2),
// and how drills/missions work here (0-3). No C# syntax taught
// yet — this lesson is pure orientation to the FILES on disk.

export default {
  id: "1-1",
  title: "Scripts and Projects: What You're Looking At",
  minutes: 18,
  objectives: [
    "Identify what each top-level folder in a Unity project is "
      + "for, at a glance",
    "Tell generated files and folders apart from ones you own",
    "Explain why a .meta file matters even though it looks empty",
    "State where a script's code lives versus where it takes "
      + "effect in the game",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Open a Unity project for the first time and your file",
        "explorer shows you a folder full of things with names like",
        "`Library`, `obj`, and a `.sln` file you never asked for, sitting",
        "right next to the `Assets` folder where your AI just dropped a",
        "script. Nothing tells you which of these you're allowed to",
        "touch. Delete the wrong one and you could break every scene in",
        "the project; delete the right one and nothing happens at all.",
        "",
        "This lesson is the map. By the end, a Unity project folder",
        "stops being a wall of unfamiliar names and becomes a short",
        "list you can sort in your head: *mine*, *generated, leave it*,",
        "and *looks generated but isn't — be careful.* That sorting is",
        "the first reading skill this whole course builds on.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is worth eighteen minutes before you write a line",
      body: [
        "Every module ahead assumes you can tell, on sight, whether a",
        "file is something you made or something the engine spat out.",
        "Get that wrong once — delete something real, or panic over",
        "something disposable — and you either lose work or waste an",
        "afternoon rebuilding a cache that was never going to hurt you.",
        "This is the cheapest lesson in the course to learn early and",
        "the most expensive one to learn by accident.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A Unity project is a folder, not a file",
        "",
        "There's no single \"project file\" the way a document has one.",
        "A Unity project is an entire folder on your disk, and Unity",
        "treats that folder like a workshop: some parts are the shelves",
        "where you keep your own materials, and some parts are scrap",
        "the workshop's machinery spits out while it works and can",
        "regenerate any time. Knowing which is which is the whole game.",
        "",
        "Here's a trimmed project tree for Foxfire Valley — the co-op",
        "game this course builds throughout. Don't memorize it yet;",
        "the walkthrough below goes folder by folder.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "The Foxfire Valley project folder",
      intro: [
        "This is the actual top level of a Unity project folder,",
        "trimmed to the parts that matter for reading. Each step",
        "below points at one piece and says what it's for.",
      ].join("\n"),
      code: [
        "FoxfireValley/",
        "  Assets/",
        "    Scripts/",
        "      PlayerGatherer.cs",
        "      PlayerGatherer.cs.meta",
        "      CampInventory.cs",
        "      CampInventory.cs.meta",
        "    Scenes/",
        "      MainCamp.unity",
        "      MainCamp.unity.meta",
        "    Scripts.meta",
        "    Scenes.meta",
        "  Packages/",
        "    manifest.json",
        "  ProjectSettings/",
        "    ProjectVersion.txt",
        "  Library/",
        "  Temp/",
        "  obj/",
        "  Logs/",
        "  FoxfireValley.sln",
        "  Assembly-CSharp.csproj",
      ].join("\n"),
      steps: [
        {
          lines: [1, 2],
          title: "Everything hangs off one root folder",
          text: [
            "`FoxfireValley/` is the project — the whole folder you'd",
            "zip up and send someone. Inside it, `Assets/` is the one",
            "folder you should think of as *yours*. Every script,",
            "scene, texture, and sound you or your AI create lives",
            "somewhere under here, in whatever subfolders you set up",
            "(`Scripts/`, `Scenes/`, and so on are just organization —",
            "Unity doesn't force those exact names).",
          ].join("\n"),
        },
        {
          lines: [3, 6],
          title: "Scripts live where you put them",
          text: [
            "`PlayerGatherer.cs` and `CampInventory.cs` are plain text",
            "files holding C# code — you'll meet both properly later",
            "in this module. Right now, just register the shape: a",
            "`.cs` file is source code, sitting in `Assets/` like any",
            "other asset. Nothing about its *location* makes it run —",
            "that's a separate story, coming at the end of this lesson.",
          ].join("\n"),
        },
        {
          lines: [4, 5],
          title: "Every asset drags a `.meta` file along",
          text: [
            "Notice `PlayerGatherer.cs.meta` riding next to",
            "`PlayerGatherer.cs`. Unity creates one of these for every",
            "single asset — every script, scene, folder, image. It",
            "looks like clutter. It is the opposite of clutter, and",
            "the next few steps explain exactly why.",
          ].join("\n"),
        },
        {
          lines: [8, 10],
          title: "A scene is a file too",
          text: [
            "`MainCamp.unity` is a scene — the saved arrangement of",
            "everything placed in one \"level\" of the game (you'll",
            "read scenes properly in module 3). For now, just notice",
            "it's a file living in `Assets/` exactly like a script,",
            "and it gets a `.meta` file too, same as everything else.",
          ].join("\n"),
        },
        {
          lines: [11, 12],
          title: "Even folders get a .meta file",
          text: [
            "`Scripts.meta` and `Scenes.meta` belong to the *folders*",
            "themselves, not to any file inside them. That's the",
            "pattern: in `Assets/`, nothing is meta-less. Folder or",
            "file, script or scene, if it's under `Assets/`, Unity is",
            "tracking it with a partner `.meta` file.",
          ].join("\n"),
        },
        {
          lines: [13, 14],
          title: "Packages: the libraries you installed",
          text: [
            "`Packages/manifest.json` lists the packages this project",
            "depends on — things like Netcode for GameObjects or the",
            "Input System, which you'll meet in later modules. Think",
            "of it as a shopping list: it names what's installed and",
            "which version, without holding the package code itself.",
          ].join("\n"),
        },
        {
          lines: [15, 16],
          title: "Project Settings: the dials for the whole game",
          text: [
            "`ProjectSettings/` holds project-wide configuration —",
            "things like which Unity version built this project, or",
            "which input system is active. `ProjectVersion.txt` is",
            "one small example: a plain text file recording the exact",
            "Unity version, so the editor knows what it's opening.",
          ].join("\n"),
        },
        {
          lines: [17, 20],
          title: "Four folders you never touch by hand",
          text: [
            "`Library/`, `Temp/`, `obj/`, and `Logs/` are all",
            "generated — Unity and the C# compiler write into them",
            "constantly while you work, and rebuild them from scratch",
            "whenever they're missing. Nothing you care about lives",
            "only here. If one of these got deleted right now, Unity",
            "would just regenerate it the next time you opened the",
            "project (slower the first time — that's the only cost).",
          ].join("\n"),
        },
        {
          lines: [21, 22],
          title: "The .sln and .csproj: a view for your code editor",
          text: [
            "`FoxfireValley.sln` and `Assembly-CSharp.csproj` are also",
            "generated — Unity writes them so a code editor knows",
            "which `.cs` files belong to the project and how they're",
            "grouped. They don't hold any information Unity doesn't",
            "already have elsewhere; delete them and Unity regenerates",
            "them the next time it needs to.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: ".meta file",
      body: [
        "A **.meta file** is a small text file Unity creates for every",
        "single asset under `Assets/` — one script, one scene, one",
        "folder, one texture, always exactly one meta file each. Inside",
        "it is mostly a **GUID** (a long, unique ID string) that Unity",
        "uses to recognize that asset no matter what you rename it to.",
        "A scene doesn't store \"the script called `PlayerGatherer`\" by",
        "that name — it stores that GUID, and the `.meta` file is what",
        "maps the GUID back to the actual file.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The one file that looks empty but never is",
        "",
        "Here's the trap. A `.meta` file has almost nothing readable in",
        "it — open one and you'll mostly see a GUID and some import",
        "settings. Every other file in the project *looks* more",
        "important: scripts have code in them, scenes have your whole",
        "level. So the instinct, especially an AI's instinct when",
        "\"cleaning up\" a folder, is to treat `.meta` files as junk and",
        "leave them out of a commit, or delete them alongside a file",
        "you're removing on purpose.",
        "",
        "That instinct is exactly backwards, and here's the mechanism.",
        "Every reference in your project — one scene pointing at a",
        "script, one scene pointing at another scene — is stored as a",
        "GUID, not a filename or a path. The `.meta` file is the *only*",
        "place that GUID is written down next to the readable name.",
        "Delete `PlayerGatherer.cs.meta` while keeping `PlayerGatherer",
        ".cs`, and Unity generates a **brand-new** GUID for the script",
        "the next time it sees it. Anything that pointed at the old",
        "GUID now points at nothing — the reference is broken,",
        "silently, with no error until you notice something missing.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The first rule: never let AI delete a .meta file",
      body: [
        "This is the first safety rule of the course, and it's simple",
        "enough to hold onto forever: **a `.meta` file is deleted only",
        "when the asset it belongs to is deleted, and only by Unity",
        "itself** — through the Editor's own delete, move, or rename,",
        "never by hand and never by an AI tool editing files directly",
        "on disk. If you ever see an AI-proposed change that removes a",
        "`.meta` file on its own, or renames a script's file without",
        "its `.meta` file coming along, stop and ask it to redo the",
        "move through Unity instead — or move the asset yourself,",
        "inside the Editor, where the meta file always follows.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where code lives is not where code runs",
        "",
        "One more piece before the drills. `PlayerGatherer.cs` sitting",
        "in `Assets/Scripts/` tells you the code *exists* — it doesn't",
        "tell you the code is *doing* anything. Think of that file like",
        "a recipe card in a kitchen drawer: the instructions are real",
        "and correct, but nothing gets cooked while the card just sits",
        "there. Someone has to pull it out, put it on the counter, and",
        "start following it before dinner happens. A script only takes",
        "effect once it's attached to something inside a scene — that",
        "\"pulling it out\" step. (The seam: a recipe card can sit",
        "unused forever with no consequence; an unattached script",
        "still gets compiled and checked for errors every time you",
        "open the project, even doing nothing in the game.)",
        "",
        "That's a one-sentence preview of the biggest idea in this",
        "whole course: a Unity project has a code half (the files you",
        "just toured) and an editor half (what's actually wired up",
        "inside a scene), and a script's file location only ever",
        "answers questions about the first one. Keep that split in your",
        "back pocket — it's the lens for almost every confusing bug",
        "you'll hit later.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "text",
      code: [
        "Your AI just ran a cleanup pass on the project and",
        "reports back:",
        "",
        "\"Deleted 3 unused files to tidy up Assets/Scripts:",
        " - OldGatherer.cs",
        " - OldGatherer.cs.meta",
        " - NightCreature.cs.meta\"",
      ].join("\n"),
      prompt: [
        "Based on this lesson, which line in that report should stop",
        "you before you accept the change?",
      ].join("\n"),
      choices: [
        {
          text: "`NightCreature.cs.meta` — its script wasn't listed "
            + "as deleted",
          correct: true,
          feedback: [
            "Right. `OldGatherer.cs` and its `.meta` were removed",
            "together — that's a clean, matched deletion, exactly how",
            "Unity itself would do it. But `NightCreature.cs.meta` was",
            "deleted while `NightCreature.cs` was not. That leaves a",
            "real script behind with no `.meta` file, so Unity will",
            "mint it a fresh GUID and every existing reference to the",
            "old one breaks.",
          ].join("\n"),
        },
        {
          text: "`OldGatherer.cs` — deleting a script is always risky",
          correct: false,
          feedback: [
            "Deleting an unused script is routine cleanup, and this",
            "deletion took its `.meta` file along with it — a matched",
            "pair, the safe pattern. The risk in this report is the",
            "*unmatched* deletion further down: a `.meta` file removed",
            "while its script stayed behind.",
          ].join("\n"),
        },
        {
          text: "`OldGatherer.cs.meta` — meta files should never be "
            + "deleted, period",
          correct: false,
          feedback: [
            "A `.meta` file's whole job is to travel with its asset —",
            "it's supposed to disappear when the asset it belongs to",
            "is deleted. This line is fine precisely because",
            "`OldGatherer.cs` is being deleted right alongside it. The",
            "danger is a `.meta` file deleted *without* its asset,",
            "which is what happened to `NightCreature.cs.meta`.",
          ].join("\n"),
        },
        {
          text: "None of them — cleanup passes are safe to accept "
            + "as-is",
          correct: false,
          feedback: [
            "Two of these three lines are a safe, matched deletion.",
            "But the third breaks the pairing rule: a `.meta` file was",
            "removed while its script was left in place. That's",
            "exactly the silent-breakage pattern this lesson warns",
            "about, and a report that reads like routine tidying is",
            "precisely where it hides.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The rule is pairing: an asset and its `.meta` file are",
        "deleted together, or not at all. `OldGatherer.cs` and",
        "`OldGatherer.cs.meta` went together — safe. `NightCreature",
        ".cs.meta` went alone, leaving `NightCreature.cs` an orphan.",
        "Unity will treat that script as brand-new the next time it",
        "scans the project, hand it a new GUID, and every scene that",
        "referenced the old GUID silently loses that reference.",
        "Catching this requires reading the *list itself*, not just",
        "trusting the word \"cleanup.\"",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Location", "Yours to edit?", "If it vanished"],
      rows: [
        [
          "`Assets/`",
          "Yes — this is your work",
          "You'd lose real, unrecoverable work",
        ],
        [
          "`Packages/manifest.json`",
          "Yes, carefully — it's your dependency list",
          "Installed packages would be forgotten",
        ],
        [
          "`ProjectSettings/`",
          "Yes, through Unity's own settings screens",
          "Project-wide config would reset to defaults",
        ],
        [
          "`Library/`, `Temp/`, `obj/`, `Logs/`",
          "No — never edit by hand",
          "Unity regenerates it, just slower to reopen",
        ],
        [
          "`.sln` / `.csproj` files",
          "No — generated for your code editor",
          "Regenerated next time Unity opens a script",
        ],
        [
          "Any `.meta` file",
          "Never directly — only via Unity's own "
            + "delete/move/rename",
          "References to that asset break silently",
        ],
      ],
      caption: "The sort you're building for any Unity project folder.",
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Your AI suggests deleting the `Library/` folder because",
            "\"it's taking up 2GB and doesn't look used.\" What's the",
            "correct response?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's fine — Unity rebuilds `Library/` "
                + "automatically, just expect a slower reopen",
              correct: true,
              feedback: [
                "Correct. `Library/` is one of the generated folders —",
                "Unity's own cache and compiled data. Deleting it loses",
                "nothing permanent; the only cost is that the next time",
                "you open the project, Unity has to rebuild that cache",
                "from scratch, which takes longer than a normal launch.",
              ].join("\n"),
            },
            {
              text: "Refuse — deleting any large folder risks losing "
                + "your project",
              correct: false,
              feedback: [
                "Size alone isn't the signal — location is. `Library/`",
                "is specifically one of the generated, safe-to-delete",
                "folders this lesson named. The folder to actually",
                "guard is `Assets/`, regardless of its size.",
              ].join("\n"),
            },
            {
              text: "Only safe if you also delete the matching "
                + "`Library.meta` file",
              correct: false,
              feedback: [
                "`.meta` files exist for assets under `Assets/`, not",
                "for the generated top-level folders. There's no",
                "`Library.meta` to worry about — `Library/` itself is",
                "just Unity's regenerable cache, safe to remove on its",
                "own.",
              ].join("\n"),
            },
            {
              text: "Unsafe — `Library/` stores your scenes and scripts",
              correct: false,
              feedback: [
                "Scenes and scripts live under `Assets/`, never under",
                "`Library/`. `Library/` holds compiled and cached data",
                "Unity generates *from* your assets — losing it costs",
                "you rebuild time, not the assets themselves.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Sorting a project folder starts with one question:",
            "generated, or not? `Library/`, `Temp/`, `obj/`, and",
            "`Logs/` are all generated — safe to delete, annoying to",
            "wait for while they rebuild. `Assets/` is the one folder",
            "where deletion is genuinely permanent.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which of these files, if it went missing, would cause",
            "Unity to generate a **new GUID** for an asset that",
            "otherwise still exists on disk?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The asset's `.meta` file",
              correct: true,
              feedback: [
                "Right. The GUID lives inside the `.meta` file, not the",
                "asset itself. If `PlayerGatherer.cs` survives but its",
                "`.meta` file is gone, Unity has no record of the old",
                "GUID and assigns a fresh one — orphaning every existing",
                "reference to the original.",
              ].join("\n"),
            },
            {
              text: "The asset's `.csproj` entry",
              correct: false,
              feedback: [
                "The `.csproj` file just tells a code editor which `.cs`",
                "files exist and how to compile them — it holds no",
                "GUIDs and isn't part of how Unity identifies assets.",
                "GUIDs are strictly a `.meta` file's job.",
              ].join("\n"),
            },
            {
              text: "The `ProjectVersion.txt` file",
              correct: false,
              feedback: [
                "`ProjectVersion.txt` just records which Unity version",
                "built the project — it has nothing to do with",
                "individual assets or their identities. Asset identity",
                "lives in each asset's own `.meta` file.",
              ].join("\n"),
            },
            {
              text: "The `manifest.json` file",
              correct: false,
              feedback: [
                "`manifest.json` lists which packages the project",
                "depends on — a dependency list, not an identity",
                "record for your own scripts and scenes. Losing it",
                "would forget installed packages, not reassign GUIDs.",
              ].join("\n"),
            },
          ],
          explanation: [
            "GUIDs are the whole reason `.meta` files exist. They're",
            "the one place Unity records \"this readable file equals",
            "this permanent ID.\" No other generated file carries that",
            "information, which is exactly why deleting a `.meta` file",
            "is dangerous in a way that deleting `Library/` isn't.",
          ].join("\n"),
        },
        {
          prompt: [
            "`PlayerGatherer.cs` sits in `Assets/Scripts/` in a fresh",
            "project. You haven't opened Unity's editor yet to attach",
            "it to anything. Is the script \"running\"?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "No — a script only takes effect once something "
                + "in a scene uses it",
              correct: true,
              feedback: [
                "Exactly. A `.cs` file on disk is code that *exists*,",
                "not code that's *doing* anything. Nothing runs until",
                "the script is attached to something inside a scene —",
                "the recipe-in-a-drawer idea from this lesson. That",
                "attaching step is editor-half work, coming later.",
              ].join("\n"),
            },
            {
              text: "Yes — any `.cs` file under `Assets/` runs "
                + "automatically once the project opens",
              correct: false,
              feedback: [
                "Being under `Assets/` only means Unity recognizes the",
                "file as part of the project and compiles it. Nothing",
                "about that location makes it run — a script needs to",
                "be attached to something in a scene before it does",
                "anything at all.",
              ].join("\n"),
            },
            {
              text: "Yes, but only inside the `Scripts/` subfolder "
                + "specifically",
              correct: false,
              feedback: [
                "The subfolder name is just your own organization —",
                "Unity doesn't treat a folder called `Scripts/` any",
                "differently from one called anything else. Location",
                "under `Assets/` never determines whether a script",
                "runs.",
              ].join("\n"),
            },
            {
              text: "There's no way to know without reading the code "
                + "inside it",
              correct: false,
              feedback: [
                "The code's contents don't settle this either — even a",
                "perfectly written script does nothing sitting in a",
                "folder. The deciding factor is entirely outside the",
                "file: is it attached to something in a scene?",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the lesson's closing idea, and it matters more",
            "than it looks: file location tells you a script *exists*",
            "in the code half. Whether it *runs* is an editor-half",
            "question — has anyone put it to work inside a scene? The",
            "two questions have different answers, and mixing them up",
            "is where a lot of \"but I wrote the code!\" confusion",
            "starts.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Walk your own project tree",
      estMinutes: 12,
      scenario: [
        "Time to check this lesson's map against a real project — a",
        "throwaway is fine if you don't have one going yet. You'll",
        "open the folder in a file explorer (not the Unity Editor) and",
        "have your AI narrate what it finds, then check its account",
        "against the table from this lesson.",
      ].join("\n"),
      steps: [
        "Open a Unity project's root folder in your regular file"
          + " explorer, or ask your AI to scaffold a blank one if you"
          + " don't have a project yet: \"Create a new, empty Unity 6"
          + " project folder structure for me so I can look at what's"
          + " in it.\"",
        "Before asking your AI anything, look at the top-level"
          + " folders yourself and guess, out loud or on paper: which"
          + " ones look like they're yours, and which look generated?",
        "Now point your AI at the project root with this prompt:"
          + "\n\n```\nList the top-level folders and files in this"
          + " Unity project directory. For each one, tell me: is it"
          + " something I authored, or something Unity/the compiler"
          + " generated? Would anything important be lost if it were"
          + " deleted?\n```",
        "Compare its answers to the table in this lesson. Flag"
          + " anything that doesn't match — either your AI got"
          + " something wrong, or the lesson's table left something"
          + " out worth asking about.",
        "Find one `.meta` file in `Assets/` and open it in a plain"
          + " text editor (not Unity). Confirm you can see the GUID"
          + " this lesson described, sitting there in plain text.",
      ],
      checklist: [
        {
          id: "guessed-first",
          text: "I sorted the top-level folders myself before asking "
            + "the AI anything",
        },
        {
          id: "ai-matched",
          text: "The AI's yours-vs-generated breakdown matched the "
            + "lesson's table, or I understood exactly where it "
            + "differed",
        },
        {
          id: "found-meta",
          text: "I opened a real .meta file and saw a GUID inside it",
        },
        {
          id: "can-explain",
          text: "I can now tell someone else, in one sentence, why "
            + "deleting a .meta file is dangerous",
        },
      ],
      reflection: [
        "Which folder in your own project surprised you most — either",
        "because it held more than you expected, or because you'd",
        "have guessed wrong about whether it was safe to delete? That",
        "gap is worth remembering the next time an AI tool proposes a",
        "\"cleanup.\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before accepting any AI-proposed file operation in a Unity",
        "project, check whether it touches `.meta` files. A move,",
        "rename, or delete on an asset should bring its `.meta` file",
        "along — if an AI is editing files directly on disk instead of",
        "through the Unity Editor, that pairing is exactly what slips.",
        "- Don't panic over `Library/`, `Temp/`, `obj/`, or `Logs/`",
        "showing up in a diff, a disk-usage warning, or an AI's",
        "cleanup suggestion. They're generated — safe to lose, just",
        "slower to rebuild.",
        "- When an AI hands you a new script, ask where it's *used*,",
        "not just where it's *saved*. A file under `Assets/` is real,",
        "but it does nothing until it's attached to something in a",
        "scene — that's next module's territory.",
        "- If you ever need to move or rename an asset yourself, do it",
        "inside the Unity Editor's Project window, never in a plain",
        "file explorer — that's what keeps every `.meta` file correctly",
        "paired automatically.",
      ].join("\n"),
    },
  ],
};
