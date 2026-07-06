// Lesson 4-4 — Reading Unity Diffs: Code, Scenes, and the
// Sacred .meta
// Module 4: How AI Writes Unity Code
// Assumes 0-1..0-3, all of module 1, all of module 2, all of
// module 3 (3-1..3-5), and 4-1 per their curriculum briefs:
// .meta files carry identity and must never be deleted (1-1);
// [SerializeField] + the saved-value-overrides-code-default trap
// (2-3); prefab -> instance -> override (3-2); the ResourceNode /
// PlayerGatherer / CampInventory gather slice, including the
// Amount Per Fox override-lives-on-the-prefab quiz (3-5); what
// the AI can and can't see in the editor half, and "compiling
// only proves the C# is valid" (4-1). 4-2 (the failure catalog)
// and 4-3 (the play-mode gap) are NOT referenced by id or by any
// content specific to them, since both teach concurrently with
// this lesson in curriculum order and neither has a brief detail
// this lesson depends on — this lesson stands on 4-1 alone plus
// the web library's lesson 6-3 (the 5-question ritual, pointed
// to, never assumed read).
//
// NOT yet taught: NGO/netcode (module 5+), RPCs, NetworkVariable.
// This lesson is single-player/editor-half only.
//
// Canon check (docs/GAMEDEV-ADDENDUM.md): ResourceNode.cs and its
// OnTriggerEnter body reproduce 3-5's script VERBATIM as the
// "before" state. The diff's "after" state is a NEW, forward-
// compatible feature (a `charges` field letting the node survive
// two gathers) that does not contradict any earlier lesson's
// established fields — `resourceKind` and `amountPerFox` are
// untouched in spelling and meaning. NightCreature (established
// in 4-1 as carrying no Rigidbody) is reused here only as "a
// GameObject with a Collider and no PlayerGatherer" — consistent
// with 4-1, and no new facts about it are asserted. The .prefab
// diff targets ResourceNode_Oak, whose `Amount Per Fox: 5` value
// was shown living on the prefab in 3-5 — this lesson changes
// that same value to 8, which is exactly the kind of edit 3-5's
// own quiz predicted would need to happen on the prefab, not in
// the script.
//
// API-fidelity note: every C# symbol is one already vetted in
// 3-5/4-1 (MonoBehaviour, OnTriggerEnter(Collider),
// GetComponent<T>(), Destroy(gameObject), [SerializeField]) plus
// no new ones. The diff/YAML excerpts are illustrative — real
// Unity YAML is far longer and GUID-dense; the prose says so
// plainly rather than presenting a fabricated block as a literal
// transcript. Diff line counts/hunk headers were computed by
// hand against the exact before/after code strings below (both
// diffs' @@ header line/hunk counts were verified against the
// literal old-file and new-file line counts before this file was
// written) so a learner who diffs the two versions themselves
// gets a matching result.

