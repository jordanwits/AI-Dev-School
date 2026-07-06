// Lesson 6-1 — The Connection Flow: From Menu to Spawned Player
// Module 6: Multiplayer Patterns for a Co-op Game
// Assumes 0-1..0-3, all of module 1, module 2 (2-1..2-6),
// module 3 (3-1..3-5), module 4 (4-1..4-5), and ALL of module 5
// (5-1 roles/authority, 5-2 NetworkManager/NetworkObject/
// NetworkBehaviour/guards/OnNetworkSpawn, 5-3 NetworkVariable/
// OnValueChanged, 5-4 RPCs, 5-5 ownership/IsOwner, 5-6 Spawn()/
// the NetworkPrefabs list/"only the host sees it"). This is the
// first lesson of module 6, so it assumes the FULL module-5
// toolkit and uses it freely with light reminder parentheticals,
// but teaches nothing module 5 didn't already establish.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): NetworkManager.
// Singleton, StartHost(), StartClient(), and OnClientConnectedCallback
// are real, stable NGO 2.x APIs used at full precision. Connection
// approval is covered at RECOGNITION level only, per rule 1 — the
// exact approval-callback signature has shifted across NGO versions,
// so the lesson names the concept and its three checks (password,
// version match, max players) without typing a signature, and says
// so plainly. Debug.Log output in the predict-output is exact
// because it comes from the sample's own Debug.Log calls, which we
// control completely.
//
// Canon check: Foxfire Valley, foxes, 2-8 players, host mode as the
// default shape (5-1). No contradiction with 5-1..5-6's established
// facts: authority stays with the server, the player prefab is the
// editor-half NetworkPrefabs-adjacent config point (5-6 already
// taught the NetworkPrefabs list itself for spawnable prefabs in
// general; this lesson narrows to the ONE special entry — the
// player prefab — and how connecting, not scripted Instantiate/
// Spawn calls, triggers it).

