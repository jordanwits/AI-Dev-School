// Lesson 5-6 — Spawning: Objects That Exist Everywhere
// Module 5: Netcode for GameObjects: Foundations
// Assumes 0-1..0-3, all of module 1, module 2 (Instantiate at
// reading level is NOT yet formally covered pre-3-1, so this
// lesson leans on 3-1's treatment of it directly), module 3
// (3-1's Instantiate / scene-authored vs runtime-spawned / the
// (Clone) suffix tell), module 4 (4-2's six-mode failure catalog,
// specifically mode 3, the editor-blind fix), and 5-1/5-2 (roles,
// authority, NetworkManager/NetworkObject/NetworkBehaviour, the
// IsServer guard, OnNetworkSpawn). Ownership TRANSFER (5-5) and
// RPCs (5-4) are NOT assumed — this lesson only needs "an object
// has a default owner when it spawns" at recognition level, which
// 5-2's table already stated ("how that gets decided is 5-5's
// story — for now, just read it as 'mine to control'"). No RPC
// attribute appears anywhere in this file.
//
// Canon check (per docs/GAMEDEV-ADDENDUM.md): WaveSpawner and
// NightCreature reused exactly as named in the curriculum and in
// 4-2/4-1's recognition-level mentions. No new parallel systems.
//
// API-fidelity note (the #1 constraint per the addendum): every
// real API named is on the safe list — Instantiate(...),
// GetComponent<T>(), NetworkObject.Spawn(), NetworkObject.Despawn()
// (named at recognition only, not shown as executable code, since
// the addendum's safe list covers Spawn but not Despawn explicitly
// — the prose hedges this exactly as instructed: "the exact
// despawn call... ask your AI to confirm against your installed
// package"), IsServer, NetworkBehaviour, OnNetworkSpawn. The
// NetworkPrefabs list is named at recognition only, per the
// addendum's editor-menu rule ("named at recognition level...
// without click-path precision that rots") — never shown as a
// screenshot, never given exact menu steps. Debug.Log output in
// the predict-output is exact because it comes from the sample's
// own Debug.Log calls, which we fully control.

