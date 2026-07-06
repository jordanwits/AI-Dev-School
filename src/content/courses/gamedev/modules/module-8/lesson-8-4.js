// Lesson 8-4 — Capstone: Ship a Co-op Feature
// Module 8: Quality, Performance, Shipping
// GRADUATION lesson. Assumes ALL of modules 0-7 plus 8-1 (and,
// where 8-2/8-3 exist, they are NOT depended on — the mission and
// quiz stay inside 0-7 + 8-1 territory so the capstone rests only
// on what every learner has finished). This lesson introduces no
// new engine mechanism; it assembles the whole course into one
// feature the learner builds in their own project, and an
// integration quiz that re-tests earlier lessons by id.
//
// Every callback is cited: the Unity brief + prompt bank (4-5),
// the vertical slice (3-5), commit-first before an AI session
// (the web library's 8-1, a pointer not a dependency), the
// both-halves diff review and .meta rule (4-4), the three gates
// ending with plays-as-a-real-CLIENT (6-5, extending 4-3's two
// gates), the self-award + SetAchievement/StoreStats pair (7-4),
// and the pre-ship review checklist (7-5). Bug families in the
// quiz are 8-1's six, drawn from their planting lessons.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C# and
// NGO symbol reused is identical to how its home lesson used it —
// NetworkVariable<int>, .Value, .OnValueChanged, OnNetworkSpawn,
// OnNetworkDespawn, IsServer, [Rpc(SendTo.Server)] (the NGO 2.x
// unified spelling, 5-4), NetworkObject.Spawn (5-6),
// SteamUserStats.SetAchievement/StoreStats and SteamManager.
// Initialized (7-4), Time.deltaTime (2-2). No new API surface is
// invented. The ONE version-varying detail (the warning text NGO
// logs on an illegal client write) is hedged in prose exactly as
// 5-3 did. The predict-output's Debug.Log output is exact because
// it comes from the sample's OWN Debug.Log call, fully controlled.
//
// Canon check: Foxfire Valley, foxes, the resources wood/berries/
// emberShards, CampHealth (5-3) and the night wave (WaveSpawner/
// NightCreature) referenced only as already-established context,
// never redefined. The capstone feature — a shared campfire that
// heals nearby foxes at night — is a NEW, additive feature; its
// script is called Campfire, and it is always framed as the
// LEARNER'S to build, never presented as pre-existing canon. It
// touches spawn + NetworkVariable + a server-validated heal + UI,
// contradicting no line shown in any earlier lesson. The
// achievement "Warm by the Fire" is an example the learner would
// register on the dashboard themselves (its id ACH_WARM_BY_FIRE
// is an invented ID string, not an API name), sitting alongside
// canon's "First Night Survived" without replacing it.

