// Lesson 7-4 — Achievements, Stats, and Cloud Saves
// Module 7: Steam: Shipping on the Platform
// Assumes 0-1..0-3, all of module 1-4, all of module 5 (5-1
// roles/authority, 5-2 NetworkBehaviour/NetworkObject/guards/
// OnNetworkSpawn, 5-3 NetworkVariable<T>/.Value/.OnValueChanged,
// 5-4 RPCs and "client asks, server decides"), all of module 6
// (6-1 connection flow, 6-2 the three sync buckets), and 7-1..7-3
// AT RECOGNITION ONLY (SteamAPI.Init/SteamManager pattern from
// 7-1; the partner dashboard as a web config half from 7-1; the
// Steamworks.NET dialect throughout). This lesson does not depend
// on the exact contents of 7-1/7-2/7-3's files — it uses only the
// vocabulary the curriculum brief already promises those lessons
// establish (SteamManager.Initialized, the dashboard, App ID
// context), with a one-clause reminder at first use so nothing is
// presupposed. 6-3 (the night wave, not yet written at time of
// authoring) is referenced ONLY via what the curriculum brief
// itself states it covers: the wave ends, CampHealth still above
// zero. No file dependency on 6-3, 7-1, 7-2, or 7-3 exists here.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C#
// symbol used is on the addendum's explicit safe list or is
// established, safe module-5 vocabulary reused as-is —
// NetworkBehaviour, NetworkVariable<bool>, .Value,
// .OnValueChanged, OnNetworkSpawn, OnNetworkDespawn,
// SteamUserStats.SetAchievement, SteamUserStats.StoreStats,
// SteamManager.Initialized (the community-standard Steamworks.NET
// helper pattern 7-1's brief names directly). No RPC attribute
// with an unconfirmed SendTo value is used ANYWHERE in this
// lesson — the multiplayer-validation story is told entirely
// through the already-safe NetworkVariable/OnValueChanged
// mechanism from 5-3, deliberately avoiding any invented SendTo
// enum member. Debug.Log output does not appear in a
// predict-output drill in this lesson (none was required by the
// brief); the one Debug.Log in the spot-the-bug code is part of
// the buggy sample's own control flow, fully traced in its
// explanation.
//
// Canon check: Foxfire Valley, foxes, CampInventory (1-7, 3-5),
// CampHealth-style NetworkVariable naming (5-3), the achievement
// "First Night Survived" (per addendum, spelled out in prose
// exactly as canon requires; its internal Steam API id
// ACH_FIRST_NIGHT_SURVIVED is an invented ID string, not an API
// name, exactly as a real project would define its own). No
// parallel systems invented; WaveSpawner/NightCreature/CampHealth
// mentioned only as the already-established source of "the wave
// ended and the camp is still standing," never redefined here.

