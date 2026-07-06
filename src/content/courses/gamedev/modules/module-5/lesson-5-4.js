// Lesson 5-4 — RPCs: Messages Across the Wire
// Module 5: Netcode for GameObjects: Foundations
// Assumes modules 0-4 plus 5-1..5-3 only: MonoBehaviour
// and the lifecycle (2-2), events with +=/-= (2-6), the
// multiplayer roles server/host/client and authority
// (5-1), NetworkBehaviour/NetworkObject/the guards
// IsServer/IsClient/IsOwner/OnNetworkSpawn (5-2),
// NetworkVariable<T>/.Value/.OnValueChanged/write
// permission, and the CampAltar cliffhanger: a client
// can't write a server-owned NetworkVariable, so it has
// to ASK the server instead (5-3). This lesson is that
// ask. ResourceNode's plain-C# shape (resourceKind field,
// a trigger-based gather) was read in 3-5; here it gets
// NetworkBehaviour treatment the same way 3-5 gave
// CampInventory a MonoBehaviour, and the trigger becomes a
// range check because the server can't trust a client's
// collision report (the cheat smell this lesson names).
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every
// C# symbol is a real NGO 2.x API — NetworkBehaviour,
// NetworkVariable<T>, .Value, [SerializeField],
// Vector3.Distance, transform.position, Debug.Log, and
// the unified [Rpc(SendTo.Server)] attribute with its
// required ...Rpc method-name suffix. The legacy
// [ServerRpc] pair is shown ONLY inside the compare block,
// labeled as stale training data, with its real historical
// naming rule (...ServerRpc suffix) — never as current
// practice. All predict-output and spot-the-bug numbers
// were hand-traced against the sample's own control flow.

