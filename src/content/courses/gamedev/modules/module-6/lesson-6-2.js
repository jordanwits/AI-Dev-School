// Lesson 6-2 — Syncing the World (Without Syncing Everything)
// Module 6: Multiplayer Patterns for a Co-op Game
// Assumes 0-1..0-3, all of module 1, module 2 (MonoBehaviour and
// the lifecycle 2-2, [SerializeField] 2-3), module 3, module 4,
// and module 5 (5-1 roles/authority, 5-2 NetworkBehaviour/
// NetworkObject/the guards/OnNetworkSpawn, 5-3 NetworkVariable/
// .Value/.OnValueChanged, 5-4 RPCs as the way a client asks the
// server to act, 5-5 ownership/IsOwner and owner- vs server-
// authoritative movement, 5-6 Spawn()/the NetworkPrefabs list) and
// 6-1 (the connection flow: StartHost/StartClient, the player
// prefab auto-spawning per connection). Per the curriculum brief,
// THIS lesson is where NetworkTransform's sync settings,
// interpolation, and tick rate are first introduced — so all
// three get full definitions at first use here, not assumed.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C#
// symbol used is a real NGO 2.x API already in the addendum's
// safe list or established in 5-3 — NetworkBehaviour,
// NetworkVariable<T>, .Value, .OnValueChanged, OnNetworkSpawn,
// IsOwner. No RPC attribute appears (not this lesson's topic).
// NetworkTransform is named only as a component you configure in
// the Inspector (editor-half, recognition level, per the
// addendum's editor-menu convention) — no specific field names are
// invented; the prose says the exact field labels vary by Unity/
// NGO version and to confirm in the Inspector. Debug.Log output in
// the predict-output is exact because it comes from the sample's
// own Debug.Log call and a plain ternary we control completely.
//
// Canon check: reuses 5-3's EXACT CampHealth class and its
// Health field verbatim (not a parallel component) — this
// lesson extends that same script with a UI reference and a
// local camera reference to make the three buckets concrete.
// ResourceNode depletion (3-5, 2-5), foxes, WaveSpawner
// mentioned at recognition only (5-6). No new parallel systems
// invented.

