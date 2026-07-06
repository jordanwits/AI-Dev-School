// Lesson 3-5 — Case Study: Reading a Whole Feature
// Module 3: The Unity Project: Scenes, Prefabs, Assets
// Capstone of module 3 — an INTEGRATION read. Assumes 0-1..0-3,
// all of module 1 (C# reading + the 1-7 ritual and its "who calls
// this?" cliffhanger, plus the CampInventory class read there),
// all of module 2 (GameObject/component + GetComponent 2-1;
// MonoBehaviour lifecycle 2-2; [SerializeField] and the saved-
// value-overrides-code-default trap 2-3; reference techniques and
// their smell 2-4; OnTriggerEnter + the trigger checklist 2-5;
// coroutines/events at reading level 2-6), and module 3 so far
// (hierarchy trees + Instantiate vs scene-authored 3-1; prefab ->
// instance -> override 3-2; ScriptableObjects at recognition 3-3;
// the new Input System + the press-E-to-UI chain 3-4).
//
// API-fidelity (docs/GAMEDEV-ADDENDUM.md): every C# symbol is a
// real, stable API — MonoBehaviour, OnTriggerEnter(Collider),
// GetComponent<T>, Destroy(gameObject), [SerializeField], Debug.Log,
// Dictionary. CampInventory is 1-7's class VERBATIM with one line
// changed (: MonoBehaviour) so it can attach to the Camp GameObject
// and be Inspector-wired — which is exactly the payoff 1-7's
// cliffhanger promised. Debug.Log strings shown are exact because
// they come from the sample's own Debug.Log calls. No invented
// names, no networking (that's module 5), no sandbox (C# can't run
// in the browser — course rule).

