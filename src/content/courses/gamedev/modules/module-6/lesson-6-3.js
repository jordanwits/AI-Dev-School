// Lesson 6-3 — Server-Authoritative Gameplay: The Night Wave
// Module 6: Multiplayer Patterns for a Co-op Game
// Integration case study. Assumes 0-1..0-3, all of modules 1-4,
// all of module 5, and 6-1..6-2 in curriculum order:
//   - Rigidbody/collider physics and OnCollisionEnter(Collision)
//     / OnTriggerEnter(Collider) and .gameObject (2-5)
//   - FindFirstObjectByType as the modern reference lookup (2-4)
//   - server/host/client + authority (5-1)
//   - NetworkBehaviour/NetworkObject/IsServer guards (5-2)
//   - NetworkVariable<T>/.Value/.OnValueChanged/server-write
//     default + the "works on host, breaks on client" bug (5-3)
//   - RPCs: [Rpc(SendTo.Server)], the ...Rpc suffix, and the
//     request -> validate -> apply pattern (5-4)
//   - ownership / IsOwner / NetworkTransform (5-5)
//   - Instantiate + NetworkObject.Spawn, the NetworkPrefabs list,
//     and the "only the host sees it" bug (5-6)
//   - StartHost/StartClient connection flow (6-1)
//   - replicate vs derive vs local-only state (6-2)
// Nothing from module 7 (achievements/Steam), 6-4 (late join),
// or 6-5 (testing tools) is used — those are forward references.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C#
// symbol here is a real API. NetworkBehaviour, NetworkVariable<T>,
// .Value, .OnValueChanged, IsServer, OnNetworkSpawn, the unified
// [Rpc(SendTo.Server)] attribute with its required ...Rpc suffix,
// NetworkObject.Spawn(), NetworkObject.Despawn(), Instantiate,
// GetComponent<NetworkObject>(), FindFirstObjectByType<T>(),
// OnCollisionEnter(Collision), GameObject.CompareTag,
// Vector3.Distance, transform.position, [SerializeField],
// Time not used. The ONE editor-half detail kept at recognition
// level is the NetworkPrefabs registration list, named without a
// click-path (per the addendum). Every Debug.Log in the predict-
// output is exact because it comes from the sample's own log call
// plus C#'s int-to-string concatenation, which we control.
//
// Canon: CampHealth (5-3), WaveSpawner (2-x / 5-6), NightCreature
// (named since 1-1, given NetworkBehaviour treatment here for the
// first time — nothing prior showed its body), PlayerGatherer
// (5-5). Resources wood/berries/emberShards, foxes are players.