export default {
  id: "5-6",
  title: "Spawning: Objects That Exist Everywhere",
  minutes: 26,
  objectives: [
    "Read spawn code and separate the local-creation step "
      + "(Instantiate) from the broadcast step (NetworkObject.Spawn)",
    "Explain the NetworkPrefabs registration list as an "
      + "editor-half requirement code alone can't satisfy",
    "Diagnose the classic bug: an object Instantiate created "
      + "but never Spawned, visible only on the host",
    "Distinguish a scene-placed NetworkObject from one a script "
      + "spawns at runtime",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "A friend joins your Foxfire session as a client. A night",
        "wave starts. On your screen — the host's — three creatures",
        "stalk toward the camp. Your friend's screen shows nothing.",
        "No error, no red text anywhere. Just an empty field where",
        "a fight should be.",
        "",
        "You already know the shape of this kind of bug: lesson 5-3",
        "showed a NetworkVariable that changed on the server but",
        "never touched a client, because the write happened on the",
        "wrong machine. This is that same family, one layer earlier.",
        "Before a creature's health can replicate to anyone, the",
        "*creature itself* has to exist on every machine — and",
        "that's a step your AI can get half-right in a way that",
        "compiles clean and looks correct until a real client",
        "actually connects.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why creating an object and broadcasting it are two jobs",
      body: [
        "Lesson 3-1 taught you `Instantiate` as \"build a new",
        "instance of a template, right now\" — and that was always",
        "true only on the one machine that ran the line. In a",
        "single-player game, one machine is the whole audience, so",
        "that was the whole story. In a co-op session, the host and",
        "every client are each running their own copy of Foxfire,",
        "and `Instantiate` still only ever touches the machine that",
        "called it. Making a night creature exist on every screen at",
        "once is a second, separate step — and skipping it is",
        "exactly why your friend sees an empty field.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A prop built backstage versus a prop wheeled onstage",
        "",
        "Picture a theater crew building a new prop in the workshop",
        "— a fake tree for tonight's scene. The moment it's built, it",
        "exists. It's real wood, real paint, sitting right there. But",
        "the audience can't see it yet, because it's still backstage.",
        "Only when a stagehand physically wheels it out past the",
        "curtain does every seat in the house actually see the tree.",
        "",
        "`Instantiate` is the workshop: it builds the object, for",
        "real, but only in one machine's private \"backstage\" — that",
        "machine's own memory. `NetworkObject.Spawn()` is wheeling it",
        "past the curtain: the moment Netcode tells every other",
        "connected machine \"this exists now, here's what it is, go",
        "create your own copy of it too.\" Build it, then broadcast",
        "it — two separate moments, and skipping the second one",
        "leaves the object stuck backstage forever, real on one",
        "machine and invisible everywhere else.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "NetworkObject.Spawn()",
      body: [
        "**`NetworkObject.Spawn()`** is the call that takes a",
        "GameObject that already exists on one machine — usually",
        "just built with `Instantiate` — and tells Netcode to create",
        "a matching copy of it on every other connected machine,",
        "under the same shared identity. Before `Spawn()` runs, the",
        "object is real but purely local. After it runs, every",
        "machine in the session has its own instance of the same",
        "networked thing, the same way 5-3's NetworkVariable put one",
        "value on every screen at once.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's Foxfire's `WaveSpawner` doing this correctly — the",
        "same script lesson 4-2 mentioned in passing, now with its",
        "actual spawning code filled in. Read it with the two-step",
        "idea in mind: which line only builds locally, and which line",
        "does the broadcasting?",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "WaveSpawner, spawning one night creature",
      intro: [
        "One method, two very different jobs inside it. The full",
        "listing stays on screen the whole time — each step moves",
        "the spotlight to one piece of the spawn sequence.",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class WaveSpawner : NetworkBehaviour",
        "{",
        "    [SerializeField]",
        "    private GameObject creaturePrefab;",
        "    [SerializeField]",
        "    private Transform spawnPoint;",
        "",
        "    public void SpawnNightCreature()",
        "    {",
        "        if (!IsServer)",
        "        {",
        "            return;",
        "        }",
        "",
        "        GameObject creature = Instantiate(",
        "            creaturePrefab,",
        "            spawnPoint.position,",
        "            Quaternion.identity);",
        "",
        "        NetworkObject netObj =",
        "            creature.GetComponent<NetworkObject>();",
        "        netObj.Spawn();",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [4, 9],
          title: "A NetworkBehaviour with two editor-wired fields",
          text: [
            "`WaveSpawner` extends `NetworkBehaviour`, 5-2's contract",
            "with network powers. `creaturePrefab` and `spawnPoint`",
            "are `[SerializeField]` — 2-3's rule applies exactly as",
            "before: whatever prefab is dragged into that slot in the",
            "Inspector is what actually spawns, no matter what the",
            "field's default looks like in the script.",
          ].join("\n"),
        },
        {
          lines: [13, 16],
          title: "The guard: only the server spawns",
          text: [
            "Same shape as every guard in 5-2: `if (!IsServer) return;`",
            "stops any client from running the rest of this method.",
            "Spawning a night creature changes what exists in the",
            "shared session — that's authority's job, so only the",
            "server is allowed to start the sequence at all.",
          ].join("\n"),
        },
        {
          lines: [18, 21],
          title: "Step one: Instantiate builds it, locally",
          text: [
            "This is exactly 3-1's `Instantiate` — build a new",
            "instance of `creaturePrefab` at `spawnPoint.position`.",
            "Right now, this GameObject exists in memory on ONE",
            "machine: whichever one is running as the server. No",
            "client knows anything happened yet. This is the prop",
            "sitting in the workshop, built but still backstage.",
          ].join("\n"),
        },
        {
          lines: [23, 25],
          title: "Step two: find the NetworkObject, then Spawn it",
          text: [
            "`GetComponent<NetworkObject>()` (2-1's method, read the",
            "same way as ever) grabs the NetworkObject component that",
            "must already sit on `creaturePrefab` — the marker 5-2",
            "introduced as \"this thing exists across the network.\"",
            "Line 25, `netObj.Spawn()`, is the broadcast: the instant",
            "it runs, every connected client creates its own matching",
            "copy of this exact creature.",
          ].join("\n"),
        },
        {
          lines: [18, 25],
          title: "Two calls, two very different reach",
          text: [
            "Step back and compare the pair. `Instantiate` on line 18",
            "touches only the server's memory. `Spawn()` on line 25",
            "touches every machine in the session. They sit a handful",
            "of lines apart and look like an ordinary two-step setup —",
            "but one of those lines is local, and the other is the",
            "entire reason this creature becomes real for your friend",
            "too.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The step no code sample can show you",
        "",
        "Here's the part of this story that lives entirely in the",
        "editor half, not in `WaveSpawner.cs` at all. `Spawn()`",
        "doesn't work on just any prefab — Netcode has to already",
        "know, in advance, which prefabs are allowed to exist across",
        "the network. That list lives on your **NetworkManager**",
        "(5-2's conductor), in a setting usually called the",
        "**NetworkPrefabs list**: a registry of every prefab Spawn()",
        "is permitted to broadcast.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Compiles clean, spawns nothing — the editor-blind fix, with teeth",
      body: [
        "Lesson 4-2 named this exact shape as mode 3: code that's",
        "completely correct, paired with an editor-half step that",
        "never made it out of the chat window. Your AI can write",
        "every line of `WaveSpawner` perfectly, tell you \"and make",
        "sure `NightCreature` is added to your NetworkManager's",
        "NetworkPrefabs list,\" and that one sentence is the whole",
        "difference between a working wave and a silent failure.",
        "Skip it, and `Spawn()` either throws or is quietly refused —",
        "the exact wording varies by version, so have your AI confirm",
        "it against your installed package — while the C# itself",
        "never shows a single red squiggle.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "This is the golden diagnostic question from lesson 0-2,",
        "back for a very concrete reason: \"does this bug live in code",
        "or in the scene?\" A missing NetworkPrefabs entry is 100%",
        "editor-half. Reading `WaveSpawner.cs` a hundred more times",
        "won't reveal it, because there's nothing wrong with the",
        "script. The fix is a checkbox in a list your AI can *tell*",
        "you to check, but can't reach in and check for you.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Inside WaveSpawner (see the walkthrough above), the",
        "// guard now logs before returning:",
        "if (!IsServer)",
        "{",
        "    Debug.Log(\"Not the server, skipping spawn.\");",
        "    return;",
        "}",
        "Debug.Log(\"Server is spawning a creature.\");",
        "",
        "// SpawnNightCreature() runs once on EVERY connected",
        "// machine (host + one client) at the same moment.",
      ].join("\n"),
      prompt: [
        "The host is running the server. A separate machine has",
        "joined as an ordinary client. Something calls",
        "`SpawnNightCreature()` on both machines at once. What does",
        "the **client's own console** print?",
      ].join("\n"),
      choices: [
        {
          text: "`Not the server, skipping spawn.`",
          correct: true,
          feedback: [
            "Right. On the client's machine, `IsServer` is false, so",
            "the guard logs `\"Not the server, skipping spawn.\"` and",
            "returns immediately. The client's copy of this method",
            "never reaches the spawn line at all — spawning is the",
            "server's job alone.",
          ].join("\n"),
        },
        {
          text: "`Server is spawning a creature.`",
          correct: false,
          feedback: [
            "That's the host's own console output, not the client's.",
            "This method runs on both machines, but the guard reads",
            "`IsServer` fresh on each one — and on the client, that's",
            "false, so it never reaches the line that logs this",
            "message.",
          ].join("\n"),
        },
        {
          text: "Both lines, one after the other",
          correct: false,
          feedback: [
            "The guard's `return;` on the client stops execution right",
            "there — the method can't fall through to the second",
            "`Debug.Log` after already returning. Only one of these",
            "two lines runs per machine, and which one depends on",
            "whether that machine is the server.",
          ].join("\n"),
        },
        {
          text: "Nothing — SpawnNightCreature only runs on the server",
          correct: false,
          feedback: [
            "The method itself runs on both machines here — the",
            "prompt says so directly. What differs is how far each",
            "machine gets *into* it: the client enters the method,",
            "hits the guard, logs its message, and returns, all before",
            "any spawning logic.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Same method, same two `Debug.Log` lines, two machines with",
        "different answers to `IsServer`. On the host, the guard's",
        "condition is false, so it skips past to log `\"Server is",
        "spawning a creature.\"` and continue into the spawn code. On",
        "the client, the guard's condition is true, so it logs",
        "`\"Not the server, skipping spawn.\"` and returns before ever",
        "reaching `Instantiate` or `Spawn()`. This is exactly why",
        "spawning is safe to gate the same way every other",
        "authority-only action in this module has been gated.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Ownership and despawning, in one honest paragraph each",
        "",
        "Every spawned NetworkObject gets an owner the instant it's",
        "spawned, even if nothing in your code says so explicitly.",
        "Leave it unspecified, the way `WaveSpawner` does above, and",
        "the server owns it by default — matching 5-2's table entry",
        "for `IsOwner`. Handing ownership to a specific *client*",
        "instead (say, a resource node that briefly belongs to",
        "whoever's chopping it) is possible, but the exact call for",
        "that and the full rules of transferring ownership later are",
        "lesson 5-5's job, not this one — for now, just know a spawned",
        "object is never ownerless.",
        "",
        "Objects don't stay spawned forever, either. When a night",
        "creature dies, it needs to disappear from every machine at",
        "once, the same way it appeared on every machine at once.",
        "Netcode's NetworkObject exposes a despawn call for exactly",
        "this — the precise name and signature vary slightly by",
        "version, so treat it the way this course treats every edge",
        "you haven't seen written out yet: ask your AI to confirm the",
        "exact call against your installed NGO package before you",
        "trust it blind. The idea to keep is simple regardless of the",
        "exact spelling: **spawning and despawning are the same kind",
        "of broadcast, in opposite directions.**",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "The NetworkPrefabs list is exactly the kind of state a",
        "coding AI can't see on its own — it lives in the",
        "NetworkManager's Inspector, not in any `.cs` file. Claude",
        "Code with the Unity MCP can read your NetworkManager's",
        "current configuration directly and tell you whether",
        "`NightCreature` is actually registered, instead of you",
        "hunting through the Inspector by hand or trusting that the",
        "AI remembered to mention it. Asking \"is this prefab in the",
        "NetworkPrefabs list right now?\" turns a guess into a fact.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the theater analogy has to stop",
        "",
        "A backstage prop, once built, sits there indefinitely until",
        "someone wheels it out — nothing about it changes on its own.",
        "A GameObject built with `Instantiate` and never `Spawn`ed is",
        "similarly stuck, but with one difference worth being honest",
        "about: it's still a completely normal, working GameObject on",
        "the machine that made it. It has its scripts, its physics,",
        "its `Update` running every frame (2-2) — the server sees it",
        "fine and can even interact with it. It just never became a",
        "*shared* thing. The bug doesn't look broken on the machine",
        "that caused it; it only looks broken to everyone else.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Scene-placed vs runtime-spawned NetworkObjects",
      body: [
        "Not every NetworkObject arrives through `Spawn()`. A",
        "NetworkObject you place by hand in the scene and save —",
        "Foxfire's camp itself, holding `CampHealth`, say — already",
        "exists in the scene file for every machine that loads that",
        "scene (3-1's rule about what survives a reload, extended to",
        "netcode: the scene file is shared truth before anyone even",
        "connects). A night creature `WaveSpawner` creates mid-",
        "session has no such head start — it exists nowhere until",
        "`Instantiate` and then `Spawn()` put it there, on purpose,",
        "for exactly this reason.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class WaveSpawner : NetworkBehaviour",
        "{",
        "    [SerializeField]",
        "    private GameObject creaturePrefab;",
        "    [SerializeField]",
        "    private Transform spawnPoint;",
        "",
        "    public void SpawnNightCreature()",
        "    {",
        "        if (!IsServer)",
        "        {",
        "            return;",
        "        }",
        "",
        "        Instantiate(creaturePrefab, spawnPoint.position,",
        "            Quaternion.identity);",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "You host a Foxfire session and a night wave looks perfect —",
        "creatures stalking, camp under attack. Your friend joins as",
        "a client and reports an empty field: no creatures at all,",
        "no errors in their console either. Click the call that's",
        "missing its other half.",
      ].join("\n"),
      buggyLines: [18, 19],
      hint: [
        "The guard on lines 13-16 is correct — only the server",
        "reaches this far. Now look at what happens after that. This",
        "method builds a GameObject. Does anything ever tell Netcode",
        "that other machines should have one too?",
      ].join("\n"),
      explanation: [
        "This method calls `Instantiate` and stops. That builds a",
        "night creature, for real — but only in the server's own",
        "memory, exactly like the workshop prop that never got",
        "wheeled onstage. Nothing on lines 18-19 or anywhere else in",
        "this method ever calls `NetworkObject.Spawn()`, so Netcode",
        "never tells any client this creature exists. On the host,",
        "who's also running the client half, the creature is sitting",
        "right there in the same process — so it looks completely",
        "normal from that one seat in the house. Your friend's",
        "machine never heard a word about it, which is exactly the",
        "\"only the host sees it\" fingerprint: a feature that works",
        "perfectly for the host and produces total silence, no",
        "errors, for every real client. The fix is the second half",
        "of the spawn sequence from the walkthrough: grab the",
        "NetworkObject component off the instance `Instantiate`",
        "returned, and call `Spawn()` on it.",
      ].join("\n"),
      fixedCode: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "",
        "public class WaveSpawner : NetworkBehaviour",
        "{",
        "    [SerializeField]",
        "    private GameObject creaturePrefab;",
        "    [SerializeField]",
        "    private Transform spawnPoint;",
        "",
        "    public void SpawnNightCreature()",
        "    {",
        "        if (!IsServer)",
        "        {",
        "            return;",
        "        }",
        "",
        "        GameObject creature = Instantiate(",
        "            creaturePrefab,",
        "            spawnPoint.position,",
        "            Quaternion.identity);",
        "        creature.GetComponent<NetworkObject>()",
        "            .Spawn();",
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
            "What does `Instantiate` do in a networked scene, and",
            "what does `NetworkObject.Spawn()` add on top of it?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`Instantiate` builds the object on one machine "
                + "only; `Spawn()` broadcasts it so every connected "
                + "machine gets a matching copy",
              correct: true,
              feedback: [
                "Exactly right. `Instantiate` never changed meaning —",
                "it still just builds something in the memory of the",
                "one machine that called it (3-1). `Spawn()` is the",
                "networked step layered on top: it tells every other",
                "machine to create its own instance of the same",
                "shared object.",
              ].join("\n"),
            },
            {
              text: "They do the same thing; Spawn() is just the "
                + "newer name for Instantiate",
              correct: false,
              feedback: [
                "They're not interchangeable — Spawn() doesn't replace",
                "Instantiate, it comes right after it. Instantiate",
                "still does its ordinary local-build job first; Spawn()",
                "is the separate networking step that makes the result",
                "visible everywhere.",
              ].join("\n"),
            },
            {
              text: "Instantiate broadcasts to every machine; "
                + "Spawn() only affects the local one",
              correct: false,
              feedback: [
                "That's backwards. `Instantiate` is the local-only",
                "step, exactly as it's always been since 3-1. `Spawn()`",
                "is the one with the wider reach — it's what actually",
                "touches every connected machine.",
              ].join("\n"),
            },
            {
              text: "Instantiate only works for the server; Spawn() "
                + "only works for clients",
              correct: false,
              feedback: [
                "`Instantiate` isn't restricted by role at all — any",
                "machine can build a local GameObject with it. What's",
                "restricted is the *spawning* half: only the server",
                "should call `Spawn()`, which is exactly what the",
                "`IsServer` guard is there to enforce.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Two separate jobs, always in that order: build locally",
            "with `Instantiate`, then broadcast with `Spawn()`. A",
            "GameObject can exist perfectly well after the first step",
            "and still be invisible to everyone but the machine that",
            "made it, until the second step runs.",
          ].join("\n"),
        },
        {
          prompt: [
            "What is the NetworkPrefabs list, and why can't your AI "
              + "just fix a missing entry in it for you the way it "
              + "fixes a line of C#?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's a registry on the NetworkManager of which "
                + "prefabs Spawn() is allowed to broadcast — an "
                + "editor-half setting, not a line in any script",
              correct: true,
              feedback: [
                "Right. It's configuration sitting on a component in",
                "your scene, not a fact recorded anywhere in a `.cs`",
                "file. Your AI can write and even suggest the fix in",
                "prose — but actually adding the prefab to that list",
                "is a step you do in the editor, the same way 4-1",
                "described everything AI can't directly touch.",
              ].join("\n"),
            },
            {
              text: "It's a C# array in NetworkManager.cs your AI can "
                + "edit directly",
              correct: false,
              feedback: [
                "NetworkManager isn't a script you hand-edit for this",
                "— the prefab registration is Inspector-configured",
                "state on the NetworkManager component, in your scene",
                "or its settings. There's no array in a `.cs` file for",
                "your AI to quietly append to.",
              ].join("\n"),
            },
            {
              text: "It only matters for scene-placed NetworkObjects, "
                + "not ones Instantiate creates",
              correct: false,
              feedback: [
                "It's the opposite emphasis: this list matters",
                "specifically for objects created and Spawn()ed at",
                "runtime, like WaveSpawner's creatures. Scene-placed",
                "NetworkObjects are already saved into the scene file",
                "and don't go through this registration step at all.",
              ].join("\n"),
            },
            {
              text: "It's just documentation — Spawn() works on any "
                + "prefab regardless of this list",
              correct: false,
              feedback: [
                "It's an enforced requirement, not a note for humans.",
                "Netcode has to know in advance which prefabs are",
                "allowed to exist across the network; a prefab missing",
                "from this list is exactly the gap that produces a",
                "creature only the host ever sees.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is 4-2's mode 3 — the editor-blind fix — showing up",
            "with real stakes. The NetworkPrefabs list lives entirely",
            "in editor-half state on the NetworkManager, so no amount",
            "of correct C# can substitute for actually registering the",
            "prefab there.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the WaveSpawner walkthrough, why does",
            "`SpawnNightCreature` open with `if (!IsServer) return;`",
            "before doing anything else?",
          ].join("\n"),
          code: [
            "public void SpawnNightCreature()",
            "{",
            "    if (!IsServer)",
            "    {",
            "        return;",
            "    }",
            "    // ...Instantiate and Spawn follow...",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Spawning changes shared state everyone must "
                + "agree on, so only the machine with authority "
                + "should be allowed to start it",
              correct: true,
              feedback: [
                "Right, straight from 5-1 and 5-2. If every client",
                "also ran this method unguarded, each one could",
                "Instantiate and Spawn its own separate creature —",
                "several disagreeing copies instead of one shared",
                "night wave. The guard keeps spawning where authority",
                "already lives.",
              ].join("\n"),
            },
            {
              text: "Instantiate only compiles on the server, so the "
                + "guard prevents a build error",
              correct: false,
              feedback: [
                "`Instantiate` compiles and runs identically on any",
                "machine — nothing about it is server-exclusive at the",
                "language level. The guard exists for a design reason",
                "(who should be allowed to decide this), not a",
                "compiler one.",
              ].join("\n"),
            },
            {
              text: "Clients don't have a copy of creaturePrefab, so "
                + "Instantiate would fail on them anyway",
              correct: false,
              feedback: [
                "Every connected machine has the same prefab assets —",
                "that's how a build works. A client could technically",
                "call Instantiate on this same prefab just fine; the",
                "guard isn't compensating for a missing asset, it's",
                "enforcing who's allowed to make the shared decision.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Spawning is exactly the kind of decision 5-1 said",
            "belongs on the machine with authority: it changes what",
            "exists for everyone. The guard isn't a technical",
            "necessity of Instantiate or Spawn — it's the same design",
            "discipline every serious netcode method in this module",
            "has opened with.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate says: \"I placed the camp — with CampHealth "
              + "on it — by hand in the scene, and separately, "
              + "WaveSpawner spawns NightCreatures at runtime. Do "
              + "both need to go through NetworkObject.Spawn()?\"",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "No — the hand-placed camp is already part of "
                + "the saved scene file every machine loads; only the "
                + "runtime-created creatures need Spawn()",
              correct: true,
              feedback: [
                "Correct. A NetworkObject saved into the scene arrives",
                "on every machine the moment that scene loads — it",
                "never needed a broadcast call, because the scene file",
                "itself is the shared starting point. `Spawn()` is only",
                "for objects that come into existence *after* that, on",
                "one machine at a time, which is exactly WaveSpawner's",
                "situation.",
              ].join("\n"),
            },
            {
              text: "Yes — every NetworkObject, no matter how it was "
                + "created, needs an explicit Spawn() call to exist "
                + "anywhere",
              correct: false,
              feedback: [
                "That would make every scene-placed NetworkObject",
                "invisible until some script manually spawned it,",
                "which isn't how it works. A NetworkObject that's part",
                "of the saved scene is present on every machine as soon",
                "as the scene loads — no runtime call required.",
              ].join("\n"),
            },
            {
              text: "No — neither needs Spawn(); Netcode "
                + "automatically detects any NetworkObject in the "
                + "project",
              correct: false,
              feedback: [
                "The camp is fine without one, but WaveSpawner's",
                "creatures genuinely do need it — that's the entire gap",
                "the spot-the-bug in this lesson demonstrated. Netcode",
                "doesn't automatically broadcast something Instantiate",
                "just built; that broadcast is exactly what Spawn()",
                "does.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the scene-placed versus runtime-spawned split",
            "from this lesson, applied to a concrete pair. Scene-",
            "authored NetworkObjects ride in on the scene file itself",
            "(3-1's rule, extended); anything a script builds mid-",
            "session with Instantiate needs the explicit Spawn() step",
            "to become shared instead of staying local.",
          ].join("\n"),
        },
        {
          prompt: [
            "You host a session; a night wave looks flawless on your",
            "screen. A friend joins as a client mid-wave and sees an",
            "empty field — no creatures, no console errors on either",
            "machine. What's the single most likely explanation, "
              + "given this lesson?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "WaveSpawner is Instantiating the creatures but "
                + "never calling NetworkObject.Spawn() on them (or "
                + "the prefab isn't in the NetworkPrefabs list)",
              correct: true,
              feedback: [
                "Exactly the fingerprint this whole lesson built",
                "toward: perfect on the host, silent everywhere else,",
                "zero errors. That combination points straight at a",
                "creature that got built locally but never broadcast —",
                "either the Spawn() call is missing entirely, or the",
                "prefab was never registered so the broadcast quietly",
                "fails.",
              ].join("\n"),
            },
            {
              text: "The client's NightCreature script is a different, "
                + "outdated version than the host's",
              correct: false,
              feedback: [
                "A version mismatch on the creature's own script",
                "usually shows up as a connection failure or an error",
                "the moment the mismatched object tries to sync — not",
                "as total silence with a perfectly working host. \"Works",
                "on host, silent on client, no errors\" is this lesson's",
                "spawn-without-broadcast fingerprint specifically.",
              ].join("\n"),
            },
            {
              text: "The client's CampHealth NetworkVariable never "
                + "replicated",
              correct: false,
              feedback: [
                "A CampHealth replication problem (5-3's territory)",
                "would mean the health bar disagrees between host and",
                "client — not that entire creatures are missing from",
                "the client's scene altogether. Missing objects, not a",
                "wrong number, points at a spawn problem, not a",
                "NetworkVariable one.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Perfect for the host, empty for every real client, no",
            "errors anywhere\" is this lesson's core diagnostic",
            "signature — the same family as 5-3's \"works on host,",
            "breaks on client\" but one layer earlier: the objects",
            "themselves never got broadcast, whether from a missing",
            "`Spawn()` call or a prefab absent from the NetworkPrefabs",
            "list.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When your AI writes anything that Instantiates a networked",
        "object — a creature, a dropped resource, anything that needs",
        "to exist for every player — check for the second half:",
        "\"where's the `NetworkObject.Spawn()` call?\" A prefab that",
        "only ever gets Instantiated is stuck backstage.",
        "- Treat any AI instruction that ends with \"and add this",
        "prefab to your NetworkPrefabs list\" as load-bearing, not",
        "optional prose. It's an editor-half step nobody's code can",
        "do for you — go do it before you test.",
        "- When a networked feature works perfectly for you as host",
        "but a real client sees nothing at all, with zero errors,",
        "suspect a spawn that never broadcast before you suspect",
        "anything else. Ask your AI: \"is this object Instantiated AND",
        "Spawned, and is its prefab registered on the NetworkManager?\"",
        "- Keep scene-placed and runtime-spawned NetworkObjects",
        "straight in your head: anything saved in the scene file",
        "arrives for free when the scene loads; anything a script",
        "creates mid-session needs the full Instantiate-then-Spawn",
        "sequence, every single time.",
      ].join("\n"),
    },
  ],
};