export default {
  id: "3-5",
  title: "Case Study: Reading a Whole Feature",
  minutes: 30,
  objectives: [
    "Follow one Foxfire feature across both halves — scene "
      + "wiring and three scripts — instead of reading files alone",
    "Name every cross-script reference and how each one is "
      + "obtained",
    "Locate where a gameplay number lives, and which half would "
      + "override a code change to it",
    "Write the one-paragraph summary of a whole feature you can "
      + "now produce on sight",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You asked your AI for \"a way for foxes to gather wood from",
        "trees,\" and it delivered: two new scripts, an edit to a",
        "third, a prefab, and a line in some setup you didn't fully",
        "read. It compiles. A fox walks into an oak and the camp's",
        "wood count ticks up. It *works*.",
        "",
        "And that is exactly when you're most exposed. A feature that",
        "works is a feature you haven't had to understand yet — until",
        "the day it half-breaks, or you want to change one number, or",
        "your AI touches it again and you have to say whether the new",
        "version is still right. Everything in modules 1 through 3 was",
        "training for this single skill: taking a whole feature apart",
        "and saying, out loud, how it works.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "A feature is a vertical slice, not a file",
      body: [
        "The unit that does something in a game is almost never one",
        "script. \"Gather a resource\" is a *slice* that cuts top to",
        "bottom: a trigger in the scene, a script that reacts, a",
        "second script it hands off to, a plain data class that keeps",
        "the tally, and a UI label at the end. Reading any one file in",
        "isolation tells you a fragment. Reading the slice — following",
        "the handoffs across both halves — tells you the feature. That",
        "slice-shaped way of seeing is also how you'll brief and check",
        "an AI later in the course.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Start where the feature lives, not where the code lives",
        "",
        "The instinct is to open the first `.cs` file and start",
        "reading. Resist it. A Unity feature lives across the two",
        "halves from lesson 0-2 — code *and* scene — so the honest",
        "first question is *what's wired to what?* That's the editor",
        "half, and you read it as a hierarchy (from 3-1): the tree of",
        "GameObjects in the scene, with the couple of wiring facts",
        "that make this feature go.",
        "",
        "Here's the slice of the Foxfire scene that matters for",
        "gathering. Read it before a single line of C#.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "Hierarchy — Foxfire Valley (gathering slice)",
      code: [
        "Foxfire Valley (Scene)",
        "  Camp",
        "    CampInventory (Script)",
        "  Fox_Player",
        "    Character Controller",
        "    Rigidbody",
        "    PlayerGatherer (Script)",
        "      Camp: Camp            (dragged reference)",
        "  ResourceNode_Oak   (prefab instance)",
        "    Box Collider",
        "      Is Trigger: true",
        "    ResourceNode (Script)",
        "      Resource Kind: wood",
        "      Amount Per Fox: 5",
      ].join("\n"),
      annotations: [
        {
          line: 3,
          text: "The tally class from lesson 1-7 — now attached to a "
            + "GameObject as a component. More on that below.",
        },
        {
          line: 8,
          text: "The fox's `Camp` reference field, filled by dragging "
            + "the `Camp` object in (2-4's honest default). Not `None ⚠`.",
        },
        {
          line: 9,
          text: "A prefab instance (3-2), blue in the real Hierarchy — "
            + "the tree the fox walks into.",
        },
        {
          line: 11,
          text: "A trigger collider (2-5): a ghost sensor that fires on "
            + "contact instead of blocking the fox.",
        },
        {
          line: 14,
          text: "The node's tunable number, saved on the prefab — hold "
            + "onto this, the quiz comes back to it.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "That listing already tells you the shape of the feature",
        "before you've read any logic: a `Fox_Player` that carries a",
        "reference to the `Camp`, a tree that's a trigger, and the",
        "`CampInventory` living on the `Camp`. Three GameObjects, one",
        "dragged reference, one trigger. Now the code — three scripts,",
        "in the order the feature actually runs.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Script one: the tree notices the fox",
        "",
        "`ResourceNode` is the script on the oak. Its whole job is to",
        "detect a fox touching it and hand off the gather. Read it in",
        "ritual order (1-7), but keep one eye on the question that",
        "matters most in a slice: *when this fires, who called it, and",
        "who does it call next?*",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "ResourceNode.cs — the trigger that starts everything",
      intro: [
        "About twenty lines. The engine calls one method here; that",
        "method reaches for a sibling script on whatever touched it,",
        "and hands off. Watch the two ends: who calls in, who it calls",
        "out to.",
      ].join("\n"),
      code: [
        "using UnityEngine;",
        "",
        "public class ResourceNode : MonoBehaviour",
        "{",
        "    [SerializeField] private string resourceKind = \"wood\";",
        "    [SerializeField] private int amountPerFox = 5;",
        "",
        "    private void OnTriggerEnter(Collider other)",
        "    {",
        "        PlayerGatherer fox =",
        "            other.GetComponent<PlayerGatherer>();",
        "        if (fox == null)",
        "        {",
        "            return;",
        "        }",
        "        fox.Collect(resourceKind, amountPerFox);",
        "        Destroy(gameObject);",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [3, 6],
          title: "What it is, and what it remembers",
          text: [
            "`ResourceNode : MonoBehaviour` (2-1) is a component — it",
            "attaches to the oak. Its two fields are `[SerializeField]`",
            "(2-3), so they're the `Resource Kind: wood` and",
            "`Amount Per Fox: 5` rows you saw in the hierarchy. This",
            "node remembers *what* it gives and *how much*.",
          ].join("\n"),
        },
        {
          lines: [8, 8],
          title: "The caller you can't see: the engine",
          text: [
            "`OnTriggerEnter` is the answer to 1-7's cliffhanger, live.",
            "No line in your project calls it. Unity's physics does,",
            "automatically, the instant another collider enters this",
            "node's trigger (2-5). The `other` parameter is whatever",
            "walked in — the fox's collider, here. The engine is the",
            "boss, exactly as module 2 warned.",
          ].join("\n"),
        },
        {
          lines: [10, 11],
          title: "Reach onto the thing that touched me",
          text: [
            "`other.GetComponent<PlayerGatherer>()` (2-1) asks: does the",
            "GameObject that entered carry a `PlayerGatherer`? Note the",
            "scope — `other`, not this node. It's checking the *fox's*",
            "components, and hands back that script, or `null` if a",
            "non-fox (a falling rock, a creature) wandered in instead.",
          ].join("\n"),
        },
        {
          lines: [12, 15],
          title: "The guard: only foxes gather",
          text: [
            "This is 1-6's null discipline as a filter. If whatever",
            "touched the node has no `PlayerGatherer`, `fox` is `null`,",
            "and `return` bails before any gathering happens. So a",
            "creature brushing the tree does nothing — the guard quietly",
            "rejects everything that isn't a gathering fox.",
          ].join("\n"),
        },
        {
          lines: [16, 17],
          title: "Hand off, then remove yourself",
          text: [
            "Line 16 is the handoff: the node tells the fox's gatherer",
            "`Collect(\"wood\", 5)` — passing its own two remembered",
            "values. Then `Destroy(gameObject)` deletes the whole oak",
            "GameObject (a one-time node vanishes when gathered). The",
            "node never touches the camp's tally itself; it delegates",
            "that entirely to the fox.",
          ].join("\n"),
        },
        {
          lines: [3, 19],
          title: "The first link, summarized",
          text: [
            "Whole script in one breath: *when a fox enters this tree's",
            "trigger, tell that fox's gatherer to collect five wood,",
            "then delete the tree.* It's called by the engine and it",
            "calls `PlayerGatherer.Collect`. That out-call is the seam",
            "into script two.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "Destroy(gameObject)",
      body: [
        "`Destroy(gameObject)` tells Unity to remove a GameObject from",
        "the scene — here, the gathered oak. `gameObject` is the",
        "component's own host object (the tree this script sits on).",
        "It's the counterpart to `Instantiate` from 3-1: one adds a",
        "thing at runtime, the other takes one away. After it runs,",
        "the oak is gone from the Hierarchy.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Script two: the fox deposits into the camp",
        "",
        "`ResourceNode` handed off to `PlayerGatherer.Collect`. This is",
        "the script on `Fox_Player` — the middle link. It doesn't know",
        "anything about trees or triggers; it only knows how to take a",
        "kind and an amount and put them somewhere. Watch where",
        "\"somewhere\" comes from.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "PlayerGatherer.cs — the middle link",
      intro: [
        "Shorter still. One reference field, one method. The reference",
        "is the whole story: where does this fox's `camp` come from,",
        "and what happens the day nobody fills it in?",
      ].join("\n"),
      code: [
        "using UnityEngine;",
        "",
        "public class PlayerGatherer : MonoBehaviour",
        "{",
        "    [SerializeField] private CampInventory camp;",
        "",
        "    public void Collect(string kind, int amount)",
        "    {",
        "        if (camp == null)",
        "        {",
        "            Debug.Log(\"No CampInventory on this fox.\");",
        "            return;",
        "        }",
        "        camp.AddResource(kind, amount);",
        "        Debug.Log(\"Collected \" + amount + \" \" + kind);",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [5, 5],
          title: "The reference, and how it got here",
          text: [
            "`[SerializeField] private CampInventory camp;` is a",
            "reference field (2-3). It shows in the Inspector as the",
            "`Camp` slot you saw filled in the hierarchy. Someone",
            "*dragged* the `Camp` GameObject into it (2-4's honest",
            "default) — this is not found by code, it's wired by hand.",
            "That's why the hierarchy listing mattered before the code.",
          ].join("\n"),
        },
        {
          lines: [7, 7],
          title: "The door script one knocked on",
          text: [
            "`Collect(string kind, int amount)` is exactly the method",
            "`ResourceNode` called on line 16. Its two parameters are",
            "the node's `resourceKind` and `amountPerFox`, arriving as",
            "`kind` and `amount`. Reading a slice is just this: the",
            "out-call of one script is the entry point of the next.",
          ].join("\n"),
        },
        {
          lines: [9, 13],
          title: "The wiring guard",
          text: [
            "If `camp` was never dragged in — the `None ⚠` from 2-3 —",
            "then `camp` is `null`, and reaching through it on line 14",
            "would throw the NullReferenceException from 1-6. This guard",
            "catches that: it logs a plain-English complaint and bails.",
            "A missing drag is the single most common way this whole",
            "feature silently does nothing.",
          ].join("\n"),
        },
        {
          lines: [14, 15],
          title: "Deposit, and confirm",
          text: [
            "Line 14 is the payoff: `camp.AddResource(kind, amount)`",
            "calls into the tally class — script three. Line 15 logs",
            "`Collected 5 wood` so you can see it happen in the console.",
            "The fox's entire role is this one handoff: take what the",
            "tree gave, pass it to the camp's ledger.",
          ].join("\n"),
        },
        {
          lines: [3, 17],
          title: "The second link, summarized",
          text: [
            "In one breath: *given a kind and an amount, add them to the",
            "camp inventory this fox is wired to — or complain if it",
            "isn't wired.* Called by `ResourceNode`, it calls",
            "`CampInventory.AddResource`. One more seam, into the class",
            "you already know.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "A slice this small still spans two files and a scene, and the",
        "bug is usually the wiring, not the code. Claude Code with the",
        "Unity MCP can read your actual Hierarchy and report whether",
        "the fox's `Camp` slot is filled or sitting at `None` — the one",
        "fact none of these `.cs` files can tell you. Asking \"is the",
        "PlayerGatherer's camp reference assigned on Fox_Player?\" turns",
        "a play-mode mystery into a one-line answer.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Script three: the ledger you already read",
        "",
        "`camp.AddResource(...)` lands here — and you have read this",
        "class before. It's the `CampInventory` from lesson 1-7, the",
        "one you took apart top to bottom when the engine wasn't yet in",
        "the picture. It arrives almost unchanged. Almost.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "CampInventory.cs — 1-7's class, now wired to the engine",
      intro: [
        "The same tally class from 1-7. Rather than re-read every",
        "line, these steps focus on the one thing that changed and the",
        "question 1-7 left open: who, in the whole game, finally calls",
        "`AddResource`?",
      ].join("\n"),
      code: [
        "using System.Collections.Generic;",
        "using UnityEngine;",
        "",
        "public class CampInventory : MonoBehaviour",
        "{",
        "    private Dictionary<string, int> stock =",
        "        new Dictionary<string, int>();",
        "",
        "    public int TotalGathered { get; private set; }",
        "",
        "    public void AddResource(string kind, int amount)",
        "    {",
        "        if (amount <= 0)",
        "        {",
        "            return;",
        "        }",
        "        if (stock.ContainsKey(kind))",
        "        {",
        "            stock[kind] = stock[kind] + amount;",
        "        }",
        "        else",
        "        {",
        "            stock[kind] = amount;",
        "        }",
        "        TotalGathered = TotalGathered + amount;",
        "    }",
        "",
        "    public int CountOf(string kind)",
        "    {",
        "        if (stock.ContainsKey(kind))",
        "        {",
        "            return stock[kind];",
        "        }",
        "        return 0;",
        "    }",
        "",
        "    public bool CanAfford(string kind, int cost)",
        "    {",
        "        return CountOf(kind) >= cost;",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [4, 4],
          title: "The one line that changed",
          text: [
            "In 1-7 this read `public class CampInventory`. Now it's",
            "`public class CampInventory : MonoBehaviour`. That single",
            "addition (2-1) is what lets it attach to the `Camp`",
            "GameObject — which is why it shows up in the hierarchy as a",
            "component and can be dragged into the fox's `Camp` slot.",
            "The engine has entered the picture, exactly as 1-7 foretold.",
          ].join("\n"),
        },
        {
          lines: [6, 9],
          title: "What it remembers is untouched",
          text: [
            "The memory is identical to 1-7: `stock`, a dictionary from",
            "resource name to count, and `TotalGathered`, the running",
            "grand total. Neither serializes (a `Dictionary` and an",
            "auto-property both stay code-only, per 2-3's table), so the",
            "`Camp`'s Inspector shows no editable rows here — the tally",
            "is built purely at runtime, as foxes gather.",
          ].join("\n"),
        },
        {
          lines: [11, 26],
          title: "AddResource: the door the feature knocks on",
          text: [
            "You traced this fully in 1-7: guard against junk, then file",
            "the amount under its `kind` in `stock` and bump",
            "`TotalGathered`. Nothing about its logic changed. What",
            "changed is that you now know its *caller*: line 14 of",
            "`PlayerGatherer`, `camp.AddResource(kind, amount)`.",
          ].join("\n"),
        },
        {
          lines: [28, 40],
          title: "The readers nobody called yet",
          text: [
            "`CountOf` and `CanAfford` are still here, still correct —",
            "and in *this* feature, nothing calls them. That's normal: a",
            "class exposes more than any one feature uses. `CountOf` is",
            "what the UI label will call to show the wood count, and",
            "`CanAfford` waits for the night-cost feature. Unused-by-this",
            "-slice is not the same as dead.",
          ].join("\n"),
        },
        {
          lines: [4, 4],
          title: "1-7's cliffhanger, finally answered",
          text: [
            "1-7 ended on: this class does nothing until *something*",
            "calls it — who? Now you can name the entire chain. The",
            "engine calls `OnTriggerEnter` on the oak; that calls",
            "`PlayerGatherer.Collect`; that calls `AddResource` here. The",
            "boss at the top of the chain isn't your code — it's Unity's",
            "physics, firing on contact. That is the whole feature's",
            "spine.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The last link: the number on screen",
        "",
        "The tally now holds five wood — but a value in a dictionary",
        "isn't something the player sees. The final link is the UI",
        "label from lesson 3-4: a small HUD script calls",
        "`camp.CountOf(\"wood\")` — the reader method sitting idle in",
        "script three — and pushes the result into an on-screen text",
        "field, so `Wood: 5` appears. Every feature ends somewhere the",
        "player can perceive; here it's a label that refreshes after",
        "each gather.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "The slice, end to end",
      code: [
        "engine (physics)",
        "  -> ResourceNode.OnTriggerEnter   [scene: trigger]",
        "     -> PlayerGatherer.Collect      [ref: dragged Camp]",
        "        -> CampInventory.AddResource [runtime tally]",
        "           -> (UI reads CountOf -> \"Wood: 5\")",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "The caller at the top is not your code — it's Unity, "
            + "firing on contact. Every slice starts with a caller.",
        },
        {
          line: 3,
          text: "This handoff only works because the `Camp` reference "
            + "was dragged in — the editor-half link in a code chain.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The paragraph you can now say out loud",
        "",
        "Put the whole slice together and it collapses into something",
        "you could tell a teammate in fifteen seconds: **When a fox",
        "walks into an oak's trigger, Unity's physics calls",
        "`OnTriggerEnter` on the `ResourceNode`; the node finds the",
        "fox's `PlayerGatherer` and calls `Collect(\"wood\", 5)`; the",
        "gatherer passes that to its wired `CampInventory`, whose",
        "`AddResource` files it in the tally; and the HUD reads the new",
        "count with `CountOf` to show `Wood: 5`.**",
        "",
        "That paragraph is the deliverable of this whole course so far.",
        "If you can produce it for a feature your AI built, you can tell",
        "whether it built what you asked, spot the one weak link when it",
        "breaks, and brief a change without guessing.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Fox_Player has PlayerGatherer, its Camp slot filled.",
        "// The fox walks into ResourceNode_Oak (kind wood, 5),",
        "// then into ResourceNode_Pine (kind wood, 3).",
        "// Both trigger enters happen, in that order.",
        "// PlayerGatherer.Collect logs each collection.",
      ].join("\n"),
      prompt: [
        "Following the three scripts as wired, what does the console",
        "print, in order?",
      ].join("\n"),
      choices: [
        {
          text: "`Collected 5 wood` then `Collected 3 wood`",
          correct: true,
          feedback: [
            "Right. Each oak's `OnTriggerEnter` fires in turn, calls",
            "`Collect` with that node's own `amountPerFox` and",
            "`resourceKind`, and line 15 logs it. First node: `5 wood`.",
            "Second: `3 wood`. Two separate contacts, two logs, in",
            "contact order.",
          ].join("\n"),
        },
        {
          text: "`Collected 8 wood`",
          correct: false,
          feedback: [
            "This sums the two gathers into one line. But each node",
            "fires its own `OnTriggerEnter` separately and calls",
            "`Collect` once each, so there are two logs. The camp's",
            "*tally* does reach 8 inside `CampInventory` — but the",
            "console shows each collection as it happens, not the total.",
          ].join("\n"),
        },
        {
          text: "`Collected 5 wood` twice",
          correct: false,
          feedback: [
            "This assumes both nodes give 5. They don't: the pine's",
            "`Amount Per Fox` is 3, a value it carries on its own prefab",
            "instance. Each node passes *its own* remembered amount, so",
            "the second log reads `3 wood`, not `5`.",
          ].join("\n"),
        },
        {
          text: "Nothing — Collect only logs when the camp is null",
          correct: false,
          feedback: [
            "Backwards. The `null` branch logs the *complaint* and",
            "bails. When `camp` is wired (as stated), it skips the",
            "complaint, runs `AddResource`, and reaches line 15's",
            "`Collected ...` log every time. A wired camp is the case",
            "that prints the success line.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace the slice twice. Contact one: the oak's",
        "`OnTriggerEnter` finds the gatherer, calls `Collect(\"wood\",",
        "5)`; `camp` is wired, so `AddResource` runs and line 15 logs",
        "`Collected 5 wood`. Contact two: the pine does the same with",
        "*its* number, logging `Collected 3 wood`. The amounts differ",
        "because each node remembers its own `amountPerFox` on its own",
        "prefab instance — the exact per-instance override idea from",
        "3-2. Two contacts, two logs, in order.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "In this feature, how does `ResourceNode` get a reference to",
            "the fox's `PlayerGatherer` so it can call `Collect`?",
          ].join("\n"),
          code: [
            "private void OnTriggerEnter(Collider other)",
            "{",
            "    PlayerGatherer fox =",
            "        other.GetComponent<PlayerGatherer>();",
            "    // ...",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "It calls `GetComponent<PlayerGatherer>()` on "
                + "`other` — the collider that entered the trigger",
              correct: true,
              feedback: [
                "Exactly. The reference is grabbed at the moment of",
                "contact, off `other` (the thing that touched the node),",
                "not off the node itself. If a fox entered, `other`",
                "carries a `PlayerGatherer` and the call finds it; if not,",
                "it comes back `null` and the guard rejects it.",
              ].join("\n"),
            },
            {
              text: "It was dragged into a reference field on the node "
                + "in the Inspector",
              correct: false,
              feedback: [
                "That's how the *fox* gets its `Camp` reference, but not",
                "how the node gets the fox. The node can't be pre-wired to",
                "a fox — it doesn't know which fox will walk up. It finds",
                "the gatherer live, via `GetComponent` on whatever",
                "entered.",
              ].join("\n"),
            },
            {
              text: "It searches the whole scene for any PlayerGatherer",
              correct: false,
              feedback: [
                "`GetComponent<T>()` never searches the scene (2-1) — it",
                "looks only at the one GameObject you call it on, here",
                "`other`. That scoping is deliberate: it grabs the",
                "specific fox that touched *this* node, not some arbitrary",
                "fox elsewhere.",
              ].join("\n"),
            },
            {
              text: "`PlayerGatherer` calls the node first, and the node "
                + "replies",
              correct: false,
              feedback: [
                "The direction is the other way. The engine calls the",
                "*node's* `OnTriggerEnter` on contact, and the node",
                "reaches for the fox. `PlayerGatherer` doesn't initiate",
                "anything — it waits to be called via `Collect`.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is 2-4's reference question applied in a slice. The",
            "node obtains the gatherer by `GetComponent` on `other`, the",
            "collider that entered — a live, contact-time lookup scoped",
            "to exactly the fox that touched it. Naming *how each",
            "reference is obtained* is half of reading a feature.",
          ].join("\n"),
        },
        {
          prompt: [
            "You want each oak to give **10** wood instead of 5. You",
            "change `amountPerFox = 5` to `= 10` in `ResourceNode.cs`,",
            "but the existing oak in your scene still gives 5. Which",
            "half is the live value in, and where's the real fix?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The editor half — the prefab has a saved `Amount "
                + "Per Fox` that overrides the code default; fix it on "
                + "the prefab, not in the script",
              correct: true,
              feedback: [
                "Right — this is 2-3's override trap inside a real",
                "feature. `= 10` only sets the default a *brand-new*,",
                "never-saved node would use. The oak in your scene has its",
                "own serialized `Amount Per Fox: 5` on the prefab, and a",
                "saved value always wins. Change it on the prefab (3-2)",
                "and every instance follows.",
              ].join("\n"),
            },
            {
              text: "The code half — the number lives in `ResourceNode.cs`, "
                + "so editing the `5` there is the whole fix",
              correct: false,
              feedback: [
                "This is the trap. The number *appears* in the code, but",
                "once it's been serialized onto the prefab (you saw",
                "`Amount Per Fox: 5` in the hierarchy), that saved value",
                "outranks the code default (2-3). Editing the script alone",
                "changes nothing for the node that already exists.",
              ].join("\n"),
            },
            {
              text: "In `PlayerGatherer.cs`, because that's the script that "
                + "actually adds the wood",
              correct: false,
              feedback: [
                "`PlayerGatherer` passes along whatever `amount` it's",
                "handed — it doesn't decide the number. The amount",
                "originates on the *node* (`amountPerFox`), passed into",
                "`Collect`. Trace the value to its source: it's the",
                "node's field, saved on the node's prefab.",
              ].join("\n"),
            },
            {
              text: "In `CampInventory.cs`, since that's where the total "
                + "is kept",
              correct: false,
              feedback: [
                "`CampInventory` only records whatever amount arrives at",
                "`AddResource`; it never sets how much a node yields. The",
                "5-versus-10 decision is made upstream, on the",
                "`ResourceNode` prefab — a different file and, crucially,",
                "the editor half.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Where would I change this number?\" is two questions in",
            "Unity: which file, and which half. The file is",
            "`ResourceNode.cs` (`amountPerFox`), but the *live* value has",
            "moved into the editor half — it's serialized on the prefab",
            "(2-3, 3-2). Editing the code default won't touch an",
            "already-saved node; the fix is on the prefab. Missing that",
            "split is the most common reason an AI's \"I changed it\" does",
            "nothing.",
          ].join("\n"),
        },
        {
          prompt: [
            "The whole feature compiles, but when you play, a fox walks",
            "into the oak and the wood count never moves — no console",
            "error at all, just silence and a still number. Based on",
            "this lesson, what's the first thing to check?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Whether the fox's `Camp` reference is actually "
                + "assigned, or sitting at `None`",
              correct: false,
              feedback: [
                "Close, and worth checking — but if `camp` were `None`,",
                "`Collect` would hit its guard and log `No CampInventory",
                "on this fox.` The prompt says *no console output at all*,",
                "which points earlier in the chain: `Collect` isn't being",
                "called in the first place.",
              ].join("\n"),
            },
            {
              text: "Whether the oak's collider actually has `Is Trigger` "
                + "on, so `OnTriggerEnter` ever fires",
              correct: true,
              feedback: [
                "Right. Total silence — not even the fox's log — means",
                "`Collect` never ran, so the chain broke at the very top:",
                "the trigger. If `Is Trigger` is off, the collider blocks",
                "the fox instead of sensing it, and `OnTriggerEnter`",
                "never fires (2-5's checklist). No fire, no handoff, no",
                "logs, no tally change.",
              ].join("\n"),
            },
            {
              text: "Whether `AddResource` has a math bug that adds zero",
              correct: false,
              feedback: [
                "The math was traced correct in 1-7, and even a broken",
                "`AddResource` would still let `Collect` reach line 15 and",
                "log `Collected 5 wood`. Dead silence in the console rules",
                "out \"the deposit ran wrong\" — nothing downstream ran at",
                "all.",
              ].join("\n"),
            },
            {
              text: "Whether `CountOf` is returning the wrong number to "
                + "the UI",
              correct: false,
              feedback: [
                "A wrong `CountOf` would show a wrong number on the label,",
                "not a frozen one with zero logs. The absence of the",
                "`Collected ...` log tells you the problem is upstream of",
                "the UI entirely — the gather itself never happened.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Reading a slice pays off in debugging: the *symptom* tells",
            "you *which link*. No log at all means `Collect` never ran,",
            "so the break is above it — the trigger. A logged complaint",
            "would mean the `camp` wiring. A wrong number would mean the",
            "UI read. Match the symptom to the link, then check that",
            "link's half.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading `CampInventory` in this feature, you notice",
            "`CanAfford` is never called anywhere in the gather slice.",
            "What should you conclude?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Nothing is wrong — a class can expose methods this "
                + "feature doesn't use; `CanAfford` is for a different one",
              correct: true,
              feedback: [
                "Exactly. `CampInventory` is a general ledger, not a",
                "gather-only helper. `CanAfford` answers \"can the camp",
                "spend this?\" — a question the *night-cost* feature will",
                "ask, not the gather feature. Unused by this slice is not",
                "dead or broken.",
              ].join("\n"),
            },
            {
              text: "`CanAfford` is dead code and the AI should delete it",
              correct: false,
              feedback: [
                "Deleting it would break the feature that *does* use it",
                "later. \"Not called in the slice I'm reading\" is a very",
                "different claim from \"called nowhere in the game.\" A",
                "shared class routinely has methods each feature uses only",
                "some of.",
              ].join("\n"),
            },
            {
              text: "The gather feature is incomplete without calling "
                + "`CanAfford`",
              correct: false,
              feedback: [
                "Gathering doesn't need an affordability check — you're",
                "adding resources, not spending them. `CanAfford` guards",
                "*spending*. Its absence here is correct design, not a",
                "missing piece of this slice.",
              ].join("\n"),
            },
            {
              text: "`CampInventory` must be two classes accidentally "
                + "merged into one",
              correct: false,
              feedback: [
                "One class holding both \"add\" and \"can afford\" is",
                "normal — it's a complete ledger. Exposing several related",
                "methods, only some used by any given feature, is exactly",
                "what a well-scoped class looks like (1-7).",
              ].join("\n"),
            },
          ],
          explanation: [
            "A feature uses a *subset* of what its classes expose.",
            "`AddResource` and `CountOf` power the gather slice;",
            "`CanAfford` waits for spending features. Recognizing that",
            "\"unused here\" is not \"unused everywhere\" keeps you from",
            "telling an AI to delete something a later feature depends",
            "on.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI says: \"I added gathering — it just works, no setup",
            "needed on your end.\" Having read this slice, which claim in",
            "that sentence deserves the most suspicion?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "\"No setup needed\" — the feature depends on editor-"
                + "half wiring the AI can't see or do: the dragged `Camp` "
                + "reference and the node's trigger",
              correct: true,
              feedback: [
                "Right. This slice has two editor-half links no `.cs`",
                "file shows: the `Camp` reference dragged onto the fox,",
                "and `Is Trigger` on the oak's collider. An AI writing the",
                "code can't perform either, so \"no setup needed\" is",
                "precisely the claim that tends to be false — the code can",
                "be perfect and the feature still dead.",
              ].join("\n"),
            },
            {
              text: "\"I added gathering\" — the AI probably didn't write "
                + "any real code",
              correct: false,
              feedback: [
                "The code is usually the part an AI *does* get done — the",
                "three scripts here are plausible and correct. The risky",
                "claim isn't whether it wrote code; it's whether the",
                "editor-half wiring the code assumes actually exists.",
              ].join("\n"),
            },
            {
              text: "\"It just works\" — code that compiles can never "
                + "actually work",
              correct: false,
              feedback: [
                "Too strong. Compiling code often does work — the point",
                "isn't that it never does, it's that in Unity \"works\"",
                "hinges on scene state the AI never saw. The specific",
                "weak claim is \"no setup needed,\" because setup is",
                "exactly the editor-half wiring it can't do.",
              ].join("\n"),
            },
            {
              text: "None of it — if it compiled, the wiring is "
                + "guaranteed too",
              correct: false,
              feedback: [
                "Compiling guarantees nothing about wiring. A dragged",
                "reference and a trigger flag are editor-half facts (0-2)",
                "that live outside the code entirely; the compiler never",
                "checks them. That gap is the whole reason this course",
                "exists.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The slice makes the AI's blind spot concrete. Two of its",
            "links — the dragged `Camp` reference and the trigger flag —",
            "live in the editor half, which the AI can't see or set. So",
            "\"no setup needed\" is the claim to distrust: verify the",
            "wiring yourself, because working code plus missing wiring",
            "still equals a dead feature.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Read a feature as a **slice, not a file**. Find where it",
        "starts (often an engine call like `OnTriggerEnter` or a",
        "button), then follow each handoff — out-call of one script is",
        "the entry point of the next — until you reach the screen.",
        "- For every cross-script reference, ask **how it's obtained**:",
        "dragged in the Inspector, grabbed with `GetComponent`, or",
        "found some other way. The dragged ones are editor-half links",
        "your AI can't wire — check them by hand.",
        "- When a working-looking feature does nothing, **match the",
        "symptom to the link**: total silence points at the top of the",
        "chain (a trigger, an input), a logged complaint points at a",
        "missing reference, a wrong number points at the read end.",
        "- Before you trust a feature, **say the one-paragraph",
        "summary** — \"when X happens, A calls B calls C, and the",
        "screen shows D.\" If you can't say it, you haven't read the",
        "slice yet, and that's the signal to keep tracing.",
      ].join("\n"),
    },
  ],
};