export default {
  id: "4-4",
  title: "Reading Unity Diffs",
  minutes: 26,
  objectives: [
    "Apply the diff-reading ritual to a .cs change exactly as "
      + "it works on any other code",
    "Skim a scene or prefab YAML diff for intent instead of "
      + "trying to parse every line",
    "Predict the runtime consequence of a silently removed "
      + "guard line",
    "State the .meta rule that protects every reference in "
      + "the project, and why it exists",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI just finished a change: \"Made oaks survive two",
        "gathers instead of one, like you asked!\" It hands you a",
        "diff. Except this time it isn't one wall of green and red —",
        "it's two. One is a `.cs` file, which you already know how",
        "to read. The other is a `.prefab` file, and it looks like a",
        "field of GUIDs had a seizure.",
        "",
        "Good news: you don't need a second skill for the second",
        "wall. You need the same one, aimed differently. This lesson",
        "is that aim.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The marks don't change. What counts as \"serving the "
          + "ask\" does",
        "",
        "A `.cs` diff and a `.prefab` diff use the identical",
        "alphabet: a `-` line was removed, a `+` line was added, a",
        "line with a leading space is unchanged context, and lines",
        "starting `diff`/`---`/`+++`/`@@` are headers naming the",
        "file and pointing at where in it you're looking. None of",
        "that changes just because the file's extension did.",
        "",
        "What changes is what you're allowed to assume while you",
        "read. A `.cs` file is logic — you can trace *why* each line",
        "runs by reading the method around it. A `.prefab` or",
        "`.unity` file is closer to a snapshot of the Inspector —",
        "component names, serialized fields, and asset references,",
        "with no logic connecting them at all. You don't read scene",
        "YAML to understand *why*. You read it to answer one",
        "question: **what changed, in plain English?**",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The 5-question ritual, restated for Unity",
      body: [
        "The web library's lesson 6-3 teaches a 5-question ritual",
        "for reviewing any diff before you accept it — the full",
        "drill lives there if you want it. Restated in one line",
        "each, for a Unity change:",
        "",
        "1. **Which files changed** — script, scene, prefab, all "
          + "three? Each is its own risk.",
        "2. **What was removed?** Read every `-` line on its own — "
          + "in Unity a removed guard is invisible until Play mode.",
        "3. **Does each change serve the ask** — or did something "
          + "extra ride along?",
        "4. **Does anything touch data, security, or shared state?** "
          + "In Unity that includes prefabs every scene depends on.",
        "5. **What would I test first?** Usually: press Play and "
          + "do the thing you asked for.",
        "",
        "Same five questions on a `.prefab` diff as on a `.cs` one —",
        "only question 2 gets a Unity-flavored answer, coming up.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading the .cs half: the ritual you already have",
        "",
        "Here's the change, as a real diff. The ask was simple:",
        "\"let an oak survive two gathers before it disappears,",
        "instead of vanishing on the first one.\" Read it exactly",
        "like a web-course diff — find the headers, find the marks",
        "— then we'll run the ritual on what you find.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "diff",
      title: "ResourceNode.cs — \"let oaks survive two gathers\"",
      code: [
        "diff --git a/Scripts/ResourceNode.cs "
          + "b/Scripts/ResourceNode.cs",
        "index 7c1a9e2..44b0f31 100644",
        "--- a/Scripts/ResourceNode.cs",
        "+++ b/Scripts/ResourceNode.cs",
        "@@ -4,16 +4,17 @@ public class ResourceNode : "
          + "MonoBehaviour",
        " {",
        "     [SerializeField] private string resourceKind = "
          + "\"wood\";",
        "     [SerializeField] private int amountPerFox = 5;",
        "+    [SerializeField] private int charges = 2;",
        " ",
        "     private void OnTriggerEnter(Collider other)",
        "     {",
        "         PlayerGatherer fox =",
        "             other.GetComponent<PlayerGatherer>();",
        "-        if (fox == null)",
        "-        {",
        "-            return;",
        "-        }",
        "         fox.Collect(resourceKind, amountPerFox);",
        "+        charges = charges - 1;",
        "+        if (charges <= 0)",
        "+        {",
        "         Destroy(gameObject);",
        "+        }",
        "     }",
        " }",
      ].join("\n"),
      annotations: [
        {
          line: 5,
          text: "The hunk header: this chunk started at line 4, "
            + "was 16 lines, and is now 17 — one net line added.",
        },
        {
          line: 9,
          text: "Added: a new `[SerializeField]` field. This is the "
            + "part of the ask you can see delivered — a counter.",
        },
        {
          line: 15,
          text: "Removed, along with the next three lines: the "
            + "entire null-check that used to guard `fox`. Nothing "
            + "in the ask mentioned touching this.",
        },
        {
          line: 19,
          text: "This `fox.Collect(...)` line is unchanged context — "
            + "but it now runs with no guard in front of it at all.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Run question 2 of the ritual on that: *what was removed?*",
        "Four lines — the whole `if (fox == null) { return; }`",
        "block. The ask was \"let it survive two hits.\" Nowhere did",
        "anyone ask for the safety check to go. That's exactly the",
        "shape lesson 6-3 calls **silent breakage**: the AI delivered",
        "the feature you wanted and quietly removed something you",
        "never mentioned, because the two pieces of code happened to",
        "sit next to each other.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// ResourceNode.cs, AFTER the diff above.",
        "// A NightCreature (no PlayerGatherer) wanders",
        "// into the oak's trigger.",
        "private void OnTriggerEnter(Collider other)",
        "{",
        "    PlayerGatherer fox =",
        "        other.GetComponent<PlayerGatherer>();",
        "    fox.Collect(resourceKind, amountPerFox);",
        "    charges = charges - 1;",
        "    if (charges <= 0)",
        "    {",
        "        Destroy(gameObject);",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "A `NightCreature` — a GameObject with a Collider but no",
        "`PlayerGatherer` (established in lesson 4-1) — wanders into",
        "this oak's trigger. What happens?",
      ].join("\n"),
      choices: [
        {
          text: "A NullReferenceException is thrown on the "
            + "`fox.Collect(...)` line",
          correct: true,
          feedback: [
            "Right. `other.GetComponent<PlayerGatherer>()` searches",
            "only the `NightCreature`'s own components (lesson 2-1)",
            "and finds none, so `fox` is `null`. With the guard gone,",
            "the very next line calls `.Collect(...)` on that `null`",
            "reference — the exact NullReferenceException pattern",
            "from lesson 1-6, now unguarded.",
          ].join("\n"),
        },
        {
          text: "Nothing — `OnTriggerEnter` only fires for foxes",
          correct: false,
          feedback: [
            "`OnTriggerEnter` fires for *any* collider that enters",
            "the trigger — a fox, a creature, a rock (lesson 2-5). It",
            "was the removed `if (fox == null) return;` that used to",
            "filter out non-foxes. With that gone, this method runs",
            "all the way through for anyone who walks in.",
          ].join("\n"),
        },
        {
          text: "The oak silently loses a charge and nothing else "
            + "happens",
          correct: false,
          feedback: [
            "That would be true if execution reached the `charges`",
            "line — but it never does. `fox.Collect(...)` runs first",
            "and throws on a `null` reference, which stops this",
            "method right there. The charges countdown code never",
            "executes at all.",
          ].join("\n"),
        },
        {
          text: "A compile error, since `fox` might be null",
          correct: false,
          feedback: [
            "C# lets a variable hold `null` without complaint at",
            "compile time (lesson 1-6) — this compiles cleanly either",
            "way. The problem only appears once the game actually",
            "runs and something without a `PlayerGatherer` triggers",
            "the node.",
          ].join("\n"),
        },
      ],
      explanation: [
        "This is why question 2 of the ritual matters more in Unity",
        "than almost anywhere else. The removed guard didn't break",
        "anything the compiler checks — the code is completely",
        "legal C#. It only breaks the moment a real GameObject",
        "without a `PlayerGatherer` touches this trigger in Play",
        "mode, and by then the diff is long since accepted. Reading",
        "the `-` lines *before* accepting is the only place this was",
        "ever going to get caught.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading the .prefab half: skim for intent, not mastery",
        "",
        "A `.prefab` or `.unity` file is YAML — thousands of lines",
        "in a real project, most of them auto-generated identifiers",
        "you were never meant to read closely. Trying to parse every",
        "line the way you'd parse a method is the wrong instinct",
        "entirely, and it's not what this lesson is asking of you.",
        "Instead, skim a scene or prefab diff for three intents:",
        "",
        "- **Was a component added or removed?** A new block "
          + "appearing means a component got attached or detached.",
        "- **Did a value change?** A tuning number, a checkbox, a "
          + "name — the kind of thing you'd see change in the "
          + "Inspector.",
        "- **Did a GUID reference get swapped?** A line pointing at "
          + "another asset (a material, a script, a prefab) now "
          + "points at a *different* one.",
        "",
        "Here's the fallout of the same `.cs` change you just read —",
        "once that new `charges` field compiles, Unity saves it onto",
        "every prefab that already had a `ResourceNode` on it,",
        "`ResourceNode_Oak` included (this is 2-3's override rule",
        "running in reverse: a brand-new field shows up as a new",
        "row the moment the prefab is next saved).",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "diff",
      title: "ResourceNode_Oak.prefab — same change, editor half",
      code: [
        "diff --git a/ResourceNode_Oak.prefab "
          + "b/ResourceNode_Oak.prefab",
        "index 9f21ab3..1d6c8e0 100644",
        "--- a/ResourceNode_Oak.prefab",
        "+++ b/ResourceNode_Oak.prefab",
        "@@ -9,4 +9,5 @@ MonoBehaviour:",
        "   m_Name: ResourceNode_Oak",
        "   m_Script: {fileID: 11500000, guid: a1b2c3d4e5f6, "
          + "type: 3}",
        "   resourceKind: wood",
        "-  amountPerFox: 5",
        "+  amountPerFox: 8",
        "+  charges: 2",
      ].join("\n"),
      annotations: [
        {
          line: 7,
          text: "`m_Script` is a GUID reference — it's what points "
            + "this component AT the ResourceNode.cs script itself. "
            + "Unchanged here, which is exactly what you want to see.",
        },
        {
          line: 9,
          text: "A value changed: 5 wood per gather becomes 8. Not "
            + "part of the \"survive two hits\" ask at all — worth "
            + "asking your AI why, per question 3 of the ritual.",
        },
        {
          line: 11,
          text: "The new `charges` field lands here, matching the "
            + "field the .cs diff added — this is the expected, "
            + "intended fallout of that change.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Read that the way the section above told you to, not line",
        "by line: nothing was added or removed as a component — this",
        "is still one `ResourceNode` on one oak. One value changed",
        "(`amountPerFox`, 5 to 8) and one new field appeared",
        "(`charges`, matching the script). No GUID moved to point",
        "somewhere new — the `m_Script` line is identical before and",
        "after. Three questions, three quick answers, and you",
        "understood the whole file without reading a single line as",
        "code.",
        "",
        "That `amountPerFox` jump from 5 to 8 is exactly the kind of",
        "thing question 3 exists to catch: it *works*, it's even a",
        "reasonable-sounding buff, but nobody asked for it. An AI",
        "that's mid-edit on a file will sometimes \"improve\" a",
        "number it happens to be looking at. Catching it here costs",
        "you five seconds; catching it after you've shipped ten",
        "balance changes costs you an afternoon of \"wait, when did",
        "gathering get easier?\"",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Getting both diffs in front of you at all is normally the",
        "annoying part — pasting a `.prefab` file means finding it,",
        "opening it in a text editor, and hoping you grabbed the",
        "right hunk. Claude Code, working directly in your project's",
        "folder, can run the actual diff for you and show you exactly",
        "what changed in both the script and the prefab side by",
        "side, without you hunting for either file. It still can't",
        "decide *for* you whether the extra `amountPerFox` bump",
        "belongs — that judgment call is the ritual, and it's yours.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The one file an AI must never touch: .meta",
      body: [
        "Every asset in your project — every script, prefab, "
          + "texture, scene — has an invisible twin: a `.meta` file "
          + "carrying its GUID, the identifier every reference in "
          + "the project uses to point at that asset (lesson 1-1). "
          + "Delete or regenerate a `.meta` file and Unity assigns "
          + "a brand-new GUID the next time it sees that asset — "
          + "every existing reference to it, in every scene and "
          + "prefab, silently starts pointing at nothing.",
        "",
        "So the rule is absolute, not a judgment call: **never let "
          + "an AI delete, move without its `.meta`, or regenerate "
          + "a `.meta` file.** If a diff shows a `.meta` file being "
          + "removed, added from scratch for an asset that already "
          + "existed, or renamed on its own, stop and ask what "
          + "actually happened to the asset it belongs to before "
          + "you accept anything else in that change.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Two habits that make any of this reviewable",
        "",
        "First: commit before you hand your AI a task, every time.",
        "A small, clean commit right before an AI session means",
        "every diff it produces is measured against a known-good",
        "starting point — and if the change goes sideways, reverting",
        "is one command, not an archaeology dig (the web library's",
        "lesson 8-1 covers reverting in full if you want the deeper",
        "drill).",
        "",
        "Second: treat a *giant* diff from a small ask as a smell,",
        "not a compliment. You asked for \"let oaks survive two",
        "hits\" and got two files, eleven changed lines total —",
        "reasonable. If that same ask came back touching fifteen",
        "files and half your prefabs, the size mismatch itself is",
        "the warning — that's scope creep made visible, and it's",
        "worth asking your AI to explain every file before you even",
        "start question 1.",
        "",
        "One more thing makes all of this possible in the first",
        "place: **Force Text** serialization, a Unity project",
        "setting that saves scenes and prefabs as the readable YAML",
        "you've been looking at, instead of a binary format no diff",
        "tool can show you at all. If your AI or your diff tool ever",
        "shows scene files as unreadable binary noise, that setting",
        "is the first thing to check.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A diff touches `PlayerGatherer.cs` and",
            "`Fox_Player.prefab` in the same change. Which of these",
            "is true about reading the two files?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Both use the same `-`/`+`/context/header marks; "
                + "what differs is what you're reading FOR in each",
              correct: true,
              feedback: [
                "Correct. The diff alphabet doesn't change by file",
                "type. In the `.cs` file you're tracing logic; in the",
                "`.prefab` file you're skimming for added/removed",
                "components, changed values, and swapped references",
                "— three questions, not a line-by-line read.",
              ].join("\n"),
            },
            {
              text: "The `.prefab` file uses entirely different diff "
                + "symbols since it isn't code",
              correct: false,
              feedback: [
                "A diff is a diff regardless of what's inside the",
                "file — `-`, `+`, leading-space context, and the",
                "`---`/`+++`/`@@` headers are the same marks on YAML",
                "as on C#. The file format changes what the lines",
                "mean, not what symbol prefixes them.",
              ].join("\n"),
            },
            {
              text: "Only the `.cs` file needs to be reviewed — "
                + "`.prefab` changes are just Unity bookkeeping",
              correct: false,
              feedback: [
                "A `.prefab` diff can carry a real, silent change —",
                "this lesson's own example bumped `amountPerFox`",
                "from 5 to 8 with nobody asking for it. Skipping the",
                "prefab half of a review misses exactly that kind of",
                "uninvited edit.",
              ].join("\n"),
            },
            {
              text: "You should read the `.prefab` file top to "
                + "bottom the same way you'd read a class",
              correct: false,
              feedback: [
                "That's the instinct this lesson tells you to drop.",
                "A prefab's YAML has no logic connecting its lines —",
                "reading it top to bottom like a method wastes effort",
                "on GUIDs and identifiers you were never meant to",
                "parse. Skim for the three intents instead.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The diff format is universal; the reading goal is not.",
            "Code diffs reward tracing logic. Scene/prefab diffs",
            "reward skimming for intent — added/removed component,",
            "changed value, swapped reference — and stopping there.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the `ResourceNode.cs` diff, which single question "
              + "from the 5-question ritual is the one that would "
              + "have caught the removed null-check before it shipped?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Question 2 — \"What was removed? Read every `-` "
                + "line on its own.\"",
              correct: true,
              feedback: [
                "Exactly. The four `-` lines were the entire",
                "`if (fox == null) { return; }` guard. Nothing else on",
                "the ritual would have surfaced it as reliably —",
                "additions announce themselves because you asked for",
                "them, but removals hide unless you deliberately read",
                "every `-` line.",
              ].join("\n"),
            },
            {
              text: "Question 1 — \"Which files changed?\"",
              correct: false,
              feedback: [
                "Question 1 tells you *one* file changed",
                "(`ResourceNode.cs`) — useful, but it says nothing",
                "about what happened inside that file. The removed",
                "guard is a `-` line question 2 is built to surface.",
              ].join("\n"),
            },
            {
              text: "Question 5 — \"What would I test first?\"",
              correct: false,
              feedback: [
                "Testing \"gather from an oak twice\" with a fox would",
                "pass every time — the bug only appears when something",
                "*without* a `PlayerGatherer` touches the node, an edge",
                "case that question 5's obvious first test wouldn't",
                "even think to try.",
              ].join("\n"),
            },
            {
              text: "Question 4 — \"Does anything touch data, security, "
                + "or shared state?\"",
              correct: false,
              feedback: [
                "This change doesn't touch saved data, security, or",
                "shared state in the sense question 4 means — it's a",
                "single node's local behavior. The catch here is",
                "purely about noticing a removed safety line, which is",
                "question 2's job.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Every ritual question earns its keep on a different",
            "kind of change. Here, the danger was entirely in a",
            "`-` line nobody would notice unless they went looking —",
            "which is precisely what question 2 exists to force.",
          ].join("\n"),
        },
        {
          prompt: [
            "You review a diff for a small UI tweak your AI made. "
              + "It's supposed to touch one label script — instead it "
              + "shows changes across nine files, including three "
              + "prefabs you didn't expect. What should you suspect?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Scope creep — the size of the diff doesn't "
                + "match the size of the ask",
              correct: true,
              feedback: [
                "Right. A tiny ask producing a sprawling diff is a",
                "smell on its own, independent of whether any single",
                "line looks wrong. The mismatch between what you asked",
                "for and how much changed is exactly the signal to",
                "stop and ask your AI to justify every file before you",
                "go further.",
              ].join("\n"),
            },
            {
              text: "Nothing unusual — AI tools often touch more files "
                + "than expected for simple changes",
              correct: false,
              feedback: [
                "That's true often enough to be dangerous — it's",
                "exactly the assumption that lets scope creep slide",
                "through unreviewed. A UI label tweak touching three",
                "prefabs is a mismatch worth questioning, not a normal",
                "cost of doing business.",
              ].join("\n"),
            },
            {
              text: "The AI must have made a syntax error, since "
                + "unrelated files changed",
              correct: false,
              feedback: [
                "Extra files changing isn't a syntax problem — the",
                "code in each file could be perfectly valid C# or",
                "YAML. The concern is about *scope*: did the AI do",
                "more than you asked, not whether what it wrote is",
                "grammatically correct.",
              ].join("\n"),
            },
            {
              text: "This is fine as long as the game still compiles",
              correct: false,
              feedback: [
                "Compiling only proves the C# is valid (lesson 4-1) —",
                "it says nothing about whether nine files' worth of",
                "changes were actually warranted by a one-file ask.",
                "\"It compiles\" and \"it's the right size\" are",
                "unrelated questions.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A diff's size is information on its own, before you've",
            "read a single changed line. When it wildly outgrows the",
            "ask, that's scope creep made visible — the same idea",
            "this lesson's `amountPerFox` bump showed on a smaller",
            "scale, just easier to spot when it's nine files instead",
            "of one quiet value.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI says: \"I cleaned up some unused `.meta` files "
              + "while I was in there.\" Based on this lesson, what's "
              + "the correct reaction?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Stop and find out exactly which assets those "
                + ".meta files belonged to before accepting anything "
                + "else",
              correct: true,
              feedback: [
                "Correct. A `.meta` file carries the GUID every",
                "reference to that asset depends on. Deleting one —",
                "even one that looks \"unused\" — means the next time",
                "Unity sees that asset, it gets a brand-new GUID, and",
                "any reference anywhere in your project that pointed",
                "at the old one silently breaks.",
              ].join("\n"),
            },
            {
              text: "That's fine — unused files should be cleaned up "
                + "to keep the project tidy",
              correct: false,
              feedback: [
                "\"Unused\" is exactly the claim to distrust here. An",
                "AI reasoning from the files it can see has no",
                "reliable way to know every place a GUID is referenced",
                "across every scene and prefab. Treating `.meta` "
                + "deletion as routine tidying is how references "
                + "quietly break.",
              ].join("\n"),
            },
            {
              text: "It only matters if the `.meta` file belonged to "
                + "a script, not a prefab or texture",
              correct: false,
              feedback: [
                "Every asset type gets a `.meta` file, and every one",
                "of them carries an identity-bearing GUID — a texture",
                "or prefab's `.meta` is exactly as load-bearing as a",
                "script's. The rule protects all of them equally.",
              ].join("\n"),
            },
            {
              text: "Regenerating `.meta` files is safe as long as "
                + "the project still compiles afterward",
              correct: false,
              feedback: [
                "Compiling only checks C# validity (lesson 4-1) — it",
                "has nothing to do with whether scene and prefab",
                "references still resolve. A regenerated `.meta` with",
                "a new GUID compiles perfectly fine while every old",
                "reference to it quietly points at nothing.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The `.meta` rule is absolute for a reason: its GUID is",
            "the one thing every cross-file reference in the project",
            "depends on, and no amount of the code compiling cleanly",
            "tells you whether those references survived.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the `.prefab` diff for `ResourceNode_Oak`, which line "
              + "is the one you'd flag as NOT part of the \"survive two "
              + "gathers\" ask?",
          ].join("\n"),
          code: [
            "   resourceKind: wood",
            "-  amountPerFox: 5",
            "+  amountPerFox: 8",
            "+  charges: 2",
          ].join("\n"),
          lang: "diff",
          multi: false,
          choices: [
            {
              text: "The `amountPerFox` change from 5 to 8",
              correct: true,
              feedback: [
                "Right. `charges: 2` is the direct, expected fallout",
                "of the new field the `.cs` diff added — it belongs.",
                "`amountPerFox` jumping from 5 to 8 is a separate,",
                "uninvited value change riding along on the same",
                "commit, and it's exactly what question 3 of the",
                "ritual — \"does each change serve the ask?\" — is for.",
              ].join("\n"),
            },
            {
              text: "The `charges: 2` line",
              correct: false,
              feedback: [
                "This is the expected fallout of the `charges` field",
                "the `.cs` diff added — once that field exists, Unity",
                "saves it onto the prefab the next time it's touched.",
                "It matches the ask. The value that doesn't match",
                "anything you asked for is `amountPerFox`.",
              ].join("\n"),
            },
            {
              text: "`resourceKind: wood`, since it's unchanged",
              correct: false,
              feedback: [
                "An unchanged context line can't be the uninvited",
                "change — nothing happened to it at all. The line to",
                "flag has to be one of the two marked `-`/`+`, and only",
                "one of those two is unrelated to the ask.",
              ].join("\n"),
            },
            {
              text: "Neither line — both are reasonable side effects "
                + "of adding charges",
              correct: false,
              feedback: [
                "`charges` appearing is a side effect of the new",
                "field, yes. But there's no mechanism by which adding a",
                "charges counter would also need to change how much",
                "wood one gather gives — that's an independent value",
                "edit with no connection to the ask.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Two changed lines, two different stories. `charges: 2`",
            "traces cleanly back to the `.cs` diff's new field —",
            "expected, and worth confirming, but not suspicious. "
              + "`amountPerFox: 5` to `8` traces back to nothing you",
            "asked for, which is exactly the shape of an AI tucking",
            "an extra tweak into a change you'd otherwise wave",
            "through.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Read a `.prefab` or `.unity` diff by skimming for three",
        "things only: a component added or removed, a value changed,",
        "or a GUID reference swapped. Don't try to parse it like",
        "code — it isn't.",
        "- Run the same 5-question ritual on every diff regardless",
        "of file type, and never skip question 2 — the removed lines",
        "are where a Unity change hides its silent breakage.",
        "- Treat a diff that's far bigger than the ask as a warning",
        "on its own, before you've read a single line inside it.",
        "- Make **never delete, move without its `.meta`, or "
          + "regenerate a `.meta` file** a hard rule for your AI, no "
          + "exceptions — every reference in your project depends on "
          + "the GUID it carries.",
      ].join("\n"),
    },
  ],
};