export default {
  id: "5-4",
  title: "RPCs: Messages Across the Wire",
  minutes: 28,
  objectives: [
    "Explain what an RPC is for, and how it differs from "
      + "a NetworkVariable",
    "Read the request → validate → apply pattern "
      + "in a server RPC",
    "Recognize both the NGO 2.x [Rpc(SendTo.Server)] "
      + "attribute and the legacy [ServerRpc]/[ClientRpc] "
      + "spelling",
    "Spot a server RPC that skips validation and trusts "
      + "the client's word",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Lesson 5-3 left you at a locked door. The `CampAltar`",
        "script had a `Health` NetworkVariable, server-write by",
        "default, and a `Repair` method that tried to change it",
        "directly. It worked when the host clicked — the",
        "host doubles as the server. It silently failed for a",
        "client. The fix was to guard the write with",
        "`if (!IsServer) return;`. But that raised the obvious",
        "follow-up: if only the server can touch `Health`, how",
        "does a client's click ever repair anything?",
        "",
        "The answer is the other half of Netcode's toolkit. A",
        "**NetworkVariable** is state — a number that exists",
        "and stays in sync. An **RPC** is a message — \"I",
        "pressed the button\" — sent from one machine to",
        "another, asking it to *do* something. A client can't",
        "write the camp's health. It can absolutely tell the",
        "server *I want to repair it, please check and go",
        "ahead.* That request is an RPC, and reading one is",
        "this lesson's whole job.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "State versus moments",
      body: [
        "NetworkVariables and RPCs aren't competing tools —",
        "they split the work. **NetworkVariables carry state**:",
        "things that exist right now and everyone should see",
        "(camp health, whether a node is depleted). **RPCs carry",
        "moments**: things that happened once (a fox pressed",
        "gather, a door was pushed). State is a value you can",
        "check five minutes later. A moment is gone the instant",
        "it passes — which is exactly why the server has to",
        "react to it *right then*, before moving on.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## An RPC is a request slip, not a memo",
        "",
        "Picture a warehouse with one clerk who's allowed to",
        "touch the ledger. You don't walk behind the counter",
        "and cross out a number yourself — you fill out a",
        "request slip: *I'd like to withdraw 5 units of wood,*",
        "and hand it to the clerk. The clerk reads your slip,",
        "checks the shelf actually has 5 units, and only then",
        "updates the ledger. You never touched the ledger. You",
        "sent a request, and someone with authority decided what",
        "to do with it.",
        "",
        "That's a server RPC. The client (you) calls a method;",
        "the *server* (the clerk) is where the method's body",
        "actually runs. Nothing happens on your machine except",
        "sending the slip. Every real decision — is this",
        "allowed? is there enough? — happens on the other side",
        "of the counter, where you can't fake the paperwork.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "RPC (Remote Procedure Call)",
      body: [
        "An **RPC** is a method call that runs on a different",
        "machine than the one that made it. Call an RPC marked",
        "to run on the server from a client, and the method's",
        "*code* executes over on the server — not locally.",
        "The client sends the call and its arguments across the",
        "network; the server is where the body actually runs.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Every RPC method name in this course ends in **`Rpc`**",
        "— that suffix is how you spot one on sight, and NGO",
        "enforces it. Here's the Foxfire `ResourceNode` from",
        "lesson 3-5, given the same upgrade lesson 5-3 gave",
        "`CampHealth`: it's now a `NetworkBehaviour`, and instead",
        "of trusting whatever collided with its trigger, a",
        "gathering fox has to *ask* the server. Read it end to",
        "end — request, validate, apply.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "The gather request, request to result",
      intro: [
        "One client, one server, one RPC. Watch where the call",
        "starts, where its BODY actually runs, and how many",
        "checks stand between \"a fox asked\" and \"the node is",
        "marked gathered.\"",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class ResourceNode : NetworkBehaviour",
        "{",
        "    [SerializeField] private string resourceKind"
          + " = \"wood\";",
        "    [SerializeField] private float gatherRange = 3f;",
        "",
        "    public NetworkVariable<bool> Depleted =",
        "        new NetworkVariable<bool>(false);",
        "",
        "    [Rpc(SendTo.Server)]",
        "    public void RequestGatherRpc(Vector3 foxPosition)",
        "    {",
        "        if (Depleted.Value)",
        "        {",
        "            return;",
        "        }",
        "        float distance = Vector3.Distance(",
        "            transform.position, foxPosition);",
        "        if (distance > gatherRange)",
        "        {",
        "            return;",
        "        }",
        "        Depleted.Value = true;",
        "    }",
        "}",
        "",
        "// PlayerGatherer runs this on the CLIENT, the",
        "// moment the player presses the gather button:",
        "node.RequestGatherRpc(transform.position);",
      ].join("\n"),
      steps: [
        {
          lines: [4, 10],
          title: "The shape you already know, from 5-3",
          text: [
            "`NetworkBehaviour` (5-2), a `[SerializeField]`",
            "field, and a server-write `NetworkVariable<bool>",
            "Depleted` — all familiar. This node still",
            "remembers state the normal way. What's new starts",
            "at line 12.",
          ].join("\n"),
        },
        {
          lines: [12, 12],
          title: "The attribute that makes this an RPC",
          text: [
            "`[Rpc(SendTo.Server)]` is NGO 2.x's unified RPC",
            "attribute. `SendTo.Server` names *where the body",
            "runs*: no matter which client calls this method,",
            "its code executes on the server. That one line is",
            "the entire mechanism — everything else below it",
            "is ordinary C#.",
          ].join("\n"),
        },
        {
          lines: [13, 13],
          title: "The required suffix",
          text: [
            "`RequestGatherRpc` — name ends in `Rpc`. NGO",
            "requires this suffix on every RPC method; it's",
            "also the fastest way *you* recognize one while",
            "reading a script your AI wrote, before you've even",
            "looked at the attribute above it.",
          ].join("\n"),
        },
        {
          lines: [14, 18],
          title: "Guard one: is there anything left to gather?",
          text: [
            "This runs on the SERVER, remember — the",
            "attribute sent us there. First check: has this",
            "node already been gathered? If `Depleted` is",
            "already `true`, `return` bails before touching",
            "anything else. A second, late, or duplicated",
            "request can't double-pay a fox.",
          ].join("\n"),
        },
        {
          lines: [19, 24],
          title: "Guard two: is the fox actually close enough?",
          text: [
            "`Vector3.Distance` measures between this node's",
            "own position and the `foxPosition` the client",
            "sent. If that's farther than `gatherRange`, the",
            "request is rejected. Notice what this refuses to",
            "do: trust the client's claim of *where it is*",
            "without checking. A modified client could send any",
            "position it wants — the server measures anyway.",
          ].join("\n"),
        },
        {
          lines: [25, 25],
          title: "Apply: only now does state change",
          text: [
            "Both guards passed, so line 25 sets",
            "`Depleted.Value = true`. This is 5-3's whole",
            "mechanism: a server write to a NetworkVariable,",
            "which Netcode then replicates to every client",
            "automatically. The RPC's entire job was getting",
            "safely to this one line.",
          ].join("\n"),
        },
        {
          lines: [29, 31],
          title: "Where the call actually starts",
          text: [
            "This is the client-side call — inside",
            "`PlayerGatherer`, run the instant a player presses",
            "gather. It looks like calling any ordinary method.",
            "It isn't one: because of the attribute on line 12,",
            "this call crosses the network and only its RESULT",
            "(the eventual `Depleted` change) comes back.",
          ].join("\n"),
        },
        {
          lines: [12, 25],
          title: "The whole round trip, named",
          text: [
            "Request: the client calls `RequestGatherRpc` with",
            "where it thinks it's standing. Validate: the",
            "server checks depletion, then range — using",
            "its OWN measurements, not the client's word for",
            "it. Apply: only a request that survives both",
            "checks gets to change `Depleted`. That three-step",
            "shape — request, validate, apply — is the",
            "pattern behind nearly every server RPC you'll read.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Unlike a NetworkVariable, an RPC leaves nothing to",
        "inspect afterward — there's no `.Value` to check",
        "five minutes later; the moment fires once and it's",
        "gone. Claude Code with the Unity MCP can enter play",
        "mode and watch the console live while you trigger the",
        "gather action, then tell you exactly which guard the",
        "request hit on the server — catching the moment as",
        "it happens instead of guessing after the fact.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The same request, in two accents",
        "",
        "NGO 2.x's `[Rpc(SendTo.Server)]` is a fairly recent",
        "unification. Older code — and a lot of what your AI",
        "has read — uses a pair of separate attributes:",
        "`[ServerRpc]` for client-to-server calls,",
        "`[ClientRpc]` for server-to-client ones. You will see",
        "both spellings out of an AI, sometimes in the same",
        "session, because the training data is full of the",
        "older pair.",
      ].join("\n"),
    },
    {
      type: "compare",
      left: {
        label: "NGO 2.x — current",
        lang: "csharp",
        code: [
          "[Rpc(SendTo.Server)]",
          "public void RequestGatherRpc(",
          "    Vector3 foxPosition)",
          "{",
          "    // validate, then apply",
          "}",
        ].join("\n"),
      },
      right: {
        label: "Legacy — stale training data",
        lang: "csharp",
        code: [
          "[ServerRpc]",
          "public void RequestGatherServerRpc(",
          "    Vector3 foxPosition)",
          "{",
          "    // validate, then apply",
          "}",
        ].join("\n"),
      },
      caption: [
        "Same request, same body, same required `Rpc`",
        "suffix — the legacy attribute additionally",
        "required the fuller `ServerRpc` suffix specifically.",
        "Read either on sight; write the left one. If your AI",
        "hands you the right one, that's a signal it's",
        "drawing on older patterns, not a sign it's wrong",
        "about *what* the code does.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Inside ResourceNode: gatherRange is 3f, the",
        "// node sits at world position (0, 0, 0), and",
        "// Depleted starts false. This RPC body runs",
        "// on the SERVER:",
        "[Rpc(SendTo.Server)]",
        "public void RequestGatherRpc(Vector3 foxPosition)",
        "{",
        "    if (Depleted.Value)",
        "    {",
        "        Debug.Log(\"Already gathered.\");",
        "        return;",
        "    }",
        "    float distance = Vector3.Distance(",
        "        transform.position, foxPosition);",
        "    if (distance > gatherRange)",
        "    {",
        "        Debug.Log(\"Too far to gather.\");",
        "        return;",
        "    }",
        "    Depleted.Value = true;",
        "    Debug.Log(\"Gather succeeded.\");",
        "}",
        "",
        "// A client calls this once, standing 5 units",
        "// away from the node:",
        "node.RequestGatherRpc(new Vector3(5, 0, 0));",
      ].join("\n"),
      prompt: [
        "The client calls the RPC a single time. What does",
        "the SERVER's console print?",
      ].join("\n"),
      choices: [
        {
          text: "`Too far to gather.`",
          correct: true,
          feedback: [
            "Right. `Depleted` starts `false`, so the first",
            "guard passes through. `Vector3.Distance` between",
            "`(0,0,0)` and `(5,0,0)` is `5`. `gatherRange` is",
            "`3f`, and `5 > 3` is true, so the range guard logs",
            "`Too far to gather.` and returns — `Depleted`",
            "never changes.",
          ].join("\n"),
        },
        {
          text: "`Gather succeeded.`",
          correct: false,
          feedback: [
            "This assumes calling the RPC is the same as it",
            "succeeding — as if the client's request is",
            "automatically granted. It isn't: the server still",
            "measures the distance itself. At 5 units against",
            "a 3-unit range, the second guard rejects the",
            "request before line 20 ever runs.",
          ].join("\n"),
        },
        {
          text: "`Already gathered.`",
          correct: false,
          feedback: [
            "That branch only fires if `Depleted.Value` is",
            "already `true`. The setup states it `starts",
            "false`, so the first `if` is skipped entirely —",
            "the code falls through to the distance check,",
            "which is what actually rejects this call.",
          ].join("\n"),
        },
        {
          text: "Nothing — RPCs don't run until a second "
            + "client confirms",
          correct: false,
          feedback: [
            "An RPC needs no second machine to confirm",
            "anything. One call from one client is enough to",
            "run the whole method body on the server, right",
            "then — which is exactly why it reaches a",
            "`Debug.Log` and prints something.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace the two guards in order. `Depleted.Value` is",
        "`false`, so the first `if` doesn't fire. Then",
        "`Vector3.Distance((0,0,0), (5,0,0))` is `5`, compared",
        "against `gatherRange` of `3f` — `5 > 3`, so the",
        "second guard fires, logs `Too far to gather.`, and",
        "returns before `Depleted.Value = true` ever runs. The",
        "request reached the server and was correctly refused",
        "— which is the entire reason validation lives",
        "there and not on the client.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## \"I gathered it\" is a red flag, not a report",
        "",
        "Here's the trap an AI falls into constantly: writing",
        "an RPC where the client *tells* the server what",
        "happened, instead of *asking* the server to decide.",
        "\"I picked up the wood\" is a claim — and a modified",
        "client can send that claim whether or not a fox was",
        "anywhere near the tree. \"May I pick up the wood, I'm",
        "standing here\" is a request the server can actually",
        "check. The difference between those two sentences is",
        "the difference between a game that's fair and one",
        "where the first cheater to try wins.",
        "",
        "The walkthrough's `RequestGatherRpc` asks. The next",
        "script asks for permission in name only — read it for",
        "what it's missing.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class ResourceNode : NetworkBehaviour",
        "{",
        "    [SerializeField] private string resourceKind"
          + " = \"wood\";",
        "",
        "    public NetworkVariable<bool> Depleted =",
        "        new NetworkVariable<bool>(false);",
        "",
        "    [Rpc(SendTo.Server)]",
        "    public void ReportGatheredRpc()",
        "    {",
        "        Depleted.Value = true;",
        "        Debug.Log(\"A fox gathered \" + resourceKind);",
        "    }",
        "}",
        "",
        "// PlayerGatherer runs this on the CLIENT the",
        "// instant the player presses the gather button:",
        "node.ReportGatheredRpc();",
      ].join("\n"),
      prompt: [
        "This compiles, and the RPC attribute is correct —",
        "the method's body genuinely runs on the server. But",
        "any client can empty every node in the valley from",
        "across the map. Click the line that lets them.",
      ].join("\n"),
      buggyLines: [14],
      hint: [
        "Compare this to `RequestGatherRpc` from the",
        "walkthrough. That one had two guards before touching",
        "`Depleted`. Count the guards here.",
      ].join("\n"),
      explanation: [
        "The method name is the tell: `ReportGatheredRpc`",
        "reports a claim instead of requesting a check. Line",
        "14 sets `Depleted.Value = true` as soon as the server",
        "hears from ANY client — no distance check, no",
        "depletion check, nothing. The `[Rpc(SendTo.Server)]`",
        "attribute is doing its job perfectly; the code it",
        "runs is the problem. A client doesn't even need to be",
        "near the tree, or even alive, to call this and drain",
        "every resource in the scene. The fix is the",
        "walkthrough's pattern: before line 14 can run, check",
        "`Depleted.Value` isn't already true, and check",
        "`Vector3.Distance` against the caller's real position",
        "— the server deciding, not the client declaring.",
      ].join("\n"),
      fixedCode: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class ResourceNode : NetworkBehaviour",
        "{",
        "    [SerializeField] private string resourceKind"
          + " = \"wood\";",
        "    [SerializeField] private float gatherRange"
          + " = 3f;",
        "",
        "    public NetworkVariable<bool> Depleted =",
        "        new NetworkVariable<bool>(false);",
        "",
        "    [Rpc(SendTo.Server)]",
        "    public void RequestGatherRpc(",
        "        Vector3 foxPosition)",
        "    {",
        "        if (Depleted.Value)",
        "        {",
        "            return;",
        "        }",
        "        float distance = Vector3.Distance(",
        "            transform.position, foxPosition);",
        "        if (distance > gatherRange)",
        "        {",
        "            return;",
        "        }",
        "        Depleted.Value = true;",
        "        Debug.Log(",
        "            \"A fox gathered \" + resourceKind);",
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
            "What's the core difference between a",
            "NetworkVariable and an RPC?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A NetworkVariable is state that stays in "
                + "sync; an RPC is a one-time message asking "
                + "another machine to do something",
              correct: true,
              feedback: [
                "Right. State persists — you can check a",
                "NetworkVariable's `.Value` any time. An RPC",
                "fires once, runs its body on the target",
                "machine, and is gone; there's nothing left to",
                "inspect afterward except whatever state",
                "change it caused.",
              ].join("\n"),
            },
            {
              text: "They're two names for the same mechanism",
              correct: false,
              feedback: [
                "They solve different problems. A",
                "NetworkVariable replicates a value",
                "automatically forever; an RPC runs a method",
                "on a different machine, once, when called.",
                "Confusing them leads to reaching for the",
                "wrong tool — like trying to give a value",
                "an `.OnValueChanged` when what you actually",
                "have is a message.",
              ].join("\n"),
            },
            {
              text: "A NetworkVariable only works for the "
                + "server; an RPC only works for clients",
              correct: false,
              feedback: [
                "Both can be read or called from either side",
                "in different ways — a NetworkVariable's",
                "default is server-*write*, but any machine",
                "reads it, and RPCs can target the server or",
                "clients depending on the attribute. The real",
                "split is state versus message, not a client/",
                "server ownership rule.",
              ].join("\n"),
            },
            {
              text: "An RPC is just a NetworkVariable that "
                + "resets to false after one frame",
              correct: false,
              feedback: [
                "An RPC isn't a variable at all — it's a",
                "method call that executes remotely. There's",
                "no value sitting around resetting; the",
                "method's body runs once, on the target",
                "machine, and that's the whole event.",
              ].join("\n"),
            },
          ],
          explanation: [
            "NetworkVariables carry state, RPCs carry",
            "moments. A camp's current health is state —",
            "keep it in a NetworkVariable. A fox pressing",
            "gather is a moment — send it as an RPC and let",
            "the server decide what state, if any, should",
            "change because of it.",
          ].join("\n"),
        },
        {
          prompt: [
            "In `RequestGatherRpc`, marked",
            "`[Rpc(SendTo.Server)]`, a client calls the method.",
            "Where does the method's BODY actually execute?",
          ].join("\n"),
          code: [
            "[Rpc(SendTo.Server)]",
            "public void RequestGatherRpc(",
            "    Vector3 foxPosition)",
            "{",
            "    // guards, then Depleted.Value = true;",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "On the server — that's what "
                + "`SendTo.Server` means",
              correct: true,
              feedback: [
                "Exactly. `SendTo.Server` names the execution",
                "target. No matter which client makes the",
                "call, the guards, the distance check, and the",
                "eventual `Depleted.Value = true` all run on",
                "the server. That's what makes it trustworthy",
                "— the deciding code runs somewhere the",
                "caller can't tamper with.",
              ].join("\n"),
            },
            {
              text: "On the calling client, then the result is "
                + "sent to the server",
              correct: false,
              feedback: [
                "That's backwards, and it's the exact mistake",
                "that makes an RPC pointless for validation.",
                "If the guards ran on the client, a modified",
                "client could just skip them. `SendTo.Server`",
                "means the code — guards included — runs",
                "on the server, not the caller.",
              ].join("\n"),
            },
            {
              text: "On every machine at once, client and "
                + "server both",
              correct: false,
              feedback: [
                "A single `[Rpc(SendTo.Server)]` call runs on",
                "one target: the server. Running the same",
                "logic everywhere is what a NetworkVariable's",
                "replication achieves for a value — an RPC",
                "call targets one destination, named by its",
                "`SendTo` argument.",
              ].join("\n"),
            },
            {
              text: "Wherever the ResourceNode GameObject "
                + "happens to be owned",
              correct: false,
              feedback: [
                "Ownership decides who's allowed to move an",
                "object or steer input for it — not where an",
                "RPC's body runs. `SendTo.Server` is explicit",
                "about the destination regardless of who owns",
                "this particular node.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The attribute's argument is the whole answer:",
            "`SendTo.Server` sends execution to the server, full",
            "stop. Reading any RPC starts with this question —",
            "where does the body run — because that's where",
            "you go looking for (or checking for) validation.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes a server RPC that reads",
            "`Health.Value -= damageAmount;` on its very first",
            "line, with no checks above it. What's missing,",
            "using this lesson's vocabulary?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The validate step — it applies the "
                + "change without checking whether the "
                + "request is legitimate",
              correct: true,
              feedback: [
                "Right. Request → validate → apply, and this",
                "code skips straight to apply. Is the attacker",
                "close enough? Is a cooldown up? Is the target",
                "even alive? None of that gets asked before",
                "the damage lands — exactly the",
                "`ReportGatheredRpc` mistake, applied to health",
                "instead of resources.",
              ].join("\n"),
            },
            {
              text: "The RPC attribute — without it, this "
                + "can't be a server RPC at all",
              correct: false,
              feedback: [
                "The question states it's already a server",
                "RPC — the attribute is assumed present and",
                "correct. The problem lives inside the method",
                "body, in what runs (or doesn't) before the",
                "state change.",
              ].join("\n"),
            },
            {
              text: "The `Rpc` suffix on the method name",
              correct: false,
              feedback: [
                "A missing suffix would be a naming problem",
                "NGO itself would reject at compile time —",
                "not a silent gameplay bug. This question is",
                "about logic that's present but incomplete,",
                "not a naming violation.",
              ].join("\n"),
            },
            {
              text: "Nothing — damage is state, so a "
                + "NetworkVariable write is always correct "
                + "as the first line",
              correct: false,
              feedback: [
                "Writing the NetworkVariable isn't wrong in",
                "itself — it's doing it with NO guard above",
                "it that's wrong. The write should be the LAST",
                "line of the method, after every check has",
                "passed, not the first.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Any server RPC that mutates state should make you",
            "ask: what stood between the request and this line?",
            "Zero guards means zero validation — the server is",
            "just trusting whatever the client claims, which is",
            "the whole cheat this lesson trains you to catch.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI hands you a script using `[ServerRpc]` "
              + "and `[ClientRpc]` instead of "
              + "`[Rpc(SendTo.Server)]`/`[Rpc(SendTo...)]`. "
              + "What should you conclude?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's drawing on older NGO patterns; the "
                + "request/validate/apply logic can still be "
                + "correct even if the spelling is dated",
              correct: true,
              feedback: [
                "Exactly the honest read. `[ServerRpc]`/",
                "`[ClientRpc]` are the legacy pair — real,",
                "older attributes AI training data is full of.",
                "Seeing them is a version-fidelity flag, not",
                "proof the underlying validation logic is",
                "wrong. Check the guards on their own merits.",
              ].join("\n"),
            },
            {
              text: "The code definitely won't compile in a "
                + "modern project",
              correct: false,
              feedback: [
                "Too strong — the legacy attributes are real",
                "APIs from an earlier NGO version, not typos.",
                "Whether they compile in YOUR project depends",
                "on your installed package version; either way,",
                "it's a signal to confirm the version, not an",
                "automatic failure.",
              ].join("\n"),
            },
            {
              text: "The AI made up an API that never existed",
              correct: false,
              feedback: [
                "These aren't invented — `[ServerRpc]` and",
                "`[ClientRpc]` were the real, standard NGO",
                "attributes before the 2.x unification. The",
                "issue is staleness, not hallucination — a",
                "different failure mode with a different fix.",
              ].join("\n"),
            },
            {
              text: "The RPC will now run on every machine "
                + "instead of just one",
              correct: false,
              feedback: [
                "The legacy pair targets exactly the same",
                "places the new attribute does —",
                "`[ServerRpc]` still means \"runs on the",
                "server.\" The spelling changed; where the code",
                "executes did not.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the version-fidelity habit from module 4,",
            "applied to RPCs specifically: recognize the legacy",
            "spelling on sight, don't panic about it, and ask",
            "your AI to confirm which one your installed NGO",
            "package expects before you ship either version.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate says: \"I'll just have the client send",
            "an RPC saying `IGatheredWood(5)`, and the server",
            "adds 5 wood to that player's tally — simpler than",
            "all these distance checks.\" What's the risk?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The server would be trusting the client's "
                + "claim instead of checking it — any "
                + "modified client could send that RPC from "
                + "anywhere, any time",
              correct: true,
              feedback: [
                "Right — this is the \"tells versus asks\"",
                "trap from earlier, worded as a real request.",
                "`IGatheredWood(5)` is a report, not a",
                "question, and the server has no way to",
                "confirm it's true. \"Simpler\" here means",
                "\"unenforceable,\" which is the opposite of",
                "safe.",
              ].join("\n"),
            },
            {
              text: "RPCs can't take integer arguments like `5`",
              correct: false,
              feedback: [
                "RPCs can carry ordinary parameters — ints,",
                "floats, Vector3s — without issue. The",
                "problem here has nothing to do with the",
                "argument type; it's that the server never",
                "checks whether the claim is true.",
              ].join("\n"),
            },
            {
              text: "This would require a NetworkVariable, "
                + "which can't hold a per-player amount",
              correct: false,
              feedback: [
                "The tally storage isn't the issue being",
                "raised — the teammate's plan is about how",
                "the AMOUNT gets decided. Whether it lands in",
                "a NetworkVariable or elsewhere, the real",
                "problem is trusting an unchecked client claim",
                "in the first place.",
              ].join("\n"),
            },
            {
              text: "Nothing — it's fine as long as the "
                + "method name ends in Rpc",
              correct: false,
              feedback: [
                "The `Rpc` suffix is a naming rule, not a",
                "safety guarantee. `ReportGatheredRpc` from",
                "the spot-the-bug also ended in `Rpc` and was",
                "still exploitable — the suffix says nothing",
                "about whether the method validates anything.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Simpler\" server RPCs are usually simpler because",
            "they skipped validation, not because the design is",
            "genuinely better. Any RPC whose whole argument list",
            "is \"trust me, this is what happened\" is the cheat",
            "smell — ask instead: what could the server check",
            "for itself before believing this?",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Read any RPC by naming its **three parts out loud**:",
        "what's the request, what does the server check before",
        "acting, and what actually changes if it passes? If you",
        "can't find the middle part, that's the bug.",
        "- Treat `[ServerRpc]`/`[ClientRpc]` in AI output as a",
        "**version flag, not an error** — the pattern",
        "underneath can still be right. Ask your AI to confirm",
        "which spelling your installed NGO package expects.",
        "- When an RPC's only argument is a claim about what",
        "the player did (\"I gathered it,\" \"I dealt 10",
        "damage\"), ask: **what stops a modified client from",
        "sending that RPC without it being true?** If the",
        "answer is nothing, the server needs to check instead",
        "of believe.",
        "- For anything that changes shared game state —",
        "health, inventory, depletion — default to **client",
        "asks, server decides**. If your AI's first draft has",
        "the client deciding, hand it back and ask it to move",
        "the decision to the server RPC's body.",
      ].join("\n"),
    },
  ],
};
