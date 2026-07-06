// Lesson 3-3 — ScriptableObjects: Data as Assets
// Module 3: The Unity Project: Scenes, Prefabs, Assets
// Assumes 0-1..0-3, all of module 1 (classes/fields/instances/
// constructor/new from 1-4; the reading ritual from 1-7), and
// module 2 through 2-6 (MonoBehaviour + lifecycle 2-2,
// [SerializeField] and the Inspector-override trap 2-3, reference
// techniques 2-4, physics/triggers 2-5, events 2-6), plus 3-1
// (scenes/hierarchy) and 3-2 (prefab/instance/override, and the
// "why did ALL enemies change" prefab moment — SO sharing is a
// DIFFERENT mechanism from that and the lesson says so explicitly
// so the two don't blur together).
// ResourceNode here is the module-2-era MonoBehaviour version of
// the class (1-4 taught it as a plain, non-MonoBehaviour class on
// purpose; by 2-4/2-5's briefs it's already a MonoBehaviour with a
// pickup trigger, so giving it [SerializeField] fields here is
// consistent, not a retcon).
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): CreateAssetMenu,
// ScriptableObject, [SerializeField], MonoBehaviour, Debug.Log are
// all real, stable Unity 6 APIs used at their ordinary meaning.
// Nothing invented; nothing version-sensitive enough to hedge.

