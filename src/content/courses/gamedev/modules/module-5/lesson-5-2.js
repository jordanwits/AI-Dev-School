// Lesson 5-2 — NGO's Building Blocks
// Module 5: Netcode for GameObjects: Foundations
// Assumes 0-1..0-3, all of module 1, module 2 (MonoBehaviour and
// the lifecycle 2-2, [SerializeField] 2-3, GetComponent 2-1),
// module 3, module 4, and 5-1 ONLY (the multiplayer roles server/
// host/client, authority as "someone must own the truth," host =
// server+client in one, and "what NGO is" at the level 5-1
// establishes). NetworkVariable, RPCs, ownership TRANSFER, and
// spawning mechanics are NOT taught yet — those are 5-3, 5-4, 5-5,
// and 5-6. So this lesson never writes a NetworkVariable or an
// RPC attribute, and IsOwner is covered only as "this machine
// controls this object" without touching how ownership gets
// assigned or transferred.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C#
// symbol here is a real, current NGO 2.x API named explicitly in
// the addendum's safe list — NetworkBehaviour, NetworkObject,
// IsServer/IsClient/IsOwner/IsHost, OnNetworkSpawn. No RPC
// attribute is used or named (current or legacy), since RPCs are
// 5-4's job. Debug.Log output in the predict-output is exact
// because it comes from the sample's own Debug.Log calls plus
// C#'s well-established bool-to-string conversion ("True"/
// "False"), which we control completely.