export default {
  id: "8-4",
  title: "Capstone: Ship a Co-op Feature",
  minutes: 18,
  objectives: [
    "Run one real networked feature through every gate this "
      + "course taught, in order",
    "Produce evidence at each gate instead of trusting that it "
      + "\"seems fine\"",
    "Recognize an integration bug across modules from its "
      + "symptom alone",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You started this course as a player who pasted a controller",
        "and watched the fox fall through the floor with no idea why.",
        "Look at what you can do now. You can read a script top to",
        "bottom and say what it does before you press Play (module 1).",
        "You know the engine is the one calling your code, on its own",
        "clock (module 2). You can tell a code bug from a scene bug",
        "without guessing (modules 3-4). You can reason about eight",
        "machines trying to agree on one truth (modules 5-6), and read",
        "the Steam layer that gets your game to a friend's library",
        "(module 7).",
        "",
        "This last lesson doesn't teach you anything new. It asks you",
        "to use all of it, at once, on one real feature in your own",
        "game — and to leave a trail of evidence behind you at every",
        "step, the way a director signs off on each department before",
        "the shot is called done.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why the capstone is one feature, not one skill",
      body: [
        "Every lesson so far drilled one skill in isolation: read a",
        "class, spot a desync, guard a Steam call. Shipping doesn't",
        "arrive one skill at a time — a single small feature touches",
        "the engine's lifecycle, the scene, the network, and the",
        "platform all together, and a gap in any one of them sinks",
        "the whole thing. The capstone is the first time you run the",
        "entire chain end to end, because that's the only way to find",
        "out whether the links actually hold under load.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The feature: a campfire that heals foxes at night",
        "",
        "Here's the suggested capstone feature, and it's deliberately",
        "small: **a shared campfire that heals nearby foxes while it's",
        "night.** Build it in your own game if you have one, or in a",
        "throwaway Foxfire-style project if you don't. Pick your own",
        "feature instead if you'd rather — the point is the gates, not",
        "this exact campfire.",
        "",
        "This one is chosen because it quietly touches every part of",
        "the course. It's an object that has to **exist on every",
        "machine** (spawn, 5-6). It holds **shared state** — is it",
        "lit, how much fuel is left — that every player must agree on",
        "(a NetworkVariable, 5-3). The heal itself is a **decision the",
        "server has to make**, not something a client can grant itself",
        "(the server-validated pattern from 5-4). It shows the player",
        "something on screen (**UI derived from state**, 6-2). And",
        "you'll hang one **achievement** off it (7-4). One campfire,",
        "the whole course.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "The three gates, assembled",
      body: [
        "By now you've collected three verification gates, each from a",
        "different lesson, and the capstone runs all three in order:",
        "",
        "1. **Compiles** — the console is clean, no red (4-3).",
        "2. **Plays** — it behaves correctly in Play mode, checked",
        "against your done-when list (4-3).",
        "3. **Plays as a real CLIENT** — a separate machine, not the",
        "host, sees the right thing (6-5).",
        "",
        "Steam code adds a fourth pass on top: the pre-ship review",
        "(7-5). Nothing networked is done until gate three is green.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Before the mission, one drill — because the campfire's whole",
        "correctness lives or dies on a single idea you met in 5-3,",
        "and it's worth proving to yourself one more time on this",
        "exact feature. The server lights the fire; what does a",
        "*client* see?",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// The learner's Campfire, trimmed to the part that",
        "// matters. The server alone writes Fuel; every",
        "// machine reacts to the change and logs it.",
        "public NetworkVariable<int> Fuel =",
        "    new NetworkVariable<int>(0);",
        "",
        "public override void OnNetworkSpawn()",
        "{",
        "    Fuel.OnValueChanged += HandleFuelChanged;",
        "}",
        "",
        "private void HandleFuelChanged(int prev, int cur)",
        "{",
        "    Debug.Log(\"Campfire fuel is now \" + cur);",
        "}",
        "",
        "// A fox drops 3 logs on the fire. The SERVER runs:",
        "Fuel.Value = Fuel.Value + 3;",
      ].join("\n"),
      prompt: [
        "The fire starts empty (`Fuel` is `0`). A fox stokes it and",
        "the **server** runs the last line once. On a separate",
        "machine, a connected **client** is watching its own console.",
        "What does the *client's* console print?",
      ].join("\n"),
      choices: [
        {
          text: "`Campfire fuel is now 3`",
          correct: true,
          feedback: [
            "Right. On the server, `0 + 3` makes `3` and sets",
            "`Fuel.Value`. Netcode copies `3` to the client, and the",
            "client's `OnValueChanged` fires — running its own",
            "`HandleFuelChanged`, which logs `3`. The client printed",
            "it without ever running the write line itself. This is",
            "5-3's whole lesson, now living in your campfire.",
          ].join("\n"),
        },
        {
          text: "Nothing — the client never ran the write line",
          correct: false,
          feedback: [
            "This is the misconception 5-3 was built to kill.",
            "`OnValueChanged` doesn't fire because a machine *ran the",
            "write* — it fires because the *value changed* on that",
            "machine. The client's `Fuel` changed (Netcode replicated",
            "it), so its handler runs and logs, even though the write",
            "happened only on the server.",
          ].join("\n"),
        },
        {
          text: "`Campfire fuel is now 0`",
          correct: false,
          feedback: [
            "This treats the client's `Fuel` as a separate copy stuck",
            "at its own starting value. It isn't — it's one replicated",
            "value. When the server sets it to `3`, the client's mirror",
            "becomes `3` too, and `3` is what its handler logs.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace it the way 5-3 taught. The server computes `3` and",
        "writes `Fuel.Value`. Two things then happen automatically on",
        "the client: its mirror of `Fuel` becomes `3`, and its",
        "`OnValueChanged` fires, running its own copy of",
        "`HandleFuelChanged`, which prints `Campfire fuel is now 3`.",
        "The client did no arithmetic and ran no write — it reacted to",
        "a replicated change. If you can predict this cold, you can",
        "reason about your campfire's state on every machine, which is",
        "exactly the muscle the mission's third gate leans on.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "The capstone's hardest gate is the third one — proving a real",
        "client sees the heal, not just the host. Claude Code with the",
        "Unity MCP can enter play mode, start a second instance, and",
        "read both consoles back to you, so \"did the client's fuel bar",
        "actually update, or only the host's?\" becomes one prompt",
        "instead of a manual alt-tab dance between two windows. It",
        "still can't judge whether the heal *feels* right — that",
        "verdict, like the whole feature, stays yours to sign off.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Your graduation mission",
        "",
        "This is the biggest mission in the course, and it's meant to",
        "be — budget a couple of hours and treat it like the real",
        "thing, because it is. You're not answering questions about a",
        "feature; you're driving your AI to build one, and gating it",
        "yourself at every step. The deliverable isn't just a working",
        "campfire. It's the campfire plus the evidence that it works —",
        "the trail a month-from-now you (or a teammate) could follow",
        "to trust it without re-testing from scratch.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Ship the campfire, gate by gate, with evidence",
      estMinutes: 120,
      scenario: [
        "Drive your AI to build one real networked feature — the",
        "healing campfire, or your own equivalent — from spec to",
        "shippable, stopping at every gate to produce evidence rather",
        "than a feeling. This is the whole course in one arc: brief,",
        "slice, commit, review both halves, interrogate, verify at",
        "three gates, wire an achievement, run the pre-ship review,",
        "and write the one paragraph that proves you understand what",
        "you shipped.",
      ].join("\n"),
      steps: [
        "**Spec and slice it (4-5, 3-5).** Write a context-rich Unity"
          + " brief: What (a lit campfire heals foxes within range"
          + " while it's night, a set amount per second, capped at"
          + " full health), Why, Scene context (the campfire's"
          + " current components, your Unity and NGO versions pulled"
          + " from the Package Manager, that CampHealth already"
          + " exists), Done-when, and Don't-touch (the night wave,"
          + " CampHealth's own logic). Then cut it into one vertical"
          + " slice across both halves — scene object plus the script"
          + " that heals — not a pile of files.",
        "**Commit first, then build slice by slice (web library 8-1;"
          + " 4-4).** Before your AI touches anything, make a clean"
          + " git commit so you have a last-known-good to return to."
          + " Then have it build the slice, and read every diff it"
          + " produces the way 4-4 taught: the `.cs` changes on the"
          + " diff ritual, the `.unity`/`.prefab` YAML skimmed for"
          + " intent (a new component? a changed value? a GUID"
          + " reference?), and never let a `.meta` file get deleted"
          + " or regenerated.",
        "**Interrogate anything unclear (4-5 prompt bank).** Before"
          + " you press Play, ask the two Unity-shaped questions on"
          + " the new code:\n\n```\nWhat must already exist in the"
          + " scene for this to work — components, references,"
          + " project settings? And which lifecycle method does the"
          + " heal depend on running first?\n```\n\nCheck the answer"
          + " against what your Inspector actually shows.",
        "**Verify the heal is server-decided, not client-claimed"
          + " (5-4, 5-3).** Confirm in the code that the heal amount"
          + " is written to a server-owned NetworkVariable (or applied"
          + " on the server), guarded by `IsServer`, and that a"
          + " client's fox being in range *asks* the server rather"
          + " than healing itself. If a client writes the health"
          + " directly, that's the exact bug 5-3 named — fix it now,"
          + " before you test.",
        "**Run all three gates, and write down the evidence (4-3,"
          + " 6-5).** Gate one: console clean after compiling. Gate"
          + " two: in Play mode as host, stand a fox by the fire at"
          + " night and watch health rise, stop at full, and not rise"
          + " by day. Gate three: start a SECOND instance as a real"
          + " client and confirm the client's own fox heals and its"
          + " own fuel/heal UI updates — not just the host's. Note"
          + " the actual numbers you saw at each gate, not \"it"
          + " worked.\"",
        "**Hang one achievement on it (7-4).** Register an example"
          + " achievement on paper — say \"Warm by the Fire\" for"
          + " healing at the campfire — and wire the trigger the 7-4"
          + " way: the server confirms the fact via a NetworkVariable,"
          + " then each client self-awards for its own account with"
          + " `SetAchievement` followed by `StoreStats`, guarded by"
          + " `SteamManager.Initialized`, firing once rather than"
          + " every frame.",
        "**Run the pre-ship review (7-5).** Against every"
          + " Steam-touching script, walk the five-row checklist by"
          + " hand: real App ID (not 480), init guarded, offline"
          + " degrades gracefully, achievements validated on the"
          + " server, no API secrets in client code. Then ask your AI"
          + " to run the same review independently and compare its"
          + " findings to yours.",
        "**Write the one-paragraph \"how it works.\"** In your own"
          + " words, no AI, explain the finished feature in the shape"
          + " 1-7 taught: what state the campfire remembers, who is"
          + " allowed to change it, what happens on every machine when"
          + " it changes, and where the achievement fires. If you"
          + " can't write that paragraph, you don't understand what"
          + " you shipped yet — go back and interrogate until you can.",
      ],
      checklist: [
        {
          id: "brief-and-slice",
          text: "I wrote a context-rich brief (with scene state and "
            + "versions) and cut the feature into one vertical slice",
        },
        {
          id: "committed-first",
          text: "I made a clean git commit before the AI session, and "
            + "reviewed both halves of every diff without touching "
            + ".meta files",
        },
        {
          id: "server-decided",
          text: "The heal is written on the server (guarded by "
            + "IsServer); no client writes the health directly",
        },
        {
          id: "three-gates",
          text: "I have written evidence for all three gates — "
            + "compiles, plays, and plays for a real separate CLIENT",
        },
        {
          id: "achievement-wired",
          text: "The achievement is server-validated then self-awarded "
            + "per player, with SetAchievement AND StoreStats, firing "
            + "once",
        },
        {
          id: "review-and-paragraph",
          text: "I ran the five-row pre-ship review and wrote the "
            + "one-paragraph 'how it works' in my own words",
        },
      ],
      reflection: [
        "Look back at the version of you who started this course —",
        "the one who pasted a script and pressed Play and hoped. What",
        "would you now catch, in this exact campfire feature, that",
        "month-ago-you would have shipped without noticing? Name the",
        "single check that used to be invisible to you and is now",
        "automatic. That check is your graduation.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The final exam is a symptom, not a syllabus",
        "",
        "One last quiz, and it isn't organized by module — real bugs",
        "never announce which chapter they came from. Each question",
        "hands you a symptom: a console line, a diff, a \"works for me",
        "but not my friend.\" Your job is the same one this whole",
        "course built toward — read the symptom, name what's actually",
        "wrong, and know which half to go fix. If you can do that",
        "cold, across every system at once, you can direct an AI",
        "through building a game. That's the whole promise, and this",
        "is where you find out you can keep it.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Graduation: read the symptom",
      questions: [
        {
          prompt: [
            "Your AI builds the campfire. It compiles with zero",
            "errors. You press Play, stand a fox next to the lit fire",
            "at night, and the fox's health never moves. Reading this",
            "lesson's own framing, what's the first thing to suspect?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The heal method exists but nothing ever calls it — "
                + "a correct method with no caller does nothing",
              correct: true,
              feedback: [
                "Right, and it's 1-7's punchline wearing a campfire",
                "costume. A clean compile with dead behavior points at",
                "code that never runs, not code that won't build. The",
                "heal logic can be flawless; if no trigger, timer, or",
                "lifecycle method ever calls it, the health can't move.",
                "Find the entry point — or its absence — first.",
              ].join("\n"),
            },
            {
              text: "The health math is wrong, so it computes the same "
                + "value each time",
              correct: false,
              feedback: [
                "Possible in general, but a value stuck at its exact",
                "starting number points less at bad arithmetic than at",
                "arithmetic that never runs. \"Compiles but does",
                "nothing\" is the signature of a method with no caller",
                "(1-7), which you'd rule in before combing the math.",
              ].join("\n"),
            },
            {
              text: "It's a netcode desync — the client and host "
                + "disagree about the health",
              correct: false,
              feedback: [
                "Netcode desync's signature is a difference between",
                "host and client (5-3, 6-5). Here the failure is on the",
                "host's own Play session, alone — nothing about a second",
                "machine is described. A host-side nothing-happens is a",
                "missing-caller or wiring problem before it's a network",
                "one.",
              ].join("\n"),
            },
            {
              text: "The Time.deltaTime multiplier makes the heal too "
                + "small to see",
              correct: false,
              feedback: [
                "A `Time.deltaTime` heal per second would still move",
                "the bar visibly over a few seconds standing in the",
                "fire — you'd see it climb, just smoothly. \"Never",
                "moves at all\" is a caller that never fires (1-7), not",
                "a per-frame amount that's merely small.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Compiles but does nothing\" is the fingerprint of a",
            "class whose method is never called — 1-7's last move,",
            "find the entry point, is the exact check. Before you",
            "suspect math or the network, ask: what actually calls the",
            "heal, and where? A perfect method with no caller is inert.",
          ].join("\n"),
        },
        {
          prompt: [
            "You set `[SerializeField] private int healPerSecond = 5;`",
            "in the campfire script, but at runtime the fire heals for",
            "2. You re-read the script a dozen times; the code clearly",
            "says 5. Which half is the problem in, and why?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The editor half — the Inspector saved an override "
                + "of 2, and the saved value wins over the code default",
              correct: true,
              feedback: [
                "Exactly 2-3's override trap. `= 5` is only the default",
                "the field takes if nothing was ever saved. Once someone",
                "set 2 in the Inspector, that value lives in the scene",
                "or prefab and overrides the code — so editing the",
                "number in the `.cs` file changes nothing. Fix it in the",
                "Inspector, not the script.",
              ].join("\n"),
            },
            {
              text: "The code half — the assignment `= 5` must be "
                + "getting reset somewhere later in the script",
              correct: false,
              feedback: [
                "There's a simpler, far more common answer that doesn't",
                "require any hidden reassignment: a `[SerializeField]`",
                "value saved in the Inspector overrides the code default",
                "entirely (2-3). Rereading the code will never reveal it,",
                "because the winning value isn't in the code at all.",
              ].join("\n"),
            },
            {
              text: "Neither — a serialized int can't be changed from "
                + "the Inspector",
              correct: false,
              feedback: [
                "A `[SerializeField] private` int is exposed precisely",
                "so it CAN be tuned in the Inspector (2-3) — that's the",
                "whole reason to use the attribute. And that exposure is",
                "exactly what lets a saved override quietly beat the",
                "code default.",
              ].join("\n"),
            },
            {
              text: "The code half — `healPerSecond` should be public, "
                + "not private, to work at all",
              correct: false,
              feedback: [
                "`[SerializeField] private` serializes and exposes the",
                "field just fine — public isn't required (2-3). The",
                "access level isn't the issue; the saved Inspector value",
                "winning over the code default is, and that happens",
                "whether the field is public or SerializeField-private.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"I changed the code but nothing changed\" is the module-0",
            "two-halves question and 2-3's override trap together: for a",
            "serialized field, the Inspector's saved value overrides the",
            "code's default. The value lives in the editor half now, so",
            "that's where the fix is — the golden diagnostic from 0-2.",
          ].join("\n"),
        },
        {
          prompt: [
            "The campfire heals perfectly when you host. Your friend",
            "joins as a client, stands their fox in the fire, and",
            "their health never moves — while the client's console",
            "shows a yellow warning mentioning a NetworkVariable. What",
            "is almost certainly wrong?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Client code is writing a server-owned "
                + "NetworkVariable directly, instead of asking the "
                + "server",
              correct: true,
              feedback: [
                "That's the fingerprint exactly (5-3). Works on host",
                "(the host is the server, so its write is allowed),",
                "fails on a client (the write is rejected and logged as",
                "a warning). The client's in-range heal has to ASK the",
                "server via an RPC (5-4); a direct write to a",
                "server-owned variable is refused and replicates",
                "nothing.",
              ].join("\n"),
            },
            {
              text: "The campfire prefab wasn't added to the "
                + "NetworkPrefabs list",
              correct: false,
              feedback: [
                "A missing NetworkPrefabs registration (5-6) breaks",
                "*spawning* — the client wouldn't see the campfire at",
                "all, not merely fail to heal. Here the fire is clearly",
                "present and the specific tell is a NetworkVariable",
                "write warning, which is 5-3's client-writes-server-",
                "variable bug.",
              ].join("\n"),
            },
            {
              text: "The client is missing the healing script entirely",
              correct: false,
              feedback: [
                "Every machine runs the identical scripts — there's no",
                "separate \"client version\" of a NetworkBehaviour. The",
                "difference is which ROLE each machine plays and which",
                "writes that role is allowed to make (5-3). The warning",
                "about a NetworkVariable names the real cause.",
              ].join("\n"),
            },
            {
              text: "The friend's frame rate is too low for the heal to "
                + "register",
              correct: false,
              feedback: [
                "Frame rate has nothing to do with a rejected",
                "NetworkVariable write. \"Fine on host, dead on client,",
                "with a NetworkVariable warning\" is the unmistakable",
                "signature of a client writing a server-owned value",
                "(5-3), not a performance problem.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Works when I host, breaks when a friend joins, with a",
            "NetworkVariable warning\" is 5-3's classic tell: the host",
            "doubles as the server so its write sails through, while a",
            "client's identical write is refused. The client must ask",
            "the server (an RPC, 5-4) — and this is exactly why 6-5",
            "insists the third gate is testing as a real client.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI spawns a decorative ember particle at the",
            "campfire and the host sees it dancing above the flames.",
            "A connected client sees nothing there, and neither console",
            "shows an error. Reading the diff below, which family, and",
            "what's missing?",
          ].join("\n"),
          code: [
            "GameObject ember = Instantiate(",
            "    emberPrefab, fire.position,",
            "    Quaternion.identity);",
            "// ...no NetworkObject.Spawn(ember) call",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Netcode desync — Instantiate builds the object "
                + "locally, but without Spawn() no client is ever told "
                + "it exists",
              correct: true,
              feedback: [
                "Right, 5-6's exact fingerprint. `Instantiate` only",
                "ever creates a GameObject in the memory of the machine",
                "that calls it. Without a matching",
                "`NetworkObject.Spawn()`, Netcode never broadcasts the",
                "ember's existence — perfect on the host, invisible",
                "everywhere else, with no error on either side.",
              ].join("\n"),
            },
            {
              text: "Wiring-NRE — emberPrefab is unassigned in the "
                + "Inspector",
              correct: false,
              feedback: [
                "An unassigned prefab would throw the instant",
                "`Instantiate` tried to use a null reference — on BOTH",
                "machines, including the host. Here the host sees the",
                "ember fine; only the client doesn't. That split is",
                "netcode desync (5-6), not a missing reference.",
              ].join("\n"),
            },
            {
              text: "Event leak — the client never subscribed to a "
                + "spawn event",
              correct: false,
              feedback: [
                "There's no event or subscription anywhere here to",
                "leak (2-6). The ember simply never came into existence",
                "on the client, because `Instantiate` alone never",
                "crosses the network — only `NetworkObject.Spawn()`",
                "does that (5-6).",
              ].join("\n"),
            },
            {
              text: "Physics config — the ember has no Rigidbody so it "
                + "doesn't render",
              correct: false,
              feedback: [
                "A Rigidbody governs physics, not whether an object",
                "renders or replicates (2-5). The ember isn't failing",
                "to fall; it's failing to exist on the client at all,",
                "which is the Instantiate-without-Spawn signature (5-6).",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Perfect on the host, empty on the client, zero errors\"",
            "is netcode desync one layer before NetworkVariables even",
            "enter it (5-6): the object itself never got broadcast.",
            "`Instantiate` makes it locally; `NetworkObject.Spawn()` is",
            "the call that tells every client it exists. Miss the second",
            "and only the spawning machine ever sees it.",
          ].join("\n"),
        },
        {
          prompt: [
            "Two scripts run at startup: the campfire's `Awake` reads",
            "`CampHealth.maxHealth` to size its heal cap. It shows the",
            "right cap most of the time, but sometimes reads zero — and",
            "reordering objects in the Hierarchy changes which happens.",
            "Which family, and how do you tell it from a wiring-NRE?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Lifecycle race — the value WOULD be correct if read "
                + "one beat later, in Start instead of Awake",
              correct: true,
              feedback: [
                "Right (2-2, and 8-1's one-question split). Which",
                "object's `Awake` runs first isn't guaranteed, so this",
                "read sometimes lands before `CampHealth`'s `Awake` has",
                "set the value. A wiring-NRE fails every single time",
                "regardless of order; this bug's sometimes-works,",
                "order-dependent nature is the giveaway that it's",
                "timing, not a broken connection.",
              ].join("\n"),
            },
            {
              text: "Wiring-NRE — the reference to CampHealth is "
                + "sometimes unassigned",
              correct: false,
              feedback: [
                "An unassigned reference behaves the same way every run",
                "— it's either wired or it isn't, and that doesn't flip",
                "with Hierarchy order (8-1). A bug that changes with",
                "object order and reads a stale zero instead of throwing",
                "points at timing (a lifecycle race), not a missing",
                "connection.",
              ].join("\n"),
            },
            {
              text: "Frame-dependence — the read happens at a different "
                + "frame each run",
              correct: false,
              feedback: [
                "Frame-dependence is movement or timing math scaling",
                "with frame RATE (a missing `Time.deltaTime`, 2-2), not",
                "which of two `Awake` calls runs first. Nothing here is",
                "about per-frame math — it's read-before-set ordering",
                "between two objects, which is a lifecycle race.",
              ].join("\n"),
            },
            {
              text: "Netcode desync — the two objects disagree across "
                + "the network",
              correct: false,
              feedback: [
                "This happens at startup on one machine, before any",
                "client is even involved — reordering the local",
                "Hierarchy is the trigger. That's a single-machine",
                "lifecycle race (2-2), not a host-versus-client",
                "disagreement (5-3).",
              ].join("\n"),
            },
          ],
          explanation: [
            "8-1's one-question split, applied: would waiting one more",
            "frame fix it? A lifecycle race's value WOULD show up",
            "correctly if the read moved from `Awake` to `Start`, where",
            "every object's `Awake` has already run (2-2). A wiring-NRE",
            "never shows up no matter how long you wait, because the",
            "connection itself is broken.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI wires \"Warm by the Fire\" to unlock when a fox",
            "heals at the campfire. In your host test it pops right on",
            "cue. But testers report the game stutters slightly for the",
            "rest of every session once they've healed once, and the",
            "unlock never sticks between sessions. Reading the diff,",
            "which two mistakes stack here?",
          ].join("\n"),
          code: [
            "private void Update()",
            "{",
            "    if (healedAtFire)",
            "    {",
            "        SteamUserStats.SetAchievement(",
            "            \"ACH_WARM_BY_FIRE\");",
            "    }",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: true,
          choices: [
            {
              text: "It's in Update with no one-time guard, so it "
                + "re-fires every frame once healedAtFire is true",
              correct: true,
              feedback: [
                "Yes (7-4). `Update` runs ~60 times a second (2-2).",
                "Once `healedAtFire` is true it stays true, so this",
                "calls `SetAchievement` dozens of times a second for the",
                "rest of the session — the stutter. The fix is to fire",
                "once, from the moment the condition becomes true, with",
                "a flag guarding against repeats.",
              ].join("\n"),
            },
            {
              text: "There's no StoreStats call, so the unlock is never "
                + "actually sent to Steam and can be lost",
              correct: true,
              feedback: [
                "Yes — the forgot-StoreStats bug (7-4).",
                "`SetAchievement` only marks the unlock in local memory;",
                "`StoreStats` is the call that ships it to Steam's",
                "servers. Without it, the achievement can look earned",
                "all session, then simply never have happened once the",
                "game closes.",
              ].join("\n"),
            },
            {
              text: "The achievement ID is invalid because it starts "
                + "with ACH_",
              correct: false,
              feedback: [
                "`ACH_` is a common convention for these ID strings,",
                "not a rule the API rejects (7-4). The ID isn't the",
                "problem; the per-frame firing and the missing",
                "`StoreStats` are.",
              ].join("\n"),
            },
            {
              text: "SetAchievement must run on the server, so calling "
                + "it on a client can't work",
              correct: false,
              feedback: [
                "It's the opposite (7-4): achievements are per-player,",
                "so each client self-awards on its OWN account —",
                "`SetAchievement` is meant to run locally, per player.",
                "The server validates the fact; the unlock call itself",
                "belongs on each client.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Both mistakes trace to 7-4. An achievement check in",
            "`Update` with no guard re-fires every frame once its",
            "condition holds (the stutter), and `SetAchievement`",
            "without a following `StoreStats` never persists (the",
            "unlock that vanishes). The fix fires once, from the moment",
            "healing happens, and always calls `StoreStats` right after.",
          ].join("\n"),
        },
        {
          prompt: [
            "You test the campfire alone as host and everything works,",
            "so you tell your AI \"tested, it works great, move on.\"",
            "Per 6-5, why is that not yet evidence for a networked",
            "feature?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Hosting makes your one machine both server and "
                + "client, so server-only bugs never get exercised — a "
                + "real separate client is the only honest check",
              correct: true,
              feedback: [
                "Exactly 6-5's whole point. A host is secretly both",
                "roles at once, so every guard, permission check, and",
                "RPC round trip can pass without ever being tested the",
                "way a real client would test them. \"Works\" gathered",
                "only as host is host-only evidence dressed as proof —",
                "the third gate demands a genuinely separate client.",
              ].join("\n"),
            },
            {
              text: "Because you should always test in a shipped build, "
                + "never in the Editor",
              correct: false,
              feedback: [
                "Editor-versus-build is a different axis (module 8's",
                "build territory), not the host-versus-client gap 6-5",
                "is about. You can find a host-versus-client bug in the",
                "Editor alone, just by running two instances — the point",
                "is the second client, not the build.",
              ].join("\n"),
            },
            {
              text: "Because the achievement won't fire until the game "
                + "is on Steam's default branch",
              correct: false,
              feedback: [
                "Branch (7-5) controls who can download a build, not",
                "whether the netcode is correct. The reason host-only",
                "testing isn't evidence is that the host never",
                "exercises the client's network path (6-5) — unrelated",
                "to Steam branches.",
              ].join("\n"),
            },
            {
              text: "Because a single Play session can't check frame "
                + "rate",
              correct: false,
              feedback: [
                "Frame rate is a performance concern, not the",
                "verification gap here. 6-5's third gate is about",
                "whether a real, separate client sees the correct",
                "result — a thing a host-only session structurally can't",
                "tell you, no matter how smooth it runs.",
              ].join("\n"),
            },
          ],
          explanation: [
            "6-5's third gate exists because a host collapses server",
            "and client onto one machine, so host-only testing can pass",
            "gates one and two while never touching the network path a",
            "real client depends on. \"Does the CLIENT see it?\" is the",
            "only question that proves the network did its job — always",
            "watch a second instance before calling netcode done.",
          ].join("\n"),
        },
        {
          prompt: [
            "A friend joins your game at night, after the campfire is",
            "already lit and burning. Their fuel bar reads the correct",
            "current amount immediately — but the \"Campfire lit!\"",
            "banner that flashed when it was first stoked never shows",
            "for them. Per 6-4, why?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "State catches up for a late joiner, but past "
                + "moments don't replay — the banner was a one-time RPC "
                + "they missed",
              correct: true,
              feedback: [
                "Exactly 6-4's rule. A late joiner automatically",
                "receives current NetworkVariable values (the fuel",
                "amount) and already-spawned objects — but the",
                "*moments* that fired before they connected, like a",
                "one-shot \"lit!\" banner, are gone. State catches up;",
                "moments don't. Derive the UI from state (6-2) and it",
                "survives late joins.",
              ].join("\n"),
            },
            {
              text: "The fuel bar is wrong too, and they just haven't "
                + "noticed yet",
              correct: false,
              feedback: [
                "The prompt says the fuel bar reads correctly, and",
                "that's expected (6-4): current NetworkVariable state",
                "replicates to a late joiner automatically. The only",
                "thing missing is the past *moment* — the banner — which",
                "is a different category entirely.",
              ].join("\n"),
            },
            {
              text: "Their client failed to spawn the campfire, so no "
                + "banner could show",
              correct: false,
              feedback: [
                "If the campfire hadn't spawned for them, the fuel bar",
                "couldn't read the correct amount either — but it does.",
                "The fire is present and its state is current; what's",
                "missing is a one-time event that fired before they",
                "joined (6-4), not the object.",
              ].join("\n"),
            },
            {
              text: "The banner is a NetworkVariable that failed to "
                + "replicate to them",
              correct: false,
              feedback: [
                "A flashed-once banner is a moment, not persistent",
                "state — it's the fingerprint of an RPC (5-4), which",
                "fires when sent and is gone afterward. NetworkVariable",
                "state (like the fuel) is exactly what DID reach the",
                "late joiner (6-4); the transient banner is what didn't.",
              ].join("\n"),
            },
          ],
          explanation: [
            "6-4's takeaway, made concrete: a late joiner gets current",
            "STATE (the fuel NetworkVariable, spawned objects) but never",
            "the past MOMENTS (a one-time RPC banner). The design fix is",
            "6-2's — derive visible UI from replicated state, so anyone",
            "who joins reads the current truth instead of depending on",
            "an event they had to be present to catch.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- **Gate every feature, not just this one.** Compiles, plays,",
        "plays as a real client, then the pre-ship pass for Steam",
        "code — run them in order and produce evidence at each, the",
        "way you just did for the campfire. \"Seems fine\" is where bugs",
        "hide.",
        "- **Commit before every AI session.** A clean last-known-good",
        "turns a doom loop into a one-command reset instead of an",
        "afternoon lost — and it makes every diff you review a small,",
        "readable one.",
        "- **Read the symptom before you read the script.** Works-on-",
        "host-breaks-on-client, changed-code-nothing-changed, compiles-",
        "but-does-nothing — each names its own family and its own half",
        "to fix. Hand your AI the symptom, not just \"it's broken.\"",
        "- **Insist on the one-paragraph explanation — from yourself.**",
        "If you can say what a feature remembers, who writes it, and",
        "what happens everywhere when it changes, you're directing. If",
        "you can't, keep interrogating until you can. That's the skill",
        "this whole course was for.",
      ].join("\n"),
    },
  ],
};
