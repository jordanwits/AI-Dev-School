// Lesson 2-4 — Finding Things: References Done Right
// Module 2: How Unity Actually Runs Your Code
// Assumes 0-1..0-3 (two-halves diagnostic, editor-half listing
// conventions), all of module 1 (full C# reading, NRE/null from
// 1-6), and 2-1..2-3 in curriculum order: 2-1's GameObject/
// component split and GetComponent<T>() scoped to "this same
// GameObject" (its predict-output ends with a WaveSpawner script
// on NightSpawner failing to find a CampHealth that lives on a
// separate Camp GameObject — this lesson answers that cliffhanger
// directly); 2-2's lifecycle (Awake/Start/Update, "Unity calls you");
// 2-3's [SerializeField] and the fact that an Inspector-set value
// overrides a script's default. Nothing from 2-5 onward (physics,
// coroutines, Netcode, singleton MANAGERS as a full pattern) is
// assumed — "singleton" here is introduced at first use, at
// recognition level only, per the curriculum brief.
//
// API-fidelity: FindFirstObjectByType<T>() is the current Unity 6
// API (per docs/GAMEDEV-ADDENDUM.md) and is taught as the normal,
// current call. FindObjectOfType<T>() appears exactly once, clearly
// flagged as the deprecated spelling stale AI training data still
// emits — never presented as current practice. GameObject.Find and
// GetComponent<T>() are real, stable APIs used at their ordinary
// meaning throughout.

