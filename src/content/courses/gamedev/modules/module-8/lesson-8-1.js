// Lesson 8-1 — The Unity Bug Field Guide
// Module 8: Quality, Performance, Shipping
// Assumes ALL of modules 0-7 (this is the first lesson of the
// final module, and it is explicitly a callback lesson). Every
// specimen here was planted earlier and is cited by lesson id:
// wiring-NRE (2-1's GetComponent scope, 2-4's Find/reference
// smell), lifecycle race (2-2's Awake-vs-Start ordering),
// frame-dependence (2-2's Time.deltaTime), physics config (2-5's
// Rigidbody/Collider/Is-Trigger checklist), event leak (2-6's
// subscribe-without-unsubscribe), netcode desync (5-2's unguarded
// methods, 5-3's client-writes-server-variable, 5-6's Instantiate-
// without-Spawn). Nothing from 8-2/8-3/8-4 is assumed or used —
// performance (8-2) and builds (8-3) are explicitly named as NOT
// this lesson's territory, to keep the six families cleanly
// scoped. No sandbox blocks (this course's rule). No mission (the
// curriculum brief for 8-1 lists none).
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C# and
// NGO symbol reused here (GetComponent, GameObject.Find, Awake/
// Start, Time.deltaTime, Rigidbody/Collider/OnTriggerEnter,
// event/+=/-=, NetworkVariable<T>, IsServer, NetworkObject.Spawn)
// is identical to how the planting lessons already used it — no
// new API surface is introduced in this lesson. Debug.Log output
// in the predict-output is exact because it comes from the
// sample's own Debug.Log calls, which are fully controlled here.

