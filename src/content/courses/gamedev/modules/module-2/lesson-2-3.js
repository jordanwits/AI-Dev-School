// Lesson 2-3 — The Inspector Is Also Code
// Module 2: How Unity Actually Runs Your Code
// Assumes 0-1..0-3, all of module 1 (typed declarations, fields,
// classes, null/NRE from 1-6), and 2-1 (GameObject, component,
// Transform, the Inspector as a live component list,
// : MonoBehaviour as an attach-eligibility ticket, GetComponent).
// Also assumes 2-2's lifecycle vocabulary (Awake/Start/Update
// exist and run in that order) only at the light level 2-2
// establishes — no lifecycle internals are re-taught or required
// here beyond "before Play" vs "once Play starts reading saved
// values." No [ServerRpc]/networking, no physics/coroutines yet.
// API-fidelity: only [SerializeField], plain public fields, and
// the well-established serialize-once behavior are used — no
// invented API names. "Which types serialize" is stated at the
// stable, version-independent level the addendum allows.

export default {
  id: "2-3",
  title: "The Inspector Is Also Code",
  minutes: 22,
  objectives: [
    "Explain [SerializeField] and public fields as two ways a "
      + "script exposes a value to the Inspector",
    "Diagnose \"I changed the code but nothing happened\" as a "
      + "saved Inspector value overriding the new default",
    "Recognize which field types show up in the Inspector and "
      + "which don't",
    "Read an unassigned (None) reference in the Inspector as the "
      + "NullReferenceException waiting to happen",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI to speed up the fox. It finds the line",
        "`private float moveSpeed = 5f;` in `PlayerGatherer.cs` and",
        "changes the `5f` to `9f`. Confident, clean, one-line diff.",
        "You save, press Play, and the fox creeps along at the exact",
        "same speed as before. Not close — identical. The AI insists",
        "the change is there. You can see it in the file yourself.",
        "And the fox does not care even slightly.",
        "",
        "This is 0-2's \"fixed it, nothing changed\" moment again, and",
        "by now you know the reflex: check the editor half. But this",
        "lesson goes one step further, because the culprit here isn't",
        "some big obvious thing like a missing collider. It's a single",
        "number, sitting quietly in the Inspector, that's been",
        "outranking your code this whole time — and you didn't even",
        "know there was a rank to outrank.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A form has a suggested answer. Filled-in forms don't care.",
        "",
        "Picture a rental application with a pre-printed line: \"Suggested",
        "move-in date: the 1st of the month.\" That's a helpful default —",
        "if you leave it blank, the 1st is assumed. But say a tenant",
        "actually writes \"the 15th\" in that blank, signs it, and the",
        "landlord files the signed copy in a drawer. That filed copy now",
        "says the 15th, permanently, in that tenant's own handwriting.",
        "",
        "Now the landlord decides the pre-printed suggestion should",
        "change to \"the 3rd\" going forward, and reprints a fresh stack",
        "of blank applications. Does the tenant's *already-filed, already-",
        "signed* copy update to the 3rd? No — nobody is going to that",
        "drawer to cross out a 15 and pencil in a 3. The filed copy is",
        "done. It only ever reads from the printed suggestion the moment",
        "it was blank — after that, it's on its own.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Serialization",
      body: [
        "**Serialization** is Unity saving a field's actual value —",
        "the one showing in the Inspector right now — into the scene",
        "or into a **prefab** (a reusable, saved template for a",
        "GameObject — module 3's full subject, but the same saving",
        "applies to one), so it survives between editor sessions and",
        "Play sessions. It's the \"filing the signed copy\" step. Once a",
        "field has been serialized for a particular GameObject or",
        "prefab, that saved value is what loads from then on — not",
        "whatever the script's own line currently says.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Which fields even get a suggested-answer line",
        "",
        "Not every field in a script shows up in the Inspector — only",
        "the ones marked as **serialized**. Two spellings do it, and",
        "your AI reaches for both:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "PlayerGatherer.cs",
      code: [
        "using UnityEngine;",
        "",
        "public class PlayerGatherer : MonoBehaviour",
        "{",
        "    [SerializeField]",
        "    private float moveSpeed = 5f;",
        "",
        "    public int gatherRange = 2;",
        "",
        "    [SerializeField]",
        "    private CampInventory camp;",
        "",
        "    private bool isGathering;",
        "",
        "    public void Gather()",
        "    {",
        "        if (camp == null)",
        "        {",
        "            return;",
        "        }",
        "        camp.AddResource(\"wood\", 1);",
        "        isGathering = true;",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 6,
          text: [
            "`5f` is only the **starting suggestion** — what a brand-",
            "new GameObject sees the very first time this field is",
            "saved. It is not a promise about what the value stays.",
          ].join("\n"),
        },
        {
          line: 5,
          text: [
            "`[SerializeField]` on an otherwise `private` field is the",
            "AI's tidier move: the Inspector can see and set",
            "`moveSpeed`, but no *other script* can reach in and change",
            "it directly. Privacy from code, visibility to the editor.",
          ].join("\n"),
        },
        {
          line: 8,
          text: [
            "A plain `public` field serializes too, with zero",
            "attribute needed — but it also hands any other script",
            "free read-and-write access to `gatherRange`. Same",
            "Inspector row, looser guardrails.",
          ].join("\n"),
        },
        {
          line: 11,
          text: [
            "`camp` is a reference field — a slot for a real",
            "`CampInventory` — and `[SerializeField]` gives it an",
            "Inspector row exactly like `moveSpeed`. Nothing here fills",
            "that slot yet, which matters in a moment.",
          ].join("\n"),
        },
        {
          line: 13,
          text: [
            "`isGathering` has **no** `[SerializeField]` and no",
            "`public` — plain private. It never gets a row at all; the",
            "Inspector can't see it, and only this script's own code",
            "can ever set it.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "`moveSpeed`, `gatherRange`, and `camp` all end up as rows in",
        "the Inspector, editable by hand. `isGathering` never does — it",
        "stays code-only. That split (public or `[SerializeField]` =",
        "visible; plain private = invisible) is the entire rule for",
        "which fields get a suggested-answer line on the form at all.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Field type", "Shows up in the Inspector?"],
      rows: [
        ["`int`, `float`, `bool`, `string`", "Yes"],
        ["A reference to a `GameObject` or a component", "Yes"],
        ["`private` with no `[SerializeField]`", "No — code-only"],
        [
          "A `Dictionary<K, V>`",
          "No — Unity's built-in serializer skips it",
        ],
      ],
      caption: [
        "A starting map, not the whole story — the exact list of",
        "serializable types has more corners than this table, but",
        "these four rows cover the vast majority of what an AI writes.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Two Inspectors, two different numbers",
        "",
        "Here's where it gets concrete. Say `PlayerGatherer` first",
        "landed on `Fox_Player` weeks ago with `moveSpeed = 5f` in the",
        "code, exactly as written above. A designer playtested, decided",
        "5 felt sluggish, and dragged the Inspector's `Move Speed` field",
        "up to `8`. That drag-and-drop is a serialization event — Unity",
        "filed the signed copy right then. Here's what `Fox_Player`'s",
        "Inspector shows today, long after that playtest:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "Inspector — Fox_Player",
      code: [
        "GameObject: Fox_Player",
        "",
        "Player Gatherer (Script)",
        "  Move Speed: 8",
        "  Gather Range: 2",
        "  Camp: None ⚠",
      ].join("\n"),
      annotations: [
        {
          line: 4,
          text: [
            "Not `5`. The script still says `moveSpeed = 5f` on line 6",
            "above, but this GameObject's own signed copy says `8` — the",
            "designer's playtest value, filed away and untouched since.",
          ].join("\n"),
        },
        {
          line: 6,
          text: [
            "`camp` is `[SerializeField]`, so it gets a row here too —",
            "but nobody's ever dragged a `CampInventory` into it. `None`",
            "is the Inspector's honest report of an empty slot, and the",
            "`⚠` is your cue to go looking before this ships.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "The Inspector's saved value always wins",
      body: [
        "Once a field has been serialized for a specific GameObject or",
        "prefab, **that saved value is what loads — every time — no",
        "matter what the script's own default line says.** Editing the",
        "`5f` in code only changes what a *brand-new* GameObject sees",
        "the first time it's ever saved. It does nothing to a",
        "`Fox_Player` that already has its own signed `8` on file.",
        "",
        "This is the single most misread thing in this whole course.",
        "\"I changed the code but nothing happened\" almost always means",
        "the value you're fighting isn't in the code anymore — it moved",
        "into the editor half the moment someone dragged that slider.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "[SerializeField]",
        "private float moveSpeed = 5f;",
        "",
        "void Start()",
        "{",
        "    Debug.Log(moveSpeed);",
        "}",
      ].join("\n"),
      prompt: [
        "This is `PlayerGatherer`, attached to the `Fox_Player` from",
        "the Inspector listing above, where `Move Speed` shows `8`.",
        "Play mode starts and `Start()` runs. What does line 6 log?",
      ].join("\n"),
      choices: [
        {
          text: "`8`",
          correct: true,
          feedback: [
            "Right. `Fox_Player` already has a serialized `moveSpeed`",
            "of `8` on file from that earlier playtest. Play mode loads",
            "the saved value, not the code's `5f` default — the field",
            "starts at `8` before `Start()` ever runs, so that's what",
            "prints.",
          ].join("\n"),
        },
        {
          text: "`5`",
          correct: false,
          feedback: [
            "This treats the code's `= 5f` as the value that always",
            "wins, as if the Inspector were pure decoration. It isn't.",
            "`Fox_Player` has its own saved `8` on file, and that saved",
            "value is what actually loads into `moveSpeed` at runtime.",
          ].join("\n"),
        },
        {
          text: "`0`",
          correct: false,
          feedback: [
            "This assumes `[SerializeField]` somehow resets a field to",
            "zero. It doesn't reset anything — it only makes the field",
            "visible and editable in the Inspector. The value it holds",
            "is whichever one was actually saved for this GameObject: `8`.",
          ].join("\n"),
        },
        {
          text: "Nothing — a mismatch between code and Inspector "
            + "throws an error",
          correct: false,
          feedback: [
            "A code default and a saved Inspector value disagreeing is",
            "completely ordinary and throws nothing. Unity loads the",
            "saved `8` for this GameObject and moves on — no error, no",
            "warning, only quiet business as usual.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The rule from the warning above, applied directly: once a",
        "value is serialized for a GameObject, that saved value is",
        "what loads, full stop. `Fox_Player`'s `Move Speed: 8` was",
        "filed away during a playtest and has nothing to do with",
        "whatever number currently sits in the script.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The same trap, aimed at a reference instead of a number",
        "",
        "Look back at that Inspector listing's `Camp: None ⚠`. That's",
        "not a number nobody bothered to set — it's a reference field",
        "(a slot meant to hold a real `CampInventory`) that has never",
        "had anything dragged into it. `None` in the Inspector and",
        "`null` in code (lesson 1-6) are the same fact seen from two",
        "sides: the editor half's word for it, and the code half's word",
        "for it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "None ⚠ is a NullReferenceException with advance warning",
      body: [
        "Any script that reaches through an unassigned reference field",
        "— `camp.AddResource(...)` when `camp` is still `None` — throws",
        "the exact `NullReferenceException` from lesson 1-6, only later,",
        "at the moment that line runs. The Inspector shows you the crash",
        "before it happens. Reading component listings for `None ⚠` on",
        "any reference field is one of the cheapest bug hunts available",
        "to you, and it costs nothing but a glance.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the filed-form picture cracks",
        "",
        "Push the analogy one notch further and it snaps in a useful",
        "way. A filed rental application is inert paper — nobody expects",
        "it to update itself, ever. A Unity field is *supposed* to keep",
        "listening to your code for everything except its one starting",
        "value: your `Gather()` method still runs fresh every call,",
        "`moveSpeed` still gets read and used by whatever movement code",
        "consumes it. Only the *default assignment line* — `= 5f` — goes",
        "deaf, and only for GameObjects that already have their own",
        "signed copy. That's a narrower kind of \"stuck\" than a filed",
        "form, and it's exactly narrow enough to fool you into thinking",
        "your whole script is being ignored when really it's one line.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "using UnityEngine;",
        "",
        "public class WaveSpawner : MonoBehaviour",
        "{",
        "    [SerializeField]",
        "    private int creaturesPerWave = 1;",
        "",
        "    public void SpawnWave()",
        "    {",
        "        for (int i = 0; i < creaturesPerWave; i++)",
        "        {",
        "            Debug.Log(\"Spawning night creature \" + i);",
        "        }",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "`NightSpawner` has held this `WaveSpawner` since an early",
        "playtest, and its Inspector already shows `Creatures Per",
        "Wave: 6` — a designer cranked it up and it got saved with the",
        "scene. You ask your AI to tone the waves down, and here's",
        "the script after its edit — line 6 now reads",
        "`creaturesPerWave = 1`. It compiles clean. You playtest",
        "`NightSpawner` again: still 6 creatures spawn, not 1. Click",
        "the line that explains why.",
      ].join("\n"),
      buggyLines: [6],
      hint: [
        "What does `[SerializeField]` on line 5 mean already happened",
        "to this field, for this specific GameObject, back during that",
        "early playtest?",
      ].join("\n"),
      explanation: [
        "Line 6 sets the field's **default** — what a brand-new",
        "`WaveSpawner` would start at if it had never been saved",
        "before. But `NightSpawner` isn't new. It already has its own",
        "serialized `6` on file from that earlier playtest, and per",
        "the rule above, a saved value always outranks the code's",
        "default. Changing line 6 to `1` only changes what future,",
        "never-before-saved GameObjects will see. It does nothing for",
        "`NightSpawner`, which already has its answer filed away. The",
        "actual fix isn't a code change at all — it's opening",
        "`NightSpawner`'s Inspector and dragging `Creatures Per Wave`",
        "down to `1` by hand, or right-clicking the component and",
        "choosing Revert to clear the override back to the script's",
        "default.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Add this to the golden question",
        "",
        "0-2 gave you one habit: *does this bug live in the code or in",
        "the scene?* This lesson sharpens it. Whenever an AI's code edit",
        "to a field's default value produces zero change in Play mode,",
        "don't reach for a bigger rewrite. Open the Inspector for the",
        "specific GameObject in question and check whether that field",
        "already has a saved value staring back at you. Nine times out",
        "of ten, it does — and the real fix is a drag, a Revert, or",
        "telling your AI plainly \"this field is overridden in the",
        "Inspector; the code default won't reach it.\"",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What does `[SerializeField]` do to an otherwise `private`",
            "field?",
          ].join("\n"),
          code: [
            "[SerializeField]",
            "private float moveSpeed = 5f;",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Makes it visible and editable in the Inspector, "
                + "while keeping it private to other scripts",
              correct: true,
              feedback: [
                "Exactly. `[SerializeField]` buys Inspector visibility",
                "without opening the field up to other classes — a",
                "private field stays private in code; only the editor",
                "gets a window into it.",
              ].join("\n"),
            },
            {
              text: "Makes the field public, so other scripts can now "
                + "read and write it",
              correct: false,
              feedback: [
                "That's what a plain `public` field buys you instead.",
                "`[SerializeField]` is the tidier option precisely",
                "because it does NOT open the field to other scripts —",
                "only the Inspector can see and set it.",
              ].join("\n"),
            },
            {
              text: "Forces the field to reset to its default value "
                + "every time Play starts",
              correct: false,
              feedback: [
                "The opposite is closer to true. Once a value is saved",
                "for a GameObject, `[SerializeField]` is exactly what",
                "makes that saved value stick around and load instead of",
                "the code's default resetting anything.",
              ].join("\n"),
            },
            {
              text: "Nothing observable — it's a comment Unity ignores",
              correct: false,
              feedback: [
                "It's a real instruction to Unity's editor, not a",
                "comment. Without it, a private field never shows up in",
                "the Inspector at all — with it, that field gets its own",
                "editable row.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`[SerializeField]` is a visibility switch aimed at the",
            "Inspector, not at other code. It's how an AI keeps a field",
            "encapsulated (private to scripts) while still letting a",
            "designer tune it by hand in the editor.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI changes a script's `[SerializeField] private float",
            "speed = 5f;` to `= 9f;`. You press Play on a GameObject",
            "that's had this script attached since last week. The speed",
            "doesn't change at all. What's the most likely explanation?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "This GameObject already has its own serialized "
                + "speed value saved, and that saved value overrides "
                + "the new code default",
              correct: true,
              feedback: [
                "Right — this lesson's whole point. Once a field is",
                "serialized for a specific GameObject, the saved value",
                "wins every time it loads. The new `9f` only affects",
                "GameObjects that have never had this field saved before.",
              ].join("\n"),
            },
            {
              text: "The AI's edit didn't actually save to the file",
              correct: false,
              feedback: [
                "Possible in general, but assume the edit is really",
                "there — you can read it yourself. The far more common",
                "explanation, and the one this lesson is about, is a",
                "saved Inspector value on this specific GameObject",
                "outranking the new default.",
              ].join("\n"),
            },
            {
              text: "`float` fields can't be changed after a script "
                + "first compiles",
              correct: false,
              feedback: [
                "Nothing about `float` fields is locked after first",
                "compile — they can be edited and recompiled freely.",
                "The value that's \"stuck\" is stuck because it was",
                "saved for this GameObject, not because of the type.",
              ].join("\n"),
            },
            {
              text: "Unity caches old script versions and needs a "
                + "restart",
              correct: false,
              feedback: [
                "This isn't a stale-cache problem — restarting the",
                "editor wouldn't change the outcome. The saved Inspector",
                "value for this GameObject is real, current, and",
                "correctly loading in place of the code's new default.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Old value survives a code change\" is the fingerprint of",
            "a field that's already been serialized for that specific",
            "GameObject. The fix lives in the Inspector — check the",
            "value there before suspecting the edit itself.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which of these fields would you expect to see as an",
            "editable row in the Inspector?",
          ].join("\n"),
          code: [
            "public int gatherRange = 2;",
            "private bool isGathering;",
            "[SerializeField] private float moveSpeed;",
            "private Dictionary<string, int> stock;",
          ].join("\n"),
          lang: "csharp",
          multi: true,
          choices: [
            {
              text: "`gatherRange`",
              correct: true,
              feedback: [
                "Correct — a plain `public` field serializes with no",
                "attribute needed, so it gets its own Inspector row.",
              ].join("\n"),
            },
            {
              text: "`isGathering`",
              correct: false,
              feedback: [
                "This is `private` with no `[SerializeField]` — the",
                "Inspector never sees it. It stays a code-only field,",
                "settable only from within a script.",
              ].join("\n"),
            },
            {
              text: "`moveSpeed`",
              correct: true,
              feedback: [
                "Correct — `[SerializeField]` is exactly the attribute",
                "that gives a private field an Inspector row, even",
                "though other scripts still can't touch it directly.",
              ].join("\n"),
            },
            {
              text: "`stock`",
              correct: false,
              feedback: [
                "Unity's built-in serializer doesn't handle",
                "`Dictionary<K, V>` — it never shows up in the Inspector",
                "regardless of `public` or `[SerializeField]`. Lists and",
                "arrays of simple types are the safer bet if you want a",
                "collection visible in the editor.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Two fields show up, two don't. `gatherRange` (public) and",
            "`moveSpeed` (`[SerializeField]` private) both serialize.",
            "`isGathering` is plain private with no attribute, so it's",
            "invisible to the editor. `stock` is a `Dictionary`, a type",
            "Unity's serializer skips outright, regardless of access",
            "level.",
          ].join("\n"),
        },
        {
          prompt: [
            "You open a GameObject's Inspector and see this row for a",
            "component's script:",
          ].join("\n"),
          code: "  Camp: None ⚠",
          lang: "text",
          multi: false,
          choices: [
            {
              text: "A reference field on that script has never been "
                + "assigned — it's `null` in code, and any line "
                + "reaching through it will throw",
              correct: true,
              feedback: [
                "Exactly right. `None ⚠` is the editor half's word for",
                "`null` — nothing was ever dragged into that slot. Any",
                "code that reaches through `camp` (like `camp.AddResource",
                "(...)`) throws the exact NullReferenceException from",
                "lesson 1-6, the moment that line actually runs.",
              ].join("\n"),
            },
            {
              text: "The field is a number that defaulted to zero",
              correct: false,
              feedback: [
                "`None` only appears for reference fields — a slot meant",
                "to hold a real object, like another component. A number",
                "field showing zero would display `0` instead, not `None`.",
              ].join("\n"),
            },
            {
              text: "Unity couldn't find the CampInventory script file "
                + "in the project",
              correct: false,
              feedback: [
                "If the script itself were missing from the project,",
                "Unity would flag the whole component as broken, not",
                "show a clean `None` on one field. This is an ordinary",
                "empty slot — the type exists, nothing's been dragged in.",
              ].join("\n"),
            },
            {
              text: "The value is fine and will be filled in "
                + "automatically once Play starts",
              correct: false,
              feedback: [
                "Nothing fills an unassigned reference automatically.",
                "Unity never improvises (0-2's honesty rule) — a `None`",
                "slot stays `None` through Play unless something in code",
                "or the editor explicitly assigns it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`None ⚠` is a reference field with nothing dragged into",
            "it — `null`, in code terms. It's a preview of a",
            "NullReferenceException, visible before you ever press Play,",
            "for the cost of glancing at the Inspector.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes `public float speed = 5f;` and explains:",
            "\"I made it public so you can tune it in the Inspector.\"",
            "What's the more careful version of the same idea, and why?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`[SerializeField] private float speed = 5f;` — "
                + "same Inspector access, but other scripts can't "
                + "reach in and change it directly",
              correct: true,
              feedback: [
                "Right. Both versions give you the exact same Inspector",
                "row. The `[SerializeField]` private version is tidier:",
                "a designer can still tune `speed` by hand, but no other",
                "script can quietly overwrite it from code.",
              ].join("\n"),
            },
            {
              text: "There's no meaningful difference — `public` is "
                + "always the simpler choice",
              correct: false,
              feedback: [
                "They look similar but aren't equivalent: `public`",
                "leaves the field open to every other script in the",
                "project, while `[SerializeField] private` keeps that",
                "door shut and only opens the Inspector's window.",
              ].join("\n"),
            },
            {
              text: "`[SerializeField]` would hide the field from the "
                + "Inspector entirely, so `public` is required here",
              correct: false,
              feedback: [
                "It's the reverse — `[SerializeField]` is precisely what",
                "*shows* a private field in the Inspector. `public` isn't",
                "required for Inspector visibility at all; it's required",
                "only if other scripts also need direct access.",
              ].join("\n"),
            },
            {
              text: "Switching to `[SerializeField] private` would stop "
                + "the field from being editable in Play mode",
              correct: false,
              feedback: [
                "Editability in the Inspector doesn't depend on",
                "public versus `[SerializeField]` private — both show up",
                "as the same kind of editable row, in the editor and in",
                "Play mode alike.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Both spellings serialize identically for the Inspector's",
            "purposes. The difference is entirely about code access:",
            "`public` opens the field to any script that can reach this",
            "GameObject; `[SerializeField] private` keeps that access",
            "locked to this class alone. When a field's only job is",
            "being tuned by a person, the private version is the",
            "tidier habit to expect from a careful AI.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When an AI edits a field's default value and Play mode",
        "shows zero change, don't ask for a rewrite yet. Open that",
        "specific GameObject's Inspector and check whether the field",
        "already has a saved value sitting there, outranking the new",
        "default.",
        "- Tell your AI plainly when a value lives in the editor now:",
        "\"this field is overridden in the Inspector on `Fox_Player` —",
        "the code default won't reach it, so don't expect editing it",
        "to change anything until I drag the Inspector value too.\"",
        "- Scan Inspector listings for `None ⚠` on reference fields",
        "the way you'd scan code for a missing null check — it's the",
        "same bug, caught earlier and for free.",
        "- Ask for `[SerializeField] private` over plain `public` when",
        "a field's only job is being tuned by a person. Same Inspector",
        "row, fewer scripts able to reach in and change it by accident.",
      ].join("\n"),
    },
  ],
};