export default {
  id: "3-3",
  title: "ScriptableObjects: Data as Assets",
  minutes: 24,
  objectives: [
    "Recognize a ScriptableObject definition and the asset it "
      + "produces",
    "Explain \"data that lives outside any scene\" and why "
      + "several objects can share one asset",
    "Predict that changing a ScriptableObject's field changes it "
      + "everywhere that asset is used, including mid-session",
    "Judge when an AI reaching for a ScriptableObject is the "
      + "right call versus overengineering a single value",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI to fix the gather time on Foxfire's oak",
        "trees — gathering wood feels too slow. It edits one file and",
        "reports back: done. You press Play, gather from an oak, and",
        "sure enough it's faster. Then you check a completely",
        "different oak tree, one you never touched, on the other side",
        "of the map. It's faster too. So is every oak tree in every",
        "test scene you own. Your AI didn't touch fifty trees. It",
        "touched one asset that all fifty were already pointing at.",
        "",
        "That asset is a **ScriptableObject** — a piece of data that",
        "lives outside any scene, as its own file, shared by whatever",
        "references it. It's one of the most useful things in Unity's",
        "toolbox, and one of the easiest for an AI to reach for when a",
        "single number would've done the job better.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A class that builds a file, not a GameObject",
        "",
        "You already know the difference between a class and an",
        "object from lesson 1-4: `class ResourceNode` is the",
        "blueprint, and every `new ResourceNode(...)` builds one",
        "separate object, in memory, gone when the game stops. A",
        "**ScriptableObject** is a class too, and `new` still builds",
        "an object from it — but this particular kind of object can",
        "be saved to disk as its own asset, sitting in your Project",
        "window next to your scripts and scenes. It doesn't live",
        "inside any scene at all. It exists whether a scene is open",
        "or not, the same way a `.cs` file does.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "ScriptableObject",
      body: [
        "A **ScriptableObject** is a Unity class whose objects save",
        "to disk as standalone asset files, instead of living inside",
        "a scene or a GameObject. You define the shape once — the",
        "fields it holds — and each asset built from it is one",
        "specific set of values, sitting in your Project window,",
        "ready to be dragged onto anything that wants to reference",
        "it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's the one Foxfire actually uses: `ItemDefinition`. It",
        "describes a resource type — a display name, an icon, and how",
        "long one gather takes — without saying anything about which",
        "tree, bush, or node it belongs to. Read the class line first;",
        "it's almost identical to every class you've read, with one",
        "new word and one new attribute above it.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "ItemDefinition.cs",
      code: [
        "using UnityEngine;",
        "",
        "[CreateAssetMenu(",
        "    fileName = \"NewItemDefinition\",",
        "    menuName = \"Foxfire/Item Definition\")]",
        "public class ItemDefinition : ScriptableObject",
        "{",
        "    public string displayName;",
        "    public Sprite icon;",
        "    public float gatherTime;",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 3,
          text: "`[CreateAssetMenu]` adds an entry to Unity's "
            + "Assets > Create menu. It doesn't run when the game "
            + "plays — it only exists so a human can make a new "
            + "asset from the editor.",
        },
        {
          line: 5,
          text: "`menuName` is where that entry shows up in the "
            + "Create menu — purely a label for the human clicking "
            + "it.",
        },
        {
          line: 6,
          text: "`: ScriptableObject` instead of `: MonoBehaviour`. "
            + "This class can never be attached to a GameObject — "
            + "it becomes a saved asset instead.",
        },
        {
          line: 8,
          text: "Three plain fields — same as any class (1-4). "
            + "Nothing about them is special; what's special is "
            + "where an object built from this class gets stored.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Once that script exists, your AI (or you) picks",
        "**Assets > Create > Foxfire > Item Definition** in the",
        "editor, and Unity builds an actual `.asset` file — say,",
        "`WoodItem.asset` — sitting in the Project window. Open it in",
        "the Inspector and you'll see the same three fields from the",
        "class, now filled in with real values: `displayName: \"Wood\"`,",
        "`gatherTime: 1.5`. That file is the object. It's not attached",
        "to anything yet — it's just sitting there, the way a `.cs`",
        "file sits there, waiting to be used.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The reference looks exactly like any other field",
        "",
        "A ScriptableObject asset does nothing on its own. It becomes",
        "useful the moment a MonoBehaviour — something actually",
        "sitting on a GameObject in the scene — points at it. Here's",
        "`ResourceNode`, the script attached to every oak tree in the",
        "valley, holding a reference to one `ItemDefinition`.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "ResourceNode.cs",
      code: [
        "using UnityEngine;",
        "",
        "public class ResourceNode : MonoBehaviour",
        "{",
        "    [SerializeField] private ItemDefinition item;",
        "    [SerializeField] private int amountLeft = 10;",
        "",
        "    public int Gather(int requestedAmount)",
        "    {",
        "        if (requestedAmount > amountLeft)",
        "        {",
        "            requestedAmount = amountLeft;",
        "        }",
        "        amountLeft -= requestedAmount;",
        "        Debug.Log(item.displayName + \" gathered, \"",
        "            + amountLeft + \" left\");",
        "        return requestedAmount;",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 5,
          text: "`item` reads exactly like any other "
            + "`[SerializeField]` from lesson 2-3 — except its type "
            + "is a ScriptableObject, so this field points at an "
            + "asset file, not a component.",
        },
        {
          line: 6,
          text: "`amountLeft` is an ordinary int field, `10` by "
            + "default. This is the value that's about to matter — "
            + "hold onto it.",
        },
        {
          line: 15,
          text: "`item.displayName` reads straight through the "
            + "asset reference, same syntax as reading a field off "
            + "any object.",
        },
      ],
    },
    {
      type: "callout",
      variant: "why",
      title: "The one sentence this whole lesson turns on",
      body: [
        "In the Inspector, you'd drag `WoodItem.asset` onto every",
        "single oak tree's `item` slot — dozens of `ResourceNode`",
        "components, all pointing at the *same* asset file. That's",
        "not a mistake and not wasted effort. It's the entire reason",
        "ScriptableObjects exist: **one shared definition, referenced",
        "by as many objects as need it**, instead of retyping",
        "`\"Wood\"` and `1.5` into fifty different Inspectors and hoping",
        "they all agree forever.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The wall menu versus the order pad",
        "",
        "Picture a diner kitchen with one laminated menu card pinned",
        "to the wall — *Grilled Cheese, $8, 6 minutes.* Every cook at",
        "every station glances at the same card. Each cook also keeps",
        "their own order pad on their counter: *table 4, no pickles.*",
        "The menu card is shared, on purpose — change the price once",
        "and every station is instantly quoting the new number. An",
        "order pad is never shared; scribbling on cook A's pad has",
        "zero effect on cook B's pad, even though they're standing",
        "three feet apart making the same sandwich.",
        "",
        "`item` is the wall menu: one `ItemDefinition` asset, read by",
        "every `ResourceNode` that references it. `amountLeft` is the",
        "order pad: a plain field, declared per object, with its own",
        "separate copy on every single `ResourceNode` — exactly the",
        "way `oak1` and `oak2`'s fields stayed separate back in 1-4.",
        "Same class, same script, two completely different sharing",
        "rules, sitting three lines apart.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Now watch what happens when someone writes to the *wall*",
        "instead of a pad. Your AI is asked to make `Gather` remember",
        "how many times each tree has been picked, and it takes a",
        "shortcut: instead of adding a new field to `ResourceNode`",
        "(the pad), it adds one to `ItemDefinition` (the wall menu)",
        "and increments that.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Added to ItemDefinition:",
        "public int timesGathered;",
        "",
        "// Added inside ResourceNode.Gather, right before",
        "// the Debug.Log that was already there:",
        "item.timesGathered++;",
        "",
        "// Two separate GameObjects in the scene, OakTreeA",
        "// and OakTreeB, each with their own ResourceNode —",
        "// but both were dragged the SAME WoodItem.asset",
        "// into their `item` slot.",
        "oakTreeA.Gather(1);",
        "oakTreeB.Gather(1);",
        "",
        "Debug.Log(",
        "    \"OakTreeA's item.timesGathered = \"",
        "    + oakTreeAsItem.timesGathered);",
      ].join("\n"),
      prompt: [
        "`oakTreeAsItem` is just another name for the same",
        "`WoodItem.asset` that `oakTreeA` references — remember, both",
        "trees point at the identical asset. After both `Gather`",
        "calls, what does the last line print?",
      ].join("\n"),
      choices: [
        {
          text: "`OakTreeA's item.timesGathered = 2`",
          correct: true,
          feedback: [
            "Right. `timesGathered` doesn't live on `oakTreeA` or",
            "`oakTreeB` — it lives on the one `WoodItem.asset` they",
            "both reference. `oakTreeA.Gather(1)` bumps it to `1`;",
            "`oakTreeB.Gather(1)` bumps the *same* number to `2`,",
            "because `oakTreeB.item` and `oakTreeA.item` are the same",
            "object in memory, not two copies.",
          ].join("\n"),
        },
        {
          text: "`OakTreeA's item.timesGathered = 1`",
          correct: false,
          feedback: [
            "This assumes each tree's `item` reference points at its",
            "own private copy of `WoodItem`, the way `amountLeft` is",
            "private to each `ResourceNode`. It doesn't — both trees",
            "were dragged the same asset file, so `oakTreeB`'s gather",
            "lands on the identical object `oakTreeA` is reading, not",
            "a separate one.",
          ].join("\n"),
        },
        {
          text: "`OakTreeA's item.timesGathered = 0`",
          correct: false,
          feedback: [
            "This would be true if reading `oakTreeAsItem` somehow",
            "reset the count, or if the increments hadn't happened",
            "yet. `item.timesGathered++` runs inside `Gather`, before",
            "either tree logs anything, so both increments have",
            "already landed by the time this line reads the value.",
          ].join("\n"),
        },
        {
          text: "A NullReferenceException, since two trees can't "
            + "share one asset",
          correct: false,
          feedback: [
            "Two MonoBehaviours pointing at the same asset is",
            "completely normal — it's the entire point of a",
            "ScriptableObject, not an error state. Nothing here is",
            "null: both `item` fields hold a valid reference to the",
            "same `WoodItem.asset`.",
          ].join("\n"),
        },
      ],
      explanation: [
        "`oakTreeA.item` and `oakTreeB.item` aren't two similar",
        "objects — they're the exact same object, because both",
        "Inspectors were pointed at one asset file. `amountLeft`",
        "would behave like 1-4's `oak1`/`oak2`: private per",
        "`ResourceNode`, untouched by the other tree. But",
        "`timesGathered` lives on the shared `ItemDefinition`, so",
        "`oakTreeA.Gather(1)` and `oakTreeB.Gather(1)` are really two",
        "increments to the *same* number, landing at `2`. Every other",
        "oak tree in every other scene that also references",
        "`WoodItem.asset` would report `2` as well — and if you're",
        "sitting in the editor when this runs in Play mode, that `2`",
        "is now saved on the asset itself, still there after you stop",
        "Play. That's what \"lives outside any scene\" really means: it",
        "outlives the scene, and outlives the button press that ran",
        "it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Not the same trick as a prefab",
      body: [
        "This might feel like 3-2's \"why did ALL enemies change\"",
        "moment again, but it's a different mechanism — worth telling",
        "apart. Editing a **prefab** changes a *template*, and every",
        "instance re-reads that template the next time it's built or",
        "reset. Editing a **ScriptableObject asset** changes the one",
        "*live object* every reference already points at, instantly,",
        "with no rebuild involved — including while the game is",
        "running. A prefab edit propagates. A ScriptableObject",
        "mutation doesn't propagate anywhere; there was only ever one",
        "copy to begin with.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the wall menu analogy stops being kind",
        "",
        "Changing a real wall menu takes a deliberate act — someone",
        "walks over with a marker and crosses out the old price. Code",
        "isn't that visible. `item.timesGathered++` is one quiet line",
        "buried inside an ordinary-looking `Gather` call, with no",
        "\"now editing the shared menu\" ceremony around it at all. A",
        "human changing a wall menu always notices they're doing it.",
        "A line of code writing to a ScriptableObject can do the exact",
        "same thing by accident, hidden inside a method that looks",
        "like it's only handling one tree.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the wall menu earns its keep — and where it's overkill",
        "",
        "`ItemDefinition` pays for itself the moment more than one",
        "thing needs the same facts: fifty oak trees, a shop UI, an",
        "inventory icon, all reading `displayName` and `icon` off one",
        "asset instead of fifty scattered copies that will eventually",
        "drift out of sync. Change the icon once, and every place that",
        "shows wood shows the new icon.",
        "",
        "But an AI that's been trained on \"ScriptableObjects are the",
        "professional pattern\" will sometimes build one for data",
        "nothing else will ever share — a single `GameDifficulty`",
        "asset holding one float, referenced by exactly one script. A",
        "plain `[SerializeField] private float difficulty = 1f;` does",
        "the identical job with one field instead of a whole new",
        "class, a menu entry, and an asset file to keep track of. The",
        "test is simple: **will more than one object ever need to read",
        "this same value?** If the honest answer is no, a",
        "ScriptableObject is a wall menu built for a kitchen with one",
        "cook — technically fine, genuinely unnecessary.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What's the clearest way to describe what a",
            "**ScriptableObject** is, compared to a plain C# class?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A class whose objects save to disk as standalone "
                + "assets instead of living in a scene",
              correct: true,
              feedback: [
                "Exactly. It's still a class, and `new`-ing one still",
                "builds an object — but this particular kind of object",
                "can be saved as its own file in the Project window,",
                "outside any scene, ready to be referenced from",
                "anywhere.",
              ].join("\n"),
            },
            {
              text: "A special kind of GameObject that holds only data",
              correct: false,
              feedback: [
                "A ScriptableObject is never a GameObject and can",
                "never be attached to one — it's a completely separate",
                "kind of asset, saved as its own file rather than",
                "living in the Hierarchy at all.",
              ].join("\n"),
            },
            {
              text: "A MonoBehaviour that only runs in the editor, "
                + "never in a build",
              correct: false,
              feedback: [
                "ScriptableObjects aren't MonoBehaviours at all — the",
                "class line reads `: ScriptableObject`, not",
                "`: MonoBehaviour` (they can't be attached to a",
                "GameObject). And they work fine in a shipped build,",
                "not just the editor.",
              ].join("\n"),
            },
            {
              text: "A JSON file Unity generates automatically from "
                + "your fields",
              correct: false,
              feedback: [
                "It's a real C# object, not a generated text file —",
                "you write the class, Unity saves the resulting object",
                "to a `.asset` file, and you read its fields in code",
                "exactly like any other object's fields.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`: ScriptableObject` on the class line is the signal.",
            "It's still fields and methods like any class, but objects",
            "built from it can be saved as standalone asset files,",
            "independent of any scene — which is exactly what makes",
            "sharing one across many references possible.",
          ].join("\n"),
        },
        {
          prompt: "What does `[CreateAssetMenu]` actually do?",
          code: [
            "[CreateAssetMenu(",
            "    fileName = \"NewItemDefinition\",",
            "    menuName = \"Foxfire/Item Definition\")]",
            "public class ItemDefinition : ScriptableObject",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "It adds an entry to the editor's Create menu so "
                + "a human can build a new asset from this class",
              correct: true,
              feedback: [
                "Right. It's purely an editor convenience — a menu",
                "entry a person clicks. It never runs during play and",
                "has no effect on the game itself; it only exists to",
                "make creating new `.asset` files easy.",
              ].join("\n"),
            },
            {
              text: "It automatically creates one asset the moment the "
                + "game starts",
              correct: false,
              feedback: [
                "Nothing happens automatically at runtime. The",
                "attribute only adds a clickable menu item in the",
                "editor; a person still has to choose it to actually",
                "build an asset file.",
              ].join("\n"),
            },
            {
              text: "It makes the class's fields visible in the "
                + "Inspector",
              correct: false,
              feedback: [
                "Public fields (or `[SerializeField]` ones) show up in",
                "the Inspector on their own, the same as any",
                "MonoBehaviour — that's ordinary serialization, not",
                "something `[CreateAssetMenu]` provides.",
              ].join("\n"),
            },
            {
              text: "It limits how many assets of this type can exist",
              correct: false,
              feedback: [
                "There's no such limit, and this attribute doesn't",
                "impose one. You can create as many `ItemDefinition`",
                "assets as you have resource types — one for wood, one",
                "for berries, one for emberShards, and so on.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`[CreateAssetMenu]` is entirely an editor-half",
            "convenience: it puts a clickable entry in Assets > Create",
            "so a person can build a new asset from this class without",
            "writing any code to do it. It carries no runtime",
            "behavior at all.",
          ].join("\n"),
        },
        {
          prompt: [
            "Fifty `ResourceNode` components in your scene all",
            "reference the same `WoodItem.asset`. Your AI changes",
            "`gatherTime` on that one asset from `1.5` to `0.8`. What",
            "happens to the fifty trees?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "All fifty read `0.8` the next time they check "
                + "`gatherTime` — there was only ever one asset to "
                + "change",
              correct: true,
              feedback: [
                "Correct. Every one of those fifty `item` fields holds",
                "a reference to the identical asset file, not fifty",
                "separate copies. Changing the one thing they all point",
                "at is visible everywhere at once — nothing needs to be",
                "reapplied per tree.",
              ].join("\n"),
            },
            {
              text: "Only the tree the AI happened to be editing "
                + "changes",
              correct: false,
              feedback: [
                "There's no per-tree copy to leave behind. If all",
                "fifty `item` fields point at `WoodItem.asset`, editing",
                "that one asset changes the value every single",
                "reference sees — the AI never touched the trees",
                "themselves at all.",
              ].join("\n"),
            },
            {
              text: "Nothing changes until each tree's prefab is "
                + "reapplied",
              correct: false,
              feedback: [
                "That's the prefab-propagation mechanism from lesson",
                "3-2, and it's a different one. A ScriptableObject edit",
                "changes the one live asset directly — no template, no",
                "apply step, no rebuild needed for the new value to",
                "show up.",
              ].join("\n"),
            },
            {
              text: "Half update immediately and half update after "
                + "the next scene reload",
              correct: false,
              feedback: [
                "There's no such split. Every reference points at the",
                "same object in memory the instant the asset's field",
                "changes — a scene reload has no bearing on it, and",
                "there's nothing that makes some references lag behind",
                "others.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the core fact of the lesson: a ScriptableObject",
            "asset is one object, and every reference to it is a",
            "reference to that same object — not a personal copy. One",
            "edit is visible through every single reference,",
            "instantly, with nothing to reapply.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI is building a `PlayerSettings` value for a",
            "purely single-player option — say, camera sensitivity —",
            "that only one script in the whole project will ever",
            "read. It proposes a `SensitivitySettings`",
            "ScriptableObject. What's the sharpest question to ask",
            "before agreeing?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "\"Will any other object ever need to read this "
                + "same value — or would a private field on the one "
                + "script that uses it do the same job?\"",
              correct: true,
              feedback: [
                "Exactly the test from this lesson. ScriptableObjects",
                "earn their keep when sharing is the point. If exactly",
                "one script ever reads the value, a plain",
                "`[SerializeField]` field gets the identical result",
                "with far less machinery — no class, no menu entry, no",
                "asset file to manage.",
              ].join("\n"),
            },
            {
              text: "\"Does ScriptableObject inherit from MonoBehaviour "
                + "or not?\"",
              correct: false,
              feedback: [
                "It doesn't (it inherits from `ScriptableObject`",
                "directly) — but that fact alone doesn't tell you",
                "whether one is the right tool here. The decision that",
                "matters is about sharing, not inheritance.",
              ].join("\n"),
            },
            {
              text: "\"Can a ScriptableObject have a `[CreateAssetMenu]` "
                + "attribute?\"",
              correct: false,
              feedback: [
                "It can, and that's just a convenience for making the",
                "asset — it says nothing about whether a",
                "ScriptableObject is the right choice for one value",
                "used by one script.",
              ].join("\n"),
            },
            {
              text: "\"Will the asset show up correctly in the Project "
                + "window?\"",
              correct: false,
              feedback: [
                "It will, mechanically — that's not in question. The",
                "real issue is whether building a whole shareable asset",
                "is worth it for a value nothing else will ever share.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The overengineering smell in this lesson has one test:",
            "does more than one object genuinely need this same data?",
            "A `SensitivitySettings` asset read by exactly one script",
            "is a ScriptableObject built for an audience of one — a",
            "plain field does the same job with none of the ceremony.",
          ].join("\n"),
        },
        {
          prompt: [
            "You hit Play, gather from a tree, and a value on its",
            "`ItemDefinition` asset changes as a result. You stop Play",
            "mode. Based on this lesson, what should you expect?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The changed value is still there on the asset — "
                + "stopping Play doesn't undo an edit made to a saved "
                + "asset file",
              correct: true,
              feedback: [
                "Right, and it's the sting in the tail of this whole",
                "topic. Unity resets values that live on scene objects",
                "when Play mode ends, but a ScriptableObject asset is a",
                "file on disk — mutating it during Play mode leaves a",
                "real, permanent edit behind, the same as if you'd",
                "typed the new number into the Inspector yourself.",
              ].join("\n"),
            },
            {
              text: "The value automatically resets to what it was "
                + "before you pressed Play, like scene changes do",
              correct: false,
              feedback: [
                "That reset behavior applies to values living on",
                "GameObjects in the scene — Unity restores those when",
                "Play mode ends. A ScriptableObject asset isn't part of",
                "the scene at all; changes to it during Play mode",
                "stick around after you stop.",
              ].join("\n"),
            },
            {
              text: "Unity throws a warning and refuses to let the "
                + "asset be modified during Play mode",
              correct: false,
              feedback: [
                "Unity raises no such warning and imposes no such",
                "block — writing to a ScriptableObject's field during",
                "Play mode works exactly like writing to any other",
                "field, silently, with no special guard.",
              ].join("\n"),
            },
            {
              text: "The change only persists in that one editor "
                + "session and is gone the next time Unity opens",
              correct: false,
              feedback: [
                "It's saved to the actual `.asset` file on disk, so it",
                "survives closing and reopening Unity entirely — not",
                "just the current session. That permanence is exactly",
                "why the surprise matters enough to watch for.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Values on scene GameObjects snap back when Play mode",
            "ends — that's a safety net you may already be relying on",
            "without noticing. A ScriptableObject asset sits outside",
            "the scene entirely, so that net doesn't catch it: a",
            "mutation during Play mode is a real, saved edit to a real",
            "file, still there after you stop and even after you",
            "reopen the project.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When your AI's fix to \"one thing\" quietly changes every",
        "similar thing in your game, ask whether they share a",
        "ScriptableObject asset before you assume the AI edited fifty",
        "places at once.",
        "- Read every field on a script and sort it the way this",
        "lesson did: **is this a reference to a shared asset, or a",
        "private value that belongs to just this object?** The",
        "answer changes what \"changing it\" actually means.",
        "- If an AI writes to a field on a ScriptableObject at",
        "runtime to \"remember\" something per-object, stop it — that",
        "value belongs on the MonoBehaviour instance instead, or",
        "every instance sharing the asset will step on each other.",
        "- Before accepting a new ScriptableObject for a single",
        "value, ask your AI directly: \"will anything else ever need",
        "to read this same data?\" If the honest answer is no, ask for",
        "a plain `[SerializeField]` field instead.",
      ].join("\n"),
    },
  ],
};