export default {
  id: "6-3",
  title: "Server-Authoritative Gameplay: The Night Wave",
  minutes: 30,
  objectives: [
    "Follow one co-op fight end to end: spawn, attack, "
      + "damage, death, across host and clients",
    "See how NetworkObject.Spawn, NetworkVariables, RPCs, "
      + "and IsServer guards click into one server-owned loop",
    "Answer \"why can't the client just set the creature's "
      + "health?\" from the architecture, not a rule",
    "Diagnose the classic asymmetric bug: takes no damage on "
      + "clients but dies on the host",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "The sun goes down over Foxfire Valley and the first night",
        "creatures come out of the treeline, heading for the camp. Four",
        "foxes turn to fight. For the next ninety seconds, three things",
        "happen over and over: the wave **spawns** creatures, the",
        "creatures **bite** the camp, and the foxes **hit back** to",
        "bring the creatures down.",
        "",
        "You've read every one of those pieces already — spawning in",
        "5-6, the camp's health as a NetworkVariable in 5-3, the",
        "client-asks-server RPC in 5-4, the `IsServer` guard in 5-2.",
        "This lesson adds no new tool. It shows the whole module-5",
        "toolkit working as one machine, so that when your AI writes a",
        "combat loop you can trace it end to end and say exactly where",
        "each moving part lives.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "One rule ties the entire fight together",
      body: [
        "Every decision that changes shared truth — a creature",
        "spawns, the camp loses health, a creature dies — happens on",
        "**one machine: the server**. Clients don't decide any of it.",
        "They show what the server decided, and when a fox wants to",
        "act, they *ask*. Hold that single sentence and the two",
        "walkthroughs below stop being code and become a story with",
        "one narrator.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The server is the referee, not a player",
        "",
        "Picture a refereed sport. Players run and shout for a foul,",
        "but the score only changes when the **referee** signals it. A",
        "player can scream that they scored; it counts for nothing",
        "until the referee agrees. The referee isn't faster or stronger",
        "than the players — they're just the one everyone has agreed to",
        "trust with the truth.",
        "",
        "In the night wave, the server is that referee: it's the only",
        "one who marks a creature damaged, drops the camp's health, or",
        "calls a creature dead. Here's the seam, though — a real",
        "referee watches the same field the players do, but our server",
        "can't *see* what a fox's screen shows. It only knows what the",
        "fox reports and what it can measure for itself, which is",
        "exactly why every request gets checked before it counts.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Start where the fight starts: the server puts creatures into",
        "the world. Spawning (5-6) is two steps — make the object,",
        "then broadcast it — and only the server does it. Here's the",
        "`WaveSpawner`, now a `NetworkBehaviour` (5-6) so it can spawn",
        "across the network, running on the empty GameObject that",
        "drives the night.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "WaveSpawner.cs — the server puts creatures in the world",
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class WaveSpawner : NetworkBehaviour",
        "{",
        "    [SerializeField] private GameObject creaturePrefab;",
        "    [SerializeField] private Transform[] spawnPoints;",
        "",
        "    public void SpawnWave(int count)",
        "    {",
        "        if (!IsServer) { return; }",
        "        for (int i = 0; i < count; i++)",
        "        {",
        "            Transform point =",
        "                spawnPoints[i % spawnPoints.Length];",
        "            GameObject creature = Instantiate(",
        "                creaturePrefab, point.position,",
        "                point.rotation);",
        "            creature.GetComponent<NetworkObject>()",
        "                .Spawn();",
        "        }",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 11,
          text: "The `IsServer` guard from 5-2: on a client this "
            + "method stops here, so spawning is the server's job "
            + "alone.",
        },
        {
          line: 16,
          text: "`Instantiate` makes the creature — but only in "
            + "*this* machine's copy of the scene. On its own, no "
            + "other machine knows it exists.",
        },
        {
          line: 19,
          text: "`Spawn()` is the broadcast (5-6): now every client "
            + "gets its own copy. Forget this line and only the host "
            + "sees the creatures.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "The creature prefab is registered in the **NetworkPrefabs",
        "list** on your NetworkManager — an editor-half requirement",
        "(5-6) the code above can't show and your AI often forgets to",
        "mention. With that in place, `Spawn()` gives every player a",
        "creature to see. Now read what that creature does once it's",
        "standing in the valley.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "NightCreature — the server side of the fight",
      intro: [
        "This is the creature the spawner just broadcast. Read it",
        "with one question on every method: *which machine is this",
        "running on?* Every real decision here is fenced behind",
        "`if (!IsServer)`, because the server is the referee.",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class NightCreature : NetworkBehaviour",
        "{",
        "    [SerializeField] private int biteDamage = 10;",
        "    private CampHealth camp;",
        "",
        "    public NetworkVariable<int> Health =",
        "        new NetworkVariable<int>(30);",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        if (!IsServer) { return; }",
        "        camp = FindFirstObjectByType<CampHealth>();",
        "    }",
        "",
        "    private void OnCollisionEnter(Collision collision)",
        "    {",
        "        if (!IsServer) { return; }",
        "        if (collision.gameObject.CompareTag(\"Camp\"))",
        "        {",
        "            camp.TakeDamage(biteDamage);",
        "        }",
        "    }",
        "",
        "    public void TakeDamage(int amount)",
        "    {",
        "        if (!IsServer) { return; }",
        "        Health.Value = Health.Value - amount;",
        "        if (Health.Value <= 0)",
        "        {",
        "            NetworkObject.Despawn();",
        "        }",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [4, 10],
          title: "What it is, what it remembers",
          text: [
            "`NightCreature` is a `NetworkBehaviour` (5-2), so it exists",
            "across the network and can hold replicated state. It",
            "remembers three things: a `biteDamage` number tuned in the",
            "Inspector (2-3), a `camp` reference it looks up, and",
            "`Health` — a `NetworkVariable<int>` starting at `30` (5-3).",
            "That `Health` is the creature's slice of shared truth: one",
            "value, mirrored onto every player's screen.",
          ].join("\n"),
        },
        {
          lines: [9, 10],
          title: "Who may write Health? The server (5-3's default)",
          text: [
            "Nothing on these two lines states a write permission, and",
            "that silence is the answer you learned in 5-3: a",
            "NetworkVariable is **server-write by default**. So only",
            "the server may set `Health.Value`; a client that tries is",
            "refused. Every method below that touches `Health` will",
            "therefore be a server-only method — watch the guards line",
            "up with the permission.",
          ].join("\n"),
        },
        {
          lines: [12, 16],
          title: "On spawn, the server finds the camp once",
          text: [
            "`OnNetworkSpawn` runs when the creature comes alive on the",
            "network (5-2's networked `Start`). Line 14 bails on any",
            "non-server machine, so line 15 runs on the server only:",
            "it looks up the `CampHealth` with `FindFirstObjectByType`",
            "(2-4). Doing this **once** on spawn — not every frame — is",
            "the cheap, correct use of that lookup. Clients skip it",
            "because they never damage the camp; only the referee does.",
          ].join("\n"),
        },
        {
          lines: [18, 25],
          title: "The bite: physics on the server damages the camp",
          text: [
            "`OnCollisionEnter` fires when the creature physically hits",
            "something (2-5) — and needs a Rigidbody and colliders to",
            "fire at all, the editor-half checklist from 2-5. Line 20",
            "fences it to the server; line 21 checks the thing it hit",
            "was tagged `Camp`; and if so, line 23 calls the very",
            "`TakeDamage` you read on `CampHealth` in 5-3. That server",
            "write to the camp's health then replicates to every fox's",
            "health bar automatically.",
          ].join("\n"),
        },
        {
          lines: [20, 20],
          title: "Why the collision must be server-only",
          text: [
            "This guard is easy to miss and important. Each machine runs",
            "its own physics, so without line 20, all four foxes' copies",
            "of the creature would each fire `OnCollisionEnter` and each",
            "try to damage the camp — the bite landing four times over,",
            "or on machines that can't even write the camp's health.",
            "One referee, one bite.",
          ].join("\n"),
        },
        {
          lines: [27, 35],
          title: "Taking damage — and dying — on the server",
          text: [
            "`TakeDamage` is how the creature loses health. Line 29",
            "guards it to the server; line 30 subtracts (a server write",
            "to `Health` that 5-3 replicates everywhere). Line 31 then",
            "checks for death: at zero or below, line 33 calls",
            "`Despawn()` — the mirror of `Spawn()`, which removes the",
            "creature from every machine at once (5-6). The decision to",
            "die is made in exactly one place.",
          ].join("\n"),
        },
        {
          lines: [27, 27],
          title: "One thread left dangling: who calls TakeDamage?",
          text: [
            "`TakeDamage` is server-only and it's what a fox's attack",
            "needs to reach — but a fox runs on a *client*, which can't",
            "call a server-only method directly and have it count. This",
            "is the exact locked door from 5-3's altar: the client has",
            "to *ask*. The second walkthrough is that ask, and it's",
            "where the client side of the fight begins.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "The trap of a combat loop like this is that the host and a",
        "client see different things, and you're usually staring at",
        "one console. Claude Code with the Unity MCP can enter play",
        "mode and read the Editor console for you, and paired with a",
        "second instance it can watch the client's log too — so you",
        "can ask \"did the *client's* creature lose health, or only",
        "the host's?\" and get both answers at once. That one question",
        "separates a replication bug from a permission bug fast.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The fox hits back — from a client, through the server",
        "",
        "A fox presses attack on its own machine — a client. It can't",
        "just run `creature.TakeDamage(10)`: that method is server-only",
        "and a client writing the creature's `Health` gets rejected",
        "(the 5-3 fingerprint). So the client does what 5-4 taught — it",
        "sends a **server RPC**, a request the server runs and checks.",
        "Read the request slip end to end.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "The attack request — client side, request to result",
      intro: [
        "The call *starts* on the client and its BODY runs on the",
        "server (5-4). This is the same `NightCreature` class as above",
        "— `Health` and `TakeDamage` still live in it; here's the RPC",
        "a fox's attack calls, plus the client-side line that fires it.",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class NightCreature : NetworkBehaviour",
        "{",
        "    [SerializeField] private float attackRange = 2f;",
        "",
        "    // Health and TakeDamage from the first listing",
        "    // are still part of this same class.",
        "",
        "    [Rpc(SendTo.Server)]",
        "    public void RequestAttackRpc(",
        "        Vector3 foxPosition, int damage)",
        "    {",
        "        if (Health.Value <= 0) { return; }",
        "        float distance = Vector3.Distance(",
        "            transform.position, foxPosition);",
        "        if (distance > attackRange) { return; }",
        "        TakeDamage(damage);",
        "    }",
        "}",
        "",
        "// PlayerGatherer runs this on the CLIENT the moment",
        "// a fox presses attack near a creature:",
        "creature.RequestAttackRpc(",
        "    transform.position, foxDamage);",
      ].join("\n"),
      steps: [
        {
          lines: [11, 13],
          title: "The attribute and suffix that make it a request",
          text: [
            "`[Rpc(SendTo.Server)]` (5-4) means the body of this method",
            "runs on the **server**, no matter which client calls it.",
            "The `Rpc` suffix on `RequestAttackRpc` is required by NGO",
            "and is your fastest on-sight tell that this is a message",
            "crossing the wire, not an ordinary local call. It carries",
            "`foxPosition` and `damage` as its slip.",
          ].join("\n"),
        },
        {
          lines: [15, 15],
          title: "Validate, guard one: is the creature still alive?",
          text: [
            "Everything from here runs on the server. First check: if",
            "`Health.Value` is already zero or less, the creature is",
            "dead — `return` and ignore the request. A late or",
            "duplicate attack can't damage a corpse or double-count a",
            "kill. This is the request -> **validate** -> apply shape",
            "from 5-4, and validation always comes before the change.",
          ].join("\n"),
        },
        {
          lines: [16, 18],
          title: "Validate, guard two: is the fox actually in range?",
          text: [
            "`Vector3.Distance` measures from the creature's own",
            "`transform.position` to the `foxPosition` the client sent.",
            "If that's farther than `attackRange`, the request is",
            "rejected. Notice what the server refuses to do: take the",
            "client's word that it was close enough. A modified client",
            "could send any position — the server measures for itself",
            "(the cheat smell from 5-4).",
          ].join("\n"),
        },
        {
          lines: [19, 19],
          title: "Apply: only now does damage land",
          text: [
            "Both guards passed, so line 19 calls `TakeDamage(damage)` —",
            "the server-only method from the first walkthrough. Because",
            "we're already on the server, that call is allowed: it",
            "writes `Health.Value`, which replicates to every client,",
            "and may trigger the death `Despawn`. The RPC's whole job",
            "was to get a *checked* request safely to this one line.",
          ].join("\n"),
        },
        {
          lines: [24, 26],
          title: "Where the call actually starts: on the client",
          text: [
            "This is the client-side line, inside `PlayerGatherer` (5-5),",
            "run the instant the fox presses attack. It looks like an",
            "ordinary method call, but because of the attribute on line",
            "11, it doesn't run here — it packages `transform.position`",
            "and `foxDamage` and sends them to the server, which runs",
            "the body. Nothing about the creature's health changes on",
            "this machine yet.",
          ].join("\n"),
        },
        {
          lines: [11, 19],
          title: "The round trip, and how the client sees the result",
          text: [
            "Request: the client calls `RequestAttackRpc` with where it",
            "stands and how hard it hits. Validate: the server checks",
            "alive, then range, with its own measurements. Apply: a",
            "surviving request calls `TakeDamage`, the server writes",
            "`Health`, and 5-3 takes over — the new value replicates and",
            "each machine's `OnValueChanged` repaints the health bar.",
            "The client never wrote the health; it asked, the server",
            "decided, and the result came back on its own.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// NightCreature subscribes this in OnNetworkSpawn on",
        "// EVERY machine; it logs whenever Health changes:",
        "private void HandleHealthChanged(int previous,",
        "    int current)",
        "{",
        "    Debug.Log(\"Creature health is now \" + current);",
        "}",
        "",
        "// Health starts at 30. attackRange is 2f. The",
        "// creature sits at (0,0,0); the fox at (1,0,0).",
        "// A CLIENT presses attack, dealing 10 damage:",
        "creature.RequestAttackRpc(",
        "    new Vector3(1, 0, 0), 10);",
      ].join("\n"),
      prompt: [
        "The client calls the attack RPC a single time. On its own",
        "separate machine, watching its own console, what does the",
        "**client** print?",
      ].join("\n"),
      choices: [
        {
          text: "`Creature health is now 20`",
          correct: true,
          feedback: [
            "Right. The RPC body runs on the server: `Health` is `30`",
            "(alive), the fox at distance `1` is within the `2f` range,",
            "so `TakeDamage(10)` writes `Health.Value = 20`. Netcode",
            "replicates `20` to the client, whose `OnValueChanged`",
            "fires and logs it — without the client ever writing the",
            "value itself.",
          ].join("\n"),
        },
        {
          text: "Nothing — the client only sent a request, it "
            + "didn't change any health",
          correct: false,
          feedback: [
            "This is the central misconception. `OnValueChanged`",
            "doesn't fire because a machine *changed* the value — it",
            "fires because the value changed *on that machine*. The",
            "server's write replicated to the client, so the client's",
            "mirror became `20` and its handler ran, even though the",
            "client only ever asked.",
          ].join("\n"),
        },
        {
          text: "`Creature health is now 30`",
          correct: false,
          feedback: [
            "This treats the client's `Health` as a separate copy stuck",
            "at its starting value. It isn't — it's one replicated",
            "value (5-3). When the server sets it to `20`, the client's",
            "mirror becomes `20` too, and that's what the handler logs.",
          ].join("\n"),
        },
        {
          text: "`Creature health is now 10`",
          correct: false,
          feedback: [
            "`10` is the *damage amount*, an argument to the RPC — not",
            "the result. What replicates is the new `Health.Value`,",
            "which is `30 - 10 = 20`. The client sees the resulting",
            "value, never the number that was subtracted.",
          ].join("\n"),
        },
      ],
      explanation: [
        "This is the whole lesson in one trace. The attack is a",
        "*request* (5-4): its body runs on the server, which",
        "validates and then writes `Health.Value = 20`. That write is",
        "*state* (5-3): Netcode mirrors `20` to every client and",
        "fires each machine's `OnValueChanged`. So the client, which",
        "did no arithmetic and wrote nothing, still prints `Creature",
        "health is now 20` — because it asked, the server decided,",
        "and the decision replicated back. Request carries the",
        "moment; the NetworkVariable carries the result.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Read the whole loop as one sentence",
        "",
        "Put the pieces in order and the fight is one line: **the",
        "server spawns the creatures, the server's physics bites the",
        "camp, a fox's client asks the server to deal damage, the",
        "server checks and applies it, and every change replicates",
        "back so all four screens agree.** Spawn, NetworkVariable, RPC,",
        "guard — each did the one job you learned it for, and together",
        "they make a loop no client can fake.",
        "",
        "That's the answer to the question every new netcode dev asks:",
        "*why can't the client just set the creature's health?* Because",
        "if any client could, four machines would each have their own",
        "idea of that number, and the first fox to modify their game",
        "would one-shot every creature in the valley. One writer, many",
        "readers isn't an imposed rule — it's the only arrangement",
        "where the game stays the same game on every screen.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "In the night wave, which tool carries each thing — the",
            "creature's *current health* that every screen must show,",
            "versus the *fox pressed attack* moment?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Health is a NetworkVariable (replicated state); "
                + "the attack is an RPC (a one-time request)",
              correct: true,
              feedback: [
                "Exactly. State that everyone should see and can check",
                "later — the creature's health — is a NetworkVariable",
                "(5-3). A thing that happened once and needs a decision",
                "— a fox pressed attack — is an RPC (5-4). The loop uses",
                "each for the job it fits.",
              ].join("\n"),
            },
            {
              text: "Both are NetworkVariables — the attack is just a "
                + "bool that flips true",
              correct: false,
              feedback: [
                "An attack is a *moment*, not a lasting value. Modeling",
                "it as a bool you flip leaves you with a value that has",
                "to be reset and can be missed — exactly the mismatch",
                "5-4 warns about. A one-time request is an RPC's job.",
              ].join("\n"),
            },
            {
              text: "Both are RPCs — the server sends the health to "
                + "each client with a client RPC every frame",
              correct: false,
              feedback: [
                "You *could* hand-send health with RPCs, but that's",
                "re-inventing what a NetworkVariable does for free, and",
                "doing it every frame is the bandwidth waste 6-2 flags.",
                "Health is state — declare it once as a NetworkVariable",
                "and let it replicate.",
              ].join("\n"),
            },
            {
              text: "Health is an RPC and the attack is a "
                + "NetworkVariable",
              correct: false,
              feedback: [
                "This has them backwards. The lasting value every screen",
                "displays (health) is the NetworkVariable; the momentary",
                "event that triggers a decision (the attack) is the RPC.",
                "Swapping them fights the grain of both tools.",
              ].join("\n"),
            },
          ],
          explanation: [
            "State versus moments, the split from 5-4. The creature's",
            "health is state — a NetworkVariable everyone reads. The",
            "fox's attack is a moment — an RPC the server reacts to",
            "once, deciding what state, if any, should change.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI's wave code runs, but only the **host** sees any",
            "night creatures — every client's valley is empty. Reading",
            "the spawn, which line is the problem?",
          ].join("\n"),
          code: [
            "public void SpawnWave(int count)",
            "{",
            "    if (!IsServer) { return; }",
            "    GameObject creature = Instantiate(",
            "        creaturePrefab, point.position,",
            "        point.rotation);",
            "    // creature.GetComponent<NetworkObject>()",
            "    //     .Spawn();  <-- commented out",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "The `Spawn()` call is missing, so the creature "
                + "exists only in the host's scene",
              correct: true,
              feedback: [
                "Right — this is 5-6's signature bug. `Instantiate`",
                "makes the object locally, but only `NetworkObject",
                ".Spawn()` broadcasts it so every client gets a copy.",
                "Without it, the host (who ran the code) has a creature",
                "and nobody else does. \"Only the host sees it\" points",
                "straight at a missing Spawn.",
              ].join("\n"),
            },
            {
              text: "The `IsServer` guard is wrong — it should be "
                + "`IsClient` so clients spawn too",
              correct: false,
              feedback: [
                "Spawning is a server-only job, so the guard is correct",
                "as written. If every client spawned its own creatures,",
                "you'd get four times too many, each unknown to the",
                "others. The fix isn't letting clients spawn — it's",
                "having the server *broadcast* with `Spawn()`.",
              ].join("\n"),
            },
            {
              text: "`Instantiate` should be called on every client "
                + "separately",
              correct: false,
              feedback: [
                "Calling `Instantiate` on each client would make",
                "four disconnected creatures that don't share health or",
                "position — the opposite of one networked object. The",
                "server instantiates once and `Spawn()` gives everyone",
                "their synced copy.",
              ].join("\n"),
            },
            {
              text: "The creature prefab needs a NetworkVariable "
                + "before it can spawn",
              correct: false,
              feedback: [
                "A NetworkVariable syncs a *value*; it has nothing to do",
                "with whether the object appears on clients. What makes",
                "an object exist across the network is a NetworkObject",
                "component plus the `Spawn()` call that broadcasts it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Only the host sees it\" is the fingerprint of",
            "`Instantiate` without `Spawn()` (5-6). The local copy is",
            "real on the machine that made it; the broadcast that gives",
            "every client a synced copy is the `Spawn()` you skipped.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate reports: \"When I host, my fox kills creatures",
            "fine. When I join my friend's game as a **client** and",
            "attack, the creature takes no damage — but it still dies",
            "if the host attacks it.\" Which piece is miswired?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The client applies damage locally (writing "
                + "Health, or calling the server-only TakeDamage "
                + "directly) instead of sending a server RPC",
              correct: true,
              feedback: [
                "That's the exact fingerprint. `Health` is server-write",
                "(5-3), so a client's direct change is rejected — but",
                "the host doubles as the server, so *its* change lands.",
                "Works on host, dead on client. The fix is the second",
                "walkthrough's shape: the client sends",
                "`RequestAttackRpc`, and the server applies the damage.",
              ].join("\n"),
            },
            {
              text: "The creature prefab isn't in the NetworkPrefabs "
                + "list",
              correct: false,
              feedback: [
                "That bug looks different: an unregistered prefab means",
                "the creature never appears on clients *at all* (5-6),",
                "not \"appears and takes no damage.\" Here the client can",
                "see and target the creature — the damage just doesn't",
                "stick, which is a write-permission problem.",
              ].join("\n"),
            },
            {
              text: "`OnValueChanged` isn't subscribed on the client, "
                + "so the client can't damage it",
              correct: false,
              feedback: [
                "A missing subscription would only stop the health *bar*",
                "from repainting on the client — the value would still",
                "change and the creature would still die everywhere. The",
                "symptom here is no damage at all from the client, which",
                "is about who's allowed to write, not who's listening.",
              ].join("\n"),
            },
            {
              text: "`attackRange` is set too small, so the hit never "
                + "connects",
              correct: false,
              feedback: [
                "Too small a range would fail for the host too — it",
                "wouldn't be host-works/client-fails. An asymmetry",
                "between host and client is almost always a permission",
                "or authority problem, not a tuning value both share.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Works on the host, breaks on the client\" is the classic",
            "tell from 5-3: the host is secretly the server, so a write",
            "or server-only call it does succeeds, while the client's",
            "identical action is refused. The cure is always the same —",
            "route the client's action through a server RPC that does",
            "the writing.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why does `OnCollisionEnter` in `NightCreature` open with",
            "`if (!IsServer) return;` before damaging the camp?",
          ].join("\n"),
          code: [
            "private void OnCollisionEnter(Collision collision)",
            "{",
            "    if (!IsServer) { return; }",
            "    if (collision.gameObject.CompareTag(\"Camp\"))",
            "    {",
            "        camp.TakeDamage(biteDamage);",
            "    }",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Every machine runs its own physics, so without "
                + "the guard each client's copy would damage the "
                + "camp too — the bite would count several times",
              correct: true,
              feedback: [
                "Right. The creature exists on every machine, and each",
                "runs collisions independently. Only the server may",
                "write the camp's health anyway (5-3), so fencing the",
                "collision to the server means one bite, decided once —",
                "not four foxes' machines each reporting the same hit.",
              ].join("\n"),
            },
            {
              text: "`OnCollisionEnter` only compiles inside a guard "
                + "like this",
              correct: false,
              feedback: [
                "The guard is a runtime check, not a compile",
                "requirement — `OnCollisionEnter` compiles fine without",
                "it. The reason it's there is correctness: keep the",
                "camp-damaging decision on the one machine that's",
                "allowed to make it.",
              ].join("\n"),
            },
            {
              text: "Clients can't detect collisions at all, so the "
                + "guard skips dead code",
              correct: false,
              feedback: [
                "Clients absolutely detect collisions — that's the",
                "problem the guard solves, not a non-issue. If clients",
                "couldn't collide, no guard would be needed; it's there",
                "precisely because they *do*, and they must not act on",
                "it.",
              ].join("\n"),
            },
            {
              text: "It makes the collision replicate to other "
                + "machines automatically",
              correct: false,
              feedback: [
                "A guard doesn't replicate anything — it only decides",
                "whether the code below runs on this machine. What",
                "replicates is the *result*: the server's write to the",
                "camp's `Health` NetworkVariable, which syncs on its",
                "own (5-3).",
              ].join("\n"),
            },
          ],
          explanation: [
            "Physics runs on every machine, so a collision handler that",
            "changes shared state must be fenced to the server, or the",
            "same event fires on every client and the effect multiplies.",
            "The guard makes the referee the only one who calls the",
            "bite.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI proposes: \"To make attacks feel snappy, let the",
            "client subtract the creature's health right away and tell",
            "the server afterward.\" For Foxfire, what's the risk?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The client would be deciding shared truth the "
                + "server should own — the write gets rejected, and "
                + "a modified client could fake any damage",
              correct: true,
              feedback: [
                "Right. The creature's health is shared state with one",
                "authoritative writer (5-3). Letting the client subtract",
                "it first means either the write is refused (it's",
                "server-owned) or, if permission were loosened, any",
                "client could claim arbitrary damage. Snappy isn't worth",
                "handing the referee's whistle to every player.",
              ].join("\n"),
            },
            {
              text: "Nothing — it's fine because the client tells the "
                + "server afterward",
              correct: false,
              feedback: [
                "\"Tell the server afterward\" is a report, not a",
                "request — the trap from 5-4. The server can't un-ring",
                "a bell a client already rang, and it has no way to",
                "verify the claim. The decision has to happen on the",
                "server *before* the change, not after.",
              ].join("\n"),
            },
            {
              text: "It only breaks if there are more than eight "
                + "players",
              correct: false,
              feedback: [
                "Player count isn't the issue — the authority problem",
                "exists with two players just as much as eight. Even one",
                "client deciding shared state it shouldn't own is enough",
                "to desync the creature's health or enable cheating.",
              ].join("\n"),
            },
            {
              text: "Client-side prediction like this is impossible in "
                + "Netcode",
              correct: false,
              feedback: [
                "Predicting a result locally for responsiveness is a real",
                "technique — but it's advanced, and it still keeps the",
                "server authoritative and *reconciles* to the server's",
                "answer. The naive \"decide locally, tell the server",
                "later\" version here throws that authority away, which",
                "is the risk.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Responsiveness is a real goal, but not by moving the",
            "decision off the server. In a co-op game you still keep",
            "the server as the one writer of shared health; the honest",
            "path is the RPC round trip, and if you later want it to",
            "feel instant, that's server-authoritative prediction, not",
            "letting the client decide.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- For any combat or interaction your AI writes, trace the",
        "**four beats out loud**: who spawns it, who decides the",
        "damage, what state replicates, and what the client only",
        "*asks* for. If the client is deciding a beat the server",
        "should own, hand the code back.",
        "- When something **works when you host but not when a friend",
        "joins**, suspect a client writing server-owned state before",
        "anything else. Ask: \"is any client here changing a",
        "NetworkVariable or calling a server-only method directly,",
        "instead of sending a server RPC?\"",
        "- If **only the host sees** spawned creatures, look for",
        "`Instantiate` without a following `Spawn()` — and confirm",
        "the prefab is in the NetworkPrefabs list, the editor-half",
        "step your AI won't remember to mention.",
        "- Make your AI put the `IsServer` guard on any collision or",
        "hit handler that changes shared state. Every machine runs",
        "physics; without the guard, the same bite counts on all of",
        "them. Ask: \"which machine is this handler running on, and",
        "should it be?\"",
      ].join("\n"),
    },
  ],
};