export default {
  id: "2-4",
  title: "Finding Things: References Done Right",
  minutes: 22,
  objectives: [
    "List the four ways a Unity script gets a reference to "
      + "something else: Inspector wiring, GetComponent, "
      + "FindFirstObjectByType, and Find-by-name",
    "Explain FindFirstObjectByType as a whole-scene search, in "
      + "contrast to GetComponent's same-GameObject scope",
    "Recognize FindObjectOfType as the deprecated spelling AI "
      + "still emits from older training data",
    "Rank a reference technique's \"smell\" and ask who assigns "
      + "this field before trusting AI-written lookup code",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Back in lesson 2-1, `WaveSpawner` called",
        "`GetComponent<CampHealth>()` looking for a component that",
        "lived on a completely different GameObject, and got `null`",
        "for its trouble. Say you hand that failure to your AI. It",
        "reads the error, nods, and rewrites the line to",
        "`FindObjectOfType<CampHealth>()` instead. The red text",
        "disappears. Success — or is it?",
        "",
        "That single swap is where this lesson lives. Your script",
        "needs a reference to *something else* in the game constantly",
        "— the camp's health, the player's inventory, the one active",
        "spawner. There are exactly four common ways to get one, they",
        "are not equally trustworthy, and the one your AI reaches for",
        "first is usually the riskiest, not the safest. Knowing the",
        "four, in order, is what turns \"it compiles now\" into \"and",
        "it'll still work after the next rename.\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Getting two coworkers talking",
        "",
        "Picture an office where two people who've never met suddenly",
        "need to work together on something. There's more than one way",
        "to make that introduction happen, and they're not equally",
        "reliable. A manager could sit them both down before the",
        "project starts and introduce them properly — that connection",
        "sticks. You could just turn to the person at the next desk,",
        "since you already know exactly who's there. You could walk",
        "every floor of the building checking name badges until you",
        "find anyone with the right job title. Or you could page a",
        "specific person by name over the intercom, trusting that the",
        "name you're paging still matches somebody.",
        "",
        "Unity scripts have the exact same four options for getting a",
        "reference to another object, in the exact same order of",
        "reliability. This lesson walks them one at a time, worst",
        "surprises last.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Reference",
      body: [
        "A **reference** is a value that points at a specific object",
        "or component instead of holding data itself — the field",
        "`private CampHealth campHealth;` doesn't contain a health",
        "bar, it contains directions to one. Every technique in this",
        "lesson is a different way of filling that field in. Get the",
        "reference wrong — pointing at nothing, or at the wrong",
        "object — and the field is a dead end no matter how correct",
        "the rest of the script is.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Inspector wiring: the manager makes the introduction",
        "",
        "The most reliable option is the one you already met in 2-3:",
        "drag the real object into a `[SerializeField]` slot in the",
        "Inspector, once, by hand. This is the manager sitting two",
        "coworkers down before day one — a deliberate connection made",
        "in advance, and Unity saves it with the scene so it's still",
        "there tomorrow. Nothing has to search for anything at runtime,",
        "because the answer was decided ahead of time.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "WaveSpawner.cs — wired by hand",
      code: [
        "public class WaveSpawner : MonoBehaviour",
        "{",
        "    [SerializeField]",
        "    private CampHealth campHealth;",
        "",
        "    public void StartNight()",
        "    {",
        "        Debug.Log(\"Night wave starting.\");",
        "        campHealth.NotifyWaveStarted();",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 3,
          text: "The `[SerializeField]` slot from 2-3 — a field the "
            + "Inspector can fill by hand instead of code guessing.",
        },
        {
          line: 4,
          text: "Nothing here says *which* CampHealth. That answer "
            + "lives entirely in the editor half, in whoever dragged "
            + "the Camp object into this slot.",
        },
        {
          line: 9,
          text: "This line only works because someone did the "
            + "wiring. Read alone, the code can't promise `campHealth` "
            + "isn't null (1-6) — the Inspector is what makes it true.",
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The honest default",
      body: [
        "When a reference to another object is stable — it's set once",
        "and rarely changes — wire it in the Inspector. It's the",
        "cheapest technique at runtime (nothing to search for), the",
        "easiest to verify (open the Inspector and look), and the one",
        "least likely to break quietly. Ask your AI for this by name:",
        "\"add a `[SerializeField]` reference instead of searching for",
        "it at runtime.\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## GetComponent: the desk neighbor you already know",
        "",
        "You met `GetComponent<T>()` in 2-1: it reaches for a sibling",
        "component sitting on the *same* GameObject as the calling",
        "script. That's the coworker at the next desk — no search",
        "required, because you already know exactly where they sit.",
        "It's reliable for the same reason Inspector wiring is: the",
        "scope is narrow and predictable. The only way it fails is the",
        "honest way — the component genuinely isn't on that GameObject",
        "— and 2-1 already covered reading that `null` correctly.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## FindFirstObjectByType: checking every floor of the building",
        "",
        "Sometimes there's no sibling to reach for and no sensible slot",
        "to wire — you just need *the* `CampHealth` in the scene,",
        "wherever it lives. That's what `FindFirstObjectByType<T>()`",
        "is for: it searches every loaded GameObject, not just the one",
        "the script sits on, and hands back the first match it finds.",
        "It's the coworker walking every floor checking name badges for",
        "the right job title — it works, but it costs real time to",
        "search, and it only makes sense when there's genuinely one",
        "object of that type worth finding.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "public class WaveSpawner : MonoBehaviour",
        "{",
        "    public void StartNight()",
        "    {",
        "        CampHealth health =",
        "            FindFirstObjectByType<CampHealth>();",
        "",
        "        if (health == null)",
        "        {",
        "            Debug.Log(\"No CampHealth found.\");",
        "            return;",
        "        }",
        "        Debug.Log(\"Wave started.\");",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "Same setup as 2-1's predict-output: `WaveSpawner` is",
        "attached to `NightSpawner`, a GameObject with only a",
        "Transform and this script — no `CampHealth` on it anywhere.",
        "`CampHealth` lives on the separate `Camp` GameObject, and",
        "it's the only `CampHealth` in the whole scene. Something",
        "calls `StartNight()`. What prints?",
      ].join("\n"),
      choices: [
        {
          text: "`Wave started.`",
          correct: true,
          feedback: [
            "Right — and notice this is the opposite result from 2-1's",
            "identical setup. `FindFirstObjectByType<CampHealth>()`",
            "doesn't care which GameObject `WaveSpawner` sits on; it",
            "searches the whole loaded scene, finds the one `CampHealth`",
            "on `Camp`, and hands it back. `health` is never null, so",
            "the guard on line 8 never fires.",
          ].join("\n"),
        },
        {
          text: "`No CampHealth found.`",
          correct: false,
          feedback: [
            "This is what `GetComponent<CampHealth>()` would print in",
            "this exact setup, because `GetComponent` only checks",
            "`NightSpawner` itself. `FindFirstObjectByType` doesn't",
            "share that limit — it searches every GameObject in the",
            "scene, so it finds the `CampHealth` on `Camp` just fine.",
          ].join("\n"),
        },
        {
          text: "A compile error, because CampHealth isn't on "
            + "NightSpawner",
          correct: false,
          feedback: [
            "Which GameObject holds which component is scene wiring,",
            "decided in the editor at runtime — the compiler has no way",
            "to check it and never tries. This code builds cleanly no",
            "matter where `CampHealth` ends up living.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The scope is the whole lesson in miniature. `GetComponent`",
        "is scoped to one GameObject; `FindFirstObjectByType` is",
        "scoped to the entire loaded scene. Same missing sibling, two",
        "different techniques, two opposite outcomes — which is",
        "exactly why swapping one for the other can make an error",
        "vanish without anyone actually fixing the underlying design.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "What stale training data looks like: FindObjectOfType",
      body: [
        "If your AI writes `FindObjectOfType<CampHealth>()` instead —",
        "no \"First\" in the name — that's the older, deprecated",
        "spelling from years of Unity tutorials and forum answers your",
        "AI trained on. It still runs the same whole-scene search;",
        "Unity has just marked it obsolete in favor of",
        "`FindFirstObjectByType` (and its sibling",
        "`FindAnyObjectByType`, faster when you don't care *which*",
        "match you get). Treat `FindObjectOfType` in fresh AI output as",
        "a version tell — a sign the suggestion is echoing old",
        "patterns — and ask your AI to use the current name instead.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The smell of finding it everywhere",
        "",
        "One `FindFirstObjectByType` call, run once, isn't a problem —",
        "it's a reasonable one-time search for a single well-known",
        "object. The smell shows up at scale: if you open a project and",
        "half a dozen scripts each independently walk the whole scene",
        "hunting for the same `CampHealth`, that's six searches doing",
        "the job one wired reference could do for free. AI tends to",
        "reach for `FindFirstObjectByType` reflexively, in script after",
        "script, because it's a fix that always compiles — regardless",
        "of whether wiring the reference once would have been cheaper",
        "and more honest about the dependency.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## GameObject.Find: paging someone by name",
        "",
        "The worst of the four, and your AI reaches for it more often",
        "than you'd hope: `GameObject.Find(\"Camp\")` looks up a",
        "GameObject by its exact name in the Hierarchy, as plain text.",
        "It's the intercom page — you're trusting the name you're",
        "shouting still matches somebody in the building. Rename the",
        "`Camp` GameObject to `CampBase` for any reason — reorganizing",
        "the hierarchy, adding a second camp for a new level — and",
        "`GameObject.Find(\"Camp\")` doesn't error. It just quietly",
        "returns `null`, because as far as it's concerned nobody by",
        "that name exists anymore.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Singleton",
      body: [
        "A **singleton** is a script written so exactly one instance",
        "is expected to exist, with a well-known way for any other",
        "script to reach it — often a static property like",
        "`CampHealth.Instance`. It's the office's one official",
        "directory: everybody already knows to check it for the one",
        "receptionist, instead of paging a name or walking the floors.",
        "Handy for a true one-of-a-kind manager; a smell the moment two",
        "\"singletons\" of the same type end up fighting each other, or",
        "the pattern gets used for something that was never really",
        "one-of-a-kind. You'll see the full pattern built out later in",
        "this course — for now, recognize the name and the shape.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Technique", "Fine when...", "Smell when..."],
      rows: [
        [
          "Inspector wiring (`[SerializeField]`)",
          "A reference is stable and known ahead of time — almost "
            + "always your first choice",
          "Nothing — this is the target, not a warning sign",
        ],
        [
          "`GetComponent<T>()`",
          "Reaching for a sibling component on the same GameObject",
          "Called repeatedly instead of found once and stored",
        ],
        [
          "`FindFirstObjectByType<T>()`",
          "A one-time lookup for a single well-known object with no "
            + "sensible slot to wire",
          "Scattered across many scripts, or run over and over "
            + "instead of cached",
        ],
        [
          "`GameObject.Find(\"Name\")`",
          "Rare — quick throwaway prototyping only",
          "Anywhere in real code; the exact string breaks silently "
            + "on any rename",
        ],
        [
          "Singleton (e.g. `CampHealth.Instance`)",
          "A true one-of-a-kind manager every script needs to reach",
          "Two instances competing, or used for something that "
            + "isn't actually singular",
        ],
      ],
      caption: [
        "Read top to bottom as \"try this first.\" Every row below",
        "Inspector wiring is a fallback for when wiring genuinely",
        "isn't practical — not an equally good alternative.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The review question: who assigns this field?",
        "",
        "All four techniques compile fine. All four can hand you a",
        "perfectly real `CampHealth`... or `null`. So when your AI",
        "hands you a script with a reference in it, the question that",
        "actually matters isn't \"does this compile\" — it's **who",
        "assigns this field, and when?** An Inspector-wired field is",
        "assigned by a person, once, in the editor half — go check the",
        "Inspector. A `Find`-based field is assigned by a string match",
        "that could go stale the next time anyone renames anything.",
        "Ask that question before you trust the lookup, not after it",
        "fails in play mode.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "public class WaveSpawner : MonoBehaviour",
        "{",
        "    public void StartNight()",
        "    {",
        "        GameObject campObject =",
        "            GameObject.Find(\"Camp\");",
        "        CampHealth health =",
        "            campObject.GetComponent<CampHealth>();",
        "",
        "        Debug.Log(\"Wave started, health ready: \"",
        "            + health);",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "This compiled fine last month. Since then, a teammate added",
        "a second camp for a future level and renamed the original",
        "GameObject from `Camp` to `CampBase` to tell them apart. Now",
        "`StartNight()` throws a `NullReferenceException` every time.",
        "Click the line that's actually wrong.",
      ].join("\n"),
      buggyLines: [6],
      hint: [
        "`GameObject.Find` doesn't know about the rename. What does it",
        "hand back when the name it's searching for no longer matches",
        "anything in the Hierarchy?",
      ].join("\n"),
      explanation: [
        "`GameObject.Find(\"Camp\")` searches the Hierarchy for a",
        "GameObject named exactly `\"Camp\"`, as plain text. After the",
        "rename, no GameObject has that name anymore, so line 6 quietly",
        "returns `null` — no error, no warning, nothing red. Line 8",
        "then calls `.GetComponent<CampHealth>()` on that `null`",
        "reference, and *that's* where the `NullReferenceException`",
        "actually fires. The root cause is upstream: a magic string",
        "that stopped matching reality the moment someone renamed an",
        "object it never knew to watch for.",
      ].join("\n"),
      fixedCode: [
        "public class WaveSpawner : MonoBehaviour",
        "{",
        "    [SerializeField]",
        "    private CampHealth campHealth;",
        "",
        "    public void StartNight()",
        "    {",
        "        Debug.Log(\"Wave started, health ready: \"",
        "            + campHealth);",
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
            "Put these in the order you should reach for them, most",
            "reliable first, for a reference that stays the same for",
            "the whole game.",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Inspector wiring, then GetComponent, then "
                + "FindFirstObjectByType, then GameObject.Find",
              correct: true,
              feedback: [
                "Right. Wire it by hand when you can — it's decided",
                "ahead of time and can't go stale. GetComponent is next",
                "because its scope (one GameObject) is just as narrow.",
                "FindFirstObjectByType searches the whole scene, and",
                "GameObject.Find adds a fragile string on top of that",
                "same whole-scene search.",
              ].join("\n"),
            },
            {
              text: "GameObject.Find, then FindFirstObjectByType, then "
                + "GetComponent, then Inspector wiring",
              correct: false,
              feedback: [
                "This is the order backwards. GameObject.Find is the",
                "least reliable — an exact-text name match that a",
                "rename silently breaks. Inspector wiring, made once by",
                "a person and saved with the scene, is the sturdiest",
                "option, not the last resort.",
              ].join("\n"),
            },
            {
              text: "They're all equally safe once the code compiles",
              correct: false,
              feedback: [
                "Compiling proves none of them. Every one of the four",
                "can hand back a real reference or `null` depending on",
                "the scene — the compiler can't see scene wiring at all.",
                "Reliability differs a lot between them, and this lesson",
                "is about telling them apart before something breaks.",
              ].join("\n"),
            },
            {
              text: "FindFirstObjectByType first, since it always finds "
                + "the object no matter where it lives",
              correct: false,
              feedback: [
                "It does search the whole scene, but \"finds it\" isn't",
                "the same as \"cheap\" or \"honest about the dependency.\"",
                "A wired Inspector reference does the same job for free",
                "at runtime and is visible at a glance — reach for that",
                "first when the reference is stable.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The office analogy in order: the manager's introduction",
            "(Inspector), the desk neighbor you already know",
            "(GetComponent), walking the halls checking badges",
            "(FindFirstObjectByType), and paging a name over the",
            "intercom (GameObject.Find). Each step trades reliability",
            "for convenience — reach for the cheapest one that fits.",
          ].join("\n"),
        },
        {
          prompt: [
            "What's the actual difference in *scope* between",
            "`GetComponent<T>()` and `FindFirstObjectByType<T>()`?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "GetComponent only checks the calling script's own "
                + "GameObject; FindFirstObjectByType checks the entire "
                + "loaded scene",
              correct: true,
              feedback: [
                "Exactly. That's the whole mechanical difference between",
                "them. Same missing component, and one returns null",
                "while the other finds it, purely because of how far",
                "each one is willing to search.",
              ].join("\n"),
            },
            {
              text: "GetComponent checks the whole scene; "
                + "FindFirstObjectByType only checks the calling "
                + "script's own GameObject",
              correct: false,
              feedback: [
                "This has the two backwards. `GetComponent` is the",
                "narrow one — same GameObject only, from 2-1.",
                "`FindFirstObjectByType` is the one that walks the",
                "entire loaded scene.",
              ].join("\n"),
            },
            {
              text: "There's no real difference — they're two names for "
                + "the same search",
              correct: false,
              feedback: [
                "They can return opposite results for the identical",
                "scene, as the predict-output above showed: one is",
                "scoped to a single GameObject, the other to the whole",
                "scene. That's a real, load-bearing difference.",
              ].join("\n"),
            },
            {
              text: "GetComponent only works on scripts; "
                + "FindFirstObjectByType only works on built-in Unity "
                + "components",
              correct: false,
              feedback: [
                "Both work identically on your own scripts and on",
                "built-in components like Rigidbody — the Inspector",
                "never distinguishes between them (2-1). The real split",
                "is search scope: one GameObject versus the whole scene.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Scope, not capability, is the difference. `GetComponent`",
            "asks \"is it on me?\"; `FindFirstObjectByType` asks \"does",
            "it exist anywhere?\" Knowing which question a piece of code",
            "is asking tells you exactly what scene fact would make it",
            "fail.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes `FindObjectOfType<CampHealth>()` — no",
            "\"First\" in the name. What should you take that as a sign",
            "of?",
          ].join("\n"),
          code: "CampHealth health = FindObjectOfType<CampHealth>();",
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "The AI is echoing an older, deprecated spelling "
                + "from stale training data",
              correct: true,
              feedback: [
                "Right. `FindObjectOfType` still works and still runs",
                "the same whole-scene search, but Unity has marked it",
                "obsolete in favor of `FindFirstObjectByType`. Seeing it",
                "in fresh code is a version tell, worth flagging to your",
                "AI the same way you'd flag any other outdated pattern.",
              ].join("\n"),
            },
            {
              text: "A typo — the AI meant to write "
                + "FindFirstObjectByType and dropped a word",
              correct: false,
              feedback: [
                "It's a complete, real API, not a truncated one — it's",
                "just the old name. Unity kept it around (deprecated,",
                "not removed) for exactly this reason: old code and old",
                "training data still use it.",
              ].join("\n"),
            },
            {
              text: "A sign this code searches components instead of "
                + "GameObjects, unlike FindFirstObjectByType",
              correct: false,
              feedback: [
                "Both spellings search for a component type across the",
                "loaded scene, the same way. The difference between them",
                "isn't what they search for — it's that one is the",
                "current name and the other is the deprecated one it",
                "replaced.",
              ].join("\n"),
            },
            {
              text: "Nothing worth noting — both names are equally "
                + "current",
              correct: false,
              feedback: [
                "Per this course's version ground truth (Unity 6),",
                "`FindFirstObjectByType` is the current call and",
                "`FindObjectOfType` is the deprecated one your AI's",
                "training data still remembers. Worth noticing, not",
                "ignoring.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`FindObjectOfType` is this lesson's flagged stale-data",
            "example: a real, working, deprecated API that AI keeps",
            "reaching for because older tutorials are full of it.",
            "Recognizing the \"First\"-less spelling on sight is the",
            "whole skill.",
          ].join("\n"),
        },
        {
          prompt: [
            "A script uses `GameObject.Find(\"Camp\")` and it's worked",
            "fine for months. Why is that not proof it's a safe",
            "technique to keep shipping with?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It's only ever one Hierarchy rename away from "
                + "silently returning null, with no warning beforehand",
              correct: true,
              feedback: [
                "Exactly the trap. `GameObject.Find` has no idea the",
                "name `\"Camp\"` matters to your code — it just matches",
                "text. Working today only means nobody's renamed that",
                "GameObject yet, not that the lookup is sound.",
              ].join("\n"),
            },
            {
              text: "GameObject.Find gets slower every time it's called, "
                + "eventually timing out",
              correct: false,
              feedback: [
                "It doesn't degrade with repeated use — each call is",
                "independent. The real risk isn't performance decay,",
                "it's that the exact-string match silently stops working",
                "the moment the named object is renamed.",
              ].join("\n"),
            },
            {
              text: "It's fine — if it's worked for months it will keep "
                + "working",
              correct: false,
              feedback: [
                "That's exactly the false comfort this lesson warns",
                "about. Nothing about `GameObject.Find` improves with",
                "age; it's just been lucky that nobody renamed \"Camp\"",
                "yet. The risk is real even while it's quiet.",
              ].join("\n"),
            },
            {
              text: "It only fails if the GameObject is deleted, and "
                + "deletions are rare",
              correct: false,
              feedback: [
                "Deletion would break it too, but so would the far more",
                "common event: a plain rename. Reorganizing a Hierarchy",
                "or clarifying a name is routine work that has nothing",
                "to do with deleting anything, and it's enough to break",
                "this lookup.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"It's worked so far\" describes every string-based lookup",
            "right up until someone touches the Hierarchy for an",
            "unrelated reason. The failure is silent and the trigger is",
            "routine, which is exactly why this technique ranks worst",
            "on the smell table.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI hands you a new script with",
            "`private CampInventory inventory;` as a field, and no",
            "`[SerializeField]`, no `GetComponent`, no `Find` call",
            "anywhere in the file. What's the first thing to check",
            "before trusting it?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Who assigns this field, and where — since nothing "
                + "in this file does it",
              correct: true,
              feedback: [
                "Right instinct. A private field with no wiring",
                "attribute and no lookup call anywhere in the file will",
                "sit at `null` forever unless *something* assigns it —",
                "maybe another script, maybe nothing at all. Find that",
                "assignment before you assume the field will ever hold a",
                "real value.",
              ].join("\n"),
            },
            {
              text: "Whether CampInventory is spelled correctly",
              correct: false,
              feedback: [
                "Worth a glance, but a genuine misspelling of a type",
                "name fails to compile — you'd see that immediately.",
                "The trickier gap here is a field with no visible way",
                "to ever get filled in, which compiles just fine and",
                "fails later.",
              ].join("\n"),
            },
            {
              text: "Whether the field should be public instead of "
                + "private",
              correct: false,
              feedback: [
                "That governs which other scripts can read or write the",
                "field directly (1-6's public/private) — it says nothing",
                "about whether anything actually assigns it a value in",
                "the first place.",
              ].join("\n"),
            },
            {
              text: "Nothing — a field with no wiring code is always a "
                + "mistake",
              correct: false,
              feedback: [
                "Not always: it might be `[SerializeField]` waiting for",
                "the Inspector, or it might genuinely be an oversight.",
                "You can't tell which from the code alone — that's",
                "exactly why \"who assigns this?\" is a question you go",
                "answer, not assume either way.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Every reference technique in this lesson answers the same",
            "question differently: who assigns this field, and when? A",
            "field with none of the four visible in its own file needs",
            "you to go find the answer — in another script, in the",
            "Inspector, or nowhere at all — before you trust it holds",
            "anything.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Default to Inspector wiring for any reference that's stable",
        "for the life of the object. If your AI reaches for a runtime",
        "search instead, ask it to wire the reference in the Inspector",
        "unless there's a real reason it can't.",
        "- Read `FindFirstObjectByType<T>()` calls as a whole-scene",
        "search, not a free lookup. One is fine; the same call copied",
        "into six scripts is a sign a single wired reference (or one",
        "manager script) should be doing that job instead.",
        "- Flag `FindObjectOfType` (no \"First\") the moment you see it",
        "in AI output — it's a real API, but it's the deprecated",
        "spelling stale training data keeps reaching for.",
        "- When you review a script with a reference field, ask **who",
        "assigns this, and when?** before trusting it. \"Nobody, and",
        "it'll be null\" is a real, common answer — and the sooner you",
        "catch it, the less it looks like a mystery in play mode.",
      ].join("\n"),
    },
  ],
};