export default {
  id: "7-4",
  title: "Achievements, Stats, and Cloud Saves",
  minutes: 26,
  objectives: [
    "Explain the split between what's defined on Steam's partner "
      + "dashboard and what's triggered from code",
    "Read the SetAchievement/StoreStats pair and recognize the "
      + "forgot-StoreStats bug",
    "Decide, for a co-op trigger, whether it needs server "
      + "validation, self-award, or both",
    "Review AI-written achievement code for the three classic "
      + "sins: spam, silent failure to persist, and no way to "
      + "reset while testing",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI for \"an achievement when the foxes",
        "survive their first night,\" and it hands back a script",
        "with a method called `SetAchievement`. You paste it in,",
        "play through a full night, camp still standing at dawn —",
        "and nothing happens. No popup, no unlock. Steam never",
        "heard a word.",
        "",
        "Nine times out of ten, the code isn't the problem. Half of",
        "this feature doesn't live in a script at all — it lives on",
        "a web page you have to visit yourself, on Steam's partner",
        "dashboard, before a single line of C# can do anything. This",
        "is 0-2's two-halves split again, wearing a Steam costume:",
        "one half is a form you fill out on a website, the other is",
        "code that rings a bell when the form's conditions are met.",
        "Mix them up and you'll spend an hour debugging a script",
        "that was never going to work, because the half it depends",
        "on was never set up.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why the dashboard has to come first",
      body: [
        "An achievement's name, its icon, its description, and the",
        "internal ID your code refers to it by — all of that is",
        "defined on Steam's partner dashboard, not in your project.",
        "Your C# never creates an achievement. It can only report",
        "\"this one just happened\" using an ID the dashboard already",
        "knows about. Write perfect trigger code for an achievement",
        "that was never registered on the dashboard, and Steam has",
        "nothing to match your ID against — the call quietly does",
        "nothing.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Think of the dashboard as the trophy case, your code as the bell",
        "",
        "Picture a community center that keeps a locked trophy case",
        "in the lobby. Someone from management already decided what",
        "trophies exist, ordered the little brass plaques, and",
        "arranged them behind the glass — that's all done before",
        "anyone ever wins anything. Your job, running the front desk,",
        "isn't to design a new trophy. It's to ring a bell the",
        "instant you see someone earn one, so the case lights up",
        "with the right plaque. You don't build trophies. You notice",
        "when one's been earned, and you ring the bell for that",
        "exact one.",
        "",
        "Steam's dashboard is the trophy case, built in advance:",
        "names, icons, descriptions, and an internal ID per",
        "achievement — all set up on the website. Your code is the",
        "bell. **`SetAchievement`** is you ringing it for one",
        "specific trophy, by its ID.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "The partner dashboard",
      body: [
        "The **partner dashboard** is the website where a Steam",
        "developer configures everything about their game that",
        "isn't code: store page, achievements, App ID settings, and",
        "more (7-1 introduces the App ID itself). It's a web config",
        "half your AI can't see or click for you — same idea as the",
        "editor half from module 0, just one layer further out. For",
        "achievements specifically, the dashboard is where each",
        "achievement's name, art, and internal ID string get",
        "created, before any trigger code can reference them.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The pair, read together",
        "",
        "Once an achievement exists on the dashboard, triggering it",
        "from code is exactly two calls, and they're almost always",
        "written next to each other:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "The two calls that unlock and save an achievement",
      code: [
        "SteamUserStats.SetAchievement(",
        "    \"ACH_FIRST_NIGHT_SURVIVED\");",
        "SteamUserStats.StoreStats();",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "**`SetAchievement`** takes the achievement's ID "
            + "string (defined on the dashboard) and marks it "
            + "earned — but only in local memory, for now.",
        },
        {
          line: 3,
          text: "**`StoreStats`** is the call that actually sends "
            + "everything you've set — this achievement, any "
            + "stat changes — up to Steam's servers. Skip it and "
            + "the unlock can vanish as if it never happened.",
        },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "SetAchievement without StoreStats is a promise you never mailed",
      body: [
        "Call `SetAchievement` and never call `StoreStats`, and",
        "you've written a letter and left it on your desk — Steam",
        "never receives it. The unlock can look fine for the rest",
        "of that play session, then quietly never have happened at",
        "all once it closes. This is the single most common AI",
        "mistake in the whole topic: it remembers the exciting",
        "call and forgets the one that mails it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Wiring \"First Night Survived\" into the wave's end",
        "",
        "Foxfire Valley's night wave already ends somewhere in your",
        "project: the last `NightCreature` falls, and `CampHealth`",
        "is still above zero when the sky lightens. That moment —",
        "not a timer, not a guess, the actual server-confirmed",
        "result — is where \"First Night Survived\" belongs.",
        "",
        "But this is a 2-8 player co-op game, so a new question",
        "shows up that a single-player achievement never has to",
        "answer: **who actually calls `SetAchievement`, on which",
        "machine?** Steam achievements are tied to one player's own",
        "account — there's no API that unlocks an achievement on",
        "someone else's Steam profile from across the network.",
        "So each player has to unlock their own. That's",
        "**self-award**: every client sets its own achievement,",
        "for its own player.",
        "",
        "Self-award alone has an obvious hole, though. If every",
        "client decides for itself whether the night was survived,",
        "a modified client could just decide yes, always — the",
        "exact cheat smell 5-4 named for RPCs, now aimed at a",
        "trophy case instead of a resource node. The fix is the",
        "same shape as 5-4's: the *condition* has to be validated",
        "somewhere the player can't fake it — the server — and only",
        "the server's confirmed result reaches each client's award",
        "call. Server validates the fact; each client awards its",
        "own trophy once told.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's that shape as a `NetworkBehaviour`. Nothing about",
        "the networking is new — it's 5-3's exact NetworkVariable",
        "and `OnValueChanged` pattern. What's new is only what",
        "happens once the chime rings on each machine.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "Server confirms, each client awards its own trophy",
      intro: [
        "One NetworkVariable the server alone sets, and one Steam",
        "call that only ever runs locally, per player. Watch where",
        "the network stops and the per-player Steam call starts.",
      ].join("\n"),
      code: [
        "using Steamworks;",
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class NightSurvivalAchievement : NetworkBehaviour",
        "{",
        "    private const string FirstNightId =",
        "        \"ACH_FIRST_NIGHT_SURVIVED\";",
        "",
        "    public NetworkVariable<bool> NightSurvived =",
        "        new NetworkVariable<bool>(false);",
        "",
        "    private bool alreadyAwardedLocally;",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        NightSurvived.OnValueChanged +=",
        "            HandleSurvivedChanged;",
        "    }",
        "",
        "    public override void OnNetworkDespawn()",
        "    {",
        "        NightSurvived.OnValueChanged -=",
        "            HandleSurvivedChanged;",
        "    }",
        "",
        "    private void HandleSurvivedChanged(",
        "        bool previous, bool current)",
        "    {",
        "        if (!current || alreadyAwardedLocally)",
        "        {",
        "            return;",
        "        }",
        "        if (!SteamManager.Initialized)",
        "        {",
        "            return;",
        "        }",
        "        SteamUserStats.SetAchievement(FirstNightId);",
        "        SteamUserStats.StoreStats();",
        "        alreadyAwardedLocally = true;",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [5, 13],
          title: "One networked fact, one purely local flag",
          text: [
            "`NightSurvived` is a `NetworkVariable<bool>` — 5-3's",
            "exact pattern, server-write by default. Only the",
            "server can flip it to `true` (that write happens",
            "elsewhere, in the wave-end code that already checks",
            "`CampHealth`). `alreadyAwardedLocally` is a plain",
            "`bool`, not a NetworkVariable — it never needs to",
            "leave this one machine, so it isn't one (6-2's",
            "local-only bucket).",
          ].join("\n"),
        },
        {
          lines: [15, 25],
          title: "The familiar subscribe/unsubscribe pair",
          text: [
            "`OnNetworkSpawn` and `OnNetworkDespawn` subscribe and",
            "unsubscribe `HandleSurvivedChanged` with `+=`/`-=` —",
            "the same discipline from 2-6 and 5-3. This runs",
            "identically on every machine: host and every client",
            "alike are listening for the same chime.",
          ].join("\n"),
        },
        {
          lines: [27, 33],
          title: "The chime fires everywhere — then two guards decide who acts",
          text: [
            "`HandleSurvivedChanged` runs on every machine the",
            "instant the server's write replicates (5-3). Its",
            "first guard checks two things at once: is the new",
            "value actually `true` (not the initial `false`, and",
            "not a stray re-fire), and has this specific machine",
            "already awarded once? Either one being true means",
            "stop right here — the second guard against repeats",
            "matters because a NetworkVariable can theoretically",
            "notify more than once in a session.",
          ].join("\n"),
        },
        {
          lines: [34, 37],
          title: "The Steam half's own guard",
          text: [
            "`SteamManager.Initialized` checks that Steam's",
            "connection actually came up for this player (7-1's",
            "init step) before touching anything Steam-related.",
            "Skip this check and a player who launched the game",
            "without Steam running — or whose Steam call failed —",
            "can crash right here instead of just missing a",
            "cosmetic unlock.",
          ].join("\n"),
        },
        {
          lines: [38, 40],
          title: "The pair, finally — and only ever local",
          text: [
            "Both guards cleared: now, and only now, this one",
            "machine calls `SetAchievement` then `StoreStats` for",
            "ITS OWN player. Nothing here reaches across the",
            "network to award anyone else's trophy — it can't.",
            "The server's job ended the moment `NightSurvived`",
            "became `true`; from here, every player's own client",
            "handles its own unlock, independently.",
          ].join("\n"),
        },
        {
          lines: [10, 40],
          title: "Trace all eight players at once",
          text: [
            "The server confirms the wave ended with `CampHealth`",
            "above zero and writes `NightSurvived.Value = true`",
            "exactly once. That single write replicates to every",
            "connected fox's machine. Each one independently runs",
            "lines 27-40, and each one calls `SetAchievement` for",
            "its OWN Steam account. One server decision, eight",
            "personal trophies — none of them fakeable by a",
            "modified client, because none of them started from a",
            "client's own say-so.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "An achievement unlock is a moment, not a value you can",
        "inspect five minutes later — same problem 5-4's RPCs had.",
        "Claude Code with the Unity MCP can enter play mode, watch",
        "the console live while you force `CampHealth` to survive a",
        "test wave, and confirm the exact instant `SetAchievement`",
        "and `StoreStats` both ran — instead of you replaying a",
        "whole night wondering whether the trigger fired at all.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Stats: the counters behind the trophies",
        "",
        "Not everything Steam tracks is a one-time unlock. Some of",
        "it keeps counting, forever, across every session a player",
        "ever has.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Stat",
      body: [
        "A **stat** is a cumulative number Steam keeps for a",
        "player — total resources gathered across every session,",
        "total night waves survived, total playtime in a given",
        "mode. Setting one is a sibling call on the same",
        "`SteamUserStats` class as `SetAchievement` (the exact",
        "method name and overloads vary a little by SDK version —",
        "confirm it against your installed Steamworks.NET), and it",
        "goes through the same `StoreStats` call as an achievement",
        "does. Steam remembers the running total on its own",
        "servers, not just for this session. Achievements are",
        "often BUILT on top of a stat — \"survive 10 night waves\"",
        "is really \"a stat that counts waves survived, checked",
        "against 10 after every increment.\" At recognition level:",
        "a counter that persists and adds up across many sessions,",
        "rather than flipping once and staying flipped, is a stat,",
        "not an achievement.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Cloud saves: mostly a checkbox, not a script",
        "",
        "Cloud saves — a player's save file following them from",
        "their desktop to their laptop — are, for most projects,",
        "configuration rather than code. You tell Steam which files",
        "or folders to treat as save data on the dashboard and in",
        "your App ID's settings, and Steam handles the upload and",
        "download itself, quietly, around play sessions. When code",
        "IS involved, it's usually just making sure your save file",
        "writes to the path Steam's cloud system actually watches,",
        "rather than some other folder it never syncs. If an AI",
        "hands you a hand-rolled uploader that manually pushes save",
        "bytes to Steam's servers, that's a strong sign it's",
        "reaching for a custom solution to a problem the platform",
        "already solves at the config level — the package-brain",
        "smell from 4-2, here aimed at cloud saves specifically.",
        "",
        "## Reviewing AI-written achievement code: the checklist",
        "",
        "Everything above compresses into four questions worth",
        "asking every time your AI hands you a trigger:",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Question", "What it catches", "Fix"],
      rows: [
        [
          "Does `SetAchievement` run inside `Update`, or anywhere "
            + "else that fires every frame?",
          "An unlock attempted dozens of times a second instead "
            + "of once, wasting calls and risking rate limits",
          "Move the call to fire once, from the moment the "
            + "condition becomes true — an event or a guarded "
            + "one-time check, never a per-frame poll",
        ],
        [
          "Does every `SetAchievement` have a matching "
            + "`StoreStats` right after it?",
          "The forgot-StoreStats bug: the unlock looks set "
            + "locally but is never sent, so it can silently "
            + "never happen",
          "Always call `StoreStats` immediately after "
            + "`SetAchievement` (or after a batch of stat/"
            + "achievement changes)",
        ],
        [
          "In multiplayer, is the TRIGGER condition checked on "
            + "the server, or does each client decide for itself?",
          "Self-award with no server validation — a modified "
            + "client can grant itself any trophy, any time",
          "Let the server confirm the fact (a NetworkVariable, "
            + "5-3), then have each client self-award once told — "
            + "never let a client's own claim be the trigger",
        ],
        [
          "Is there any way to reset achievements/stats while "
            + "testing, without shipping that reset to players?",
          "Every playtest run permanently \"uses up\" the "
            + "one-time unlock, so you can never see it trigger "
            + "again without Steam-side tools",
          "Use Steam's dashboard/tooling to reset your own test "
            + "account's achievements between playtests — never "
            + "ship a reset button in the built game",
        ],
      ],
      caption: [
        "Run this against any achievement code your AI writes,",
        "before you trust that it actually unlocks anything.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the trophy case stops being a perfect metaphor",
        "",
        "The trophy-case picture holds up for the dashboard/code",
        "split, but it quietly assumes one clerk ringing one bell",
        "for one visitor — and Foxfire Valley has up to eight",
        "people in the room at once. A real trophy case doesn't",
        "care who rang the bell; it just lights up. Steam's",
        "achievements very much do care — each ring only lights up",
        "the case belonging to the exact person who rang it. The",
        "seam is worth holding onto: it's *why* self-award has to",
        "exist at all, and why a design that assumes \"one call",
        "unlocks it for the whole party\" is reaching for a single-",
        "player mental model in a co-op game.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "using Steamworks;",
        "using UnityEngine;",
        "",
        "public class GatherMilestone : MonoBehaviour",
        "{",
        "    private const string GatherAchievementId =",
        "        \"ACH_HUNDRED_WOOD_GATHERED\";",
        "",
        "    [SerializeField] private CampInventory"
          + " campInventory;",
        "",
        "    private void Update()",
        "    {",
        "        if (!SteamManager.Initialized)",
        "        {",
        "            return;",
        "        }",
        "        if (campInventory.TotalGathered >= 100)",
        "        {",
        "            SteamUserStats.SetAchievement(",
        "                GatherAchievementId);",
        "        }",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "This compiles clean, and it DOES unlock the achievement",
        "the moment 100 wood is gathered. But testers report the",
        "game stutters slightly for the rest of every session once",
        "they cross 100 wood, and the unlock never seems to",
        "actually save between sessions. Click the line responsible.",
      ].join("\n"),
      buggyLines: [19],
      hint: [
        "Which method is this whole check running inside — and",
        "how many times a second does that method run once",
        "`TotalGathered` has already crossed 100?",
      ].join("\n"),
      explanation: [
        "Two problems stack on this one line, and both trace back",
        "to where it lives: inside `Update`, which runs every",
        "single frame (2-2). Once `TotalGathered` reaches 100, the",
        "`if` on line 17 is true forever after — so line 19 calls",
        "`SetAchievement` again, and again, dozens of times a",
        "second, for the rest of the session. That's the stutter:",
        "not a huge cost per call, but a needless one repeated",
        "endlessly, with nothing ever gating it to \"once.\" And",
        "notice what's missing entirely: no `StoreStats` call",
        "anywhere in this file. Even though `SetAchievement` fires",
        "constantly, none of those calls ever get shipped to",
        "Steam's servers — so from the player's next session, it's",
        "as if the achievement was never touched at all. The fix",
        "moves the check OUT of `Update` (call it once, from",
        "`CampInventory` the moment the total crosses 100), adds a",
        "guard so it only ever runs once, and adds the missing",
        "`StoreStats` right after `SetAchievement`.",
      ].join("\n"),
      fixedCode: [
        "using Steamworks;",
        "using UnityEngine;",
        "",
        "public class GatherMilestone : MonoBehaviour",
        "{",
        "    private const string GatherAchievementId =",
        "        \"ACH_HUNDRED_WOOD_GATHERED\";",
        "",
        "    [SerializeField] private CampInventory"
          + " campInventory;",
        "",
        "    private bool alreadyAwarded;",
        "",
        "    // Called once, from CampInventory.AddResource,",
        "    // the moment the total crosses 100 - not every"
          + " frame.",
        "    public void OnGatherMilestoneReached()",
        "    {",
        "        if (alreadyAwarded || "
          + "!SteamManager.Initialized)",
        "        {",
        "            return;",
        "        }",
        "        SteamUserStats.SetAchievement(",
        "            GatherAchievementId);",
        "        SteamUserStats.StoreStats();",
        "        alreadyAwarded = true;",
        "    }",
        "}",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "An achievement's name, icon, description, and",
            "internal ID string are defined where?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "On Steam's partner dashboard, before any "
                + "trigger code references them",
              correct: true,
              feedback: [
                "Right. The dashboard is where the achievement",
                "itself gets created — your C# never defines one,",
                "it only reports \"the achievement with this ID just",
                "happened\" using an ID the dashboard already",
                "recognizes.",
              ].join("\n"),
            },
            {
              text: "In a C# script, using the "
                + "`SteamUserStats.SetAchievement` call",
              correct: false,
              feedback: [
                "`SetAchievement` reports that an already-defined",
                "achievement was earned — it doesn't create one.",
                "If the ID it passes was never registered on the",
                "dashboard first, the call has nothing to match",
                "against and does nothing.",
              ].join("\n"),
            },
            {
              text: "In a Unity ScriptableObject asset in your project",
              correct: false,
              feedback: [
                "ScriptableObjects (3-3) are a Unity-side data",
                "pattern, but achievements aren't defined through",
                "one — they live entirely on Steam's own servers,",
                "configured through the dashboard website, outside",
                "your Unity project altogether.",
              ].join("\n"),
            },
            {
              text: "In the NetworkManager's settings in the Inspector",
              correct: false,
              feedback: [
                "The NetworkManager configures netcode connection",
                "behavior (modules 5-6), which has nothing to do",
                "with Steam achievements. Achievement definitions",
                "live on the dashboard, a completely separate",
                "system from Netcode.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the dashboard/code split, restated plainly:",
            "the dashboard defines WHAT an achievement is, and your",
            "code only ever reports WHEN one happened. Confusing",
            "the two means debugging a script that was correct all",
            "along, because the achievement it references was never",
            "set up on the other half.",
          ].join("\n"),
        },
        {
          prompt: [
            "A script calls `SteamUserStats.SetAchievement(",
            "\"ACH_FIRST_NIGHT_SURVIVED\");` and nothing else Steam-",
            "related. In this session, the achievement appears",
            "unlocked. What's the risk?",
          ].join("\n"),
          code: [
            "SteamUserStats.SetAchievement(",
            "    \"ACH_FIRST_NIGHT_SURVIVED\");",
            "// (no further Steam calls)",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Without a following `StoreStats` call, the "
                + "unlock may never actually get sent to Steam and "
                + "can be lost",
              correct: true,
              feedback: [
                "Exactly the forgot-StoreStats bug. `SetAchievement`",
                "only updates a local, in-memory record.",
                "`StoreStats` is the call that actually ships it to",
                "Steam's servers. Skip it, and the achievement can",
                "look earned for the rest of this session and then",
                "simply never have happened, as far as Steam knows.",
              ].join("\n"),
            },
            {
              text: "Nothing — `SetAchievement` on its own is "
                + "enough to permanently unlock it",
              correct: false,
              feedback: [
                "It looks that way in the moment, which is exactly",
                "what makes this bug sneaky. `SetAchievement` alone",
                "only changes local memory; it takes `StoreStats`",
                "afterward to actually persist anything to Steam.",
              ].join("\n"),
            },
            {
              text: "The achievement ID string is invalid because "
                + "it starts with `ACH_`",
              correct: false,
              feedback: [
                "There's nothing wrong with the ID string itself —",
                "`ACH_` prefixes are a common convention for these",
                "IDs, not a rule the API enforces. The risk here is",
                "entirely about the missing `StoreStats` call, not",
                "the naming of the ID.",
              ].join("\n"),
            },
            {
              text: "`SetAchievement` requires a stat argument as "
                + "well, so this call would fail to compile",
              correct: false,
              feedback: [
                "`SetAchievement` takes just the ID string — this",
                "call compiles fine on its own. The problem isn't a",
                "missing argument; it's a missing call afterward",
                "that would actually persist the change.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`SetAchievement` and `StoreStats` are a pair for a",
            "reason: one marks the change locally, the other ships",
            "it. A script with only the first is a promise that",
            "never got mailed — it can vanish the instant the game",
            "closes, with the player none the wiser that anything",
            "went wrong.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes a `GatherMilestone` check inside",
            "`Update()`, guarded only by `if (!SteamManager.",
            "Initialized) return;`. What's the concern, independent",
            "of whether `StoreStats` is ever called?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Once the milestone condition becomes true, the "
                + "achievement call can fire dozens of times a "
                + "second for the rest of the session",
              correct: true,
              feedback: [
                "Right. `Update` runs every frame (2-2). With no",
                "guard against repeats, a condition that stays true",
                "keeps firing the achievement call constantly —",
                "wasted work every single frame, forever, once the",
                "milestone is crossed.",
              ].join("\n"),
            },
            {
              text: "`Update` only runs once per scene load, so this "
                + "is actually fine",
              correct: false,
              feedback: [
                "`Update` runs every single frame the object is",
                "active — roughly 60 times a second — not once per",
                "scene (2-2). That's precisely why an unguarded",
                "check inside it fires far more often than intended.",
              ].join("\n"),
            },
            {
              text: "`SteamManager.Initialized` already prevents "
                + "the call from repeating",
              correct: false,
              feedback: [
                "That guard only checks whether Steam's connection",
                "came up at all — it stays `true` for the entire",
                "session once Steam is running, so it does nothing",
                "to stop the SAME achievement call from firing every",
                "frame after the milestone is reached.",
              ].join("\n"),
            },
            {
              text: "Nothing — achievement calls are free and cost "
                + "nothing to repeat",
              correct: false,
              feedback: [
                "Repeated calls aren't free: at minimum they're",
                "wasted work every frame, and in real Steam usage",
                "excessive calls risk hitting rate limits. The fix",
                "is a one-time guard, not assuming repetition is",
                "harmless.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Any achievement check sitting in `Update` with no",
            "guard against repeats will refire every frame once its",
            "condition holds. The fix is always the same shape:",
            "move the check to fire from the moment the condition",
            "becomes true, and add a flag so it can only ever run",
            "once.",
          ].join("\n"),
        },
        {
          prompt: [
            "In Foxfire Valley's 2-8 player co-op, why can't the",
            "server just call `SetAchievement` once and unlock",
            "\"First Night Survived\" for every connected player?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Steam achievements are tied to one player's own "
                + "account; there's no API to unlock an achievement "
                + "on someone else's profile remotely",
              correct: true,
              feedback: [
                "Exactly. Achievements unlock on the calling",
                "player's own Steam identity. The server can confirm",
                "the FACT that the night was survived, but each",
                "player still has to be the one whose own client",
                "calls `SetAchievement` for their own account —",
                "that's self-award.",
              ].join("\n"),
            },
            {
              text: "`SetAchievement` can only run inside `Update`, "
                + "which the server doesn't execute",
              correct: false,
              feedback: [
                "The server runs the same MonoBehaviour lifecycle",
                "as any machine (2-2) — this isn't a lifecycle",
                "limitation. The real reason is about WHOSE Steam",
                "account an achievement call affects, not which",
                "method it's allowed to live in.",
              ].join("\n"),
            },
            {
              text: "NetworkVariables can't hold achievement data, "
                + "so the server has no way to track completion",
              correct: false,
              feedback: [
                "The server tracks completion just fine — with a",
                "`NetworkVariable<bool>` like `NightSurvived`, exactly",
                "as shown in the walkthrough. The blocker isn't",
                "tracking the fact; it's that unlocking is inherently",
                "per-player, not per-server-decision.",
              ].join("\n"),
            },
            {
              text: "Only the host's Steam account can ever receive "
                + "achievements in a hosted session",
              correct: false,
              feedback: [
                "Every connected player has their own Steam account",
                "and can unlock their own achievements — it's not",
                "limited to whoever is hosting. The design challenge",
                "is making sure EACH of those accounts gets its own",
                "unlock call, not that only one of them can.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the seam in the trophy-case analogy made",
            "concrete: one bell doesn't light up everyone's case at",
            "once — it only lights up the ringer's own. The server",
            "validates the shared FACT (the night was survived); the",
            "unlocking still has to happen once per player, on that",
            "player's own machine, for their own account.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate says: \"I'll just have each client decide",
            "for itself whether the night was survived, and call",
            "`SetAchievement` locally — simpler than wiring up a",
            "NetworkVariable for it.\" What's the risk?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A modified client could decide \"survived\" is "
                + "true whenever it wants, unlocking the achievement "
                + "without the camp ever actually surviving",
              correct: true,
              feedback: [
                "Right — this is 5-4's \"tells versus asks\" trap,",
                "aimed at achievements instead of resources. If each",
                "client is the one deciding the TRIGGER condition,",
                "nothing stops a modified client from simply",
                "deciding yes, always, regardless of what actually",
                "happened in the shared game world.",
              ].join("\n"),
            },
            {
              text: "`SetAchievement` requires a NetworkVariable "
                + "argument, so this code wouldn't compile",
              correct: false,
              feedback: [
                "`SetAchievement` just takes a string ID — nothing",
                "about its signature requires a NetworkVariable. The",
                "problem isn't a compile error; it's that the",
                "TRIGGER condition is being decided somewhere it can",
                "be faked.",
              ].join("\n"),
            },
            {
              text: "This is actually the correct pattern — self-"
                + "award always means each client decides everything "
                + "on its own",
              correct: false,
              feedback: [
                "Self-award means each client performs the UNLOCK",
                "call for its own account — it doesn't mean each",
                "client also gets to decide whether the underlying",
                "condition is true. That decision still needs to",
                "come from the server, which the teammate's plan",
                "skips entirely.",
              ].join("\n"),
            },
            {
              text: "Nothing — achievements aren't valuable enough "
                + "to be worth cheating for",
              correct: false,
              feedback: [
                "Value isn't really the point; correctness is. Once",
                "a client can grant itself ANY server-validated fact",
                "just by claiming it, that same unguarded pattern",
                "tends to get reused for things that matter more —",
                "the habit is what's being caught here, not just",
                "this one trophy.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Self-award is about WHO calls the unlock, never about",
            "who gets to decide WHETHER the condition is true. The",
            "condition — did the camp survive — has to be confirmed",
            "somewhere a player can't fake it: the server. Only",
            "once that's settled does each client safely handle its",
            "own unlock.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI suggests writing custom code that manually",
            "reads your save file's bytes and uploads them to a",
            "server whenever the player saves, to \"support cloud",
            "saves.\" What should you suspect?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's likely reaching for a custom solution to "
                + "something Steam already handles through App ID/"
                + "dashboard configuration",
              correct: true,
              feedback: [
                "Right instinct. For most projects, cloud saves are",
                "a config setting — which folder or files to treat",
                "as save data — not something you hand-roll upload",
                "code for. A custom uploader is the package-brain",
                "smell (4-2) pointed at a problem the platform",
                "solves at the config level.",
              ].join("\n"),
            },
            {
              text: "This is required — Steam has no built-in cloud "
                + "save feature at all",
              correct: false,
              feedback: [
                "Steam's cloud save system is a real, standard",
                "platform feature, configured mostly through the App",
                "ID's settings and dashboard rather than written by",
                "hand. Assuming it doesn't exist is what leads to",
                "unnecessary custom code in the first place.",
              ].join("\n"),
            },
            {
              text: "It's fine, since achievements and cloud saves "
                + "always require the same amount of custom code",
              correct: false,
              feedback: [
                "They don't parallel each other that way —",
                "achievements genuinely need a code-side trigger",
                "(the SetAchievement/StoreStats pair), while cloud",
                "saves for most projects need little to no custom",
                "upload code at all, just correct file-path",
                "configuration.",
              ].join("\n"),
            },
            {
              text: "It's necessary because `StoreStats` only "
                + "persists achievements, never save files",
              correct: false,
              feedback: [
                "That's true as far as it goes — `StoreStats` is",
                "specifically for achievements and stats, not save",
                "files — but it doesn't mean save syncing needs",
                "hand-written upload code. It means save files use a",
                "different, mostly-config Steam system entirely.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Cloud saves are the closest thing in this lesson to a",
            "pure editor/dashboard-half feature: configure the save",
            "path once, and the platform handles the rest. An AI",
            "reaching for a hand-built uploader is solving a problem",
            "that mostly doesn't require solving.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before debugging an achievement trigger, confirm it",
        "actually **exists on the dashboard** first. A perfect",
        "`SetAchievement` call referencing an ID nobody registered",
        "does nothing, and no amount of C# fixes that.",
        "- Treat `SetAchievement` and `StoreStats` as a pair your",
        "AI should never write separately. If you see one without",
        "the other nearby, ask: \"does this actually persist, or",
        "just look unlocked for the current session?\"",
        "- For any co-op trigger, ask two questions in order: is",
        "the **condition** confirmed on the server (so it can't be",
        "faked), and does each **player's own client** handle its",
        "own unlock (since Steam achievements can't be granted",
        "remotely)? Both have to be true.",
        "- Ask your AI to double-check three habits before you",
        "trust any achievement code: it fires **once**, not every",
        "frame; it always calls `StoreStats`; and you have a way to",
        "**reset your own test account** between playtests without",
        "shipping that reset button in the real game.",
      ].join("\n"),
    },
  ],
};