export default {
  id: "6-1",
  title: "The Connection Flow",
  minutes: 24,
  objectives: [
    "Narrate the four stages between a menu click and a fox "
      + "standing in the valley: start, approval, spawn, callback",
    "Read NetworkManager.StartHost() and StartClient() as the "
      + "moment a machine picks its role",
    "Explain the player prefab as an editor-half setting that "
      + "fires automatically on every successful connection",
    "Match a \"we can't connect\" symptom to the stage most "
      + "likely responsible, and know the first thing to check",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your friend texts you: \"clicked join, nothing happens.\"",
        "You open your own copy of Foxfire Valley, click Host,",
        "and it works fine for you — a fox appears, the camp",
        "loads, everything's normal. So where do you even start",
        "looking? The bug isn't in front of you. It's on a screen",
        "you can't see, somewhere between your friend's click and",
        "a fox that never showed up.",
        "",
        "Every module-5 lesson handed you a piece of the netcode",
        "toolkit — guards, NetworkVariables, RPCs, ownership,",
        "spawning. This lesson assembles the piece that runs",
        "*before* any of that: the handful of steps between",
        "\"click Join\" and \"a networked fox exists on every",
        "machine, ready to guard, own things, and sync state.\"",
        "Know this sequence stage by stage, and \"we can't connect\"",
        "stops being a shrug and becomes a short list of things to",
        "check, in order.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is worth a whole lesson",
      body: [
        "Every other module-5 lesson assumed a connection already",
        "existed — the host and client were just *there*, ready to",
        "run guards and sync NetworkVariables. Nothing taught how",
        "that connection came to exist in the first place. This",
        "lesson is the missing first act: the part of the story",
        "that happens before a single `IsServer` check ever runs.",
        "Skip it, and \"connect\" stays a black box exactly when",
        "you need it most — while a friend is stuck outside your",
        "game, waiting.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Four stages, always in the same order",
        "",
        "Strip away the code for a second and the whole connection",
        "flow is four stages, always in this order, for every",
        "player who successfully joins:",
        "",
        "1. **Start** — someone's machine decides what role it's",
        "playing: host or client (5-1's roles, made real).",
        "2. **Approval** — the host's NetworkManager checks whether",
        "this specific client is allowed in at all.",
        "3. **Spawn** — a networked player object is created for",
        "that client, on every machine, automatically.",
        "4. **Callback** — the game is told \"this client is fully",
        "connected now,\" so your own code can react.",
        "",
        "Four stages, one order, every time. A stuck connection is",
        "always stuck at exactly one of these four — the skill this",
        "lesson builds is figuring out which one.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Think of it like checking into a hotel",
        "",
        "Picture arriving at a hotel where friends are already",
        "staying. First you walk up and declare *why* you're there",
        "— guest, not staff (that's **start**: pick your role).",
        "Then the front desk checks your reservation before handing",
        "over a key — wrong name, no room, you don't get further",
        "(that's **approval**). Once you're cleared, the hotel",
        "assigns you an actual room with your name on the door —",
        "somewhere specific now exists for you (that's **spawn**).",
        "Finally, the desk logs your check-in time, and anyone who",
        "cares can see \"this guest has arrived\" (that's the",
        "**callback**). Four steps, always that order, whether it's",
        "your first stay or your fiftieth.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Connection approval",
      body: [
        "**Connection approval** is the host's NetworkManager",
        "deciding whether to let a specific client into the",
        "session at all — before any player object exists for",
        "them. Typical checks: a password matching, the client's",
        "game version matching the host's, and the session not",
        "already at its player cap (Foxfire caps at 8). Reject any",
        "check and that client never reaches the spawn stage.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Now the same four stages, as code you'd actually read.",
        "This is a small MonoBehaviour behind a menu's Host and",
        "Join buttons — not a NetworkBehaviour itself, just the UI",
        "glue that kicks the NetworkManager into gear. Notice the",
        "shape before the details: two button handlers up top, then",
        "a subscribe/unsubscribe pair (the `+=`/`-=` discipline from",
        "2-6 and 5-3), then the handler that runs once someone's",
        "fully in.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "The join sequence, from button to bouncer to fox",
      intro: [
        "Read this top to bottom, but think of it as a timeline,",
        "not a file: the button handlers fire first, at the menu;",
        "everything below them only starts making sense once a",
        "connection attempt is already underway.",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class ConnectionMenu : MonoBehaviour",
        "{",
        "    public void OnHostButtonPressed()",
        "    {",
        "        NetworkManager.Singleton.StartHost();",
        "    }",
        "",
        "    public void OnJoinButtonPressed()",
        "    {",
        "        NetworkManager.Singleton.StartClient();",
        "    }",
        "",
        "    private void OnEnable()",
        "    {",
        "        NetworkManager.Singleton",
        "            .OnClientConnectedCallback += HandleJoined;",
        "    }",
        "",
        "    private void OnDisable()",
        "    {",
        "        NetworkManager.Singleton",
        "            .OnClientConnectedCallback -= HandleJoined;",
        "    }",
        "",
        "    private void HandleJoined(ulong clientId)",
        "    {",
        "        Debug.Log(\"Client fully connected: \" + clientId);",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [4, 4],
          title: "Just a MonoBehaviour — the menu, not the network",
          text: [
            "`ConnectionMenu` is a plain `MonoBehaviour` (1-4, 2-2),",
            "not a `NetworkBehaviour`. That's on purpose: before a",
            "connection exists, there's no network session for a",
            "NetworkBehaviour to belong to yet. This script's whole",
            "job is to poke the one object that manages connecting —",
            "`NetworkManager` — and then listen for what it reports.",
          ].join("\n"),
        },
        {
          lines: [6, 9],
          title: "Stage 1a: one button picks the host role",
          text: [
            "`OnHostButtonPressed` is wired to a UI button (3-4's",
            "click-to-handler chain). `NetworkManager.Singleton` is",
            "how any script reaches the one NetworkManager running",
            "the game (5-2's conductor). Calling `.StartHost()` is",
            "the whole first stage: this machine declares itself",
            "server-plus-client, in 5-1's sense — and only now does",
            "a session exist for anyone to join.",
          ].join("\n"),
        },
        {
          lines: [11, 14],
          title: "Stage 1b: the other button picks the client role",
          text: [
            "`OnJoinButtonPressed` calls `.StartClient()` instead —",
            "the second half of stage 1. This machine is declaring",
            "\"I'm a client, connecting to whatever host is already",
            "running.\" One session, one `StartHost()` call somewhere;",
            "every other player's machine calls `StartClient()`.",
            "Nothing has been approved yet — this line only states",
            "an intention to connect.",
          ].join("\n"),
        },
        {
          lines: [16, 20],
          title: "Subscribing before anything can happen",
          text: [
            "`OnEnable` runs before any button gets clicked (2-2's",
            "lifecycle). Lines 18-19 subscribe `HandleJoined` to",
            "`OnClientConnectedCallback` with `+=` — the same",
            "subscribe habit from 2-6 and 5-3's `OnValueChanged`.",
            "This has to happen early: if you subscribed only after",
            "clicking Join, you could miss your own connection event.",
          ].join("\n"),
        },
        {
          lines: [22, 26],
          title: "Unsubscribing on the way out",
          text: [
            "`OnDisable` mirrors it with `-=` — 2-6's other half of",
            "the discipline. If this menu object gets destroyed (say,",
            "the menu scene unloads once you're in the game),",
            "nothing is left listening for a callback that object can",
            "no longer react to. Subscribe going in, unsubscribe",
            "going out — every single time.",
          ].join("\n"),
        },
        {
          lines: [28, 31],
          title: "Stage 4 arrives here — after stages 2 and 3 already ran",
          text: [
            "`HandleJoined` is what actually runs when",
            "`OnClientConnectedCallback` fires. Nothing in this file",
            "shows approval or spawning happening — that's the point.",
            "Both already ran, inside the NetworkManager itself, by",
            "the time this line executes. This callback is the",
            "*notification* that stages 2 and 3 finished, not the code",
            "that performs them.",
          ].join("\n"),
        },
        {
          lines: [8, 8],
          title: "Trace the whole timeline, stage by stage",
          text: [
            "Now walk it in true time order, not file order. (1)",
            "**Start**: someone calls `StartHost()`, then a friend",
            "calls `StartClient()` — line 8, then line 13, on two",
            "different machines. (2) **Approval**: the host's",
            "NetworkManager checks the connecting client against its",
            "rules — password, version, player count — invisibly, no",
            "line here shows it. (3) **Spawn**: approved, the",
            "NetworkManager creates that client's player object",
            "automatically, on every machine. (4) **Callback**: the",
            "subscription from lines 18-19 finally fires, running",
            "`HandleJoined` — proof, in your own log, that all three",
            "prior stages succeeded.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "The player prefab",
      body: [
        "The **player prefab** is a prefab (3-2) you register in",
        "the NetworkManager's settings ahead of time — the editor",
        "half again (5-6's NetworkPrefabs list, but this one entry",
        "is special). The moment a client clears approval, the",
        "NetworkManager instantiates and spawns this exact prefab",
        "for that client automatically — you never write",
        "`Instantiate` or `.Spawn()` yourself for it. That's",
        "different from every other spawn 5-6 covered, which your",
        "own code triggers on purpose.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the hotel analogy checks out",
        "",
        "The hotel comparison holds up well for three of the four",
        "stages, but the spawn stage is where it gets a little too",
        "polite. A hotel clerk still has to physically walk you to",
        "your room, or at least hand you a key and point. The",
        "player prefab spawn has no such moment — there's no line",
        "of code anywhere in your project that says \"now give this",
        "client a fox.\" It's a setting you configured once, and the",
        "NetworkManager fires it on every approved connection,",
        "forever, with nothing left to trigger by hand. That's",
        "less like a clerk handing you a key and more like a hotel",
        "that magically finishes furnishing your exact room the",
        "instant your reservation clears.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Inside ConnectionMenu (see the walkthrough above):",
        "private void HandleJoined(ulong clientId)",
        "{",
        "    Debug.Log(\"Client fully connected: \" + clientId);",
        "}",
        "",
        "// Jordan calls StartHost(). A few seconds later,",
        "// Priya's client passes approval and connects.",
      ].join("\n"),
      prompt: [
        "On **Jordan's** console — the host — what prints once "
          + "Priya's connection succeeds?",
      ].join("\n"),
      choices: [
        {
          text: "`Client fully connected: ` followed by Priya's "
            + "client ID number",
          correct: true,
          feedback: [
            "Right. `OnClientConnectedCallback` fires on the host",
            "for every client that finishes connecting, including",
            "ones that aren't the host itself. Jordan's",
            "`HandleJoined` runs with Priya's `clientId`, and line 4",
            "logs it.",
          ].join("\n"),
        },
        {
          text: "Nothing — the callback only fires on the client's "
            + "own machine",
          correct: false,
          feedback: [
            "This is the exact mix-up worth clearing up here. The",
            "host needs to know who joined too — that's the whole",
            "reason the callback exists on the NetworkManager the",
            "host is running. It fires for Jordan (about Priya)",
            "just as surely as it can fire for Priya's own machine",
            "(about herself, depending on subscriptions there).",
          ].join("\n"),
        },
        {
          text: "`Client fully connected: ` followed by `0`, always",
          correct: false,
          feedback: [
            "`0` is a common client ID for the host itself in NGO,",
            "but this callback is reporting *Priya's* connection,",
            "not Jordan's own. Priya gets her own client ID, "
            + "distinct from the host's — the log reflects whichever",
            "client just connected, not a fixed number.",
          ].join("\n"),
        },
        {
          text: "An error, because Jordan never called `StartClient()`",
          correct: false,
          feedback: [
            "Jordan called `StartHost()`, which already makes him",
            "both server and client at once (5-1) — there's no",
            "separate `StartClient()` call needed or expected on the",
            "host. Nothing here errors; the callback just reports",
            "Priya's successful join.",
          ].join("\n"),
        },
      ],
      explanation: [
        "`OnClientConnectedCallback` is the host's own window into",
        "stage 4, firing once per client that clears approval and",
        "spawns — including clients that aren't the local machine.",
        "Jordan's copy of `HandleJoined` runs with Priya's",
        "`clientId`, proving to Jordan's console that stages 1",
        "through 3 already succeeded for her, without Jordan doing",
        "anything but sitting in the lobby he started.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The failure map: same four stages, read backward",
        "",
        "Here's the payoff. \"We can't connect\" is really four",
        "different bugs wearing one sentence, and each one has its",
        "own fingerprint. Match the symptom to the stage, and you",
        "know exactly what to ask your AI to check first — instead",
        "of guessing at netcode in general.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Symptom", "Stage most likely at fault", "First check"],
      rows: [
        [
          "Client's Join button does nothing, or times out with "
            + "no response at all",
          "**Start** — the client can't even reach the host's "
            + "machine",
          "Is the address/IP the client is using actually the "
            + "host's? Is the host's session actually running?",
        ],
        [
          "Client connects instantly, then is immediately kicked "
            + "back to the menu",
          "**Approval** — the NetworkManager rejected this client "
            + "on purpose",
          "Password, game version, or player count — which check "
            + "did this client fail? (Foxfire caps at 8.)",
        ],
        [
          "Client stays connected, sees the camp, but has no fox "
            + "at all — nothing to control",
          "**Spawn** — the player prefab never appeared for this "
            + "client",
          "Is a player prefab actually assigned in the "
            + "NetworkManager's settings? (5-6's editor-blind trap, "
            + "one entry deep.)",
        ],
        [
          "Everything above looks fine, but your OWN game code "
            + "never reacts — no welcome message, no roster update",
          "**Callback** — nobody's listening for the connection "
            + "event",
          "Is something actually subscribed to "
            + "`OnClientConnectedCallback`, and was that subscription "
            + "set up before the connection happened?",
        ],
      ],
      caption: [
        "Work top to bottom. A client that never even reaches the",
        "host doesn't have an approval problem yet — check Start",
        "before Approval, Approval before Spawn, Spawn before",
        "Callback.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Version mismatch hides inside \"approval\"",
      body: [
        "One approval failure deserves its own flag: your friend",
        "updated their copy of the game and you didn't (or vice",
        "versa). NGO checks that connecting builds agree closely",
        "enough to talk to each other, and a mismatch gets rejected",
        "at the approval stage — which looks, from the outside,",
        "identical to a wrong password. If a connection that used",
        "to work suddenly starts failing right after someone",
        "updated their build, check versions before you touch a",
        "single line of approval code.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "A stuck connection is a two-console problem by nature —",
        "you need to see what the host's NetworkManager logged AND",
        "what the client's did, at the same moment. Claude Code",
        "with the Unity MCP can run a host and a client together,",
        "enter Play mode on both, and read each console back to",
        "you side by side. Asking \"did the host's log show an",
        "approval rejection, or did the client never even reach",
        "it?\" turns this lesson's failure map from a guessing game",
        "into something you can watch happen.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Put the four stages of the connection flow in the "
              + "order they actually happen for a client that "
              + "successfully joins.",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Start (StartHost/StartClient) → Approval "
                + "→ Spawn (player prefab) → Callback "
                + "(OnClientConnectedCallback)",
              correct: true,
              feedback: [
                "Right. A role has to be chosen before there's",
                "anyone to approve; approval has to pass before a",
                "player object is created; the object has to exist",
                "before there's a completed connection to report.",
                "Each stage is a precondition for the next.",
              ].join("\n"),
            },
            {
              text: "Approval → Start → Callback → "
                + "Spawn",
              correct: false,
              feedback: [
                "Approval can't happen before Start — there's no",
                "connection attempt to approve until a client calls",
                "`StartClient()` against a host that called",
                "`StartHost()`. Start always comes first.",
              ].join("\n"),
            },
            {
              text: "Start → Callback → Approval → "
                + "Spawn",
              correct: false,
              feedback: [
                "The callback is the notification that the earlier",
                "stages already finished — it can't fire before",
                "approval and spawn happen, because it's reporting",
                "on their success. It's always last, not second.",
              ].join("\n"),
            },
            {
              text: "Spawn → Start → Approval → "
                + "Callback",
              correct: false,
              feedback: [
                "Nothing can spawn for a client that hasn't even",
                "started connecting yet. Spawn only happens for a",
                "specific client after that client passed approval —",
                "it can't be the very first stage.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Each stage depends on the one before it succeeding:",
            "you need a role picked before there's a connection to",
            "approve, approval passed before a player object gets",
            "created, and that object created before there's",
            "anything for the callback to report. The order isn't",
            "arbitrary — it's a chain of preconditions.",
          ].join("\n"),
        },
        {
          prompt: [
            "What does `NetworkManager.Singleton.StartHost()` "
              + "actually do, in terms you learned in 5-1?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It makes this machine both the server (holding "
                + "authority) and a client (rendering its own view), "
                + "at once",
              correct: true,
              feedback: [
                "Exactly 5-1's definition of host, now triggered by",
                "one line of code. `StartHost()` is the concrete",
                "action behind the role you already understood in",
                "plain English.",
              ].join("\n"),
            },
            {
              text: "It connects this machine to a dedicated server "
                + "somewhere else",
              correct: false,
              feedback: [
                "That would be closer to `StartClient()` connecting",
                "to a separate dedicated server. `StartHost()` makes",
                "THIS machine the server — no outside machine is",
                "involved.",
              ].join("\n"),
            },
            {
              text: "It only starts the client half, waiting for "
                + "someone else to be the server",
              correct: false,
              feedback: [
                "That description fits `StartClient()`. `StartHost()`",
                "starts both halves on this one machine simultaneously",
                "— it doesn't wait for authority to come from anywhere",
                "else.",
              ].join("\n"),
            },
            {
              text: "It runs the connection approval check on this "
                + "machine",
              correct: false,
              feedback: [
                "Approval is a check the NetworkManager performs on",
                "*incoming* clients, and it happens after `StartHost()`",
                "has already stood up the session — not as part of",
                "calling it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`StartHost()` is 5-1's host role, made concrete: one",
            "machine, one call, and it's simultaneously the",
            "authoritative server and a rendering client. Everything",
            "downstream — approval, spawn, callbacks — assumes a",
            "host (or a dedicated server) already did this.",
          ].join("\n"),
        },
        {
          prompt: [
            "How is the player prefab's spawn different from every "
              + "other spawn you read about in 5-6?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's triggered automatically by a successful "
                + "connection, not by your own Instantiate/Spawn code",
              correct: true,
              feedback: [
                "Right. 5-6's spawns — a WaveSpawner creating a "
                + "NightCreature — run because your code decided to",
                "call `.Spawn()`. The player prefab fires because a",
                "client connected and passed approval; you configure",
                "it once and never call it directly.",
              ].join("\n"),
            },
            {
              text: "It doesn't need a NetworkObject component on the "
                + "prefab",
              correct: false,
              feedback: [
                "It still needs one — anything that exists across",
                "the network needs a NetworkObject (5-2). What's",
                "different is what TRIGGERS the spawn, not whether the",
                "prefab needs the usual networking setup.",
              ].join("\n"),
            },
            {
              text: "It happens on the client's machine only, never "
                + "the host's",
              correct: false,
              feedback: [
                "Like any networked spawn (5-6), it exists on every",
                "machine, not just one. What's unusual is the",
                "trigger — a connection succeeding — not which",
                "machines end up with the object.",
              ].join("\n"),
            },
            {
              text: "It skips OnNetworkSpawn, since no script asked "
                + "for it",
              correct: false,
              feedback: [
                "`OnNetworkSpawn` still runs on the new player object,",
                "the same as any spawned NetworkObject (5-2, 5-6). The",
                "difference is purely about what caused the spawn to",
                "happen at all.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Every spawn in 5-6 was something your own code decided",
            "to trigger. The player prefab is configuration, not",
            "code: register it once in the NetworkManager's",
            "settings, and every future approved connection spawns",
            "one automatically, with no `.Spawn()` call anywhere in",
            "your project.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate says: \"my friend's client connected, I can "
              + "see them in the player list, but they have no fox "
              + "to control — the camp is just empty for them.\" "
              + "Which stage of the flow would you check first?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Spawn — check whether a player prefab is "
                + "actually assigned in the NetworkManager's settings",
              correct: true,
              feedback: [
                "Exactly the failure map's third row. \"Connected but "
                + "no fox\" is the signature of a client that cleared",
                "Start and Approval fine — they're in the session —",
                "but never got a player object, which points straight",
                "at the player-prefab setting, not at code.",
              ].join("\n"),
            },
            {
              text: "Start — the client probably used the wrong "
                + "address",
              correct: false,
              feedback: [
                "A wrong address would stop the client from connecting",
                "at all — but this teammate is already IN the session",
                "and visible in the player list. Start clearly",
                "succeeded; the gap is one stage later.",
              ].join("\n"),
            },
            {
              text: "Approval — the client probably failed the "
                + "password or version check",
              correct: false,
              feedback: [
                "A failed approval would have kicked the client back",
                "out entirely, not left them connected and visible",
                "with no fox. Since they're confirmed connected,",
                "approval already passed.",
              ].join("\n"),
            },
            {
              text: "Callback — OnClientConnectedCallback probably "
                + "isn't subscribed",
              correct: false,
              feedback: [
                "A missing callback subscription would mean YOUR code",
                "doesn't react to the join — it wouldn't stop the",
                "NetworkManager from spawning the player prefab in",
                "the first place. The missing fox points at Spawn,",
                "one stage earlier than the callback.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Connected, visible, but nothing to control\" isolates",
            "the problem to exactly one stage: spawn already had its",
            "chance to run and didn't produce a fox. That's 5-6's",
            "editor-blind trap again, just narrowed to the one",
            "special NetworkPrefabs entry the NetworkManager reaches",
            "for automatically.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why does the failure map tell you to check the "
              + "**Start** stage before the **Approval** stage, "
              + "rather than either order?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Because approval can only run for a client that "
                + "already reached the host — a client that never "
                + "connects has nothing to approve yet",
              correct: true,
              feedback: [
                "Right. Approval is a check the host's NetworkManager",
                "runs ON a connecting client — it presupposes the",
                "client's attempt already arrived. If Start never",
                "succeeded, there's no attempt sitting at the door for",
                "Approval to judge.",
              ].join("\n"),
            },
            {
              text: "Because Start is always slower than Approval, so "
                + "checking it first saves time",
              correct: false,
              feedback: [
                "This isn't about speed — it's about which check is",
                "even meaningful yet. Approval literally has nothing",
                "to evaluate until a connection attempt has reached",
                "the host, regardless of how fast either stage runs.",
              ].join("\n"),
            },
            {
              text: "There's no real reason — either order works "
                + "equally well",
              correct: false,
              feedback: [
                "The order matters precisely because the stages are",
                "dependent: skipping ahead to debug Approval when the",
                "real problem is Start wastes time investigating a",
                "system that was never reached.",
              ].join("\n"),
            },
            {
              text: "Because Approval always fixes any Start problems "
                + "automatically",
              correct: false,
              feedback: [
                "Approval doesn't fix or even detect Start problems —",
                "it simply never runs for a client that never arrives.",
                "The two stages don't correct each other; they're",
                "strictly sequential.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The whole failure map is a dependency chain, not a",
            "checklist you can shuffle. Each stage's check only",
            "makes sense once the prior stage is confirmed to have",
            "happened — which is exactly why the table says to work",
            "top to bottom.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When a connection fails, narrate the four stages out",
        "loud before touching code: **start, approval, spawn,",
        "callback**. Ask your AI which one the symptom points at,",
        "and work top to bottom — don't debug approval before",
        "confirming start even happened.",
        "- \"Connected, but no fox\" is almost always a **spawn**",
        "problem, and it's editor-half (5-6's trap again): ask",
        "\"is a player prefab actually assigned in the NetworkManager",
        "settings?\" before suspecting any script.",
        "- If a connection broke right after someone updated their",
        "build, suspect a **version mismatch at approval** first —",
        "it looks identical to a wrong password from the outside.",
        "- Remember the callback only *reports* a connection; it",
        "never causes one. If your welcome message or roster never",
        "fires, check whether anything actually subscribed to",
        "`OnClientConnectedCallback` before the join happened.",
      ].join("\n"),
    },
  ],
};
