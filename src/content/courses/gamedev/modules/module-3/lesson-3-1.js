// Lesson 3-1 — Scenes and the Hierarchy
// Module 3: The Unity Project: Scenes, Prefabs, Assets
// Opens module 3. Assumes 0-1..0-3 and all of modules 1-2 (per
// curriculum order — 2-2..2-6 exist as curriculum briefs even
// though only 2-1 is written as a file so far, so their concepts
// are fair game): C# reading (module 1, incl. classes/fields/
// null from 1-4/1-6), GameObject = empty shell + Transform,
// component = attached ability, MonoBehaviour = attachable script,
// GetComponent scoped to one GameObject (2-1); MonoBehaviour
// lifecycle incl. Awake/Start/OnDestroy (2-2); [SerializeField]
// and Inspector overrides (2-3); reference techniques at
// recognition (2-4); Rigidbody/collider/trigger vocabulary (2-5);
// coroutines/events at recognition (2-6). Also assumes 1-1's
// project-tree distinction between Assets/ (yours) and generated
// folders, and 0-2's two-halves split (code vs editor state,
// hierarchy trees at recognition).
// NOT yet taught, so NOT used here: prefabs/instances/overrides
// (3-2), ScriptableObjects (3-3), the Input System and UI Canvas
// mechanics beyond naming a Canvas as a GameObject kind (3-4).
// CampHealthBar (Canvas) appears only as a named object in a
// hierarchy tree, per the addendum's own example shape — no Canvas
// API or UI wiring is taught or implied here.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): the only real
// API surface is Instantiate(...) and Object.DontDestroyOnLoad(...)
// (both real, stable Unity APIs, shown at reading level — the
// exact overload of Instantiate is not quizzed). SceneManager
// APIs are named at recognition only ("Unity has a whole API for
// this — SceneManager.LoadScene and friends — the mechanics are
// not this lesson's job"), never shown as executable code, so
// there is nothing to hedge on version grounds. Hierarchy and
// console listings are lang "text" per the addendum's editor-half
// conventions, never presented as screenshots.

