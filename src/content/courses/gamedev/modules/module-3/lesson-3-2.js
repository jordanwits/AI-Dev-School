// Lesson 3-2 — Prefabs: The Blueprint Economy
// Module 3: The Unity Project: Scenes, Prefabs, Assets
// Assumes 0-1..0-3, all of module 1 (classes/objects/instances/
// new/fields from 1-4 especially — the rhyme target for this
// lesson), all of module 2 (GameObject/component/Transform/
// GetComponent from 2-1, MonoBehaviour lifecycle at large from
// 2-2, [SerializeField]/Inspector-overrides-defaults from 2-3 at
// recognition, references from 2-4, physics from 2-5, coroutines/
// events from 2-6), and 3-1 (scene = saved stage, hierarchy
// nesting, Instantiate at runtime vs scene-authored). Prefab
// VARIANTS appear at recognition only, per the curriculum brief —
// one sentence, no mechanics. NO ScriptableObjects (3-3), NO new
// Input System specifics (3-4), NO Netcode/Steam — none of that
// exists yet for this learner.

export default {
  id: "3-2",
  title: "Prefabs: The Blueprint Economy",
  minutes: 24,
  objectives: [
    "Explain a prefab as the asset blueprint and scene objects as "
      + "instances stamped from it",
    "Read an override and explain what Apply and Revert each do "
      + "to it",
    "Predict that editing the prefab asset changes every instance "
      + "that hasn't overridden that field",
    "Diagnose a stuck-looking value in the Inspector as a leftover "
      + "override, not a broken script",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI to make gathering faster across Foxfire",
        "Valley, so it opens the `ResourceNode` prefab and drops",
        "`gatherSeconds` from `3` to `2`. You hit Play to check one",
        "oak tree near camp — and every single oak tree and berry",
        "bush in the whole valley gathers faster. Not the one you",
        "clicked on. All of them. You didn't touch a loop, you didn't",
        "touch a list of trees, and you definitely didn't ask your AI",
        "to \"change every resource node in the game.\" One edit, one",
        "asset, and the whole valley moved at once.",
        "",
        "That's not a bug. It's the entire point of a **prefab**, and",
        "once you see the mechanism, it stops feeling like magic and",
        "starts feeling like the most useful tool in the editor half.",
        "It also explains the opposite, quieter surprise: sometimes",
        "you make that exact same edit and *one* particular tree",
        "stubbornly refuses to speed up. Both surprises come from the",
        "same three-word idea — blueprint, instance, override — and",
        "by the end of this lesson you'll read any of them on sight.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "You've already met this shape — in code",
      body: [
        "Lesson 1-4 taught you `class` versus `object`: one",
        "`ResourceNode` class, written once, and a dozen separate",
        "`ResourceNode` objects built from it with `new`, each",
        "keeping its own field values. A **prefab** is that same",
        "shape, moved into the editor half. One `ResourceNode` prefab",
        "asset, written once, and a dozen instances of it standing in",
        "the valley — trees you can click, each with its own",
        "position, each capable of holding its own settings.",
        "",
        "Here's where the rhyme breaks, and it's the whole reason this",
        "lesson exists. Recompiling `ResourceNode.cs` doesn't reach",
        "back and rewrite the field values already sitting inside",
        "objects you built earlier — new code just governs *future*",
        "`new` calls. A prefab is different: edit the asset, and",
        "**already-placed instances update immediately**, no",
        "rebuilding required, as long as nothing on that instance says",
        "otherwise. That live, ongoing link between one asset and many",
        "placed copies has no equivalent in plain C# classes. It's an",
        "editor-half power, and it cuts both ways.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The prefab is the asset; everything in your scene is a copy",
        "",
        "A **prefab** lives in your Project window as a single asset",
        "file — not in any particular scene, just sitting there like",
        "any other file you could drag around. It stores a complete",
        "GameObject: its components, and the values on each one. Drag",
        "that asset into your Hierarchy (or have code do it later with",
        "`Instantiate`, from 3-1) and you get an **instance** — a real",
        "GameObject standing in the scene, stamped from that prefab.",
        "Drag it in three times and you get three instances, each",
        "with its own Transform position, same as three separate",
        "`ResourceNode` objects each keeping their own `amountLeft`.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Prefab, instance",
      body: [
        "A **prefab** is a reusable GameObject saved as an asset in",
        "your project — the blueprint. A prefab **instance** is one",
        "copy of that blueprint placed in a scene — a real object in",
        "the Hierarchy, linked back to the prefab it came from. Every",
        "oak tree and berry bush in Foxfire Valley is a separate",
        "`ResourceNode` prefab instance; there's exactly one",
        "`ResourceNode` prefab asset they all point back to.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Spotting an instance: the blue name",
        "",
        "Open your Hierarchy and a plain, scene-only GameObject shows",
        "up in ordinary text. A prefab instance doesn't — Unity",
        "colors its name **blue**, specifically so you can tell at a",
        "glance \"this one has a blueprint somewhere, and it isn't",
        "fully mine to redefine.\" Select one and the Inspector adds a",
        "small header of its own: which prefab it's an instance of,",
        "plus buttons for the two moves this whole lesson is building",
        "toward — Overrides, and Open Prefab.",
        "",
        "Below is a Hierarchy with three `ResourceNode` instances, all",
        "blue, all pointing at the same prefab asset — plus the",
        "Inspector for the one that's selected. Read `resourceType`",
        "and `amountLeft` as familiar fields from `ResourceNode.cs`",
        "(1-4); `gatherSeconds` is new here, but the shape is the",
        "same. Everything reads as plain values except one line,",
        "flagged as bold — that's this instance quietly disagreeing",
        "with its own blueprint, and it's the whole subject of the",
        "next section.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "Hierarchy and Inspector — three instances, one override",
      code: [
        "Hierarchy — FoxfireCamp",
        "  ResourceNode_Oak   (blue — a prefab instance)",
        "  ResourceNode_Oak   (blue — a prefab instance)",
        "  ResourceNode_Oak   (blue — instance, selected below)",
        "",
        "Inspector: ResourceNode_Oak (selected)",
        "  Transform",
        "    Position: (18, 0, 6)",
        "  Resource Node (Script)",
        "    resourceType: wood",
        "    amountLeft: 10",
        "    gatherSeconds: 3   (bold — overridden here)",
      ].join("\n"),
      annotations: [
        {
          line: 2,
          text: "All three trees are the same shade of blue in the "
            + "real editor — that color is Unity's only visual "
            + "signal that a GameObject traces back to a prefab.",
        },
        {
          line: 9,
          text: "Same component name shape you've read since 2-1: "
            + "`Resource Node (Script)` is this GameObject's "
            + "attached `ResourceNode` script, listed like any other "
            + "component.",
        },
        {
          line: 12,
          text: "This value is bold in the real Inspector. Bold "
            + "means: this field was changed on THIS instance "
            + "specifically, and no longer matches the prefab.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "## An override is a sticky note on one instance",
        "",
        "That bold `gatherSeconds: 3` is called an **override**. It",
        "means someone selected this one tree — not the prefab asset",
        "— and typed a different number directly into its Inspector.",
        "Unity remembers that as a permanent, per-instance exception:",
        "\"this field, on this object, ignores whatever the prefab",
        "says from now on.\" Every other field on this tree still",
        "tracks the prefab automatically. Only the overridden one has",
        "peeled away.",
        "",
        "You get exactly two things to do with an override, and",
        "they point in opposite directions. **Apply** takes this",
        "instance's value and pushes it *up* into the prefab asset",
        "itself — which then flows back down to every other instance",
        "that hasn't overridden that same field. **Revert** throws",
        "this instance's override *away* and snaps the field back",
        "down to whatever the prefab currently says. One writes your",
        "change into the shared blueprint; the other admits the",
        "change was local and undoes it.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Action", "What it does to THIS field", "Who else feels it"],
      rows: [
        [
          "**Apply**",
          "Pushes this instance's value into the prefab asset",
          "Every instance without an override on this field "
            + "updates to match",
        ],
        [
          "**Revert**",
          "Throws away this instance's override",
          "Only this instance changes — it snaps back to the "
            + "prefab's value",
        ],
      ],
      caption: [
        "Apply writes local truth *up* into the shared blueprint.",
        "Revert throws local truth *away* in favor of it. Nothing "
          + "in between exists — a field is either overridden or "
          + "it isn't.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "text",
      title: "The speed-up that only half worked",
      code: [
        "Prefab asset: ResourceNode (after the AI's edit)",
        "  Resource Node (Script)",
        "    resourceType: wood",
        "    amountLeft: 10",
        "    gatherSeconds: 2",
        "",
        "Inspector: ResourceNode_Oak (in FoxfireCamp scene)",
        "  Transform",
        "    Position: (18, 0, 6)",
        "  Resource Node (Script)",
        "    resourceType: wood",
        "    amountLeft: 10",
        "    gatherSeconds: 3   (bold — overridden here)",
      ].join("\n"),
      prompt: [
        "Your AI edited the `ResourceNode` prefab asset directly,",
        "dropping `gatherSeconds` from `3` to `2` for every tree in",
        "the valley. You select this one oak tree to confirm — and",
        "it's still `3`. Click the line that explains why this tree",
        "didn't get faster.",
      ].join("\n"),
      buggyLines: [13],
      hint: [
        "Compare the prefab's `gatherSeconds` (top) to this",
        "instance's `gatherSeconds` (bottom). One of them is marked",
        "as bold for a reason.",
      ].join("\n"),
      explanation: [
        "Line 5 shows the prefab asset now says `2` — the AI's edit",
        "landed exactly where it should have. But line 13, this",
        "instance's own `gatherSeconds`, is bold: **overridden**.",
        "Sometime before this edit, someone (maybe an earlier AI",
        "session, maybe a manual tweak) typed `3` directly onto this",
        "one tree. That override freezes this field on this instance",
        "— it stopped listening to the prefab the moment it was set,",
        "and the AI's prefab-wide edit has no power over a field",
        "that's already peeled away. The fix isn't more editing of",
        "the prefab; it's selecting this tree and clicking Revert on",
        "that one field, which throws the `3` away and lets it catch",
        "up to the prefab's `2`.",
      ].join("\n"),
      fixedCode: [
        "Prefab asset: ResourceNode (after the AI's edit)",
        "  Resource Node (Script)",
        "    resourceType: wood",
        "    amountLeft: 10",
        "    gatherSeconds: 2",
        "",
        "Inspector: ResourceNode_Oak (in FoxfireCamp scene)",
        "  Transform",
        "    Position: (18, 0, 6)",
        "  Resource Node (Script)",
        "    resourceType: wood",
        "    amountLeft: 10",
        "    gatherSeconds: 2",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Why \"all enemies changed\" isn't a bug report",
        "",
        "Flip the story around and you get the moment that opened",
        "this lesson. Nobody selected an instance at all — the AI",
        "opened the `ResourceNode` *prefab asset itself* and changed",
        "`gatherSeconds` there. An edit made directly on the prefab",
        "has nothing to compete with: no override is in the way, so",
        "it flows straight down to every instance in every scene that",
        "uses that prefab, instantly, the moment you save. Ten oak",
        "trees, all faster. A hundred `NightCreature`s waiting to",
        "spawn for tonight's wave, all faster. That's not the AI",
        "quietly doing more than you asked — it's one blueprint",
        "genuinely governing everything built from it, which is",
        "exactly the deal you signed up for by using a prefab instead",
        "of a dozen separately hand-tuned trees.",
        "",
        "The two-halves question from 0-2 still applies here, sharper",
        "than ever: before you touch anything, know whether you're",
        "about to edit **the prefab** (everyone feels it) or **one",
        "instance** (only that object feels it, and only until",
        "someone clicks Apply). Unity shows you which one you're in —",
        "editing the actual prefab asset puts a breadcrumb bar at the",
        "top of the scene view telling you you've left the regular",
        "scene and opened the blueprint directly.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Prefab variant",
      body: [
        "A **prefab variant** is a second prefab that inherits from",
        "a base one — say, a `NightCreature_Fast` variant of",
        "`NightCreature` that shares everything except one or two",
        "fields it deliberately overrides at the prefab level. You'll",
        "see the name in your AI's suggestions; the mechanics are a",
        "story for later. For now, recognize it as \"a prefab built",
        "on top of another prefab,\" the same override idea from",
        "this lesson, one level up.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What's the clearest way to describe the relationship",
            "between a prefab and its instances?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The prefab is the saved blueprint asset; each "
                + "instance is a separate copy of it placed in a scene",
              correct: true,
              feedback: [
                "Right — the same shape as class and object from 1-4,",
                "moved into the editor half. One `ResourceNode` prefab,",
                "many `ResourceNode` instances standing in the valley,",
                "each capable of its own values.",
              ].join("\n"),
            },
            {
              text: "The prefab is just the first instance you placed "
                + "in the scene",
              correct: false,
              feedback: [
                "A prefab isn't any particular tree in the scene at",
                "all — it's a separate asset file in your Project",
                "window, with no position of its own. Every tree you",
                "see, including the very first one, is an instance of it.",
              ].join("\n"),
            },
            {
              text: "Instances are lightweight previews; the prefab is "
                + "the only real GameObject",
              correct: false,
              feedback: [
                "Instances are completely real GameObjects — you can",
                "select them, move them, attach more components to",
                "them. \"Lightweight preview\" undersells what they are;",
                "they stay linked back to a shared asset, nothing more.",
              ].join("\n"),
            },
            {
              text: "There's no real difference — prefab and instance "
                + "are two names for the same thing",
              correct: false,
              feedback: [
                "They're genuinely different: one is an asset file that",
                "never appears in the Hierarchy on its own, the other is",
                "a placed GameObject linked to it. Mixing them up is",
                "exactly what makes override behavior confusing.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Prefab = blueprint asset, written once. Instance = one",
            "placed copy, linked back to it. It's 1-4's class/object",
            "rhyme, with one extra power classes don't have: editing",
            "the blueprint later still reaches every instance already",
            "standing in a scene.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the Hierarchy, what does a GameObject's name showing",
            "up in blue actually tell you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "This GameObject is an instance of a prefab "
                + "somewhere in the project",
              correct: true,
              feedback: [
                "Exactly. Blue is Unity's at-a-glance signal that this",
                "object traces back to a prefab asset, as opposed to",
                "being a one-off GameObject built entirely by hand in",
                "this scene.",
              ].join("\n"),
            },
            {
              text: "This GameObject has at least one script attached "
                + "to it",
              correct: false,
              feedback: [
                "Plenty of plain, non-prefab GameObjects carry scripts",
                "and still show up in ordinary text. Blue is specific to",
                "the prefab link, not to whether anything is attached.",
              ].join("\n"),
            },
            {
              text: "This GameObject has an error the console hasn't "
                + "reported yet",
              correct: false,
              feedback: [
                "Blue isn't a warning color here — it's a plain identity",
                "marker, same idea as the blue you'd see on any working,",
                "correctly wired prefab instance. Errors show up in the",
                "console (0-2), not as Hierarchy text color.",
              ].join("\n"),
            },
            {
              text: "This GameObject will be destroyed when the scene "
                + "unloads",
              correct: false,
              feedback: [
                "That's decided by things like `DontDestroyOnLoad`",
                "(3-1), not by prefab status. A blue prefab instance can",
                "be just as scene-bound as a plain GameObject, or just",
                "as persistent — the color says nothing about lifetime.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Blue means \"linked to a prefab,\" full stop. It's the",
            "visual habit this lesson is building: glance at the",
            "Hierarchy before you edit anything, and you'll already",
            "know whether you're looking at a one-off object or one",
            "member of a whole blueprint economy.",
          ].join("\n"),
        },
        {
          prompt: [
            "An instance's `gatherSeconds` shows up bold in the",
            "Inspector. What does bold mean here?",
          ].join("\n"),
          code: [
            "Resource Node (Script)",
            "  resourceType: wood",
            "  amountLeft: 10",
            "  gatherSeconds: 3   (bold)",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "This field was changed on this specific instance "
                + "and no longer matches the prefab",
              correct: true,
              feedback: [
                "Right — that's an override. This one field peeled away",
                "from the shared prefab value; every other field on this",
                "instance is still tracking the prefab normally.",
              ].join("\n"),
            },
            {
              text: "This field is required and can't be left blank",
              correct: false,
              feedback: [
                "Bold in the Inspector isn't about which fields are",
                "required — C# fields don't work that way either.",
                "It specifically flags a value that's been overridden",
                "away from the prefab's own value.",
              ].join("\n"),
            },
            {
              text: "This field is being actively animated right now",
              correct: false,
              feedback: [
                "Bold is a static marker you'd see whether or not the",
                "game is even running — it has nothing to do with",
                "animation. It marks a saved, permanent override on this",
                "one instance.",
              ].join("\n"),
            },
            {
              text: "The prefab this instance came from has been deleted",
              correct: false,
              feedback: [
                "A deleted prefab shows up as a broken, missing link —",
                "a very different, louder signal than one bold field. A",
                "bold field means the prefab link is intact; this one",
                "value just disagrees with it on purpose.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Bold marks an override: a value set directly on this",
            "instance, which now ignores the prefab for that one field",
            "only. Everything else on the object keeps following the",
            "prefab automatically — overrides are always per field, not",
            "all-or-nothing for the whole instance.",
          ].join("\n"),
        },
        {
          prompt: [
            "You select an overridden field on one `NightCreature`",
            "instance and click **Apply**. What happens?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "This instance's value gets written into the "
                + "prefab, and every other instance without its own "
                + "override updates to match",
              correct: true,
              feedback: [
                "Correct. Apply pushes local truth *up* into the shared",
                "blueprint. From that point on, any instance that never",
                "overrode that field — including ones you haven't placed",
                "yet — reflects the new value.",
              ].join("\n"),
            },
            {
              text: "This instance's value gets thrown away and it "
                + "snaps back to the prefab",
              correct: false,
              feedback: [
                "That's Revert, the opposite move. Apply keeps this",
                "instance's value and sends it *into* the prefab; it",
                "never throws anything away on the instance you clicked.",
              ].join("\n"),
            },
            {
              text: "Only this one instance is affected — nothing else "
                + "changes",
              correct: false,
              feedback: [
                "Apply's whole purpose is reaching beyond the one",
                "instance you clicked — it writes into the shared prefab",
                "asset, which every non-overriding instance reads from.",
                "\"Only this instance\" describes Revert, not Apply.",
              ].join("\n"),
            },
            {
              text: "Unity asks you to rename the prefab before "
                + "continuing",
              correct: false,
              feedback: [
                "Apply doesn't touch names or ask for one — it's purely",
                "about pushing a field's value from an instance into the",
                "prefab asset it belongs to.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Apply always moves value from one instance *upward* into",
            "the shared prefab, and the prefab then flows back down to",
            "every instance that isn't itself overriding that field.",
            "It's how a change you made \"just to test on one tree\"",
            "becomes the new normal for the whole valley on purpose.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI raised the `moveSpeed` on the `NightCreature`",
            "prefab, confident \"every creature will be faster now.\"",
            "In Play mode, one particular creature in your test scene",
            "is still moving at the old speed. What's the most likely",
            "explanation?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "That instance has an override on `moveSpeed` from "
                + "before, which is now blocking the prefab's new value",
              correct: true,
              feedback: [
                "Exactly the pattern from this lesson's spot-the-bug.",
                "A leftover override freezes one field on one instance;",
                "the prefab edit is real and correct, but that instance",
                "stopped listening to the prefab on that field a while",
                "ago. Select it, check for bold, and Revert if so.",
              ].join("\n"),
            },
            {
              text: "The AI's edit to the prefab silently failed",
              correct: false,
              feedback: [
                "If it had failed, every creature would still be at the",
                "old speed, not just one. One creature lagging behind",
                "the rest is the fingerprint of a per-instance override,",
                "not a failed edit.",
              ].join("\n"),
            },
            {
              text: "`moveSpeed` must be misspelled in that creature's "
                + "script",
              correct: false,
              feedback: [
                "A misspelled field name is a compile error you'd catch",
                "before ever pressing Play — the whole project wouldn't",
                "build. The symptom here is one instance stuck at an old",
                "value, which points at an override, not a typo.",
              ].join("\n"),
            },
            {
              text: "Prefabs only update instances the first time they "
                + "load, never afterward",
              correct: false,
              feedback: [
                "That's backwards — a prefab edit propagates to every",
                "linked instance immediately, including ones already",
                "sitting in a saved scene. If it didn't, the \"all",
                "enemies changed at once\" surprise from this lesson",
                "couldn't happen at all.",
              ].join("\n"),
            },
          ],
          explanation: [
            "One instance out of step with a prefab-wide change is the",
            "signature symptom of a leftover override. The prefab edit",
            "did its job everywhere it was allowed to — the holdout",
            "instance is the one place a saved, per-field exception is",
            "quietly still in force.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Bend a prefab, watch a valley move",
      estMinutes: 15,
      scenario: [
        "Time to feel the blueprint economy in your own project.",
        "You'll change a prefab and watch every instance react, then",
        "deliberately override one instance and walk it back with",
        "Apply and Revert — narrating each step to your AI so it can",
        "confirm what actually happened.",
      ].join("\n"),
      steps: [
        "Open your own Unity project (or a throwaway one). Find any"
          + " prefab with at least two instances placed in a scene —"
          + " if you don't have one, ask your AI: \"create a simple"
          + " prefab with one public float field, and place three"
          + " instances of it in the current scene.\"",
        "Select the prefab asset itself in the Project window (not"
          + " an instance in the Hierarchy) and change its field's"
          + " value. Save, then click through all three instances in"
          + " the Hierarchy and confirm every one shows the new value.",
        "Now select just ONE instance in the Hierarchy and type a"
          + " different value into that same field. Watch it turn"
          + " bold — that's your override. Check the other two"
          + " instances and confirm they didn't move.",
        "With the overridden instance still selected, click Apply on"
          + " that field. Check the other instances again: they should"
          + " now match the value you just applied.",
        "Change that same instance's field one more time to create a"
          + " fresh override, but this time click Revert instead of"
          + " Apply. Confirm it snapped back to the prefab's current"
          + " value instead of pushing anything upward.",
        "Ask your AI to narrate what you just did, in this shape:"
          + " \"I edited a prefab, then overrode one instance, then"
          + " used Apply once and Revert once. Explain, step by step,"
          + " which values changed at each point and why — and tell"
          + " me which of my two edits affected every instance and"
          + " which affected only one.\" Check its answer against what"
          + " you actually watched happen.",
      ],
      checklist: [
        {
          id: "prefab-edit-propagated",
          text: "I edited the prefab asset directly and watched every "
            + "instance update without touching them individually",
        },
        {
          id: "override-appeared",
          text: "I overrode one instance's field and saw it turn "
            + "bold while the other instances stayed unchanged",
        },
        {
          id: "apply-pushed-up",
          text: "I clicked Apply and confirmed the other instances "
            + "picked up my override's value",
        },
        {
          id: "revert-snapped-back",
          text: "I clicked Revert on a fresh override and confirmed "
            + "it discarded my change instead of pushing it anywhere",
        },
        {
          id: "ai-narration-matched",
          text: "The AI's step-by-step narration matched what I "
            + "actually watched happen in the editor",
        },
      ],
      reflection: [
        "Which direction surprised you more — one prefab edit moving",
        "every instance at once, or one override quietly refusing to",
        "budge? Either answer says something true about why this",
        "mechanism causes both the best and the worst days you'll",
        "have with AI-driven Unity work.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before accepting an AI's \"I made X faster/stronger/",
        "cheaper,\" ask **which it edited: the prefab asset, or one",
        "instance?** That single fact tells you whether the change",
        "reaches the whole valley or just the tree you happened to",
        "be looking at.",
        "- When a value in the Inspector won't budge no matter what",
        "the prefab says, check for bold before you suspect the",
        "script. A stuck field on one instance is almost always a",
        "leftover override, not broken code.",
        "- If you want a tweak to apply everywhere, say so explicitly",
        "in your brief — \"change it on the prefab, not just this",
        "instance\" — instead of trusting an AI to guess which scope",
        "you meant.",
        "- After any AI edit to a prefab, spot-check a couple of",
        "*already-placed* instances, not just newly spawned ones.",
        "Overrides from earlier sessions are invisible until you",
        "select the object and actually look for bold text.",
      ].join("\n"),
    },
  ],
};