export default {
  id: "5-2",
  title: "NGO's Building Blocks",
  minutes: 24,
  objectives: [
    "Name the three building blocks of any NGO script: "
      + "NetworkManager, NetworkObject, NetworkBehaviour",
    "Read a guard like `if (!IsServer) return;` as a bouncer "
      + "checking one identity question before letting code through",
    "Tell IsServer, IsClient, IsHost, and IsOwner apart and say "
      + "exactly when each is true",
    "Recognize OnNetworkSpawn as the networked update to Start, "
      + "and explain why it runs on every machine, not just one",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Lesson 5-1 gave you the shape of the problem: eight foxes,",
        "eight machines, one truth, and a server that has to be the",
        "one everyone trusts. Now your AI hands you the script that's",
        "supposed to make that real, and one line keeps showing up,",
        "over and over, at the top of method after method:",
        "`if (!IsServer) return;`",
        "",
        "Every method that touches anything that matters opens with a",
        "line like it. You know `if` from module 1. You don't yet know",
        "what `IsServer` is answering, or why an AI that's never met",
        "your codebase before writes this exact guard, unprompted,",
        "constantly. By the end of this lesson you'll read that line",
        "the way its author intended: as a question asked at the",
        "door, before anything is allowed inside.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why almost every serious netcode method starts this way",
      body: [
        "In lesson 5-1's world, eight machines run the same game and",
        "only the server's word is trusted. That means every method",
        "that changes something real has to ask \"am I even allowed to",
        "do this?\" *before* it does anything — because the exact same",
        "method is about to run, unchanged, on the host's machine, on",
        "every client's machine, all at once. The guard is that",
        "question, asked in code. Skip it, and code meant for the",
        "server alone runs everywhere, which is exactly how a co-op",
        "camp desyncs.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The three pieces, and what each one buys you",
        "",
        "Before the guards make sense, you need the three nouns they",
        "live inside. Every NGO script rests on three building blocks,",
        "and they build on each other in order.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "NetworkManager",
      body: [
        "The **NetworkManager** is the one component per game that",
        "runs the whole session: it starts the connection (as host,",
        "server, or client), knows who's connected, and holds the",
        "editor-half settings — like which prefabs are allowed to",
        "exist across the network — that the rest of NGO depends on.",
        "Think of it as the conductor: it doesn't play an instrument",
        "itself, but nothing in the orchestra starts without it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "With a NetworkManager running a session, individual",
        "GameObjects still need a way to say \"I exist across the",
        "network, not just on one machine.\" That's the second piece.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "NetworkObject",
      body: [
        "A **NetworkObject** is a component you add to a GameObject",
        "to mark it as something Netcode tracks across every machine",
        "— the same fox, the same night creature, known by the same",
        "identity on the host and on every client, instead of eight",
        "separate local copies that happen to look alike. A prefab",
        "with a NetworkObject on it is one Netcode can spawn into the",
        "shared session (the mechanics of that spawn are 5-6's story;",
        "for now, just know the component is what makes an object",
        "network-trackable at all).",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## NetworkBehaviour: 2-2's contract, with network powers added",
        "",
        "Lesson 2-2 taught you that inheriting `MonoBehaviour` signs a",
        "contract: write a method with the right name — `Awake`,",
        "`Start`, `Update` — and Unity calls it for you, on its own",
        "schedule, forever. **NetworkBehaviour** is that exact same",
        "contract, extended. A class written `: NetworkBehaviour`",
        "still gets every lifecycle method 2-2 taught you — `Awake`,",
        "`Update`, all of it keep working exactly as before. It also",
        "gets something new: a built-in answer, on every single line of",
        "the script, to the question *\"who am I, on this particular",
        "machine, right now?\"* That answer is what the guards read.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Guard",
      body: [
        "A **guard** is a check at the very top of a method that",
        "stops execution early when some condition isn't met —",
        "`if (!IsServer) return;` is a guard. You've seen the shape",
        "since 1-3's `return`; what's new here is *what* it checks:",
        "not input validity, but which machine is running the code.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The guards are a bouncer's questions at the door",
        "",
        "Picture a bouncer at a door with a short list of questions:",
        "*are you staff? are you a guest at all? are you the manager",
        "tonight? is this your reserved table?* The bouncer asks one",
        "specific question, gets a yes or no, and either waves you",
        "through or turns you back — nothing personal, no judgment,",
        "just a fixed check every single time someone approaches.",
        "",
        "A guard property on a NetworkBehaviour is that exact",
        "question, asked in code, about the machine the method",
        "happens to be running on right now:",
        "",
        "- **`IsServer`** — *are you staff?* True only on the machine",
        "that's the authoritative server.",
        "- **`IsClient`** — *are you a guest at all?* True on any",
        "machine with a live connection into the session.",
        "- **`IsHost`** — *are you staff working the floor as a guest",
        "too, tonight?* True only when this one machine is both server",
        "and client at once — the common co-op shape from 5-1.",
        "- **`IsOwner`** — *is this your reserved table?* True only on",
        "the one machine that controls this specific object.",
        "",
        "Read `if (!IsServer) return;` with the bouncer in mind and it",
        "says exactly one thing: *if you're not staff, you're turned",
        "back here — go no further into this method.* Nothing about",
        "the code below that line runs unless the answer was yes.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Where the bouncer breaks down",
      body: [
        "A real bouncer decides once, at the door, for the whole",
        "night. These guards decide fresh, every single time that",
        "line of code runs — because the *exact same script* is",
        "running on every machine in the session simultaneously, and",
        "the honest answer to \"who am I?\" can be different on each",
        "one. The line isn't checked once; it's checked every time",
        "that method is called, on every machine, and it can give a",
        "different yes-or-no on each.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's a `NightCreature` script — a NetworkBehaviour with",
        "all four guards doing real jobs. Don't chase the whole file",
        "at once; the walkthrough below takes it guard by guard, the",
        "same way you'd check a bouncer's list one question at a time.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "NightCreature, guard by guard",
      intro: [
        "One script, four guards, read in the order they appear. The",
        "full listing stays on screen throughout — each step moves the",
        "spotlight to one guard and asks what question it's asking.",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class NightCreature : NetworkBehaviour",
        "{",
        "    public int damage = 10;",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        Debug.Log(\"Spawned. IsServer: \" + IsServer);",
        "        Debug.Log(\"Spawned. IsOwner: \" + IsOwner);",
        "    }",
        "",
        "    private void Update()",
        "    {",
        "        if (!IsServer)",
        "        {",
        "            return;",
        "        }",
        "        CheckForCamp();",
        "    }",
        "",
        "    private void CheckForCamp()",
        "    {",
        "        Debug.Log(\"Server is checking camp distance.\");",
        "    }",
        "",
        "    public void PlayGrowlSound()",
        "    {",
        "        if (!IsClient)",
        "        {",
        "            return;",
        "        }",
        "        Debug.Log(\"Growl audio played on this machine.\");",
        "    }",
        "",
        "    public void LogHostStatus()",
        "    {",
        "        if (!IsHost)",
        "        {",
        "            return;",
        "        }",
        "        Debug.Log(\"This machine is the host.\");",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [4, 6],
          title: "The class line: NetworkBehaviour, not MonoBehaviour",
          text: [
            "`public class NightCreature : NetworkBehaviour` is 2-2's",
            "contract with the network powers 5-2 just described. The",
            "field `damage` on line 6 is a completely ordinary public",
            "int, exactly as 1-2 taught — network powers don't change",
            "how plain fields work at all.",
          ].join("\n"),
        },
        {
          lines: [8, 12],
          title: "OnNetworkSpawn: the networked update to Start",
          text: [
            "`OnNetworkSpawn` is the network-era cousin of `Start` from",
            "2-2's lifecycle: it runs once, when this object comes",
            "alive on the network, on every machine that has it — the",
            "server, the host, and each client. Lines 10 and 11 log both",
            "`IsServer` and `IsOwner`. Same two lines of code, one",
            "machine running them — but as you're about to see, the",
            "values they print depend on which machine that is.",
          ].join("\n"),
        },
        {
          lines: [14, 21],
          title: "Guard one: IsServer, gating a per-frame check",
          text: [
            "`Update` still fires every frame on every machine, exactly",
            "as 2-2 described — NetworkBehaviour didn't change that.",
            "But line 16's guard means only the server's copy ever",
            "reaches `CheckForCamp()`. On a client, `IsServer` is",
            "false, line 18 returns immediately, and `CheckForCamp`",
            "never runs at all on that machine. One authority deciding",
            "whether the creature is close enough to attack — not eight",
            "machines all deciding at once and maybe disagreeing.",
          ].join("\n"),
        },
        {
          lines: [23, 26],
          title: "CheckForCamp only exists behind that guard",
          text: [
            "`CheckForCamp` itself has no guard of its own — it doesn't",
            "need one, because line 20 is its only caller, and that",
            "caller already checked `IsServer` first. This is the same",
            "\"who calls this?\" habit from 1-7: a private helper can",
            "trust whatever its one caller already verified.",
          ].join("\n"),
        },
        {
          lines: [28, 35],
          title: "Guard two: IsClient, gating a local effect",
          text: [
            "`PlayGrowlSound` flips the guard around. `IsClient` is",
            "true on the server too when that server is also a client",
            "— but the important case is that it's true on every",
            "ordinary client as well. Any machine with a live",
            "connection plays its own growl locally; there's no reason",
            "to route a sound effect through the server first.",
          ].join("\n"),
        },
        {
          lines: [37, 44],
          title: "Guard three: IsHost, the narrowest question of the four",
          text: [
            "`LogHostStatus` guards on `IsHost` — true only when this",
            "one machine is running as server and client at once (5-1's",
            "common co-op shape). A dedicated server that's never also",
            "a client would have `IsServer` true but `IsHost` false; an",
            "ordinary client has both false. `IsHost` is really asking",
            "\"are both of the other two true, here, on me?\"",
          ].join("\n"),
        },
        {
          lines: [10, 11],
          title: "Back to the top: same two lines, different answers",
          text: [
            "Now the payoff. Lines 10 and 11 are two fixed lines of",
            "code — but `IsServer` and `IsOwner` don't have fixed",
            "values. They're read fresh, per machine, the instant",
            "`OnNetworkSpawn` runs there. The next drill traces exactly",
            "what those two lines print depending on which machine is",
            "reading them.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "table",
      headers: ["Guard", "True exactly when…"],
      rows: [
        [
          "`IsServer`",
          "this machine is the authoritative server for the "
            + "session (a dedicated server, or a host acting as one)",
        ],
        [
          "`IsClient`",
          "this machine has a live connection into the session "
            + "— true for ordinary clients, and true for a host too",
        ],
        [
          "`IsHost`",
          "this one machine is running as server AND client at "
            + "the same time — 5-1's common co-op shape",
        ],
        [
          "`IsOwner`",
          "this machine controls this specific NetworkObject "
            + "(how that gets decided is 5-5's story — for now, just "
            + "read it as \"mine to control\")",
        ],
      ],
      caption: [
        "A dedicated server (no player on it) has IsServer true and",
        "IsHost false. A host has both true. An ordinary client has",
        "IsServer and IsHost false, IsClient true.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Reading a guard tells you what *should* be true on a given",
        "machine — but confirming it live is another matter, since",
        "you can't casually print four booleans mid-game. Claude Code",
        "with the Unity MCP can enter Play mode, drop a temporary",
        "`Debug.Log` of `IsServer`/`IsClient`/`IsHost`/`IsOwner` right",
        "where you're confused, and read the console back to you —",
        "on the host's instance and a client's instance both. That",
        "turns \"which guard should be true here?\" from a guess into",
        "something you actually watched happen.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Inside NightCreature (see the walkthrough above):",
        "public override void OnNetworkSpawn()",
        "{",
        "    Debug.Log(\"Spawned. IsServer: \" + IsServer);",
        "    Debug.Log(\"Spawned. IsOwner: \" + IsOwner);",
        "}",
        "",
        "// The server spawns one NightCreature. Nobody has",
        "// assigned it a special owner.",
      ].join("\n"),
      prompt: [
        "The host is running the server. A separate machine has",
        "joined as an ordinary **client**. The moment the creature",
        "spawns, `OnNetworkSpawn` runs on both machines. What prints",
        "to the **client's** own console?",
      ].join("\n"),
      choices: [
        {
          text: "`Spawned. IsServer: False` then "
            + "`Spawned. IsOwner: False`",
          correct: true,
          feedback: [
            "Right. This client is not the authoritative server, so",
            "`IsServer` reads false. Nobody assigned this creature a",
            "special owner, so it's server-owned by default — and this",
            "machine isn't the server, so `IsOwner` reads false too.",
            "Same two lines of code as the host ran; opposite answers.",
          ].join("\n"),
        },
        {
          text: "`Spawned. IsServer: True` then "
            + "`Spawned. IsOwner: True`",
          correct: false,
          feedback: [
            "This is the host's output, not the client's. It assumes",
            "that because the creature *exists* on the client's",
            "machine too, this machine must be running it as the",
            "authority. Existing somewhere and being the server for it",
            "are different questions — `OnNetworkSpawn` runs on both",
            "machines, but `IsServer` only answers true on the actual",
            "server.",
          ].join("\n"),
        },
        {
          text: "`Spawned. IsServer: False` then "
            + "`Spawned. IsOwner: True`",
          correct: false,
          feedback: [
            "This assumes a client automatically owns whatever spawns",
            "on its own screen. It doesn't — this creature has no",
            "assigned owner, which means the server owns it by",
            "default. A client seeing the object isn't the same as a",
            "client controlling it.",
          ].join("\n"),
        },
        {
          text: "Nothing — OnNetworkSpawn only runs on the server",
          correct: false,
          feedback: [
            "`OnNetworkSpawn` runs on every machine that has this",
            "object, not just the server — the same way `Start` runs",
            "on every GameObject that has it, not just one special one.",
            "The client's copy of this method absolutely runs; the",
            "values it logs are just different from the host's.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Same script, same two lines, two machines. On the host,",
        "which is running the server, `IsServer` is true — and since",
        "this creature was never given a specific owner, it defaults",
        "to server-owned, so `IsOwner` is true there too. On the",
        "client, neither is true: the client isn't the server, and it",
        "doesn't own a server-owned object. `OnNetworkSpawn` isn't a",
        "server-only callback — it's a per-machine callback that asks",
        "\"who am I, here?\" and gets an honest, sometimes different,",
        "answer each time.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The one difference between Start and OnNetworkSpawn",
        "",
        "`OnNetworkSpawn` is almost just `Start` with a new name, with",
        "one real difference worth holding onto: `Start` runs once",
        "this GameObject exists in a loaded scene, full stop.",
        "`OnNetworkSpawn` runs once this object exists *on the",
        "network* — which, for anything spawned at runtime (a",
        "`NightCreature` that a `WaveSpawner` creates, say), can be a",
        "beat later than the GameObject itself coming into being. For",
        "runtime-spawned objects — 5-6's whole subject — that's the",
        "difference between code running too early and code running",
        "exactly when the network agrees the object is real.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What relationship do NetworkManager, NetworkObject, and",
            "NetworkBehaviour have to each other?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "NetworkManager runs the whole session; "
                + "NetworkObject marks a GameObject as network-"
                + "tracked; NetworkBehaviour is the scripts you write "
                + "on it, with guard properties built in",
              correct: true,
              feedback: [
                "Exactly the layering. One NetworkManager per game",
                "runs the session. A NetworkObject is what makes a",
                "given GameObject exist across every machine at all.",
                "NetworkBehaviour is 2-2's MonoBehaviour contract,",
                "extended with the guards this lesson covers.",
              ].join("\n"),
            },
            {
              text: "They're three different names for the exact same "
                + "component",
              correct: false,
              feedback: [
                "They're three distinct pieces with different jobs: one",
                "runs the session, one marks an object as network-",
                "tracked, and one is the script type you actually write",
                "gameplay code in. Confusing them is the fastest way to",
                "get lost reading netcode.",
              ].join("\n"),
            },
            {
              text: "NetworkBehaviour replaces NetworkManager once the "
                + "game starts",
              correct: false,
              feedback: [
                "Nothing replaces the NetworkManager — it keeps running",
                "the session the whole time the game is connected.",
                "NetworkBehaviour scripts run alongside it, not instead",
                "of it.",
              ].join("\n"),
            },
            {
              text: "NetworkObject is only needed for the player's own "
                + "fox, not other objects",
              correct: false,
              feedback: [
                "Any GameObject that needs to exist consistently across",
                "every machine needs a NetworkObject — a NightCreature",
                "or a shared resource node needs one just as much as a",
                "player's fox does.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Three layers, in order: NetworkManager runs the session,",
            "NetworkObject makes a specific thing exist across every",
            "machine, and NetworkBehaviour is where you write the code",
            "that runs on that thing — with the guard properties this",
            "lesson is teaching you to read.",
          ].join("\n"),
        },
        {
          prompt: [
            "A method opens with this guard. What does it guarantee",
            "about the code below it?",
          ].join("\n"),
          code: [
            "if (!IsServer)",
            "{",
            "    return;",
            "}",
            "// ...code that changes something real...",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "The code below only ever runs on the machine "
                + "that's the authoritative server",
              correct: true,
              feedback: [
                "Right. `!IsServer` is true everywhere except the",
                "server, so every non-server machine returns before",
                "reaching the rest of the method. Whatever's below can",
                "assume it's running with server authority.",
              ].join("\n"),
            },
            {
              text: "The code below only runs the very first time the "
                + "method is called",
              correct: false,
              feedback: [
                "This guard says nothing about *when* — it says",
                "nothing about a first call versus a hundredth. It's",
                "checking *which machine* is running the method, every",
                "single time it's called, not counting calls.",
              ].join("\n"),
            },
            {
              text: "The method will throw an error on any client that "
                + "calls it",
              correct: false,
              feedback: [
                "It doesn't throw anything — `return;` is an ordinary,",
                "quiet exit (from 1-3). A client running this method",
                "just stops at that line and moves on; nothing crashes.",
              ].join("\n"),
            },
            {
              text: "The code below runs on the host but never on a "
                + "dedicated server",
              correct: false,
              feedback: [
                "It's the reverse focus: `IsServer` is true on BOTH a",
                "host and a dedicated server — anything that's the",
                "authoritative server, host or not. This guard doesn't",
                "distinguish between those two; `IsHost` is the one",
                "that would.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Read the guard as the bouncer's question, answered",
            "before anything past it runs: \"are you the server?\" A no",
            "means an immediate, quiet `return` — no crash, no",
            "special-casing needed downstream, because everything past",
            "that line only ever executes with server authority.",
          ].join("\n"),
        },
        {
          prompt: [
            "A dedicated server is running Foxfire Valley with no",
            "player attached to that machine at all — just the",
            "server process. On that machine, what are `IsServer` and",
            "`IsHost`?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`IsServer` is true, `IsHost` is false",
              correct: true,
              feedback: [
                "Correct. This machine IS the authoritative server, so",
                "`IsServer` is true. But it's never also a client —",
                "no player is attached to it — so it doesn't meet",
                "`IsHost`'s stricter bar of being server AND client at",
                "once. `IsHost` reads false here.",
              ].join("\n"),
            },
            {
              text: "Both `IsServer` and `IsHost` are true",
              correct: false,
              feedback: [
                "`IsHost` needs this machine to be a client too, and a",
                "dedicated server with no player on it never is one.",
                "`IsServer` alone being true doesn't automatically make",
                "`IsHost` true — that's exactly the gap between the two.",
              ].join("\n"),
            },
            {
              text: "`IsServer` is false, `IsHost` is true",
              correct: false,
              feedback: [
                "This has it backwards. Running the authoritative",
                "server is precisely what makes `IsServer` true. `IsHost`",
                "is the narrower one, needing both server AND client —",
                "and a dedicated server with no attached player isn't",
                "a client at all.",
              ].join("\n"),
            },
            {
              text: "Both are false, since no player is present",
              correct: false,
              feedback: [
                "A player being present has nothing to do with whether",
                "this machine IS the server — it is, so `IsServer` is",
                "true regardless. What's missing for `IsHost` is this",
                "same machine also acting as a client, not a player",
                "existing somewhere in the world.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is exactly the case that separates `IsServer` from",
            "`IsHost`. A dedicated server is the server (`IsServer`",
            "true) but never doubles as a client (`IsHost` false). A",
            "host, by contrast, has both true at once — the shape 5-1",
            "called out as Foxfire's common one, but not the only one",
            "NGO supports.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes a new method on a NetworkBehaviour that",
            "changes a creature's `damage` field, and pastes it in",
            "with no guard at the top at all — not `IsServer`, not",
            "anything. Based on this lesson, what's the concern?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Every machine that has this object will run the "
                + "same change, independently — which invites eight "
                + "different, possibly disagreeing results",
              correct: true,
              feedback: [
                "Exactly the risk this whole lesson is about. With no",
                "guard, the method runs the same on the server and on",
                "every client, each acting on its own local guess. If",
                "even one client's guess differs from the server's, the",
                "camp's story splits across machines — the desync 5-1",
                "warned about, now with a concrete cause.",
              ].join("\n"),
            },
            {
              text: "The script won't compile without a guard present",
              correct: false,
              feedback: [
                "A guard is a design habit, not a compiler requirement",
                "— C# happily compiles a NetworkBehaviour method with no",
                "`if` at the top at all. The danger here is a runtime",
                "one: multiple machines quietly disagreeing, not a",
                "build failure.",
              ].join("\n"),
            },
            {
              text: "Nothing — guards are only needed inside Update, "
                + "never in other methods",
              correct: false,
              feedback: [
                "Guards matter in any method that changes something",
                "meant to be shared truth, not only inside `Update`.",
                "`PlayGrowlSound` and `LogHostStatus` in the walkthrough",
                "guard ordinary methods too, for exactly this reason.",
              ].join("\n"),
            },
            {
              text: "It's fine as long as the method is `private`",
              correct: false,
              feedback: [
                "`private` only controls which *other scripts* can call",
                "this method (1-4) — it says nothing about which",
                "*machines* run it once something does call it. A",
                "private method with no guard still executes",
                "identically on the server and every client.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An unguarded method that changes shared state is a",
            "desync waiting to happen: the exact same code, run",
            "independently by the server and by every client, with no",
            "single machine designated as the authority. The fix is",
            "always the same question this lesson trained: which",
            "guard belongs at the top of this method, given who's",
            "supposed to be allowed to make this change?",
          ].join("\n"),
        },
        {
          prompt: [
            "True or false: `IsOwner` and `IsServer` mean the same "
              + "thing — both ask \"am I in charge here?\"",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "False — IsServer asks about session-wide "
                + "authority, IsOwner asks which machine controls "
                + "this one specific object",
              correct: true,
              feedback: [
                "Right. `IsServer` is a session-wide answer: one",
                "machine is the server, full stop, for everything.",
                "`IsOwner` is per-object: it can be true for a client",
                "on their own fox and false on every other object in",
                "the scene, all at the same time, on that same machine.",
              ].join("\n"),
            },
            {
              text: "True — server authority and object ownership are "
                + "the same concept in NGO",
              correct: false,
              feedback: [
                "They answer different questions at different scopes.",
                "A single machine is the server for the *whole session*",
                "— that's fixed. But ownership is decided *per object*,",
                "and (as 5-5 covers in full) a client can very much own",
                "an object without being the server at all.",
              ].join("\n"),
            },
            {
              text: "True, but only when the machine in question is "
                + "the host",
              correct: false,
              feedback: [
                "Even on the host, the two stay conceptually separate:",
                "the host is the server for every object in the scene,",
                "but it might still not be the *owner* of a particular",
                "client's fox. Being the server never automatically",
                "means owning everything.",
              ].join("\n"),
            },
            {
              text: "False — they're unrelated properties that never "
                + "overlap on the same object",
              correct: false,
              feedback: [
                "They can absolutely both be true at once — a",
                "server-owned object, read from the server's own",
                "machine, has both `IsServer` and `IsOwner` true",
                "together, as the walkthrough's `NightCreature` showed",
                "on the host. They're different questions, not",
                "questions that can never share an answer.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`IsServer` is one fixed fact about the whole session:",
            "exactly one machine is the server. `IsOwner` is decided",
            "separately for every single object, and a full story of",
            "how ownership gets assigned is 5-5's job. For now, keep",
            "them as two different questions asked at two different",
            "scopes — session-wide versus per-object — even when a",
            "given object happens to answer both the same way.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before reading what a NetworkBehaviour method *does*, find",
        "its guard first. `IsServer`, `IsClient`, `IsHost`, or `IsOwner`",
        "at the top tells you which machine the rest of the method is",
        "even allowed to run on.",
        "- If your AI hands you a method that changes shared game",
        "state with no guard at all, ask directly: \"should this run on",
        "every machine, or only the server? What guard is missing?\"",
        "- Keep `IsServer` and `IsHost` straight by asking one",
        "question: is this machine ALSO a client? A dedicated server",
        "answers no; a host answers yes. Don't assume they're",
        "interchangeable just because Foxfire usually runs as host.",
        "- When a script extends `NetworkBehaviour`, expect every 2-2",
        "lifecycle method to still work — plus `OnNetworkSpawn`, which",
        "runs per machine, once this object is real on the network.",
        "Ask \"did this run on the server, a client, or both?\" the same",
        "way you'd ask which machine a guard let through.",
      ].join("\n"),
    },
  ],
};