export default {
  id: "8-1",
  title: "The Unity Bug Field Guide",
  minutes: 26,
  objectives: [
    "Classify a Unity bug into one of six recurring families by "
      + "its signature symptom",
    "Ask each family's first diagnostic question instead of "
      + "guessing at the whole script",
    "Tell apart two families that can look identical at first "
      + "glance — wiring-NRE and lifecycle race",
    "Use the field guide to aim an AI's attention instead of "
      + "handing it a vague bug report",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "\"It worked yesterday.\" Four words, and by now you've heard",
        "some version of them from a teammate, or muttered them",
        "yourself, more than once in this course. A reference that was",
        "fine is suddenly null. A value that was reasonable is",
        "suddenly zero, or double, or plain wrong. Nothing threw a red",
        "error. Nothing feels connected to whatever you touched last.",
        "",
        "Here's the thing this lesson is built on: **you've already",
        "met every one of these bugs.** Not in theory — in the actual",
        "scripts of modules 2 and 5. What you haven't had until now is",
        "a name for each one, and a single first question that cuts",
        "straight to its cause instead of rereading the whole file",
        "hoping something jumps out. Six families, six symptoms, six",
        "questions. That's the whole field guide.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why a taxonomy beats staring at the whole script",
      body: [
        "Lesson 1-7 gave you a ritual for *reading* any script instead",
        "of guessing at it front to back. This lesson does the same",
        "job for *debugging*. A bug report like \"the health bar's",
        "wrong\" could be a dozen things. But \"it's wrong only for the",
        "client, never the host\" is one family, almost always. Naming",
        "the family first turns a wide search into a narrow one — you",
        "ask the family's one question, and you're usually done before",
        "you've reread a single unrelated line.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A field guide sorts by symptom, not by cause",
        "",
        "Think about an actual field guide to birds. You don't open",
        "it by first identifying the species — that's the whole",
        "problem you're trying to solve. You open it by symptom: *red",
        "patch on the wing, black head, size of a sparrow.* The guide",
        "sorts by what you can see, then hands you the name and the",
        "one detail to check next to confirm it. A good field guide",
        "never asks you to already know the bird.",
        "",
        "This lesson works the same way. Each family below starts",
        "with what you'd actually notice — the symptom — not with the",
        "underlying mechanism. Read down to the row that matches what",
        "you're seeing, then ask that row's first question. The",
        "mechanism only matters once you've narrowed the search.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Family", "Specimen", "Signature symptom", "First question"],
      rows: [
        [
          "Wiring-NRE",
          "A `[SerializeField]` slot nobody dragged an "
            + "object into, or a `GetComponent`/`Find` reaching "
            + "the wrong place (2-1, 2-4)",
          "`NullReferenceException`, and \"it worked "
            + "yesterday\" — usually after a rename or a "
            + "reorganized Hierarchy",
          "Who assigns this reference, and is it actually "
            + "set on THIS GameObject right now?",
        ],
        [
          "Lifecycle race",
          "One script's `Awake` reads a value another "
            + "script's `Awake` hasn't set yet (2-2)",
          "Works most of the time, then reads a stale or "
            + "default value — and reordering objects in the "
            + "Hierarchy changes whether it happens",
          "Is this read happening in `Awake`, when it should "
            + "wait for `Start`?",
        ],
        [
          "Frame-dependence",
          "Movement or timing math with no `Time.deltaTime` "
            + "(2-2)",
          "\"Fast machine, fast fox\" — behavior scales with "
            + "frame rate instead of staying constant",
          "Is this per-frame amount multiplied by "
            + "`Time.deltaTime`, or added as a flat number?",
        ],
        [
          "Physics config",
          "A trigger or collision callback that's spelled "
            + "right but never fires (2-5)",
          "No error at all, just total silence — the "
            + "callback never runs, ever",
          "Does at least one side have a Rigidbody, do both "
            + "have Colliders, and is Is Trigger set the way "
            + "this needs?",
        ],
        [
          "Event leak",
          "A `+=` subscription with no matching `-=` (2-6)",
          "A destroyed or disabled object's method still "
            + "runs later, or a `MissingReferenceException` "
            + "fires from an event you forgot existed",
          "Where does this unsubscribe — and if it never "
            + "does, what still holds a reference to this "
            + "object?",
        ],
        [
          "Netcode desync",
          "An unguarded method, a client writing a "
            + "server-owned NetworkVariable, or Instantiate "
            + "with no matching Spawn (5-2, 5-3, 5-6)",
          "\"Works when I host, breaks the moment a friend "
            + "joins as a client\" — with no error on the host "
            + "at all",
          "Is this guarded by IsServer, and does the write "
            + "happen on the machine that's actually allowed "
            + "to make it?",
        ],
      ],
      caption: [
        "Match the symptom column to what you're seeing, then ask",
        "that row's question before rereading the whole script.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The two that get confused with each other",
        "",
        "Two rows above can look identical for the first ten seconds:",
        "wiring-NRE and lifecycle race. Both throw the same exception",
        "family — a `NullReferenceException` traces back to something",
        "that should have held a value and didn't. Both feel like",
        "\"it worked yesterday.\" Telling them apart matters, because",
        "they have completely different fixes.",
        "",
        "A **wiring-NRE** is a reference that is *never* going to get",
        "filled in, no matter how long you wait — the",
        "`[SerializeField]` slot is empty, or `GetComponent` is",
        "searching the wrong GameObject entirely (2-1), or",
        "`GameObject.Find(\"Camp\")` is hunting for a name a rename",
        "quietly broke (2-4). A **lifecycle race** is a reference that",
        "*will* get filled in — just not soon enough. `PlayerGatherer`",
        "reads `CampInventory`'s starting stock in its own `Awake`,",
        "and depending purely on which object's `Awake` Unity happens",
        "to run first, that read either lands before or after",
        "`CampInventory` has set the value (2-2). The wiring-NRE fix",
        "lives in the editor half — go plug in the slot, or fix the",
        "lookup. The lifecycle-race fix lives in the code half — move",
        "the read from `Awake` to `Start`, where every object's `Awake`",
        "is guaranteed to have already run.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The one-question split",
      body: [
        "Ask this before anything else: **if you waited one more",
        "frame, would the value ever show up?** For a lifecycle race,",
        "yes — by the time `Start` runs, the other object's `Awake`",
        "has already set it. For a wiring-NRE, no — an unassigned",
        "slot or a broken `Find` stays broken forever, no matter how",
        "long you wait. That one question sends you to the right half",
        "of the fix before you've touched a single line.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The netcode family hides in plain sight the longest",
        "",
        "The last row deserves its own moment, because it's the",
        "family most likely to ship before anyone notices. A",
        "netcode-desync bug is almost always invisible to the person",
        "who introduced it, for one specific reason: **they tested it",
        "as host, and hosting hides the bug by accident.** A host is",
        "both server and client at once (5-1), so an unguarded method,",
        "or a client write to a server-owned NetworkVariable, or a",
        "creature that got `Instantiate`d but never `Spawn()`ed — all",
        "of these can look completely correct from the host's one",
        "seat, because the host's own write always \"counts.\" The bug",
        "only shows up the moment a real client, on a separate",
        "machine, tries the same thing and gets silently refused or",
        "never sees the object at all (5-3, 5-6).",
        "",
        "That's why this family's signature symptom is worded the way",
        "it is: works when you host, breaks the moment a friend",
        "joins. If you ever catch yourself thinking \"well, it worked",
        "when I tested it\" about anything networked, ask immediately",
        "whether \"tested it\" meant testing only as host — because for",
        "this family, that's not really testing it at all.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "public class ResourceNode : MonoBehaviour",
        "{",
        "    [SerializeField]",
        "    private string resourceKind = \"wood\";",
        "",
        "    private void OnTriggerEnter(Collider other)",
        "    {",
        "        Debug.Log(\"Trigger fired for \"",
        "            + resourceKind);",
        "    }",
        "}",
        "",
        "// This ResourceNode's Collider has Is Trigger",
        "// UNCHECKED, and neither this GameObject nor the",
        "// fox that walks into it has a Rigidbody anywhere.",
      ].join("\n"),
      prompt: [
        "The fox walks straight through this resource node. What",
        "prints to the console?",
      ].join("\n"),
      choices: [
        {
          text: "Nothing prints at all",
          correct: true,
          feedback: [
            "Right — this is the physics-config family's exact",
            "signature. With Is Trigger unchecked, this is a solid-",
            "collision setup, but `OnTriggerEnter` only ever answers",
            "to a Collider with Is Trigger ON. And separately, with",
            "no Rigidbody anywhere in the pair, physics never checks",
            "these two GameObjects against each other at all (2-5).",
            "`OnTriggerEnter` never fires; the line never runs.",
          ].join("\n"),
        },
        {
          text: "`Trigger fired for wood`",
          correct: false,
          feedback: [
            "This assumes the callback fires as long as the code",
            "compiles and the fox walks close enough. It doesn't —",
            "Unity only calls `OnTriggerEnter` once a checklist of",
            "editor-half conditions holds: Is Trigger checked, and at",
            "least one Rigidbody in the pair. Both conditions fail",
            "here, so the method is never invoked, correct code or not.",
          ].join("\n"),
        },
        {
          text: "A NullReferenceException, since resourceKind was "
            + "never assigned by anything",
          correct: false,
          feedback: [
            "`resourceKind` has a default value right in its",
            "declaration (`= \"wood\"`), so it's never null — this",
            "isn't a wiring problem. The actual failure is upstream of",
            "any line inside this method: the method itself never",
            "gets called, so nothing inside it, correct or not, ever",
            "runs.",
          ].join("\n"),
        },
      ],
      explanation: [
        "This is the physics-config family, and it's worth reading",
        "the two setup facts as a checklist, not a single fact. Is",
        "Trigger being off already rules out `OnTriggerEnter` — that",
        "callback only answers to a trigger Collider. The missing",
        "Rigidbody is a second, independent reason nothing fires:",
        "with zero Rigidbodies between the two GameObjects, physics",
        "never checks them against each other, trigger or not. Either",
        "gap alone would silence this method; here, both are true at",
        "once. No error, no red text — just total silence, exactly",
        "this family's signature.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading a bug report as a symptom, before you touch code",
        "",
        "Here's the actual payoff. Once you can name a family from its",
        "symptom, a vague bug report stops being vague. \"The camp",
        "gate opens for me but my friend just walks through it like",
        "it's not there\" isn't a mystery — it's the netcode-desync",
        "row, and the first question is already waiting: is the write",
        "guarded by `IsServer`, and is it happening on the machine",
        "that's actually allowed to make it? You don't need to reread",
        "the whole `CampGate` script hunting for the problem. You need",
        "to find that one guard and check it.",
        "",
        "This also changes how you brief your AI. \"My gate is broken\"",
        "gets you a generic rewrite. \"This looks like a netcode-",
        "desync bug — works for me as host, breaks for a client, no",
        "errors on my side — is the write to the gate's state guarded",
        "by IsServer?\" gets you a targeted answer, fast, because",
        "you've already handed over the family and the question that",
        "matters.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class CampGate : NetworkBehaviour",
        "{",
        "    public NetworkVariable<bool> IsOpen =",
        "        new NetworkVariable<bool>(false);",
        "",
        "    [SerializeField]",
        "    private Animator gateAnimator;",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        IsOpen.OnValueChanged += HandleGateChanged;",
        "    }",
        "",
        "    // Runs on whoever's fox walks up and presses E.",
        "    public void RequestOpen()",
        "    {",
        "        IsOpen.Value = true;",
        "    }",
        "",
        "    private void HandleGateChanged(",
        "        bool previous, bool current)",
        "    {",
        "        gateAnimator.SetBool(\"Open\", current);",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "You press E on the gate as the host and it swings open —",
        "beautifully, every time. Your friend joins as a client,",
        "walks up, presses E, and nothing happens on either machine.",
        "Their console shows a warning about the NetworkVariable.",
        "Click the line with the bug.",
      ].join("\n"),
      buggyLines: [20],
      hint: [
        "Compare this to lesson 5-3's `CampAltar`. `RequestOpen` runs",
        "on whoever pressed E — which might be a client. What's the",
        "default write permission on a NetworkVariable, and who is",
        "actually allowed to set `.Value`?",
      ].join("\n"),
      explanation: [
        "This is the netcode-desync family, and specifically the",
        "exact shape lesson 5-3 planted: a client writing a",
        "server-owned NetworkVariable. `IsOpen` declares no special",
        "permission, so its default holds — server-write only. Line",
        "20 sets `IsOpen.Value = true` with no guard at all, and",
        "`RequestOpen` runs on whoever pressed E, which for your",
        "friend is a client. When the host presses E, the host IS the",
        "server, so the write sails through and the gate opens — it",
        "looks completely correct. When the client presses E, the",
        "identical line tries to write a server-owned value from a",
        "non-server machine; Netcode refuses it and logs a warning",
        "(the exact wording varies by version — have your AI confirm",
        "it against your installed package). `IsOpen.Value` never",
        "actually changes, so `OnValueChanged` never fires, and the",
        "gate never moves anywhere. \"Fine on host, silently dead on",
        "client, with a NetworkVariable warning\" is this family's",
        "fingerprint. The fix isn't inside this file alone — a client",
        "has to ASK the server to open the gate, which means",
        "`RequestOpen` needs to become an RPC (5-4) instead of a",
        "direct write.",
      ].join("\n"),
      fixedCode: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class CampGate : NetworkBehaviour",
        "{",
        "    public NetworkVariable<bool> IsOpen =",
        "        new NetworkVariable<bool>(false);",
        "",
        "    [SerializeField]",
        "    private Animator gateAnimator;",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        IsOpen.OnValueChanged += HandleGateChanged;",
        "    }",
        "",
        "    // A client's press must ASK the server — an RPC",
        "    // (lesson 5-4), not a direct write from here.",
        "    [Rpc(SendTo.Server)]",
        "    public void RequestOpenRpc()",
        "    {",
        "        IsOpen.Value = true;",
        "    }",
        "",
        "    private void HandleGateChanged(",
        "        bool previous, bool current)",
        "    {",
        "        gateAnimator.SetBool(\"Open\", current);",
        "    }",
        "}",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "One more leak, hiding in the fixed example above",
      body: [
        "Look again at `OnNetworkSpawn` in both versions of",
        "`CampGate`: it subscribes with `+=` and there's no matching",
        "`OnNetworkDespawn` unsubscribing with `-=` anywhere in the",
        "file. That's the event-leak family, sitting quietly inside a",
        "netcode-desync example — a reminder that these families",
        "aren't mutually exclusive. A single script can carry more",
        "than one, and spotting one doesn't mean you've found them",
        "all. Lesson 5-3's `CampHealth` showed the version with the",
        "unsubscribe done right (2-6's rule) — worth comparing side by",
        "side.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The habit this whole lesson is building",
        "",
        "None of these six families are new information — that's the",
        "point. What's new is the discipline of naming the family",
        "*before* you start reading code line by line. A silent",
        "collision that never fires is almost always physics config,",
        "not a logic error hiding in `OnTriggerEnter`'s body. A value",
        "that's right on your machine and wrong on a friend's is",
        "almost always netcode desync, not a typo. Naming the family",
        "first doesn't just save time — it stops you from \"fixing\" the",
        "wrong half of the bug, the same way lesson 0-2's golden",
        "question stops you from rewriting code when the real problem",
        "is sitting unwired in the scene.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A resource node's pickup trigger fires perfectly for",
            "months. After a teammate reorganizes the Hierarchy and",
            "renames a few GameObjects, it throws a",
            "`NullReferenceException` every time a fox walks in — no",
            "compile errors anywhere. Which family, and what's the",
            "first question?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Wiring-NRE — is the reference actually still "
                + "pointing at (or finding) the right object after "
                + "the rename?",
              correct: true,
              feedback: [
                "Right. A rename silently breaking a reference is this",
                "family's classic trigger — whether it's a",
                "`[SerializeField]` slot that quietly detached, a",
                "`GetComponent` reaching the wrong GameObject, or a",
                "`GameObject.Find(\"Name\")` matching nothing anymore",
                "(2-1, 2-4). \"Worked for months, broke after a rename,",
                "no compile error\" is exactly this family's signature.",
              ].join("\n"),
            },
            {
              text: "Lifecycle race — one Awake is reading another "
                + "object's value too early",
              correct: false,
              feedback: [
                "A lifecycle race isn't triggered by renaming things —",
                "it's triggered by which object's `Awake` Unity happens",
                "to run first, which a rename doesn't change. A rename",
                "breaking a reference is squarely wiring-NRE territory:",
                "the connection itself broke, not the timing of when",
                "it's read.",
              ].join("\n"),
            },
            {
              text: "Physics config — the Collider setup changed during "
                + "the reorganization",
              correct: false,
              feedback: [
                "Physics-config bugs show up as total silence — the",
                "callback never fires at all, with no exception thrown.",
                "This scenario is the opposite: the callback DOES fire,",
                "and it's the code inside it hitting a null reference.",
                "That's wiring, not a missing Rigidbody or Collider.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Worked before, broke after a rename or reorganization,",
            "with a NullReferenceException and no compile error\" is",
            "the wiring-NRE fingerprint almost every time. The fix",
            "always starts with the same question: who assigns this",
            "reference, and is it actually pointing at the right thing",
            "on this GameObject right now?",
          ].join("\n"),
        },
        {
          prompt: [
            "Your fox moves noticeably faster on your gaming laptop",
            "than on your teammate's older machine, and nobody",
            "touched `moveSpeed` in the Inspector on either one. Which",
            "family?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Frame-dependence — movement math with no "
                + "Time.deltaTime, so speed scales with frame rate",
              correct: true,
              feedback: [
                "Exactly. \"Fast machine, fast fox\" is this family's",
                "signature almost word for word (2-2). Movement added",
                "as a flat amount per `Update` call, with no",
                "`Time.deltaTime` multiplication, adds up faster on a",
                "machine that renders more frames per second — pure",
                "hardware speed masquerading as a gameplay difference.",
              ].join("\n"),
            },
            {
              text: "Netcode desync — the two machines disagree on the "
                + "fox's position",
              correct: false,
              feedback: [
                "Netcode desync's signature is a difference between",
                "host and client on the SAME session — one player",
                "authoritative, one not. This is two separate single-",
                "player-style observations on two different machines,",
                "with no mention of a shared session at all. Speed",
                "scaling with frame rate is frame-dependence's exact",
                "story, not a networking one.",
              ].join("\n"),
            },
            {
              text: "Wiring-NRE — moveSpeed isn't actually wired to "
                + "anything on the slower machine",
              correct: false,
              feedback: [
                "A wiring-NRE would throw an exception or produce a",
                "value stuck at a default, not a smoothly scaling",
                "speed difference tied to hardware. \"Faster on the",
                "faster machine\" is the specific fingerprint of frame-",
                "dependent math, not a missing reference.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Multiply speed by `Time.deltaTime` and a fox covers the",
            "same real-world distance per second no matter how fast",
            "frames arrive. Skip it, and the same code moves the fox",
            "a fixed amount per FRAME instead — so more frames per",
            "second, from better hardware, quietly becomes more speed.",
            "The first question is always: is this multiplied by",
            "`Time.deltaTime`, or just added as a flat number?",
          ].join("\n"),
        },
        {
          prompt: [
            "A `WaveSpawner` script Instantiates a `NightCreature` and",
            "the host sees it stalking toward the camp immediately.",
            "A connected client sees nothing where the creature",
            "should be, and neither console shows an error. Which",
            "family?",
          ].join("\n"),
          code: [
            "GameObject creature = Instantiate(",
            "    creaturePrefab, spawnPoint.position,",
            "    Quaternion.identity);",
            "// ...no NetworkObject.Spawn() call anywhere",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Netcode desync — the creature was Instantiated "
                + "locally but never broadcast with Spawn()",
              correct: true,
              feedback: [
                "Right. This is 5-6's exact fingerprint: `Instantiate`",
                "only ever builds a GameObject in the memory of the",
                "machine that calls it. Without a matching",
                "`NetworkObject.Spawn()`, Netcode never tells any",
                "client the creature exists — perfect for the host,",
                "invisible everywhere else, with no error on either",
                "side.",
              ].join("\n"),
            },
            {
              text: "Wiring-NRE — creaturePrefab is unassigned in the "
                + "Inspector",
              correct: false,
              feedback: [
                "An unassigned `creaturePrefab` would throw an",
                "exception the moment `Instantiate` tried to use a",
                "null prefab — on BOTH machines, including the host.",
                "Here the host sees the creature just fine; only the",
                "client doesn't. That split is netcode desync's",
                "signature, not a missing reference.",
              ].join("\n"),
            },
            {
              text: "Event leak — the client never subscribed to a "
                + "spawn event",
              correct: false,
              feedback: [
                "There's no event or subscription anywhere in this",
                "picture at all — nothing to leak. The creature simply",
                "never came into existence on the client's machine,",
                "because `Instantiate` alone never broadcasts across",
                "the network; only `Spawn()` does that.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Perfect for the host, empty for the client, zero errors",
            "anywhere\" is netcode desync's fingerprint one layer",
            "before NetworkVariables even enter the picture: the",
            "object itself never got broadcast. The first question is",
            "always whether the write, spawn, or change in question",
            "happened on the machine actually allowed to make it — and",
            "here, broadcasting never happened at all.",
          ].join("\n"),
        },
        {
          prompt: [
            "A UI banner script subscribes to `CampHealth`'s",
            "`OnCampDestroyed` event in `OnEnable`. The banner",
            "GameObject gets destroyed mid-game, and moments later the",
            "console throws an exception trying to run code on",
            "something that no longer exists. Which family?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Event leak — the subscription was never removed, "
                + "so the publisher still holds a reference to the "
                + "destroyed object",
              correct: true,
              feedback: [
                "Exactly the pattern from 2-6. `+=` in `OnEnable` with",
                "no matching `-=` in `OnDisable` means `CampHealth`",
                "keeps a live reference to this banner forever — even",
                "after it's destroyed. When the event fires later,",
                "`?.Invoke()` tries to call a method on an object",
                "that's already gone, and that's the exception you're",
                "seeing.",
              ].join("\n"),
            },
            {
              text: "Lifecycle race — OnEnable ran before CampHealth "
                + "finished its own setup",
              correct: false,
              feedback: [
                "The failure here happens well after both objects have",
                "long since finished setting up — it's triggered by",
                "destruction, not by startup ordering. A lifecycle",
                "race is about an early read landing before another",
                "object's `Awake` has run, which isn't what's described",
                "here at all.",
              ].join("\n"),
            },
            {
              text: "Wiring-NRE — the banner's reference to CampHealth "
                + "was never assigned",
              correct: false,
              feedback: [
                "If the reference to `CampHealth` were unassigned, the",
                "subscription itself (`campHealth.OnCampDestroyed +=",
                "...`) would have thrown immediately, in `OnEnable` —",
                "not later, when the event actually fires. The failure",
                "described happens on the OTHER side of the",
                "relationship: the publisher outliving a subscriber it",
                "should have let go of.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Every `+=` is a promise to eventually `-=`. A subscribed",
            "object that's destroyed or disabled without unsubscribing",
            "doesn't clean itself out of the publisher's memory — the",
            "publisher still thinks it's there, and firing the event",
            "later tries to reach something that's gone. The first",
            "question is always: where does this unsubscribe, and if",
            "it never does, what still holds onto it?",
          ].join("\n"),
        },
        {
          prompt: [
            "Your teammate describes a bug: \"`PlayerGatherer` reads",
            "`CampInventory.startingStock` in its own `Awake` to set",
            "up a starting UI number. It shows the right number most",
            "of the time, but sometimes it shows zero instead — and",
            "reordering the objects in the Hierarchy seems to change",
            "which one happens.\" Which family, and how do you tell it",
            "apart from a wiring-NRE?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Lifecycle race — the value WOULD be correct if "
                + "read one beat later, in Start instead of Awake",
              correct: true,
              feedback: [
                "Right. The tell is exactly what your teammate",
                "noticed: which object's `Awake` runs first isn't",
                "guaranteed, so this read sometimes lands before",
                "`CampInventory`'s own `Awake` has set the value, and",
                "sometimes after. A wiring-NRE would fail every single",
                "time, with no dependence on object order — this bug's",
                "sometimes-works nature is the giveaway that it's a",
                "timing problem, not a missing connection.",
              ].join("\n"),
            },
            {
              text: "Wiring-NRE — the reference to CampInventory is "
                + "sometimes unassigned",
              correct: false,
              feedback: [
                "An unassigned reference behaves the same way every",
                "single run — it's either wired or it isn't, and that",
                "doesn't change from one Play session to the next. A",
                "bug that flips based on Hierarchy order, and reads a",
                "stale zero instead of throwing an exception outright,",
                "points at timing (a lifecycle race), not a broken",
                "connection.",
              ].join("\n"),
            },
            {
              text: "Frame-dependence — the read is happening at a "
                + "different frame each time",
              correct: false,
              feedback: [
                "Frame-dependence is about movement or timing math",
                "scaling with frame RATE (missing `Time.deltaTime`),",
                "not about which of two `Awake` calls happens to run",
                "first. Nothing here mentions speed or per-frame math",
                "at all — the symptom is entirely about read-before-",
                "set ordering between two objects.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The split from earlier in this lesson, applied for",
            "real: ask whether waiting one more frame would fix it. A",
            "lifecycle race's value WOULD show up correctly if the",
            "read moved from `Awake` to `Start` — every object's",
            "`Awake` has finished by then. A wiring-NRE's value never",
            "shows up no matter how long you wait, because the",
            "connection itself is broken, not just early.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before rereading a whole script, match the symptom to one",
        "of the six families first: silent collision (physics",
        "config), works-on-host-breaks-on-client (netcode desync),",
        "fast-machine-fast-fox (frame-dependence), stale value that",
        "depends on object order (lifecycle race), a destroyed",
        "object still firing (event leak), or an exception after a",
        "rename (wiring-NRE).",
        "- Brief your AI with the family, not just the symptom: \"this",
        "looks like netcode desync — works for me as host, breaks for",
        "a client, no error on my side\" gets a targeted answer far",
        "faster than \"my gate is broken.\"",
        "- When wiring-NRE and lifecycle race both look possible, ask",
        "the one-question split: would waiting one more frame fix",
        "it? Yes points at moving code from `Awake` to `Start`. No",
        "points at the editor half — go check what's actually wired.",
        "- Remember a script can carry more than one family at once.",
        "Finding one bug doesn't mean the file is clean — keep",
        "reading with the whole table in mind, not just the row that",
        "already paid off.",
      ].join("\n"),
    },
  ],
};
