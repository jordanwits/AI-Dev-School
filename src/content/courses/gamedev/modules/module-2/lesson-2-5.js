// Lesson 2-5 — Physics, Collisions, and Triggers
// Module 2: How Unity Actually Runs Your Code
// Assumes 0-1..0-3, all of module 1, and 2-1..2-4 per their
// curriculum briefs: GameObjects/components/GetComponent (2-1),
// MonoBehaviour lifecycle incl. Update/FixedUpdate/Time.deltaTime
// (2-2), [SerializeField] and Inspector-overrides-code (2-3),
// GetComponent/Find/reference techniques and their smell (2-4).
// New in THIS lesson: Rigidbody as "physics takes over," Collider
// as shape, isTrigger, OnCollisionEnter/OnTriggerEnter signatures,
// the why-no-collision checklist, ResourceNode's pickup trigger.

export default {
  id: "2-5",
  title: "Physics, Collisions, and Triggers",
  minutes: 24,
  objectives: [
    "Explain what a Rigidbody and a Collider each contribute, and "
      + "why a GameObject usually needs both to collide",
    "Tell a trigger apart from a solid collision and match each "
      + "to the callback method it fires",
    "Read OnCollisionEnter and OnTriggerEnter signatures and "
      + "trace what each parameter gives you",
    "Diagnose a collision that never fires using the requirements "
      + "checklist instead of guessing at the code",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI for \"berries that disappear when a fox",
        "walks into them,\" and it hands back a script with",
        "`OnTriggerEnter` in it. Clean code, no red squiggles. You",
        "drop it onto the berry bush, hit Play, walk your fox",
        "straight through it — and nothing happens. No pickup, no",
        "error, no clue.",
        "",
        "This is the most common \"it should just work\" bug in",
        "Unity, and it's almost never the C#. `OnTriggerEnter` is a",
        "method the *engine* calls for you, only once a checklist of",
        "editor-half conditions is true first. Miss one item and",
        "your perfectly correct method sits there, forever uncalled.",
        "This lesson gives you that checklist, and the two callback",
        "shapes it decides between.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Rigidbody hands your object to the physics engine",
        "",
        "By default, a GameObject in Unity is inert — its Transform",
        "only moves if a script changes it, and nothing in the world",
        "can push it around. Add a **Rigidbody** component and that",
        "changes: Unity's physics engine takes the wheel. Gravity",
        "pulls the object down every physics step, forces can shove",
        "it, and — the part that matters most here — it becomes",
        "something physics can notice **colliding** with things.",
        "",
        "Think of a Rigidbody as opting your object into the game's",
        "traffic system. A parked car with its engine off still has",
        "a shape other cars steer around, but it isn't *part of*",
        "the traffic — nothing negotiates momentum with it. Turn the",
        "engine on and it's a participant: it can be hit, and hit",
        "back. A Rigidbody is that ignition switch.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Rigidbody",
      body: [
        "A **Rigidbody** is the component that hands a GameObject's",
        "movement over to Unity's physics engine — gravity, forces,",
        "and momentum start acting on it, and it becomes something",
        "collisions can happen to. Without one, a GameObject can",
        "still have a shape (a Collider), but physics mostly ignores",
        "it: nothing pushes it, and — as you'll see below — most",
        "collision callbacks need a Rigidbody *somewhere* in the",
        "pair to fire at all.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A Collider is the shape; a Rigidbody alone has none",
        "",
        "A Rigidbody says \"physics can move me and hit me\" — but hit",
        "me *where*? That's a separate component: the **Collider**,",
        "which defines the actual shape physics checks against — a",
        "box, a sphere, a capsule, or a mesh traced from your model.",
        "A Rigidbody with no Collider is a car with an engine but no",
        "bumpers: it moves, but nothing can register touching it.",
        "",
        "Most real GameObjects carry both, doing genuinely separate",
        "jobs: the Rigidbody answers \"do I move under physics?\", the",
        "Collider answers \"what shape am I, for touching things?\"",
        "You can have a Collider with no Rigidbody too — a wall",
        "doesn't need to move, but foxes still bump into it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Collider",
      body: [
        "A **Collider** is the component that gives a GameObject a",
        "physical shape for physics to check against — Box, Sphere,",
        "Capsule, and Mesh are the common shapes. A Collider with no",
        "Rigidbody is a static obstacle (a wall, a rock) that doesn't",
        "move but can still be bumped into. A Rigidbody with no",
        "Collider has momentum but nothing solid to hit or be hit by.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The fork: a solid hit, or a ghost that only watches",
        "",
        "Every Collider has one checkbox that decides everything",
        "that follows: **Is Trigger**. Leave it unchecked and you",
        "get a **collision** — a solid hit. Two Colliders can't",
        "occupy the same space, physics pushes them apart, and the",
        "engine calls your `OnCollision...` methods. Check **Is",
        "Trigger** and the Collider stops being solid — things pass",
        "straight through — but it still *notices* every object that",
        "passes through, and calls `OnTrigger...` methods instead.",
        "",
        "Picture a supermarket door. A locked door is a collision:",
        "walk into it and you stop, full stop. Those automatic",
        "sliding doors with a motion sensor are a trigger: nothing",
        "physically blocks you, but the sensor knows you walked",
        "through and reacts. A trigger is a sensor, not a wall.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why Foxfire's resources are triggers, not walls",
      body: [
        "A berry bush needs to notice your fox arriving and hand",
        "over berries — it does not need to physically stop your",
        "fox from approaching. That's a sensor's job, not a wall's,",
        "which is exactly why `ResourceNode`'s Collider has **Is",
        "Trigger** checked. If it were a solid collision instead,",
        "your fox would just bounce off the bush like it hit a rock",
        "— no pickup, just an awkward physics bump. Matching trigger",
        "vs. collision to what the object should *feel like* is a",
        "design decision, not a default to accept blindly.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Two method shapes, matched to the fork",
        "",
        "Unity gives you three methods for each side of that fork —",
        "`...Enter` the moment contact starts, `...Stay` every physics",
        "step while it continues, `...Exit` the moment it ends. For",
        "reading code, `Enter` is the one you'll meet constantly, so",
        "it's the one this lesson focuses on. Here are both shapes,",
        "side by side, on the class that would host them:",
      ].join("\n"),
    },
    {
      type: "compare",
      left: {
        label: "Solid hit",
        code: [
          "private void OnCollisionEnter(",
          "    Collision collision)",
          "{",
          "    Debug.Log(collision.gameObject.name);",
          "}",
        ].join("\n"),
        lang: "csharp",
      },
      right: {
        label: "Ghost sensor",
        code: [
          "private void OnTriggerEnter(",
          "    Collider other)",
          "{",
          "    Debug.Log(other.gameObject.name);",
          "}",
        ].join("\n"),
        lang: "csharp",
      },
      caption: [
        "Same idea, different parameter type. `OnCollisionEnter`",
        "hands you a `Collision` — a bundle with the other",
        "GameObject *and* physics details like contact points.",
        "`OnTriggerEnter` hands you the `Collider` directly, since",
        "there's no physical impact to describe — just \"this thing",
        "entered.\" Either way, `.gameObject` gets you the GameObject",
        "on the other side.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Reading the parameter name tells you which fork you're in",
      body: [
        "You don't have to remember which method belongs to which",
        "side — the parameter type says it for you. See a `Collision`",
        "parameter, you're reading a solid hit. See a `Collider`",
        "parameter, you're reading a trigger. That one word is a",
        "faster tell than the method name itself, especially once",
        "an AI starts naming its own wrapper methods around these.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The checklist behind every collision callback",
        "",
        "Here's the part that actually causes the bugs. Unity's",
        "physics engine only calls any of these six methods when a",
        "specific set of conditions holds across *both* GameObjects",
        "involved — and every one of those conditions lives in the",
        "editor half (0-2's split), invisible from the C# alone. This",
        "is the checklist to run, in order, the moment a collision",
        "callback refuses to fire:",
      ].join("\n"),
    },
    {
      type: "table",
      headers: [
        "Symptom",
        "What to check",
        "Why it blocks the callback",
      ],
      rows: [
        [
          "Neither `OnCollisionEnter` nor "
            + "`OnTriggerEnter` ever fires",
          "Does **at least one** of the two "
            + "GameObjects have a Rigidbody?",
          "With zero Rigidbodies in the pair, "
            + "physics treats it as two pieces of "
            + "scenery — it never checks them "
            + "against each other at all.",
        ],
        [
          "Still nothing, and a Rigidbody exists",
          "Does **each** GameObject actually have "
            + "a Collider component?",
          "No shape, nothing to detect. A "
            + "Rigidbody with no Collider has "
            + "momentum but no surface to register "
            + "contact.",
        ],
        [
          "You wanted a solid bump but got a "
            + "trigger call — or the reverse",
          "Is **Is Trigger** checked the way you "
            + "expect on the relevant Collider?",
          "This single checkbox is the entire "
            + "fork between the two method "
            + "families — mismatch it and you get "
            + "the other behavior.",
        ],
        [
          "It ignores one specific kind of "
            + "object but not others",
          "Do the two GameObjects' **Layers** "
            + "pass the Physics **collision "
            + "matrix**?",
          "Project Settings can mute collisions "
            + "between whole layers — a per-"
            + "project setting no single script "
            + "can see or override.",
        ],
        [
          "It fires once, then never again for "
            + "the same pair",
          "Did the object get deactivated, "
            + "destroyed, or marked depleted after "
            + "the first hit?",
          "That's often correct on purpose — "
            + "check whether the *design* wanted "
            + "one-shot behavior before treating "
            + "it as a bug.",
        ],
      ],
      caption: [
        "Read top to bottom, in order — each row assumes the ones",
        "above it passed. Every check here lives in the Inspector,",
        "not the script.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The require-a-Rigidbody rule, stated precisely",
      body: [
        "The exact rule that trips people up: at least ONE of the",
        "two colliding GameObjects needs a Rigidbody — it doesn't",
        "have to be both, and it doesn't have to be the one whose",
        "script you're reading. A static wall (Collider, no",
        "Rigidbody) still fires `OnCollisionEnter` on a fox that",
        "runs into it, because the fox brings the Rigidbody to the",
        "pair. Two static Colliders with no Rigidbody between them",
        "will never call anything, no matter how hard they overlap.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## FixedUpdate: physics runs on its own clock",
        "",
        "One more piece before the walkthrough. You met `Update`",
        "and `FixedUpdate` in lesson 2-2 — `Update` runs once per",
        "rendered frame, `FixedUpdate` runs on a fixed timer in step",
        "with the physics engine. Collision and trigger callbacks",
        "fire during that same physics timer, not during `Update`.",
        "In practice: move a Rigidbody by setting velocity or",
        "applying forces inside `FixedUpdate`, not `Update` — doing",
        "it from `Update` can make fast objects clip straight",
        "through thin colliders. You won't write physics code from",
        "scratch here, but `FixedUpdate` next to a Rigidbody should",
        "now read as \"physics-driven movement,\" not a random method",
        "choice.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading Foxfire's berry bush end to end",
        "",
        "Time to put all of it together on one real script:",
        "`ResourceNode`, the class behind every gatherable bush and",
        "ore vein in Foxfire Valley. Its whole job is to notice a fox",
        "arriving and hand over resources exactly once. Watch for the",
        "checklist items as they show up — this script only works",
        "because of Inspector settings you can't see in the code.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "ResourceNode's pickup trigger",
      intro: [
        "The full script stays on screen the whole way through;",
        "each step moves the spotlight to a different part of it.",
      ].join("\n"),
      code: [
        "using UnityEngine;",
        "",
        "public class ResourceNode : MonoBehaviour",
        "{",
        "    [SerializeField]",
        "    private string resourceKind = \"wood\";",
        "    [SerializeField]",
        "    private int amount = 1;",
        "",
        "    private bool depleted = false;",
        "",
        "    private void OnTriggerEnter(Collider other)",
        "    {",
        "        if (depleted)",
        "        {",
        "            return;",
        "        }",
        "",
        "        PlayerGatherer gatherer =",
        "            other.GetComponent<PlayerGatherer>();",
        "",
        "        if (gatherer == null)",
        "        {",
        "            return;",
        "        }",
        "",
        "        gatherer.CollectFrom(resourceKind, amount);",
        "        depleted = true;",
        "        gameObject.SetActive(false);",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [3, 11],
          title: "Before the method: what this node remembers",
          text: [
            "`resourceKind` and `amount` are `[SerializeField]`",
            "private fields (2-3) — an AI writing this exposes them",
            "so a designer can set `\"wood\"` on one bush and",
            "`\"berries\"` on another entirely from the Inspector, no",
            "code change needed. `depleted` starts `false` and has",
            "no `[SerializeField]` — it's not meant to be tuned, only",
            "tracked while the game runs.",
          ].join("\n"),
        },
        {
          lines: [12, 12],
          title: "The engine's doorbell, not your call",
          text: [
            "`OnTriggerEnter(Collider other)` is never called by",
            "any line in this file — Unity's physics engine calls it",
            "the instant *something's* Collider overlaps this",
            "GameObject's, but only once this GameObject's checklist",
            "passes: a Collider with Is Trigger checked, and at",
            "least one Rigidbody in the pair (almost certainly the",
            "fox's, from `PlayerGatherer`'s own components).",
          ].join("\n"),
        },
        {
          lines: [14, 17],
          title: "The one-shot guard",
          text: [
            "First thing inside: if `depleted` is already `true`,",
            "bail immediately. Without this, a second overlapping",
            "object — or the same fox lingering at the edge — could",
            "trigger the pickup logic again before the node",
            "deactivates. Reading a callback, always check the top",
            "for a guard like this one, same habit as 1-7.",
          ].join("\n"),
        },
        {
          lines: [19, 20],
          title: "Reaching into a DIFFERENT GameObject this time",
          text: [
            "Look closely at what's being called: it's",
            "`other.GetComponent<PlayerGatherer>()`, not a bare",
            "`GetComponent<...>()`. Lesson 2-1 taught `GetComponent`",
            "reaching for a sibling on the calling script's own",
            "GameObject — this is the trigger's twist. `other` IS a",
            "separate GameObject's Collider, so",
            "`other.GetComponent<T>()` searches *that* GameObject",
            "instead, asking \"does whatever just walked into me have",
            "a PlayerGatherer?\"",
          ].join("\n"),
        },
        {
          lines: [22, 25],
          title: "Filtering out everything that isn't a fox",
          text: [
            "If a NightCreature or a stray physics prop overlaps",
            "this trigger, it won't have a `PlayerGatherer`",
            "component, so `gatherer` comes back `null` and line 24",
            "returns before anything is handed out. This is how a",
            "trigger without any layer filtering still only reacts",
            "to the one kind of object it cares about.",
          ].join("\n"),
        },
        {
          lines: [27, 30],
          title: "Pay out once, then vanish",
          text: [
            "Only past every guard does the real work happen:",
            "`CollectFrom` hands the resources to the fox's own",
            "gathering script, `depleted` flips to `true` so this",
            "can never fire again, and `SetActive(false)` turns the",
            "whole GameObject off — no more Collider for anything",
            "to overlap, and no more rendering either.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Ask Claude Code to read the Inspector for `ResourceNode`'s",
        "GameObject via Unity MCP before you debug a silent pickup",
        "bug: is Is Trigger actually checked, is there a Rigidbody",
        "on the fox, do the layers line up. MCP can see that editor-",
        "half state directly instead of you screenshotting the",
        "Inspector and describing it in words — which turns a five-",
        "message back-and-forth into one read.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// PlayerGatherer, attached to the fox:",
        "public void CollectFrom(",
        "    string kind, int qty)",
        "{",
        "    Debug.Log(",
        "        \"Got \" + qty + \" \" + kind);",
        "}",
      ].join("\n"),
      prompt: [
        "Using the `ResourceNode` from the walkthrough (`resourceKind",
        "= \"wood\"`, `amount = 1`) and this `CollectFrom` on the fox's",
        "`PlayerGatherer`: the fox walks through the node's trigger",
        "twice in a row without leaving it. What prints, in total?",
      ].join("\n"),
      choices: [
        {
          text: "`Got 1 wood` once",
          correct: true,
          feedback: [
            "Right. The first `OnTriggerEnter` call passes the",
            "`depleted` guard, runs `CollectFrom`, then sets",
            "`depleted = true` and deactivates the GameObject. A",
            "deactivated GameObject has no active Collider to",
            "overlap, so nothing calls `OnTriggerEnter` a second",
            "time — there's only ever one log line.",
          ].join("\n"),
        },
        {
          text: "`Got 1 wood` twice",
          correct: false,
          feedback: [
            "This assumes `OnTriggerEnter` fires once per overlap",
            "with no memory in between. But `depleted` and",
            "`SetActive(false)` exist precisely to prevent that: the",
            "first call turns the whole node off, so there's no",
            "trigger left for a second overlap to hit.",
          ].join("\n"),
        },
        {
          text: "Nothing — walking through twice means it never "
            + "counts as entering",
          correct: false,
          feedback: [
            "\"Entering\" just means the Collider starts overlapping",
            "after not overlapping — walking through does trigger",
            "`OnTriggerEnter` the first time. The guard against a",
            "*second* pickup comes from `depleted`, not from the",
            "engine refusing to recognize repeat entries.",
          ].join("\n"),
        },
        {
          text: "`Got 2 wood` once",
          correct: false,
          feedback: [
            "That would mean `CollectFrom` ran twice with its",
            "results merged into one call — it doesn't. Each",
            "`OnTriggerEnter` that gets past the guard runs",
            "`CollectFrom` with the node's own fixed `amount`, `1`,",
            "and the guard only lets that happen once at all.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace both passes. Pass one: `depleted` is `false`, so it",
        "proceeds, logs `Got 1 wood`, sets `depleted = true`, and",
        "deactivates the GameObject. A deactivated GameObject's",
        "Collider stops participating in physics entirely, so pass",
        "two never happens — there's no trigger left to walk",
        "through. The one-shot design lives entirely in the",
        "combination of the `depleted` flag and `SetActive(false)`,",
        "not in anything the physics engine does automatically.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the sensor analogy stops holding",
        "",
        "The automatic-door comparison is honest, but it cracks in",
        "one spot: a real motion sensor can watch you leave without",
        "you touching anything else. Unity's `OnTriggerExit` needs",
        "the *same* Collider pair to separate cleanly — if the",
        "object is destroyed or deactivated while still overlapping",
        "(exactly what `ResourceNode` does), `OnTriggerExit` never",
        "fires for it. Fine here, since nothing needed an exit event",
        "— but \"why didn't my Exit method run\" is a real question",
        "you'll eventually hit.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "public class ResourceNode : MonoBehaviour",
        "{",
        "    [SerializeField]",
        "    private string resourceKind = \"berries\";",
        "    [SerializeField]",
        "    private int amount = 3;",
        "",
        "    private bool depleted = false;",
        "",
        "    private void OnCollisionEnter(Collider other)",
        "    {",
        "        if (depleted)",
        "        {",
        "            return;",
        "        }",
        "",
        "        PlayerGatherer gatherer =",
        "            other.GetComponent<PlayerGatherer>();",
        "",
        "        if (gatherer == null)",
        "        {",
        "            return;",
        "        }",
        "",
        "        gatherer.CollectFrom(resourceKind, amount);",
        "        depleted = true;",
        "        gameObject.SetActive(false);",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "This is meant to be a berry bush with Is Trigger checked on",
        "its Collider — same shape as the walkthrough. It compiles.",
        "Foxes walk straight through the bush and nothing ever",
        "happens. Click the line with the bug.",
      ].join("\n"),
      buggyLines: [10],
      hint: [
        "Compare the method name here to the method name in the",
        "walkthrough's `ResourceNode`. They're not the same, and",
        "each one only answers to one side of the trigger fork.",
      ].join("\n"),
      explanation: [
        "The clicked line declares `OnCollisionEnter(Collider",
        "other)` — a signature that will never fire the way this",
        "script needs it to. `OnCollisionEnter` takes a `Collision`",
        "parameter, and it only ever fires for",
        "*solid* hits, which requires Is Trigger to be OFF. This",
        "Collider has Is Trigger checked, so physics is generating",
        "trigger events, not collision events — and Unity never",
        "calls a method with the wrong signature for the situation.",
        "The parameter type gives it away: a `Collider` parameter",
        "belongs on `OnTriggerEnter`, never on `OnCollisionEnter`.",
        "The method silently never runs, with no compile error and",
        "no console warning, because as far as C# is concerned it's",
        "just an ordinary private method Unity happens not to call.",
      ].join("\n"),
      fixedCode: [
        "public class ResourceNode : MonoBehaviour",
        "{",
        "    [SerializeField]",
        "    private string resourceKind = \"berries\";",
        "    [SerializeField]",
        "    private int amount = 3;",
        "",
        "    private bool depleted = false;",
        "",
        "    private void OnTriggerEnter(Collider other)",
        "    {",
        "        if (depleted)",
        "        {",
        "            return;",
        "        }",
        "",
        "        PlayerGatherer gatherer =",
        "            other.GetComponent<PlayerGatherer>();",
        "",
        "        if (gatherer == null)",
        "        {",
        "            return;",
        "        }",
        "",
        "        gatherer.CollectFrom(resourceKind, amount);",
        "        depleted = true;",
        "        gameObject.SetActive(false);",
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
            "Two GameObjects overlap in the scene: a static rock",
            "(Collider, no Rigidbody) and a rolling boulder (Collider",
            "AND Rigidbody). Will a collision callback fire?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Yes — the pair only needs a Rigidbody on at "
                + "least one of them",
              correct: true,
              feedback: [
                "Right. The rule is at least one Rigidbody in the",
                "pair, not both. The boulder brings the Rigidbody;",
                "the rock's static Collider is enough shape for",
                "physics to detect the hit. This is exactly how a",
                "fox can collide with a wall that never moves.",
              ].join("\n"),
            },
            {
              text: "No — both GameObjects need their own Rigidbody",
              correct: false,
              feedback: [
                "That's a stricter rule than Unity actually",
                "enforces. Only one Rigidbody needs to exist between",
                "the two — a static wall or rock with just a",
                "Collider still participates fully as the other",
                "half of the pair.",
              ].join("\n"),
            },
            {
              text: "No — a static object can never be part of a "
                + "collision",
              correct: false,
              feedback: [
                "Static objects are collided WITH constantly — every",
                "wall a fox bumps into proves it. What a static",
                "object can't do is initiate movement on its own;",
                "it just needs to have a Collider to be hit.",
              ].join("\n"),
            },
            {
              text: "Only if both Colliders have Is Trigger checked",
              correct: false,
              feedback: [
                "Is Trigger decides WHICH method family fires",
                "(collision vs. trigger callbacks) — it doesn't",
                "decide whether anything fires at all. With Is",
                "Trigger off on both, this is a solid collision and",
                "`OnCollisionEnter` is what would run.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The Rigidbody requirement is a pair-level rule: at",
            "least one Rigidbody has to exist somewhere in the two",
            "GameObjects involved. A Collider-only object (a wall, a",
            "rock) is a perfectly valid other half of that pair —",
            "it just can never initiate the check by itself.",
          ].join("\n"),
        },
        {
          prompt: [
            "A script declares this method. What's true about when "
              + "Unity calls it?",
          ].join("\n"),
          code: "private void OnTriggerEnter(Collider other)",
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Only when this GameObject's Collider has Is "
                + "Trigger checked, and something overlaps it",
              correct: true,
              feedback: [
                "Correct. The `Collider` parameter is the tell:",
                "trigger methods only fire on a Collider with Is",
                "Trigger checked. If it were unchecked, this same",
                "method would simply never be called — Unity would",
                "be generating `OnCollisionEnter` events instead.",
              ].join("\n"),
            },
            {
              text: "Every physics step, for as long as anything is "
                + "overlapping",
              correct: false,
              feedback: [
                "That's `OnTriggerStay`'s job, not `Enter`'s.",
                "`OnTriggerEnter` fires exactly once, at the moment",
                "overlap begins — repeated overlap without leaving",
                "and re-entering doesn't call it again.",
              ].join("\n"),
            },
            {
              text: "Any time this GameObject's Transform changes "
                + "position",
              correct: false,
              feedback: [
                "Moving alone never calls this — only physics",
                "detecting an actual Collider overlap does, and that",
                "overlap has to be checked against Is Trigger and",
                "the Rigidbody requirement first.",
              ].join("\n"),
            },
            {
              text: "Whenever `depleted` is set to `true` inside the "
                + "method",
              correct: false,
              feedback: [
                "That's backwards — `depleted` is something the",
                "method's own body might set; it has no power to",
                "call the method. The engine decides when to call",
                "`OnTriggerEnter`, based purely on physics overlap.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A `Collider` parameter means this is a trigger",
            "callback — it only fires on a Collider with Is Trigger",
            "checked, exactly once per overlap that begins. Everything",
            "else (repeated calls, Transform-change triggers) belongs",
            "to a different method or isn't how physics works at all.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your fox walks straight through a `ResourceNode` and",
            "nothing happens — no pickup, no console output, no",
            "error. Per this lesson's checklist, what's the first",
            "thing to check?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Whether at least one Rigidbody exists between "
                + "the fox and the node, and whether both have "
                + "Colliders",
              correct: true,
              feedback: [
                "Right — that's the top of the checklist for a "
                  + "reason. A silent, error-free non-event almost "
                  + "always means the callback was never called at "
                  + "all, and the most common cause is a missing "
                  + "Rigidbody or Collider on one side of the pair.",
              ].join("\n"),
            },
            {
              text: "Whether `CollectFrom`'s math is adding the "
                + "wrong amount",
              correct: false,
              feedback: [
                "Wrong math would still print SOMETHING via",
                "`Debug.Log` — a wrong number, not silence. Total",
                "silence with no output at all points to the",
                "callback never running, which is an editor-half",
                "question, not an arithmetic one.",
              ].join("\n"),
            },
            {
              text: "Whether `PlayerGatherer` is spelled correctly "
                + "in the script",
              correct: false,
              feedback: [
                "A real spelling mistake in a type name fails to",
                "compile, and you'd see that before ever pressing",
                "Play. A clean compile with silent, error-free",
                "non-behavior points at the scene setup, not a typo.",
              ].join("\n"),
            },
            {
              text: "Whether `resourceKind` was set to an empty "
                + "string",
              correct: false,
              feedback: [
                "An empty `resourceKind` would still run",
                "`CollectFrom` and print something, just with a",
                "blank name — you'd see a log line, not nothing at",
                "all. Total silence points further upstream, at",
                "whether the callback fires in the first place.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Nothing happened, no error at all\" is the fingerprint",
            "of a collision callback that was never called — and",
            "the checklist runs Rigidbody-and-Collider presence",
            "first because it's the single most common reason. Only",
            "once a callback is confirmed to run does it make sense",
            "to suspect the logic inside it.",
          ].join("\n"),
        },
        {
          prompt: [
            "You want night creatures to physically block a fox from",
            "walking through the camp gate, but pass freely through",
            "each other. Which Is Trigger setup matches?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Is Trigger OFF on the gate's Collider",
              correct: true,
              feedback: [
                "Right. A solid block — something the fox physically",
                "cannot walk through — is a collision, and",
                "collisions require Is Trigger to be unchecked. This",
                "is the gate acting like a locked door, not a",
                "motion-sensor door.",
              ].join("\n"),
            },
            {
              text: "Is Trigger ON on the gate's Collider",
              correct: false,
              feedback: [
                "A trigger is a ghost sensor — things pass straight",
                "through it, which is the opposite of what a solid",
                "gate needs to do. Is Trigger ON is right for a",
                "sensor like `ResourceNode`, not for something that",
                "should physically stop the fox.",
              ].join("\n"),
            },
            {
              text: "It doesn't matter, since Rigidbody decides "
                + "solidity",
              correct: false,
              feedback: [
                "Rigidbody decides whether something is affected by",
                "physics at all — Is Trigger is the separate switch",
                "that decides whether a Collider is solid or",
                "ghost-like. For a physical block, Is Trigger has to",
                "be off.",
              ].join("\n"),
            },
            {
              text: "Give the gate a Collider but no Rigidbody, and "
                + "leave Is Trigger checked",
              correct: false,
              feedback: [
                "The no-Rigidbody part is fine for a static gate —",
                "but leaving Is Trigger checked still makes it a",
                "sensor, not a wall. Foxes would walk right through",
                "while `OnTriggerEnter` quietly fired, which isn't",
                "the physical block being asked for here.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Solid and physical always means Is Trigger unchecked,",
            "no matter what the object is. `ResourceNode` is a",
            "trigger because it's a sensor, not a wall; a camp gate",
            "meant to physically stop movement needs the opposite",
            "setting — the design intent decides the checkbox.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When an AI hands you `OnCollisionEnter` or",
        "`OnTriggerEnter`, check the parameter type — `Collision`",
        "or `Collider` — against the Is Trigger checkbox the object",
        "actually needs.",
        "- \"Compiles but the collision never fires\" is an editor-",
        "half bug almost every time. Run the checklist before asking",
        "for a rewrite: Rigidbody on one side, Colliders on both,",
        "Is Trigger set on purpose, layers not muted.",
        "- State which side of the fork you want in plain language",
        "— \"physically block the fox\" versus \"just notice and",
        "react\" — instead of letting the AI guess a checkbox.",
        "- A trigger firing more times than expected usually means a",
        "missing one-shot guard (a flag like `depleted`), not bad",
        "physics.",
      ].join("\n"),
    },
  ],
};