export default {
  id: "6-2",
  title: "Syncing the World",
  minutes: 24,
  objectives: [
    "Sort any piece of game state into one of three buckets: "
      + "replicate, derive, or local-only",
    "Explain why deriving a value locally is cheaper and just "
      + "as correct as replicating it separately",
    "Read NetworkTransform's sync settings and interpolation as "
      + "editor-half tuning for the state that DOES replicate",
    "Recognize the smell of an AI syncing per-frame cosmetics "
      + "that should never have left the local machine",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Lesson 5-3 gave you `NetworkVariable<int> Health` — one",
        "number, mirrored onto every machine, so the camp's health",
        "bar drops in step for everyone. That felt like magic, so",
        "it's tempting to reach for the same trick on *everything*:",
        "camera shake, footstep dust, which button your cursor is",
        "hovering. Your AI will happily wire all of it into",
        "NetworkVariables or a NetworkTransform, because nothing in",
        "the syntax stops it.",
        "",
        "Nothing stops it, but something should. Every replicated",
        "value is a message sent over the network, on a schedule,",
        "to every connected machine. Sync ten values a fight only",
        "needed one for, and you've built a game that feels laggy",
        "the moment a second player joins — not because Netcode is",
        "slow, but because you asked it to carry weight it never",
        "needed to carry.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Bandwidth is a budget, same as frame time",
      body: [
        "Lesson 8-2 covers the *frame* budget properly — 16.6",
        "milliseconds per frame at 60fps. Multiplayer adds a second",
        "budget on top: how many bytes you can send per second",
        "before players see stutter and rubber-banding. Every",
        "replicated value spends from it, all game long. This",
        "lesson is about deciding what's worth spending it on.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Three buckets, one question each",
        "",
        "Think about what you'd pay movers to truck to a new",
        "apartment. Your couch goes — nobody can rebuild it from",
        "scratch at the new place. A half-used can of wall paint",
        "doesn't: you note the color code and buy a fresh can near",
        "the new place, cheaper than shipping the old one. And the",
        "mental map of which cupboard holds the mugs in your *old*",
        "kitchen never travels at all — it's only useful in a",
        "kitchen you're leaving behind.",
        "",
        "Every piece of game state sorts the same way. Ask: *does",
        "every machine need to be told this value directly, can it",
        "work the value out from something it already has, or does",
        "it only matter on the one machine it lives on?* That",
        "question sorts state into three buckets.",
        "",
        "- **Replicate** (the couch). The value is a fact about the",
        "shared game world, and no machine can work it out on its",
        "own — it has to be told. The camp's health. Whether a",
        "resource node is empty. These are the NetworkVariables from",
        "5-3.",
        "- **Derive** (the paint color code). The value can be",
        "*computed* on each machine from something that already",
        "replicated. A health bar's color when health drops low",
        "doesn't need its own network message — every machine already",
        "has the replicated health number and can work out the color",
        "itself.",
        "- **Local-only** (the old kitchen's cupboard map). The value",
        "only matters to the one machine it lives on. Your camera",
        "position. Which item you've got highlighted in your own",
        "inventory. Nobody else's screen reads it, so it never goes",
        "near the network.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Foxfire state", "Bucket", "Why"],
      rows: [
        [
          "`CampHealth` (the shared value)",
          "Replicate",
          "Every player's fight depends on the same number; no "
            + "machine can guess it",
        ],
        [
          "A `ResourceNode`'s depleted flag",
          "Replicate",
          "Whether the node is empty must agree everywhere, or "
            + "two foxes both think they can gather it",
        ],
        [
          "Health bar fill color (green/red)",
          "Derive",
          "Computable from the already-replicated health value; "
            + "sending it too would double the cost for nothing new",
        ],
        [
          "A fox's world position",
          "Replicate (smoothed)",
          "Other players must see roughly where you are — but "
            + "smoothed between updates, not resent every frame",
        ],
        [
          "Your own camera's position",
          "Local-only",
          "Nobody else's screen ever looks through your camera",
        ],
        [
          "Which inventory slot you're hovering",
          "Local-only",
          "Cosmetic state for the one person looking at their "
            + "own UI; it changes nothing anyone else sees",
        ],
      ],
      caption: [
        "Same test every time: does another machine need to be",
        "*told* this, or can it work the value out on its own?",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Derive",
      body: [
        "A value is **derived** when you calculate it locally, on",
        "each machine, from state that's already there — instead of",
        "sending the value itself over the network. The health",
        "bar's color is derived from `Health.Value`: every machine",
        "already has that int, so every machine runs the same `if`",
        "and lands on the same color, for zero extra network cost.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## One replicated int, everything else figured out locally",
        "",
        "Here's `CampHealth` again — the same NetworkBehaviour",
        "from 5-3, now with a UI reference and a camera reference",
        "added. It still has exactly one NetworkVariable. Watch",
        "how the color and the camera never need one of their own —",
        "one *replicates*, one *derives*, one stays *local-only*.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "CampHealth: three fields, three buckets",
      intro: [
        "Read for the buckets, not the syntax — you already know",
        "NetworkVariable, OnValueChanged, and IsOwner from module 5.",
        "This time, ask which bucket each field and method belongs",
        "to as you go.",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "using UnityEngine.UI;",
        "",
        "public class CampHealth : NetworkBehaviour",
        "{",
        "    public NetworkVariable<int> Health =",
        "        new NetworkVariable<int>(100);",
        "",
        "    [SerializeField] private Image healthBar;",
        "    [SerializeField] private Transform localCamera;",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        Health.OnValueChanged += HandleHealthChanged;",
        "        RefreshBar(Health.Value);",
        "    }",
        "",
        "    private void HandleHealthChanged(int previous, "
          + "int current)",
        "    {",
        "        RefreshBar(current);",
        "    }",
        "",
        "    private void RefreshBar(int current)",
        "    {",
        "        healthBar.fillAmount = current / 100f;",
        "        healthBar.color = current > 30",
        "            ? Color.green",
        "            : Color.red;",
        "    }",
        "",
        "    private void Update()",
        "    {",
        "        if (!IsOwner || localCamera == null)",
        "        {",
        "            return;",
        "        }",
        "        localCamera.position = transform.position",
        "            + new Vector3(0f, 6f, -8f);",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [7, 8],
          title: "Bucket 1: Health replicates",
          text: [
            "`Health` is the same `NetworkVariable<int>` from 5-3,",
            "unchanged. This is the one value in the whole component",
            "that genuinely needs to be told to every machine — every",
            "fox's fight depends on the same number, and no machine",
            "could guess it on its own.",
          ].join("\n"),
        },
        {
          lines: [10, 11],
          title: "Two fields, two very different jobs",
          text: [
            "`healthBar` is the UI bar image; `localCamera` is this",
            "player's own camera rig. Neither is a NetworkVariable —",
            "both are plain `[SerializeField]` references (2-3),",
            "wired in the Inspector on each machine. Watch which one",
            "gets touched by replicated data below, and which never",
            "does.",
          ].join("\n"),
        },
        {
          lines: [13, 17],
          title: "The familiar subscribe-and-paint-once pattern",
          text: [
            "`OnNetworkSpawn` subscribes `HandleHealthChanged` to",
            "`Health.OnValueChanged` and paints the bar once from the",
            "current value — straight out of 5-3's walkthrough,",
            "unchanged. This runs on every machine, including one",
            "that just joined late: it reads whatever `Health.Value`",
            "already is.",
          ].join("\n"),
        },
        {
          lines: [24, 30],
          title: "Bucket 2: the color derives",
          text: [
            "`RefreshBar` sets `fillAmount` from `current` directly —",
            "that's just displaying the replicated number. But look",
            "at line 27: the color is decided by an `if`-like ternary",
            "run *locally*, on whichever machine `RefreshBar` executes",
            "on. No `NetworkVariable<Color>` exists anywhere. Every",
            "machine has `current` (it replicated) and runs the same",
            "comparison, so every machine lands on the same color —",
            "for free.",
          ].join("\n"),
        },
        {
          lines: [32, 40],
          title: "Bucket 3: the camera never leaves this machine",
          text: [
            "`Update` moves `localCamera` to trail behind this fox.",
            "Line 34's guard, `if (!IsOwner ...)`, means this only",
            "runs on the machine that owns this fox (5-5) — so each",
            "player only ever moves their *own* camera. This value",
            "never touches a NetworkVariable, never gets an RPC, never",
            "leaves the machine it's computed on. Nobody else's screen",
            "has any use for where your camera sits.",
          ].join("\n"),
        },
        {
          lines: [1, 41],
          title: "Same component, three buckets, one network message",
          text: [
            "Step back and count: this whole script sends exactly",
            "one thing over the network — `Health`. The color and",
            "the camera both look like state, both change every time",
            "health changes or every frame, and neither costs a",
            "single byte of network traffic. That's the mindset shift:",
            "most of what *looks* synced is actually derived or local.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Inside CampHealth, RefreshBar now also logs a "
          + "label:",
        "private void RefreshBar(int current)",
        "{",
        "    string label = current > 30 ? \"green\" : \"red\";",
        "    Debug.Log(\"Bar color set to \" + label);",
        "}",
        "",
        "// The SERVER runs this line once, starting at full "
          + "(100):",
        "Health.Value = 20;",
      ].join("\n"),
      prompt: [
        "The server sets `Health.Value` to `20`. A connected",
        "**client**, which never runs that assignment, is watching",
        "its own console. What does the client's console print?",
      ].join("\n"),
      choices: [
        {
          text: "`Bar color set to red`",
          correct: true,
          feedback: [
            "Right. The server's write replicates `20` to the",
            "client, `OnValueChanged` fires on the client too, and",
            "the client runs its own copy of `RefreshBar(20)`. Since",
            "`20 > 30` is false, `label` is `\"red\"` — on the client,",
            "computed locally, even though the client never touched",
            "`Health.Value` directly.",
          ].join("\n"),
        },
        {
          text: "Nothing — only the server ran that line of code",
          correct: false,
          feedback: [
            "Only the server ran `Health.Value = 20;` — but",
            "`RefreshBar` isn't that line. `RefreshBar` runs from",
            "`HandleHealthChanged`, which fires on every machine when",
            "the replicated value changes, including the client. The",
            "client computes and logs its own color independently.",
          ].join("\n"),
        },
        {
          text: "`Bar color set to green`",
          correct: false,
          feedback: [
            "This would be true if `Health.Value` were still `100`.",
            "But the server just set it to `20`, that change",
            "replicates to the client, and `20 > 30` is false — so",
            "the client's own `RefreshBar` computes `\"red\"`, not",
            "`\"green\"`.",
          ].join("\n"),
        },
        {
          text: "An error — `label` isn't a NetworkVariable, so it "
            + "can't reach the client",
          correct: false,
          feedback: [
            "`label` doesn't need to be a NetworkVariable, and",
            "nothing here sends it over the network. It's a plain",
            "local `string`, computed fresh on whichever machine",
            "`RefreshBar` runs on — including the client, once",
            "`Health` replicates and triggers its own call.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The only thing that crossed the network is `Health.Value`",
        "becoming `20`. Everything downstream of that — the",
        "ternary, the `label` string, the `Debug.Log` — reruns",
        "independently on every machine that received the change,",
        "including the client. That's derivation: one replicated",
        "number, the same local computation everywhere, and the",
        "log line appears on the client's console without the",
        "client ever running `Health.Value = 20;` itself.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The state that DOES need to replicate isn't free either",
        "",
        "Here's where the moving-truck picture breaks down: a couch",
        "is loaded once, on one moving day. Replicated game state",
        "keeps re-sending for as long as the game runs, so even",
        "state that's genuinely in the replicate bucket has a cost",
        "every time it changes — a cost worth shrinking.",
        "",
        "A fox's position is squarely in the replicate bucket —",
        "other players genuinely need to see roughly where you are.",
        "But \"replicate it\" doesn't mean \"send its exact value 60",
        "times a second.\" That's where **NetworkTransform** comes",
        "in: a component you drop onto a networked fox that",
        "handles position (and optionally rotation and scale)",
        "syncing for you, tuned through settings in its Inspector",
        "rather than code you write by hand.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "NetworkTransform",
      body: [
        "**NetworkTransform** is a component that replicates a",
        "GameObject's position (and, if you enable them, rotation",
        "and scale) across the network automatically — no",
        "NetworkVariable or RPC required for that data. Its exact",
        "settings — which axes sync, how much movement must happen",
        "before it sends an update, whether it smooths between",
        "updates — live in its Inspector and vary a little by",
        "Unity/NGO version, so confirm the field names against your",
        "installed package rather than assuming this lesson's",
        "wording is verbatim.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Two of its settings matter most for the budget mindset.",
        "First, a **threshold**: NetworkTransform waits until",
        "position has moved far enough to be worth a message before",
        "sending. Tighten it and movement looks crisper but costs",
        "more bandwidth; loosen it and remote players update in",
        "bigger jumps.",
        "",
        "Second, **interpolation** — smoothing the visual position",
        "between the updates that do arrive, so a remote fox glides",
        "instead of snapping from spot to spot. Without it, a player",
        "who only gets an update every few frames looks like they're",
        "teleporting in short hops. It's a pure display trick: the",
        "*replicated* position still only changes on schedule; what",
        "interpolation smooths is how it looks in between.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Tick rate, at recognition",
      body: [
        "NGO doesn't send network updates continuously — it sends",
        "them on a schedule called the **tick rate**, a fixed",
        "number of updates per second (a project-wide, editor-half",
        "setting). Every replicated NetworkVariable and every",
        "NetworkTransform update rides on that same schedule. You",
        "don't need to tune it yet — recognizing the term when",
        "your AI or the docs mention it is enough for now, and",
        "it's the clock that all this replication runs on.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The smell: an AI that syncs per-frame cosmetics",
        "",
        "Once you're watching for it, the pattern shows up",
        "everywhere. Ask your AI for \"smoother multiplayer visuals\"",
        "and it may add a NetworkVariable for particle tint, wire a",
        "fox's ear-twitch animation through an RPC, or drop a",
        "NetworkTransform onto a resource-node icon that only ever",
        "spins in place. None of that is *wrong* in the sense of",
        "breaking — it compiles and works. It's wrong in the sense",
        "of spending bandwidth on things no other machine needed",
        "telling.",
        "",
        "The three-bucket question catches it every time: does",
        "another machine need this value, or could it work it out",
        "on its own? An ear twitch playing identically for everyone",
        "from a shared trigger doesn't need its own network line —",
        "the trigger already replicated, or the twitch is local",
        "flavor nobody else's screen shows anyway. Before your AI",
        "adds a new NetworkVariable, make it answer that question",
        "out loud.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Which of these Foxfire values belongs in the",
            "**replicate** bucket?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Whether a `ResourceNode` has been fully "
                + "gathered and is now empty",
              correct: true,
              feedback: [
                "Right. Every fox in the valley needs to agree on",
                "whether a node is empty, or two players both try to",
                "gather the same depleted node with different",
                "results on their screens. No machine can guess this",
                "— it has to be told, so it replicates.",
              ].join("\n"),
            },
            {
              text: "The color a health bar turns when health drops "
                + "low",
              correct: false,
              feedback: [
                "That's the derive example from this lesson: the",
                "color is computed locally from the health number,",
                "which already replicated. Sending the color too",
                "would spend bandwidth on something every machine can",
                "already work out.",
              ].join("\n"),
            },
            {
              text: "Which inventory row your mouse is hovering over",
              correct: false,
              feedback: [
                "That's local-only — it's cosmetic state for the one",
                "player looking at their own screen. No other",
                "machine's game state depends on it, so it never",
                "needs to leave the machine it happens on.",
              ].join("\n"),
            },
            {
              text: "Your own camera's height above your fox",
              correct: false,
              feedback: [
                "Local-only. Nobody else's screen is ever rendered",
                "from your camera, so there's nothing to tell anyone",
                "else — the value only matters on the one machine",
                "it lives on.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The test is always the same: can another machine work",
            "the value out, or does it have to be told? Node",
            "depletion is a fact about the shared world that no",
            "machine can guess — that's what makes it replicate,",
            "the same category as `CampHealth` from 5-3.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why does deriving the health bar's color locally cost",
            "less than giving it its own NetworkVariable, given",
            "that `Health` already replicated?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Because every machine already has `Health.Value` "
                + "and can compute the same color from it, with no "
                + "extra network message",
              correct: true,
              feedback: [
                "Exactly. The replicated int already crossed the",
                "network. Running the same `if`/ternary on every",
                "machine is free — it's local computation, not a",
                "message. A second NetworkVariable would send data",
                "every machine could already produce itself.",
              ].join("\n"),
            },
            {
              text: "Because colors can't be stored in NetworkVariables",
              correct: false,
              feedback: [
                "They can — NGO supports plenty of value types, and",
                "you could technically wire up a color to replicate.",
                "The reason not to isn't a technical limit; it's that",
                "doing so would waste bandwidth on a value every",
                "machine can already derive.",
              ].join("\n"),
            },
            {
              text: "Because the color changes too fast for the "
                + "network to keep up",
              correct: false,
              feedback: [
                "The color only changes when health crosses the",
                "threshold — not fast at all. The real reason to",
                "derive it is that it's redundant data: every machine",
                "already has what it needs to compute the same",
                "answer without being told.",
              ].join("\n"),
            },
            {
              text: "Because only the server is allowed to change UI "
                + "colors",
              correct: false,
              feedback: [
                "Write permission isn't the issue here — nothing",
                "about UI color relates to NetworkVariable write",
                "rules. The point is simpler: the color is computed,",
                "not synced, so no write permission ever comes up.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Derivation is cheap because it reuses data that",
            "already made the trip. `Health.Value` replicated once;",
            "every machine runs the same tiny bit of local logic on",
            "it forever after. A second synced value would be",
            "paying the network cost twice for one piece of",
            "information.",
          ].join("\n"),
        },
        {
          prompt: [
            "What does **interpolation** smooth, exactly, on a "
              + "NetworkTransform-driven fox?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The visual position between the network updates "
                + "that arrive, so movement looks continuous instead "
                + "of hopping",
              correct: true,
              feedback: [
                "Right. Updates still arrive on the tick-rate",
                "schedule, at whatever threshold you set —",
                "interpolation doesn't change how often the real",
                "position changes. It fills in the visual gap between",
                "arrivals so a remote fox glides instead of snapping.",
              ].join("\n"),
            },
            {
              text: "How often NetworkTransform sends updates over "
                + "the network",
              correct: false,
              feedback: [
                "That's the threshold and tick rate's job, not",
                "interpolation's. Interpolation doesn't touch how",
                "often messages are sent — it only smooths the",
                "*display* between whichever updates do arrive.",
              ].join("\n"),
            },
            {
              text: "The exact replicated position value itself",
              correct: false,
              feedback: [
                "The replicated position is whatever the last update",
                "said — interpolation never changes that underlying",
                "value. It only changes how the character is drawn",
                "moving toward it, frame by frame, for a smoother",
                "look.",
              ].join("\n"),
            },
            {
              text: "The fox's animation blending between idle and run",
              correct: false,
              feedback: [
                "Animation blending is a separate, purely local",
                "concern handled by the Animator, not by",
                "NetworkTransform. Interpolation here is specifically",
                "about smoothing *position* between network updates.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Interpolation is a display trick layered on top of",
            "replication, not a change to what replicates or how",
            "often. The real position still updates on the tick",
            "schedule; interpolation just makes the gap between",
            "those updates look like motion instead of a jump.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI adds a `NetworkVariable<float>` that replicates",
            "the exact rotation of a torch's flame particle effect",
            "every player already has burning identically at every",
            "camp. What's the most likely problem with this?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's spending bandwidth on a value every machine "
                + "could already animate locally and identically",
              correct: true,
              feedback: [
                "Exactly the smell this lesson trains you to catch.",
                "If the flame plays the same looping animation on",
                "every machine regardless of anything server-side, no",
                "machine needs to be *told* the rotation — it's",
                "local-only cosmetic detail wearing a network cost.",
              ].join("\n"),
            },
            {
              text: "NetworkVariable<float> isn't a valid generic "
                + "argument",
              correct: false,
              feedback: [
                "`float` is a perfectly normal `NetworkVariable<T>`",
                "argument — module 1's generics reading applies here",
                "just fine. The problem isn't the type; it's that",
                "this value never needed to replicate at all.",
              ].join("\n"),
            },
            {
              text: "Rotation values can only replicate through "
                + "NetworkTransform, never a plain NetworkVariable",
              correct: false,
              feedback: [
                "A plain float can absolutely live in a",
                "NetworkVariable — NetworkTransform is a convenience",
                "for whole-transform syncing, not the only path. The",
                "real issue is this value belonging in local-only,",
                "not which mechanism carries it.",
              ].join("\n"),
            },
            {
              text: "The server can't write to a float NetworkVariable "
                + "without a client requesting it first via RPC",
              correct: false,
              feedback: [
                "The server can write a NetworkVariable directly,",
                "any time — no RPC request is required first (that's",
                "the server-write default from 5-3). The problem",
                "here isn't the write mechanism; it's that this",
                "value never needed to be shared in the first place.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A purely cosmetic loop that every machine already",
            "plays identically is the textbook local-only case",
            "wearing a replicate costume. The fix isn't a different",
            "networking mechanism — it's recognizing the value",
            "never needed to cross the network, and deleting the",
            "NetworkVariable entirely.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- For any state your AI wants to sync, ask the three-",
        "bucket question out loud: does another machine need to be",
        "**told** this, can it **derive** the value from something",
        "already replicated, or does it never leave this **machine**",
        "at all?",
        "- When you see a color, a UI highlight, or a cosmetic",
        "flourish getting its own NetworkVariable, ask your AI:",
        "\"can this be computed locally from a value that already",
        "replicates, instead of syncing separately?\"",
        "- For anything that genuinely needs smooth movement across",
        "machines, ask what NetworkTransform's threshold and",
        "interpolation settings are doing before assuming the",
        "defaults are right for that object.",
        "- Treat every new NetworkVariable as a line item in a",
        "bandwidth budget, not a free way to \"make things sync\" —",
        "the cheapest network message is the one you never send.",
      ].join("\n"),
    },
  ],
};
