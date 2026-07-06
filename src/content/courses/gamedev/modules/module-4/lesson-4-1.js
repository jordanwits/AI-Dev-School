// Lesson 4-1 — What the AI Can and Can't See in Unity
// Module 4: How AI Writes Unity Code
// Assumes 0-1..0-3, all of module 1, all of module 2, and
// module 3 (3-1..3-5) per their curriculum briefs: the two-
// halves split and "which half is my bug in?" (0-2),
// GameObjects/components/GetComponent (2-1), MonoBehaviour
// lifecycle incl. Awake (2-2), [SerializeField] and the
// Inspector-overrides-code trap (2-3), Rigidbody/Collider and
// the collision requirements checklist (2-5), scenes and the
// hierarchy (3-1), prefabs (3-2). NOT yet taught: NGO/netcode
// (module 5+), RPCs, NetworkVariable — this lesson's AI-can't-
// see problem is entirely single-player/editor-half, no
// multiplayer framing.
//
// Canon check (per docs/GAMEDEV-ADDENDUM.md): Fox_Player
// already has a Rigidbody in lesson 2-1's canon, so the
// Rigidbody-missing scenario here targets a DIFFERENT
// GameObject — NightCreature — which has no established
// Inspector wiring in any earlier lesson (1-6 showed only its
// plain C# class, pre-MonoBehaviour; 2-1 showed NightSpawner,
// a different GameObject, as Transform+WaveSpawner only). This
// is a new, forward-compatible feature (knockback on hit) that
// doesn't contradict any prior lesson's scene state.
//
// API-fidelity note: GetComponent<Rigidbody>(), AddForce,
// ForceMode.Impulse, Awake, NullReferenceException are all real
// current Unity APIs (see docs/GAMEDEV-ADDENDUM.md's safe list).
// The transcript is lang "text" (an AI-chat transcript, per the
// addendum's editor-half conventions), not lang "csharp" — it's
// not a real annotated code listing, it's dialogue containing
// code, matching how 5-3's console/transcript excerpts are
// tagged.