export default {
  id: "3-1",
  title: "Scenes and the Hierarchy",
  minutes: 24,
  objectives: [
    "Read a hierarchy tree and say what each line and each level "
      + "of indentation means",
    "Explain a scene as a saved arrangement of GameObjects, not "
      + "a script or a level of difficulty",
    "Predict that moving a parent object moves every object "
      + "nested under it",
    "Distinguish an object placed in the scene by hand from one "
      + "that only exists because code spawned it at runtime",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You press Play, fight off a night wave, and two creature",
        "corpses and a dropped ember shard are scattered around the",
        "camp. You stop Play mode to tweak a value — and when you",
        "press Play again, all of it is gone. Not respawned, not",
        "reset. Just gone, like it never happened. Your AI shrugs:",
        "\"that's normal Unity behavior.\" It is. But knowing *why*",
        "is the difference between trusting that answer and being",
        "able to check it yourself.",
        "",
        "The answer lives in one idea this lesson hands you: a",
        "**scene** is a saved snapshot of what's arranged in a level,",
        "and only what's actually *in* that snapshot survives a",
        "reload. Everything that showed up while you were playing —",
        "including anything your AI's code created on the fly — was",
        "never part of the snapshot at all.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Scene",
      body: [
        "A **scene** is a single saved file (ending in `.unity`) that",
        "records every GameObject placed in one level, plus each",
        "one's components and their values — the same GameObjects,",
        "components, and values from lessons 2-1 through 2-3. Open",
        "`MainCamp.unity` and Unity rebuilds that exact arrangement",
        "from disk. It is not a script, and it is not a difficulty",
        "level — it's closer to a save file for \"what does this",
        "place look like right now.\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A scene is a stage, set before the curtain rises",
        "",
        "Picture a theater between shows. The crew has set every",
        "prop exactly where the director wants it: table stage left,",
        "lamp on the table, chair angled just so. Nobody's performing",
        "yet — the set merely *is*, saved exactly as the last person",
        "left it.",
        "",
        "Press Play and the show starts. Actors move, someone knocks",
        "the chair over, a stagehand wheels in a prop that was never",
        "part of the original set list. All of that is real, live —",
        "but none of it gets written back into the set list. Strike",
        "the show, and you're back to exactly what the crew arranged:",
        "table, lamp, chair, nothing more. The knocked-over chair and",
        "the wheeled-in prop never belonged to the saved set at all.",
        "",
        "## The hierarchy is the set list, indented",
        "",
        "In lesson 0-2 you saw a hierarchy tree for the first time, as",
        "a stand-in for something the code alone couldn't show you.",
        "Now you get the full reading. The **hierarchy** is Unity's",
        "panel listing every GameObject currently in the scene, and",
        "indentation is not decoration — it means one specific thing:",
        "**this object is parented to the one above it.** Here's the",
        "top of Foxfire Valley's main scene, written out as you'd",
        "read it in that panel.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "Hierarchy — MainCamp",
      code: [
        "MainCamp (Scene)",
        "  Camp",
        "    CampHealthBar (Canvas)",
        "    Bonfire",
        "      FireLight",
        "  Fox_Player",
        "  ResourceNode_Oak",
        "  ResourceNode_Oak (1)",
        "  WaveSpawner",
        "  Gatehouse",
        "    DoorHinge",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "The scene itself, always the root of the tree. "
            + "Everything below is *in* `MainCamp`.",
        },
        {
          line: 2,
          text: "`Camp` is a plain organizing GameObject — a folder "
            + "with a Transform, holding related objects together.",
        },
        {
          line: 3,
          text: "A Canvas is just another kind of GameObject in "
            + "this tree — the UI-drawing surface for the health "
            + "bar. Its own workings are lesson 3-4's job.",
        },
        {
          line: 5,
          text: "`FireLight` is nested two levels deep: inside "
            + "`Bonfire`, which is inside `Camp`. Move `Bonfire`, "
            + "and `FireLight` — its light source — travels with it.",
        },
        {
          line: 8,
          text: "Unity auto-numbers a second object with the same "
            + "name. Two separate oak nodes, each its own object, "
            + "each remembering its own fields (1-4's lesson, here).",
        },
        {
          line: 11,
          text: "The same door hinge from lesson 0-2's example — "
            + "still nested under its frame here, same idea, now "
            + "read in the full hierarchy it actually lives in.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Read that tree top to bottom and you already know real",
        "facts about Foxfire Valley without opening a single script:",
        "there's a camp area holding a health-bar UI and a bonfire",
        "with its own light, a player fox, two oak resource nodes",
        "sitting side by side (not nested under anything), a wave",
        "spawner, and a gatehouse with a hinge inside it. That's the",
        "cast list for one moment of the game, laid out by nesting",
        "instead of by prose.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why nesting is worth reading carefully",
      body: [
        "Indentation in a hierarchy is a live physical fact, not a",
        "grouping suggestion. A child's Transform (2-1's guaranteed",
        "component) is measured *relative to its parent's*. Move,",
        "rotate, or scale `Bonfire`, and `FireLight` moves, rotates,",
        "and scales right along with it, automatically, with zero",
        "code involved. It's the same reason moving a lamp on a real",
        "table takes the lampshade with it — the shade was never",
        "independent of the lamp to begin with.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "text",
      code: [
        "Hierarchy:",
        "  Bonfire        position (10, 0, 4)",
        "    FireLight    position (0, 2, 0)",
        "",
        "Someone drags Bonfire in the editor so its",
        "position becomes (14, 0, 4).",
      ].join("\n"),
      prompt: [
        "`FireLight`'s position was `(0, 2, 0)` — remember, a",
        "child's position is relative to its parent. After the drag,",
        "what is `FireLight`'s position relative to `Bonfire`?",
      ].join("\n"),
      choices: [
        {
          text: "Still `(0, 2, 0)` relative to Bonfire",
          correct: true,
          feedback: [
            "Right. `FireLight`'s position was always measured",
            "relative to its parent, not to the world — so dragging",
            "`Bonfire` doesn't touch that relative number at all.",
            "`FireLight` follows Bonfire through the world while its",
            "own local position stays exactly where it was set.",
          ].join("\n"),
        },
        {
          text: "`(4, 0, 0)` — it shifted by the same amount Bonfire "
            + "moved",
          correct: false,
          feedback: [
            "This is the right *idea* applied to the wrong number.",
            "The shown position, `(0, 2, 0)`, is already relative to",
            "`Bonfire` — it doesn't need a further adjustment to",
            "\"catch up.\" `FireLight` moves through the world with",
            "its parent automatically; its own relative position",
            "never has to change for that to happen.",
          ].join("\n"),
        },
        {
          text: "`(0, 2, 0)`, but FireLight stays behind at the old "
            + "world spot",
          correct: false,
          feedback: [
            "A child never gets left behind when its parent moves —",
            "that's the entire point of nesting. `FireLight`",
            "physically travels along with `Bonfire` through the",
            "world; only its *relative* position (measured from its",
            "parent) is what stays unchanged at `(0, 2, 0)`.",
          ].join("\n"),
        },
        {
          text: "There's no way to know without reading FireLight's "
            + "script",
          correct: false,
          feedback: [
            "No script is involved here at all — parenting is a",
            "property of the Transform component every GameObject",
            "already has (2-1), enforced by the engine itself. Nesting",
            "under `Bonfire` in the hierarchy is the only fact you",
            "need to answer this.",
          ].join("\n"),
        },
      ],
      explanation: [
        "A child's Transform position is always relative to its",
        "parent, never an absolute world position. Dragging the",
        "parent moves the child through the world automatically —",
        "that's what parenting *means* — but the child's own relative",
        "numbers don't need to change for that to happen. This is",
        "exactly why `FireLight` sits nested under `Bonfire` in the",
        "tree instead of floating as its own top-level object: it's",
        "meant to always be \"two units above whatever the bonfire is",
        "doing,\" and nesting is what guarantees that for free.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Active scene (and a nod to multi-scene)",
      body: [
        "Most of the time your game has exactly one scene loaded and",
        "running — that's the **active scene**, the one whatever code",
        "you write acts on by default. Unity can load more than one",
        "scene at once (a UI overlay scene stacked on top of a",
        "gameplay scene is a common shape), but multi-scene setups are",
        "an edge case worth recognizing by name, not a mechanic this",
        "lesson teaches. For everything from here on, assume one scene,",
        "one hierarchy — the common case, and Foxfire's actual setup.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Two very different ways an object ends up in the tree",
        "",
        "Here's the fact that explains the vanishing creature corpses",
        "from the top of this lesson. Every object read so far —",
        "`Fox_Player`, `WaveSpawner`, both oak nodes — was placed by",
        "hand in the editor and saved as part of `MainCamp.unity`.",
        "It's in the snapshot, so it survives every reload.",
        "",
        "But a script can also add a GameObject *while the game is",
        "running*, with a line like `Instantiate(nightCreaturePrefab)`",
        "(prefabs are next lesson's subject — for now, just read it as",
        "\"build a new instance of a template object, right now\"). An",
        "object built this way shows up in the hierarchy, for real,",
        "doing real things — but it was never written into the scene",
        "file. It exists only in the running game's memory, and Stop",
        "Play mode wipes that memory clean.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The tell: (Clone) in the name",
      body: [
        "Unity marks its own handiwork. Anything built with",
        "`Instantiate` gets `(Clone)` appended to its name in the",
        "hierarchy automatically — `NightCreature (Clone)`, not just",
        "`NightCreature`. That suffix is a free, reliable signal that",
        "you're looking at a runtime-spawned object, not one the scene",
        "file remembers. Seeing it is a fast way to answer \"was this",
        "here from the start, or did code just make it?\" without",
        "opening any script at all.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "One night wave, then a reload",
      intro: [
        "Same scene, two moments: mid-fight, and right after you",
        "stop Play mode and Unity reloads `MainCamp` from disk. Watch",
        "which lines survive the trip.",
      ].join("\n"),
      code: [
        "Hierarchy while you're playing, night one:",
        "",
        "MainCamp (Scene)",
        "  Camp",
        "  Fox_Player",
        "  ResourceNode_Oak",
        "  WaveSpawner",
        "  NightCreature (Clone)",
        "  NightCreature (Clone) (1)",
        "",
        "You stop Play mode. Unity reloads MainCamp from disk:",
        "",
        "MainCamp (Scene)",
        "  Camp",
        "  Fox_Player",
        "  ResourceNode_Oak",
        "  WaveSpawner",
      ].join("\n"),
      steps: [
        {
          lines: [3, 9],
          title: "Mid-fight: six objects, two kinds of history",
          text: [
            "This is the live hierarchy while a night wave is under",
            "way. Six GameObjects total. Before reading any further,",
            "notice the two `NightCreature (Clone)` entries look",
            "exactly as real as everything above them — same panel,",
            "same indentation rules, same ability to be clicked and",
            "inspected. Nothing about *seeing* them tells you which",
            "kind they are; the name suffix does.",
          ].join("\n"),
        },
        {
          lines: [3, 7],
          title: "The four that were always going to be here",
          text: [
            "`Camp`, `Fox_Player`, `ResourceNode_Oak`, and",
            "`WaveSpawner` were placed by hand in the editor at some",
            "point before you ever pressed Play, and that placement",
            "was saved into `MainCamp.unity`. They're part of the",
            "stage's original set list — the theater's dressed set,",
            "before the curtain ever rose.",
          ].join("\n"),
        },
        {
          lines: [8, 9],
          title: "The two that only exist because a wave started",
          text: [
            "`WaveSpawner`'s own code called something like",
            "`Instantiate(nightCreaturePrefab)` twice, once per",
            "creature, sometime after Play mode started. The",
            "`(Clone)` suffix is Unity marking exactly what you'd",
            "expect: these two were never part of the saved scene —",
            "they're this session's stagehand-wheeled-in props.",
          ].join("\n"),
        },
        {
          lines: [11, 11],
          title: "The moment the set gets struck",
          text: [
            "Stopping Play mode isn't a pause — it's Unity discarding",
            "the entire live session and reloading `MainCamp.unity`",
            "fresh from disk, exactly the file that was there before",
            "you pressed Play. Anything that only ever existed in that",
            "session's memory has nowhere left to live.",
          ].join("\n"),
        },
        {
          lines: [13, 17],
          title: "After reload: back to exactly four",
          text: [
            "The four scene-authored objects are back, unchanged,",
            "because they were never anywhere else — they live in the",
            "file on disk, not in the session that just ended. Neither",
            "`NightCreature (Clone)` reappears. They were never part",
            "of `MainCamp.unity` to begin with, so there's nothing on",
            "disk for the reload to bring back.",
          ].join("\n"),
        },
        {
          lines: [8, 17],
          title: "The rule this whole session just proved",
          text: [
            "Compare the two hierarchies and the rule reads itself:",
            "**only what's saved in the scene file survives a",
            "reload.** Hand-placed objects are saved; `Instantiate`-",
            "built ones never are, no matter how real they looked",
            "while the game was running. This is exactly why your",
            "AI's confident \"that's normal\" about vanishing creature",
            "corpses was correct — and now you know the mechanism",
            "well enough to have said it first.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## Where the theater analogy runs out",
        "",
        "A struck theater set never gets *automatically* rebuilt — a",
        "real crew has to physically re-set every prop by hand, every",
        "time. Unity's version is stranger and more useful: reloading",
        "a scene is instant and perfect, because the \"crew\" is just a",
        "file being read back into memory. No prop ever lands an inch",
        "off from last time. The scene is either exactly what's on",
        "disk, or exactly what the running session has done to a copy",
        "of it in memory — there's no in-between state where the two",
        "blend.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "DontDestroyOnLoad (at recognition)",
      body: [
        "Sometimes you genuinely want an object to survive past a",
        "reload — a manager tracking connected players, say, that",
        "shouldn't reset just because a scene changed underneath it.",
        "`Object.DontDestroyOnLoad(gameObject)` is the real API for",
        "exactly that: it pulls one specific GameObject out of the",
        "normal reload-and-rebuild cycle so it persists across scene",
        "loads. AI-written code reaches for it constantly when placing",
        "manager-style objects; recognizing the name and the one-",
        "sentence job is the whole ask here. It doesn't rescue anything",
        "from a full stop of Play mode in the editor — only from one",
        "scene loading into another while the game keeps running.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Loading a different scene, in one honest sentence",
        "",
        "Everything above assumed one scene, staying put. Moving",
        "between levels — camp to a cave, menu to gameplay — is its",
        "own API surface (`SceneManager.LoadScene` and its relatives),",
        "with real decisions about whether the old scene's objects get",
        "discarded or kept. That's more than this lesson needs to",
        "teach: the one fact worth banking is that loading a *new*",
        "scene runs the exact same rule you just watched happen on a",
        "reload — whatever wasn't saved in a scene file doesn't travel",
        "with you, unless something like `DontDestroyOnLoad` explicitly",
        "rescues it first.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "In one sentence, what is a Unity **scene**?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A saved file recording every GameObject in a "
                + "level, plus their components and values",
              correct: true,
              feedback: [
                "Right. A scene is a `.unity` file — a snapshot of",
                "exactly what's arranged in one level: which",
                "GameObjects exist, what components sit on them, and",
                "what values those components hold. Opening it rebuilds",
                "that arrangement.",
              ].join("\n"),
            },
            {
              text: "A C# script that controls what happens during a "
                + "level",
              correct: false,
              feedback: [
                "A scene holds no logic of its own — it's saved",
                "arrangement, not code. Scripts (the code half) can be",
                "attached to objects *inside* a scene, but the scene",
                "file itself is a snapshot, not a script.",
              ].join("\n"),
            },
            {
              text: "A difficulty setting, like Easy or Hard",
              correct: false,
              feedback: [
                "Nothing about a scene names a difficulty — that would",
                "be a value on some script or setting. A scene is",
                "purely about *what's arranged where*: which",
                "GameObjects exist and how they're set up.",
              ].join("\n"),
            },
            {
              text: "The folder that holds all of a project's assets",
              correct: false,
              feedback: [
                "That's `Assets/` from lesson 1-1 — a folder holding",
                "every kind of file in the project. A scene is one",
                "specific *file type* inside that folder: a saved",
                "snapshot of one level's arrangement.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A scene is the saved stage: every GameObject placed in a",
            "level, with its components and their current values,",
            "written to a `.unity` file. It's a snapshot of an",
            "arrangement, never code and never a difficulty knob.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading a hierarchy tree, what does indenting one",
            "GameObject under another actually mean?",
          ].join("\n"),
          code: [
            "Bonfire",
            "  FireLight",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "`FireLight` is parented to `Bonfire` — its "
                + "Transform is relative to Bonfire's",
              correct: true,
              feedback: [
                "Exactly. Indentation is Transform parenting, made",
                "visible. `FireLight`'s position, rotation, and scale",
                "are all measured relative to `Bonfire`'s — move",
                "`Bonfire`, and `FireLight` moves with it, with no code",
                "required.",
              ].join("\n"),
            },
            {
              text: "It's just a visual grouping with no effect on "
                + "behavior",
              correct: false,
              feedback: [
                "It has a very real effect. Nesting is Transform",
                "parenting, a live physical relationship — not a purely",
                "cosmetic organization choice. Moving the parent",
                "genuinely moves the child through the world.",
              ].join("\n"),
            },
            {
              text: "`FireLight` is a script attached to Bonfire, not "
                + "a separate GameObject",
              correct: false,
              feedback: [
                "Indentation shows parenting between two GameObjects,",
                "not a component attached to one. `FireLight` is its",
                "own GameObject sitting inside `Bonfire`, not a script",
                "or component riding on it.",
              ].join("\n"),
            },
            {
              text: "It means FireLight was created before Bonfire",
              correct: false,
              feedback: [
                "Creation order isn't what indentation shows — parent-",
                "child structure is. Nothing about the tree tells you",
                "which object was made first; it tells you which",
                "object's Transform is measured relative to which.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Nesting in a hierarchy always means the same thing:",
            "Transform parenting. It's not decoration and it's not",
            "about creation order — it's a live relationship where the",
            "child's position, rotation, and scale are relative to its",
            "parent's, and moving the parent carries the child along.",
          ].join("\n"),
        },
        {
          prompt: [
            "You see `NightCreature (Clone)` in the hierarchy while",
            "playing. What does the `(Clone)` suffix tell you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "This object was created at runtime by "
                + "`Instantiate`, not placed by hand in the scene",
              correct: true,
              feedback: [
                "Right. Unity automatically appends `(Clone)` to",
                "anything built with `Instantiate`. It's a reliable",
                "tell that you're looking at a runtime-spawned object,",
                "not one saved as part of the scene file.",
              ].join("\n"),
            },
            {
              text: "This object has a bug and needs to be fixed",
              correct: false,
              feedback: [
                "`(Clone)` isn't a warning or an error marker at all —",
                "it's completely normal, expected labeling for any",
                "`Instantiate`-built object. Plenty of correctly working",
                "objects carry that suffix.",
              ].join("\n"),
            },
            {
              text: "This object is a duplicate that should be deleted",
              correct: false,
              feedback: [
                "It's not flagging a duplicate to clean up — every",
                "single object `Instantiate` creates gets this suffix,",
                "even when it's the very first (and only) one spawned.",
                "It's a factual label about *how* the object was made.",
              ].join("\n"),
            },
            {
              text: "This object will be saved into the scene file "
                + "when you stop Play mode",
              correct: false,
              feedback: [
                "The opposite is true. `(Clone)` marks an object that",
                "only exists in the running session's memory — it was",
                "never written into `MainCamp.unity` and won't survive",
                "a reload, no matter what happens while it's alive.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`(Clone)` is Unity's own bookkeeping, appended",
            "automatically to anything `Instantiate` builds. Seeing it",
            "is the fastest way to tell a runtime-spawned object apart",
            "from one that was hand-placed and saved in the scene —",
            "with zero need to check any script.",
          ].join("\n"),
        },
        {
          prompt: [
            "You place a `TreasureChest` GameObject by hand in the",
            "editor and save the scene. Separately, your AI's code",
            "calls `Instantiate(nightCreaturePrefab)` once, while",
            "you're playing. You stop Play mode. What does the reload",
            "leave behind?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`TreasureChest` is still there; the instantiated "
                + "NightCreature is gone",
              correct: true,
              feedback: [
                "Correct. `TreasureChest` was hand-placed and saved",
                "into the scene file — reloading rebuilds it from disk",
                "every time. The `Instantiate`-spawned creature only",
                "ever existed in that one Play session's memory, so it",
                "has nothing to be reloaded from.",
              ].join("\n"),
            },
            {
              text: "Both are gone — nothing survives stopping Play "
                + "mode",
              correct: false,
              feedback: [
                "Stopping Play mode reloads the scene from disk; it",
                "doesn't erase the disk file itself. `TreasureChest`",
                "was saved into that file, so the reload rebuilds it",
                "right along with everything else the scene remembers.",
              ].join("\n"),
            },
            {
              text: "Both are still there — everything in the "
                + "hierarchy gets saved automatically",
              correct: false,
              feedback: [
                "Being visible in the hierarchy during Play mode",
                "doesn't mean it's in the saved file. Only objects that",
                "were placed (and saved) before Play mode started are",
                "part of the scene; the `Instantiate`-built creature",
                "never got written to disk.",
              ].join("\n"),
            },
            {
              text: "Neither — you'd need to press a Save button "
                + "first, for both",
              correct: false,
              feedback: [
                "`TreasureChest` was already saved when the scene was",
                "saved, before Play mode ever started — no extra step",
                "needed. What Play mode changes in memory, including a",
                "spawned creature, is what gets discarded, not what",
                "was already on disk.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The rule from the walkthrough, applied to a fresh case:",
            "an object survives a reload exactly when it was part of",
            "the saved scene file. `TreasureChest` was placed and",
            "saved before Play mode; the `Instantiate`-built creature",
            "existed only in that session's memory. One persists, one",
            "doesn't — and it has nothing to do with which one you can",
            "currently see in the hierarchy.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI says a manager object needs to \"survive scene",
            "changes\" and reaches for `Object.DontDestroyOnLoad",
            "(gameObject)`. Based on this lesson, what does that call",
            "actually do?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Pulls that one GameObject out of the normal "
                + "reload-and-rebuild cycle so it persists into the "
                + "next scene",
              correct: true,
              feedback: [
                "Right. It's a targeted exception to the rule this",
                "lesson just taught: normally, only what's saved in a",
                "scene file survives a load. `DontDestroyOnLoad` lets",
                "one specific object opt out of being discarded when a",
                "new scene loads.",
              ].join("\n"),
            },
            {
              text: "Saves that GameObject permanently into the scene "
                + "file on disk",
              correct: false,
              feedback: [
                "It doesn't touch the scene file at all — it's purely",
                "a runtime instruction about this session's memory.",
                "The object still isn't written to disk; it just keeps",
                "existing in memory across a scene load instead of",
                "being cleared out.",
              ].join("\n"),
            },
            {
              text: "Prevents you from ever stopping Play mode",
              correct: false,
              feedback: [
                "It has nothing to do with Play mode's stop/start",
                "controls in the editor — those still work exactly the",
                "same. It only affects what happens to one object when",
                "your game loads a *different* scene while running.",
              ].join("\n"),
            },
            {
              text: "Makes every GameObject in the scene persist, not "
                + "just one",
              correct: false,
              feedback: [
                "It's scoped narrowly — to the one GameObject you pass",
                "in, not the whole scene. That's exactly why it's the",
                "right tool for a single manager object and not a",
                "blanket \"keep everything\" switch.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`DontDestroyOnLoad` is a deliberate, narrow exception to",
            "the reload rule: it keeps one specific GameObject alive",
            "in memory across a scene load, instead of letting it be",
            "swept away like every other non-saved object. It changes",
            "nothing about the file on disk — only about what happens",
            "to that one object at runtime.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before asking your AI why something \"disappeared,\" check",
        "whether it was ever hand-placed and saved, or whether it",
        "only ever existed because a script called `Instantiate`",
        "while you were playing. That single question answers most",
        "\"my stuff vanished\" reports before you write a bug ticket.",
        "- Read a hierarchy's indentation as parenting, every time.",
        "If your AI's code moves a parent object, ask what's nested",
        "under it — those children are coming along whether the AI",
        "meant them to or not.",
        "- Watch for `(Clone)` in any object name your AI's code",
        "produces. It's free confirmation that the object was built",
        "at runtime, which tells you immediately it won't be there on",
        "the next scene load unless something explicitly rescues it.",
        "- If you want a manager-style object to survive a scene",
        "change, ask your AI directly whether it used",
        "`DontDestroyOnLoad` — and if a bug report says a manager",
        "\"resets when the level changes,\" that missing call is the",
        "first thing worth checking.",
      ].join("\n"),
    },
  ],
};