export default {
  id: "4-1",
  title: "What the AI Can and Can't See in Unity",
  minutes: 24,
  objectives: [
    "Name what a coding AI can and can't see about a Unity "
      + "project from the files alone",
    "Predict when an AI-written script is quietly assuming "
      + "editor-half state it never confirmed",
    "Read an AI chat transcript and spot the exact moment an "
      + "assumption gets baked into code",
    "Hand an AI the missing scene context deliberately, "
      + "instead of finding out the hard way",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI for knockback — hit a night creature and",
        "it gets shoved backward. It writes the method in about two",
        "seconds, confident and clean, no red squiggles anywhere.",
        "You wire it up, hit Play, land a hit, and... nothing moves.",
        "The console shows a `NullReferenceException`. The AI wrote",
        "code for a Unity project that doesn't quite exist — the",
        "one where every enemy already has a Rigidbody. Yours",
        "doesn't.",
        "",
        "This isn't the AI being careless. It's the AI being blind,",
        "in a very specific and predictable way, and lesson 0-2",
        "already gave you half the map: a Unity game is code plus",
        "editor state. What you're about to learn is exactly which",
        "half your AI is reading when it writes for you — and which",
        "half it's guessing at.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Your AI reads a file. It doesn't open your project.",
        "",
        "When you paste code or describe a feature, your AI works",
        "from text — the `.cs` files you've shown it, plus what it",
        "learned during training about what Unity projects usually",
        "look like. It reads C# genuinely well: syntax, method",
        "calls, the shape of a `MonoBehaviour`. It can even choke",
        "down a `.unity` scene file if you paste one in, but that's",
        "thousands of lines of YAML full of GUIDs pointing at other",
        "GUIDs — technically readable, practically miserable, and",
        "nobody pastes a whole scene in for every question.",
        "",
        "What it never gets, unless you hand it over in words, is",
        "the *live* editor state: your Hierarchy, which components",
        "sit on which GameObject, what you typed into the Inspector,",
        "what's checked in Project Settings, what actually happens",
        "when you press Play. That's the editor half from lesson",
        "0-2 — and by default, your AI has zero window into it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this bites harder in Unity than in a web app",
      body: [
        "A web app's AI mostly just has to get the code right,",
        "because the code mostly *is* the app. A Unity game's",
        "behavior comes from code sitting on top of a pile of",
        "editor-authored setup — which GameObject has which",
        "component, what got dragged into which slot. Two projects",
        "can run the exact same script and behave completely",
        "differently, because their scenes differ. Your AI has",
        "never seen your scene, so it writes for an *average*",
        "scene — and averages are where knockback scripts assume a",
        "Rigidbody that was never added.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's that knockback request play out as an actual chat.",
        "Read it like a spot-the-bug: don't just follow the words,",
        "watch for the exact line where the AI commits to something",
        "about your scene it has no way of actually knowing.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "A knockback request, and the assumption inside it",
      intro: [
        "This is a real back-and-forth, not annotated code — read",
        "it as dialogue. The full transcript stays on screen; each",
        "step points at a different moment in the conversation.",
      ].join("\n"),
      code: [
        "You: Add knockback to NightCreature. When a fox hits one,",
        "it should get shoved backward away from the fox.",
        "",
        "AI: Here's a knockback method for NightCreature:",
        "",
        "    private Rigidbody rb;",
        "",
        "    private void Awake()",
        "    {",
        "        rb = GetComponent<Rigidbody>();",
        "    }",
        "",
        "    public void ApplyKnockback(Vector3 fromPosition,",
        "        float force)",
        "    {",
        "        Vector3 direction =",
        "            transform.position - fromPosition;",
        "        rb.AddForce(direction.normalized * force,",
        "            ForceMode.Impulse);",
        "    }",
        "",
        "You: Added it and hooked it up to the attack script. I",
        "pressed Play and hit a creature — no movement at all,",
        "and the console shows a NullReferenceException on the",
        "AddForce line.",
        "",
        "AI: That error means rb is null, so Awake() didn't find",
        "a Rigidbody. Make sure NightCreature has a Rigidbody",
        "component in the Inspector, then try again.",
        "",
        "You: Checked the Inspector on my NightCreature prefab —",
        "it only has a Transform, a Collider, and the",
        "NightCreature script. No Rigidbody anywhere.",
        "",
        "AI: Got it — I assumed a Rigidbody was already there",
        "since that's the normal setup for anything that needs",
        "to be pushed by physics. Add one in the Inspector (or",
        "tell me to add it via AddComponent in Awake) and the",
        "knockback will work as written.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 2],
          title: "The ask, in plain language",
          text: [
            "Notice what's missing from this request: any mention",
            "of what's actually on the `NightCreature` GameObject",
            "right now. That's completely normal — you're describing",
            "a *feature*, not filing a spec. But it means the AI is",
            "about to write code for a scene it has never seen, "
              + "starting from zero information about it.",
          ].join("\n"),
        },
        {
          lines: [6, 10],
          title: "The assumption gets written down",
          text: [
            "Line 10 is the moment: `GetComponent<Rigidbody>()`,",
            "with no check afterward for whether it found one",
            "(the null-guard habit from lesson 1-6). Writing code",
            "that reaches for a component is easy; the AI has typed",
            "`GetComponent<Rigidbody>()` thousands of times in its",
            "training. Whether *your* `NightCreature` actually",
            "carries a Rigidbody is a completely different question",
            "— one it never asked and has no way to answer from",
            "here.",
          ].join("\n"),
        },
        {
          lines: [13, 20],
          title: "The assumption gets used, not just declared",
          text: [
            "`ApplyKnockback` calls `rb.AddForce(...)` on line 18",
            "as if `rb` is guaranteed to be a real Rigidbody. If",
            "`GetComponent` came back null on line 10, `rb` is",
            "null here too, and reaching for `.AddForce` on it "
              + "is exactly the NullReferenceException pattern from",
            "lesson 1-6 — a reference that was never confirmed to",
            "exist, used as if it obviously did.",
          ].join("\n"),
        },
        {
          lines: [22, 25],
          title: "Play mode delivers the verdict",
          text: [
            "This is gate two from the two-halves idea: the script",
            "compiled fine — no red squiggles, nothing wrong by C#'s",
            "rules — but it fails the instant it actually runs",
            "against your real scene. Compiling only checks that the",
            "code is *valid*; it says nothing about whether the",
            "editor-half state the code depends on actually exists.",
          ].join("\n"),
        },
        {
          lines: [27, 29],
          title: "A correct diagnosis, still guessing at your scene",
          text: [
            "The AI reads the exception correctly — `rb` is null",
            "because `Awake` found nothing — and that mechanism is",
            "exactly right. But look at the phrasing: \"make sure",
            "NightCreature has a Rigidbody.\" It's telling you to go",
            "*check*, because it still can't look for itself. Being",
            "right about the bug and being able to see the fix",
            "landing are two different things.",
          ].join("\n"),
        },
        {
          lines: [31, 33],
          title: "The reveal: what the AI was blind to",
          text: [
            "Here's the editor-half fact that was true the entire",
            "time and unavailable to the AI until you typed it out:",
            "the `NightCreature` prefab carries a Transform, a",
            "Collider, and the script — and nothing that gives it a",
            "physics presence. No amount of re-reading the C# would",
            "have surfaced this. It only exists in the Inspector.",
          ].join("\n"),
        },
        {
          lines: [35, 39],
          title: "The AI says the quiet part out loud",
          text: [
            "This is the whole lesson in one sentence from the AI",
            "itself: it assumed a Rigidbody \"since that's the normal",
            "setup,\" which is another way of saying *it guessed at",
            "your scene because it couldn't see it.* Nothing about",
            "this AI was broken — it did exactly what any AI does",
            "when the editor half is invisible: it fills the gap",
            "with the most common case, and cashes the bet as fact.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The AI wasn't wrong about C#. It was wrong about you.",
        "",
        "Every line of code in that transcript is syntactically",
        "fine — `GetComponent<Rigidbody>()`, `AddForce`, "
          + "`ForceMode.Impulse` are real, correctly-spelled Unity",
        "APIs. Hand this same method to a `NightCreature` that",
        "already has a Rigidbody and it works exactly as written.",
        "The bug isn't a C# mistake — it's a mismatch between the",
        "world the AI imagined and the one in your Hierarchy.",
        "",
        "That reframes the review question you should be asking.",
        "Instead of only \"is this code correct?\" add a second",
        "question every time: **\"what does this code assume",
        "already exists in my scene?\"** A `GetComponent<T>()` call",
        "assumes a `T` sits on that GameObject. A dragged-in field",
        "assumes something got dragged into it. An `Instantiate`",
        "assumes the prefab it's spawning is set up already. None",
        "of those assumptions show up as red text — only as",
        "silence, or a NullReferenceException, once you press Play.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The failure isn't just missing components",
      body: [
        "A missing Rigidbody is the clean, teachable version of",
        "this problem — but the same blindness produces messier",
        "symptoms too. An AI that can't see your Hierarchy might",
        "write a second manager script because it doesn't know you",
        "already have one sitting in the scene, giving you two",
        "GameObjects quietly fighting over the same job. It might",
        "write `Input.GetKey` — the legacy Input Manager's API —",
        "because that's still what most of its training data uses,",
        "with no idea your project has the new Input System enabled",
        "instead (module 3-4's territory). Different symptom, same",
        "root cause: it guessed at state it couldn't see.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The context checklist — hand over the editor half in words",
      body: [
        "Before you ask for a feature that touches anything already",
        "in your scene, paste in the parts of the editor half that",
        "matter. A short checklist covers most cases:",
        "",
        "- **The GameObject's current components** — open the",
        "Inspector and list exactly what's there (\"NightCreature",
        "has: Transform, Capsule Collider, NightCreature script —",
        "no Rigidbody\").",
        "- **Any values that matter** — a speed, a health cap, "
          + "anything you tuned by hand that isn't just the script's",
        "default.",
        "- **Versions** — Unity 6, and which packages if it's",
        "relevant (Netcode for GameObjects, the Input System). "
          + "Stale training data defaults to older patterns unless",
        "you say otherwise.",
        "- **What actually happened in Play mode** — the exact",
        "console text, not \"it didn't work.\" An error message is",
        "the one piece of the editor half the AI can reason about",
        "precisely, if you give it the real words.",
        "",
        "None of this is extra homework so much as it's translating",
        "what's in front of you on screen into the one format your",
        "AI can actually read: text.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Claude Code paired with a Unity MCP server can skip most of",
        "that checklist by reading the editor half directly — it can",
        "query your Hierarchy, list a GameObject's actual components,",
        "and check what's really in the Inspector, instead of you",
        "typing it all out by hand. Ask it \"what components does",
        "NightCreature have right now?\" before requesting a feature",
        "like knockback, and it answers from the real scene instead",
        "of a guess. It still can't judge things that only exist as a",
        "feeling — whether knockback feels too strong, whether a jump",
        "feels floaty — that's play-mode judgment only you can make.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// NightCreature has: Transform, Capsule Collider,",
        "// NightCreature script. No Rigidbody.",
        "private void Awake()",
        "{",
        "    Rigidbody rb = GetComponent<Rigidbody>();",
        "    Debug.Log(rb == null ? \"none\" : \"found\");",
        "}",
      ].join("\n"),
      prompt: [
        "Given the Inspector state noted in the comment, what",
        "prints when this `NightCreature` wakes up?",
      ].join("\n"),
      choices: [
        {
          text: "`none`",
          correct: true,
          feedback: [
            "Right. `GetComponent<Rigidbody>()` searches only this",
            "GameObject's own components (lesson 2-1), and per the",
            "comment there's no Rigidbody among them. It returns",
            "`null`, so `rb == null` is `true`, and the ternary",
            "picks `\"none\"`.",
          ].join("\n"),
        },
        {
          text: "`found`",
          correct: false,
          feedback: [
            "This would be true if a Rigidbody existed *anywhere* in",
            "the scene. But `GetComponent<T>()` only looks at the",
            "one GameObject the script is attached to — and the",
            "comment states that GameObject has no Rigidbody, so",
            "the search comes back empty.",
          ].join("\n"),
        },
        {
          text: "A compile error, since `rb` might be null",
          correct: false,
          feedback: [
            "C# happily lets a variable hold `null` — that's not a",
            "compile-time problem, it's a runtime one. This code",
            "compiles cleanly either way; the question is only what",
            "`GetComponent` finds when it actually runs, which "
              + "depends on the editor-half state, not the syntax.",
          ].join("\n"),
        },
        {
          text: "Nothing — `Awake` never runs without a Rigidbody",
          correct: false,
          feedback: [
            "`Awake` runs on every active `MonoBehaviour` regardless",
            "of which components its GameObject happens to have "
              + "(lesson 2-2). A missing Rigidbody doesn't stop the",
            "lifecycle — it just means this particular",
            "`GetComponent` call comes back empty.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The comment is doing the AI's missing homework for it:",
        "stating the real Inspector state up front. With no",
        "Rigidbody on the GameObject, `GetComponent<Rigidbody>()`",
        "returns `null`, the ternary catches it, and `\"none\"`",
        "prints. This is the whole lesson compressed into one line:",
        "the code's behavior depends on editor-half state that",
        "lives outside the C# entirely — you have to state it for",
        "anyone, human or AI, to reason about the outcome.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The blueprint metaphor, and where it runs out",
        "",
        "Think of an AI-written script like a furniture blueprint",
        "drawn by someone who's never seen your actual room. The",
        "blueprint might be a genuinely well-designed bookshelf —",
        "sound joints, correct measurements, nothing wrong with the",
        "carpentry itself. But it was drawn assuming a wall exists",
        "where you want to bolt it, and your room doesn't have a",
        "wall there. The plan isn't flawed; it's just for a room",
        "the designer imagined instead of the one you actually",
        "have.",
        "",
        "The seam in that picture: a carpenter can walk into your",
        "room and see the missing wall in about one second. Your",
        "AI can't walk into your project at all — by default it",
        "only knows what you type or paste. That's the entire gap",
        "this lesson is teaching you to close, on purpose, every",
        "time a feature touches something already sitting in your",
        "scene.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "By default, which of these can your AI actually see,",
            "versus only guess at, when you haven't pasted or",
            "described it?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It reads `.cs` files you show it well; your live "
                + "Hierarchy and Inspector values are invisible "
                + "unless you describe them",
              correct: true,
              feedback: [
                "Correct. Code you paste or attach is text the AI",
                "reads competently. The editor half — what's on which",
                "GameObject right now, what you typed into a field —",
                "lives in the Unity Editor's live state, not in any",
                "file the AI has seen, unless you put it into words.",
              ].join("\n"),
            },
            {
              text: "It can open your Unity Editor and look at the "
                + "Hierarchy directly, same as you",
              correct: false,
              feedback: [
                "Not by default — that's exactly the gap this lesson",
                "covers. Without a tool built for it (like a Unity MCP",
                "server, this lesson's sidebar), an AI has no window",
                "into your running editor at all; it only knows what",
                "text you've given it.",
              ].join("\n"),
            },
            {
              text: "It can see everything as long as the project "
                + "compiles with no errors",
              correct: false,
              feedback: [
                "Compiling cleanly is a C#-only checkpoint — it says",
                "the code is valid, nothing about what's wired up in",
                "the scene. The knockback script in this lesson",
                "compiled perfectly and still failed the instant it",
                "met the real Inspector state.",
              ].join("\n"),
            },
            {
              text: "It can see the Inspector but not the C# files",
              correct: false,
              feedback: [
                "That's backwards. Code is the one thing an AI reads",
                "well by default — that's its whole strength. The",
                "Inspector, Hierarchy, and Project Settings are the",
                "blind spot, not the other way around.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The core split of this lesson: code is text an AI reads",
            "well; editor state is invisible unless you narrate it.",
            "Every failure in the transcript traces back to that one",
            "gap.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the transcript, at what point did the AI commit to",
            "an assumption about your scene it had no way to verify?",
          ].join("\n"),
          code: [
            "private void Awake()",
            "{",
            "    rb = GetComponent<Rigidbody>();",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Writing `GetComponent<Rigidbody>()` with no null "
                + "check, trusting a Rigidbody is already there",
              correct: true,
              feedback: [
                "Right. This line only makes sense if a Rigidbody",
                "already exists on the GameObject. Writing it with no",
                "guard afterward is the moment the AI's guess about",
                "your scene got baked into code as if it were a fact.",
              ].join("\n"),
            },
            {
              text: "Naming the field `rb`",
              correct: false,
              feedback: [
                "A variable name carries no assumption about the",
                "scene — it's just a label. The assumption lives in",
                "*what* the code assumes exists, which is the",
                "unguarded `GetComponent<Rigidbody>()` call itself.",
              ].join("\n"),
            },
            {
              text: "Declaring the method as `private void Awake()`",
              correct: false,
              feedback: [
                "Using `Awake` is a normal, correct lifecycle choice",
                "for one-time setup (2-2) — it doesn't assume anything",
                "about the scene by itself. The assumption is specific",
                "to the `GetComponent<Rigidbody>()` line inside it.",
              ].join("\n"),
            },
            {
              text: "Suggesting `ForceMode.Impulse` for the force",
              correct: false,
              feedback: [
                "That's a reasonable physics choice for a one-time",
                "shove and doesn't depend on anything about your",
                "particular scene. The scene-dependent guess is",
                "whether a Rigidbody exists at all, not which",
                "`ForceMode` to apply once it does.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The line that reaches for a component with no",
            "afterward-check is always the tell. It's not wrong",
            "syntax — it's a bet on editor-half state the AI never",
            "confirmed, and the bet is exactly where a review should",
            "focus.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI hands you a script that compiles with zero",
            "errors. Based on this lesson, what does a clean compile",
            "actually guarantee?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The C# is valid — nothing about whether the "
                + "scene has what the script needs",
              correct: true,
              feedback: [
                "Exactly. Compiling checks syntax and types, entirely",
                "within the code half. It can't and doesn't check",
                "whether a `GetComponent<Rigidbody>()` call will find",
                "anything real once the game actually runs.",
              ].join("\n"),
            },
            {
              text: "Every GetComponent call in it will find what it's "
                + "looking for",
              correct: false,
              feedback: [
                "The knockback transcript disproves this directly:",
                "it compiled with no errors and still threw a",
                "NullReferenceException in Play mode, because the",
                "Rigidbody it searched for wasn't on the GameObject.",
              ].join("\n"),
            },
            {
              text: "The feature will behave the way you asked for",
              correct: false,
              feedback: [
                "Compiling says nothing about behavior matching",
                "intent — only that the code is legal C#. Whether",
                "knockback actually knocks anything back depends on",
                "editor-half state the compiler never inspects.",
              ].join("\n"),
            },
            {
              text: "The AI double-checked your Hierarchy before "
                + "writing it",
              correct: false,
              feedback: [
                "A clean compile has nothing to do with what the AI",
                "did or didn't check beforehand — it's just the",
                "compiler confirming the text you now have is valid",
                "C#. The Hierarchy is never part of that check.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Compiling is gate one, and it's a code-half-only gate.",
            "Whether the code's editor-half assumptions hold is a",
            "completely separate question, answered only by actually",
            "pressing Play — the exact gap this lesson is about.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're about to ask your AI to add a dash move to",
            "`Fox_Player`. Per this lesson's checklist, what's the",
            "single most useful thing to paste in before you ask?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The GameObject's current components, exactly as "
                + "the Inspector lists them",
              correct: true,
              feedback: [
                "Right. Naming what's really on `Fox_Player` right",
                "now — Rigidbody, CharacterController, whatever else",
                "— removes the single biggest guess the AI would",
                "otherwise have to make, the same guess that broke",
                "the knockback script.",
              ].join("\n"),
            },
            {
              text: "A summary of every script in the whole project",
              correct: false,
              feedback: [
                "That's far more than the AI needs and buries the",
                "one fact that actually matters for this feature:",
                "what's on the specific GameObject the dash touches.",
                "Scope the context to the feature, not the project.",
              ].join("\n"),
            },
            {
              text: "The full contents of the .unity scene file",
              correct: false,
              feedback: [
                "Technically readable, but this lesson said plainly:",
                "a scene file is thousands of lines of GUID-riddled",
                "YAML — miserable to parse for a small ask. A plain-",
                "English component list gets the same information",
                "across far more usefully.",
              ].join("\n"),
            },
            {
              text: "Nothing — a dash is simple enough that scene "
                + "state doesn't matter",
              correct: false,
              feedback: [
                "Any movement feature likely reaches for a Rigidbody",
                "or CharacterController to apply itself — exactly the",
                "kind of component-dependent code that broke in the",
                "transcript. \"Simple sounding\" doesn't mean scene-",
                "independent.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The context checklist's first item is the component",
            "list because it's the fact that most directly prevents",
            "the transcript's exact failure: an AI guessing at what",
            "physics or movement component already exists.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before asking for any feature that touches an existing",
        "GameObject, paste in its current components from the",
        "Inspector — don't make the AI guess what's already there.",
        "- Treat a clean compile as gate one, not the finish line.",
        "\"It compiles\" only proves the C# is valid; it says nothing",
        "about whether the scene has what the code assumes.",
        "- When something throws a null reference right after an AI",
        "hands you new code, ask yourself first: **what component or",
        "reference did this code assume already existed?**",
        "- If MCP tooling can read your Hierarchy for you, use it to",
        "confirm scene state before a feature request — but still",
        "judge feel and behavior yourself once you press Play.",
      ].join("\n"),
    },
  ],
};
