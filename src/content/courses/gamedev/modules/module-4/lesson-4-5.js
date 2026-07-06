// Lesson 4-5 — The Bridge: Driving Skills, Unity Edition
// Module 4: How AI Writes Unity Code
// Assumes 0-1..0-3, all of modules 1-3, and 4-1..4-4 per their
// curriculum briefs: the two-halves split (0-2), the vertical
// slice as the unit of a feature (3-5), the context checklist
// and "what does this assume already exists?" (4-1), the six
// Unity failure modes (4-2), the two-gate verification —
// compiles then plays (4-3), and the diff ritual extended to
// scenes/.meta files (4-4). This lesson does NOT re-teach the
// web library's driving playbook (its modules 5-6): briefs,
// vertical slicing, the diff-reading ritual, interrogation
// prompts, doom loops, or guardrails. It names each by its web-
// library lesson id as a pointer only, then teaches the Unity-
// specific twist on top. No netcode/NGO concepts are used here
// (module 5+, not yet taught) — the example feature is a
// single-player extension of 3-5's gathering slice.
//
// Canon check (per docs/GAMEDEV-ADDENDUM.md): reuses 3-5's
// EXACT gathering slice names verbatim — ResourceNode,
// PlayerGatherer, CampInventory, Fox_Player, Camp, the
// resourceKind/amountPerFox fields, the Collect(...) call — and
// proposes a new, additive feature ("group bonus while gathering")
// that touches only ResourceNode/PlayerGatherer without
// contradicting any line shown in 3-5. Does not invent any new
// canonical script names.
//
// API-fidelity note: every C# identifier named (OnTriggerEnter,
// GetComponent<T>, [SerializeField], Physics.OverlapSphere) is a
// real, current Unity API per the addendum's safe list; none are
// shown as a full annotated code listing here (that's 4-1's and
// 3-5's job) — they only appear inside the AI-chat transcript,
// which is lang "text" (dialogue, not an annotated code listing),
// matching 4-1's convention. This lesson is process-focused, not
// API-heavy, so it carries no version-drift hedge of its own.

export default {
  id: "4-5",
  title: "The Bridge: Driving Skills, Unity Edition",
  minutes: 26,
  objectives: [
    "Name the web library's five-step driving playbook without "
      + "re-learning it from scratch",
    "State the Unity-specific twist on each of the five steps",
    "Write a context-rich Unity brief instead of a vague feature "
      + "request",
    "Run a real feature through brief, slice, review, "
      + "interrogate, and verify in your own project",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Four lessons back you learned what your AI can't see in",
        "Unity (4-1), the six ways it fails here (4-2), why",
        "compiling isn't done (4-3), and how to review a change that",
        "touches both code and scene (4-4). That's the Unity-specific",
        "half of driving an AI. The other half — how to ask well in",
        "the first place, how to review *any* diff, how to climb out",
        "of a spiral — already has a full course built around it.",
        "",
        "This lesson is the bridge between the two. It won't re-teach",
        "the driving playbook; it'll name each piece, point at where",
        "the full version lives, and show you exactly what changes",
        "when the thing you're briefing has a Hierarchy, a lifecycle,",
        "and a Play button.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this lesson doesn't teach you to write a brief",
      body: [
        "The web library's modules 5-6 already cover writing briefs,",
        "slicing features, reading diffs, interrogating the AI,",
        "escaping doom loops, and demanding guardrails — in general,",
        "for any codebase. None of that changes because the codebase",
        "is a Unity project instead of a web app. What changes is",
        "*what you have to say* at each step, because Unity adds a",
        "second half (the scene) that a web brief never has to think",
        "about. That's the whole lesson: same five moves, new details",
        "to fill in.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The same five moves, one Unity twist each",
        "",
        "Here's the playbook, named plainly. If you've read the web",
        "library, every name below should ring a bell — this is a",
        "pointer, not a lesson. If you haven't read it, that's fine",
        "too: the table tells you enough to use the skill today, and",
        "the full drill is there whenever you want it.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Step", "The web library's version", "The Unity twist"],
      rows: [
        [
          "Brief",
          "State what you want, why, and done-when "
            + "(the web library's lesson 6-1)",
          "Also state the scene: which GameObjects and "
            + "components exist right now, and your Unity/"
            + "package versions (4-1's context checklist)",
        ],
        [
          "Slice",
          "Cut the feature into one thin working path "
            + "at a time (the web library's lesson 6-2)",
          "A slice is a **vertical slice** across both "
            + "halves — scene wiring plus scripts, not "
            + "just files (3-5)",
        ],
        [
          "Review",
          "Run the 5-question diff ritual on every "
            + "change (the web library's lesson 6-3)",
          "The diff may include `.unity`/`.prefab` YAML — "
            + "skim it for intent, and never let `.meta` "
            + "files get touched (4-4)",
        ],
        [
          "Interrogate",
          "Make the AI explain, doubt, and enumerate "
            + "(the web library's lesson 6-4)",
          "Add two scene-shaped questions: what must "
            + "exist for this to work, and which lifecycle "
            + "method does it depend on?",
        ],
        [
          "Verify",
          "Reset instead of spiraling; demand proof, "
            + "not promises (the web library's lessons "
            + "6-5 and 6-7)",
          "Verification is the two gates plus play-mode "
            + "evidence (4-3), and a doom-loop reset "
            + "reverts scene files too, not just code",
        ],
      ],
      caption: [
        "Five rows, five familiar names on the left. The right",
        "column is the entire new content of this lesson.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Brief: the scene is part of the spec",
        "",
        "A web brief says what the feature does and when it's done.",
        "A Unity brief says the same things, plus one more: what's",
        "already sitting in your scene. Lesson 4-1 called this the",
        "context checklist — components, tuned values, versions, the",
        "exact console text if something already broke. Skip it and",
        "your AI writes for an *average* project instead of yours,",
        "which is precisely how a knockback script assumed a",
        "Rigidbody that was never there.",
        "",
        "The compare block below shows the difference on a real",
        "Foxfire feature: a group bonus for gathering, so foxes",
        "working the same tree together gather faster.",
      ].join("\n"),
    },
    {
      type: "compare",
      left: {
        label: "The vague Unity ask",
        code: [
          "Make gathering give a bonus when more",
          "than one fox is at the same resource",
          "node at once.",
        ].join("\n"),
        lang: "text",
      },
      right: {
        label: "The context-rich Unity brief",
        code: [
          "What: When 2+ foxes are within range of",
          "the same ResourceNode at the same time,",
          "each gather call gives +1 extra of that",
          "resource. Solo gathering is unchanged.",
          "",
          "Why: Right now there's no reason to",
          "gather together instead of splitting up",
          "— we want groups to feel worth forming.",
          "",
          "Scene context: ResourceNode has",
          "[SerializeField] resourceKind (string)",
          "and amountPerFox (int), a trigger Box",
          "Collider, and calls fox.Collect(kind,",
          "amount) from OnTriggerEnter. Foxes carry",
          "PlayerGatherer. Unity 6, new Input",
          "System — not relevant to this feature.",
          "",
          "Done when:",
          "- One fox alone still gathers the normal",
          "  amountPerFox, nothing more.",
          "- Two or more foxes within range each",
          "  get amountPerFox + 1 on their next",
          "  gather from that node.",
          "- The bonus check doesn't run every",
          "  frame — only when a gather happens.",
          "",
          "Don't touch: CampInventory or the",
          "trigger-based hand-off in OnTriggerEnter.",
        ].join("\n"),
        lang: "text",
      },
      caption: [
        "Both describe \"a group bonus.\" Only the right side answers",
        "what an AI needs before it can write one correct line:",
        "which fields already exist and what they're named, which",
        "method currently does the gathering, what NOT to touch, and",
        "a done-when that rules out an Update-loop check running",
        "every frame (4-2's polling smell) before it ever gets",
        "written that way.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Unity prompt bank",
      body: [
        "A handful of prompts that do double duty — they save typing",
        "and they model the two habits this lesson is about:",
        "",
        "- **\"List every component on `<GameObject>` exactly as the",
        "Inspector shows it, before you write anything.\"** Forces the",
        "context-gathering step instead of skipping to code.",
        "- **\"What must already exist in the scene for this script to",
        "work — components, references, project settings?\"** The",
        "Unity-flavored interrogation question, asked before you",
        "accept a script as finished.",
        "- **\"Which lifecycle method does this depend on running",
        "first, and what happens if it hasn't yet?\"** Surfaces",
        "Awake/Start ordering assumptions (2-2) before they become a",
        "bug report.",
        "- **\"Show me the diff to the `.cs` file and the `.unity`/",
        "`.prefab` file separately, and tell me what each one",
        "changes.\"** Keeps a scene change from hiding inside a code",
        "diff you skimmed too fast.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Interrogate and verify: the two additions that matter",
        "",
        "The web library's interrogation prompts (make it explain,",
        "make it doubt, make it enumerate — 6-4) all still work",
        "unchanged on Unity code. Bolt on the two scene-shaped",
        "questions from the prompt bank above and you've covered the",
        "gap: general code questions plus \"what does this assume is",
        "already sitting in my Hierarchy?\"",
        "",
        "Verification is where the Unity twist has the most teeth.",
        "The web library treats \"it runs\" as barely a start (5-4/",
        "6-7's guardrail thinking). In Unity, \"it runs\" splits into",
        "two separate gates you already have from 4-3: gate one is a",
        "clean compile, gate two is correct behavior in Play mode.",
        "Neither gate alone is proof — you need evidence from both,",
        "and for anything wired in the editor, that evidence has to",
        "come from actually pressing Play, not from reading the diff.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Gate two normally means you press Play and watch, then",
        "report back what happened in your own words. Claude Code",
        "with the Unity MCP can enter Play mode itself and read the",
        "console directly — so instead of typing out \"I got 5 wood",
        "solo and 6 in a group, no errors,\" you can ask it to run the",
        "scenario and read the result back to you. It still can't",
        "judge whether the bonus feels worth chasing — that verdict",
        "stays yours.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "One feature, all five steps, start to finish",
      intro: [
        "The group-bonus feature from the compare block, carried",
        "through review, interrogation, and verification. Read it as",
        "a transcript — each step points at a different moment.",
      ].join("\n"),
      code: [
        "You: [pastes the context-rich brief from above]",
        "",
        "AI: Here's the diff. ResourceNode.cs gained a",
        "helper that counts nearby PlayerGatherer",
        "components with Physics.OverlapSphere, and",
        "OnTriggerEnter now adds +1 when that count is",
        "2 or more. No changes to CampInventory or the",
        "trigger hand-off.",
        "",
        "You: Walk me through the new method line by",
        "line, and tell me what must already exist in",
        "the scene for it to work.",
        "",
        "AI: It needs the ResourceNode's own transform",
        "position and a radius, and it assumes nearby",
        "foxes are on layers Physics.OverlapSphere can",
        "see — no layer changes were made, so it uses",
        "the default layer mask, which should already",
        "include your Fox_Player.",
        "",
        "You: Compiled clean, no red errors. Now",
        "testing in Play mode: one fox alone at the",
        "oak still gets 5 wood, unchanged. Two foxes",
        "together each got 6. Console shows no errors",
        "or warnings either time.",
        "",
        "AI: That matches the done-when list — solo",
        "gathering unchanged, group gathering bonused,",
        "no per-frame cost since the check only runs",
        "inside OnTriggerEnter.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 8],
          title: "Brief in, diff out — and a self-report on scope",
          text: [
            "The brief from the compare block does its job before",
            "a single interrogation question gets asked: the AI",
            "names the exact method it touched and states plainly",
            "that `CampInventory` and the trigger hand-off are",
            "untouched — echoing the brief's \"don't touch\" line",
            "back at you. That's the brief working, not the review",
            "working yet.",
          ].join("\n"),
        },
        {
          lines: [10, 12],
          title: "Interrogate with the Unity-shaped question",
          text: [
            "This is the addition from this lesson's prompt bank:",
            "\"what must already exist in the scene for it to",
            "work?\" It's a different question from the web",
            "library's \"explain this to me\" — it's aimed",
            "specifically at editor-half assumptions, the exact",
            "gap 4-1 taught you to watch for.",
          ].join("\n"),
        },
        {
          lines: [14, 19],
          title: "The answer names an assumption worth checking",
          text: [
            "`Physics.OverlapSphere` reads physics layers — an",
            "editor-half project setting, not something visible in",
            "the `.cs` file alone. The AI states its assumption",
            "instead of hiding it, which is exactly what a good",
            "interrogation answer should do. You'd still confirm it",
            "yourself rather than take the AI's word that nothing",
            "changed there.",
          ].join("\n"),
        },
        {
          lines: [21, 25],
          title: "Gate one, then gate two — reported separately",
          text: [
            "\"Compiled clean\" is gate one from 4-3, and it gets",
            "one sentence because it's necessary, not sufficient.",
            "The Play-mode numbers — 5 solo, 6 in a group — are gate",
            "two, and they're the only thing here that actually",
            "proves the feature does what the brief asked. A diff",
            "that merely compiles proves nothing about either",
            "number.",
          ].join("\n"),
        },
        {
          lines: [27, 30],
          title: "Verification closes the loop against the brief itself",
          text: [
            "The last message doesn't just say \"looks good\" — it",
            "checks the Play-mode evidence against the brief's own",
            "done-when list, item by item: solo unchanged, group",
            "bonused, no per-frame cost. Grading against a written",
            "done-when list is what makes \"verified\" mean something",
            "more than a feeling.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## Where the bridge runs out",
        "",
        "One honest limit: this bridge covers the *process* of",
        "driving an AI, and that process is genuinely the same shape",
        "everywhere. It doesn't cover multiplayer state, which is a",
        "whole new category of thing to verify — \"it works\" starts",
        "needing a second machine's evidence, not just yours. That's",
        "not a gap in the playbook; it's module 5 adding a new kind",
        "of done-when to check. The five moves still apply. What",
        "counts as proof gets bigger.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Which best describes what this lesson adds on top of the",
            "web library's brief template (What / Why / Done-when /",
            "Don't-touch)?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A fifth section stating current scene state and "
                + "Unity/package versions",
              correct: true,
              feedback: [
                "Right. The template itself doesn't change — what",
                "changes is that a Unity brief also states what's",
                "already on the relevant GameObjects and which Unity",
                "and package versions you're on, so the AI isn't",
                "guessing at your scene the way it did in 4-1.",
              ].join("\n"),
            },
            {
              text: "A completely different template built from scratch "
                + "for Unity",
              correct: false,
              feedback: [
                "The template isn't replaced — What/Why/Done-when/",
                "Don't-touch works exactly as written for a Unity",
                "feature. This lesson only adds scene context on top;",
                "it doesn't discard what already works.",
              ].join("\n"),
            },
            {
              text: "Removing the Done-when section, since Unity "
                + "features are proven by playing them",
              correct: false,
              feedback: [
                "Done-when doesn't disappear — it's still how you",
                "grade the result, and Play-mode testing is how you",
                "check it, not a replacement for having it. The compare",
                "block's brief keeps a full Done-when list.",
              ].join("\n"),
            },
            {
              text: "Nothing — Unity briefs and web briefs are written "
                + "identically",
              correct: false,
              feedback: [
                "Close, but not quite: the shape is identical, and",
                "that's the point of calling this a bridge. The content",
                "differs by one addition — scene state and versions —",
                "because a Unity feature depends on editor-half facts",
                "a web feature never has.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The brief template itself is the web library's (6-1) —",
            "unchanged. The Unity twist is additive: state the",
            "relevant GameObject's current components and your",
            "versions, because that's the exact information 4-1 showed",
            "an AI has no way to get on its own.",
          ].join("\n"),
        },
        {
          prompt: [
            "A \"slice\" in the web library's sense (6-2) is one thin",
            "working path through a feature. What makes a Unity slice",
            "specifically *vertical*, per lesson 3-5?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It cuts across both halves — scene wiring and "
                + "scripts together — not just one script at a time",
              correct: true,
              feedback: [
                "Exactly. 3-5 showed \"gather a resource\" as a slice",
                "running through a trigger, two scripts, and a UI",
                "label — both halves at once. A Unity slice that only",
                "touches code and ignores scene wiring isn't a full",
                "slice; it's half of one.",
              ].join("\n"),
            },
            {
              text: "It only ever touches one C# file at a time",
              correct: false,
              feedback: [
                "A vertical slice is defined by cutting all the way",
                "through a feature, which often does mean several",
                "files — the point isn't file count, it's covering",
                "scene wiring and script logic together in one",
                "reviewable step.",
              ].join("\n"),
            },
            {
              text: "It's any change small enough to compile without "
                + "errors",
              correct: false,
              feedback: [
                "Compiling cleanly is gate one from 4-3 — a basic bar",
                "for any change, not what defines a slice as vertical.",
                "A slice is about scope (one thin path, both halves),",
                "not about whether it happens to compile.",
              ].join("\n"),
            },
            {
              text: "It avoids the editor half entirely so nothing needs "
                + "reviewing there",
              correct: false,
              feedback: [
                "The opposite — a vertical slice deliberately includes",
                "the editor half, because that's where half of a",
                "Unity feature actually lives (0-2). Avoiding it would",
                "leave you reviewing only a fragment of the change.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Vertical\" means top-to-bottom through a feature, not",
            "sideways through a single layer. In Unity that specifically",
            "means scene wiring plus the scripts that react to it — the",
            "shape 3-5 walked through with ResourceNode, PlayerGatherer,",
            "and CampInventory together.",
          ].join("\n"),
        },
        {
          prompt: [
            "Per this lesson, which two questions should you add to "
              + "the web library's interrogation prompts (6-4) when "
              + "reviewing Unity code?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "\"What must already exist in the scene for this to "
                + "work?\"",
              correct: true,
              feedback: [
                "Yes — this is the one aimed squarely at editor-half",
                "assumptions, the exact blind spot 4-1 named. It surfaces",
                "components, references, and settings the code quietly",
                "depends on.",
              ].join("\n"),
            },
            {
              text: "\"Which lifecycle method does this depend on, and "
                + "what if it hasn't run yet?\"",
              correct: true,
              feedback: [
                "Yes — this surfaces Awake/Start ordering assumptions",
                "(2-2) before they turn into a bug where something reads",
                "a value that hasn't been set up yet.",
              ].join("\n"),
            },
            {
              text: "\"Could this be written in half the lines?\"",
              correct: false,
              feedback: [
                "That's a real interrogation prompt, but it's already",
                "part of the web library's general bank (6-4) — it works",
                "the same on any codebase and isn't a Unity-specific",
                "addition.",
              ].join("\n"),
            },
            {
              text: "\"What are the three weakest points of this code?\"",
              correct: false,
              feedback: [
                "Also a real prompt from the web library's bank (6-4),",
                "and also not Unity-specific — it applies identically",
                "whether the code is a React component or a MonoBehaviour.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The general-purpose interrogation prompts (explain it,",
            "find the weak points, enumerate failing inputs) don't",
            "change for Unity. The two new questions target exactly",
            "what's new about Unity code: it depends on scene state and",
            "an engine-driven call order that a plain script never has.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI just finished a Unity feature. The console shows",
            "zero errors after the change. Per 4-3's two gates, "
              + "extended in this lesson, is that enough to accept it?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "No — that's gate one only; you still need Play-mode "
                + "evidence that it behaves correctly",
              correct: true,
              feedback: [
                "Right. A clean compile only proves the C# is legal —",
                "gate one. Gate two is behavior in Play mode, and this",
                "lesson's walkthrough treated it as the only thing that",
                "actually proves the feature matches the brief.",
              ].join("\n"),
            },
            {
              text: "Yes — a clean console after a change means it works",
              correct: false,
              feedback: [
                "A clean console after compiling only means gate one",
                "passed. 4-1's knockback script also compiled clean and",
                "still threw a NullReferenceException the moment it ran",
                "against the real scene. Gate two is a separate check.",
              ].join("\n"),
            },
            {
              text: "Yes, as long as the AI also explained the change "
                + "clearly",
              correct: false,
              feedback: [
                "A clear explanation is generated text, same as the",
                "code — it's useful for interrogation, but it isn't",
                "proof of behavior. Only running the feature in Play",
                "mode and checking the result against your done-when",
                "list is proof.",
              ].join("\n"),
            },
            {
              text: "No — you'd also need to test it as a second player "
                + "over the network",
              correct: false,
              feedback: [
                "That extra bar is real, but it belongs to multiplayer",
                "features (module 5+), not this single-player example.",
                "For a feature with no networked state, the two gates",
                "from 4-3 are the complete verification bar.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A clean console is gate one — necessary, never sufficient.",
            "This lesson's whole verification point is that Unity",
            "specifically needs Play-mode evidence, because so much of",
            "a feature's correctness depends on editor-half state a",
            "compiler can't see at all.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're three rounds into fixing a Unity bug: each AI "
              + "attempt breaks something the last attempt fixed, and "
              + "the chat is deep. Per this lesson, what does the "
              + "clean-restart move (web library, 6-5) additionally "
              + "need to cover here that it wouldn't in a web app?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Reverting any changed `.unity`/`.prefab` files, not "
                + "just the `.cs` files",
              correct: true,
              feedback: [
                "Exactly. A doom loop in Unity can leave scene or prefab",
                "files mangled alongside the code. The reset has to put",
                "the WHOLE project — both halves — back to last-known-",
                "good, or you're restarting the code while still",
                "standing on a broken scene.",
              ].join("\n"),
            },
            {
              text: "Nothing — resetting the chat and re-briefing is "
                + "identical either way",
              correct: false,
              feedback: [
                "The chat-reset move is identical, but what you're",
                "resetting isn't — a Unity doom loop can corrupt scene",
                "or prefab state too, and a code-only revert would leave",
                "that damage in place.",
              ].join("\n"),
            },
            {
              text: "Deleting the `.meta` files so the project "
                + "regenerates cleanly",
              correct: false,
              feedback: [
                "That's the opposite of 4-4's rule: `.meta` files carry",
                "identity, and deleting them breaks references rather",
                "than fixing anything. A doom-loop reset should never",
                "touch `.meta` files at all.",
              ].join("\n"),
            },
            {
              text: "Switching to a different AI tool entirely",
              correct: false,
              feedback: [
                "The web library's fix for a doom loop is a fresh chat",
                "with a fresh brief describing the desired end state —",
                "not a tool swap. Nothing about Unity changes that; it",
                "just adds scene files to what \"last-known-good\" covers.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The doom-loop mechanics and exit (3-strikes, clean restart)",
            "are unchanged from the web library. The Unity-specific",
            "addition is scope: reverting to last-known-good has to",
            "include scene and prefab files, since those can end up just",
            "as mangled as the code after several failed attempts.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Brief, run, and grade a real Unity feature",
      estMinutes: 20,
      scenario: [
        "Time to run all five moves on something real in your own",
        "game — not the Foxfire example, yours. Pick one small",
        "feature you actually want, write it up as a context-rich",
        "brief, hand it to your AI, and grade what comes back against",
        "your own list instead of a feeling.",
      ].join("\n"),
      steps: [
        "Pick one small feature for your own project — something"
          + " that touches a GameObject or script you already have,"
          + " not a brand-new system. Small enough to slice into"
          + " one reviewable step.",
        "Write the brief using this lesson's shape: What, Why, "
          + "Scene context (the relevant GameObject's exact "
          + "components, any tuned values, your Unity and package "
          + "versions), Done-when, and Don't-touch. Pull the "
          + "component list straight from the Inspector — don't "
          + "reconstruct it from memory.",
        "Hand the brief to your AI tool and let it write the "
          + "change.",
        "Before pressing Play, ask it: \"what must already exist in "
          + "the scene for this to work, and which lifecycle method "
          + "does it depend on?\" Check the answer against what you "
          + "actually see in your Inspector.",
        "Check gate one (console clean after compiling) and then "
          + "gate two (run it in Play mode and watch it happen). "
          + "Note the exact evidence for each — not \"it worked,\" "
          + "but what you saw.",
        "Grade the result against your own Done-when list, "
          + "item by item, the way the walkthrough's last message "
          + "did. Mark each item met or not — don't round up.",
      ],
      checklist: [
        {
          id: "scene-context",
          text: "My brief stated the relevant GameObject's exact "
            + "current components, pulled from the Inspector",
        },
        {
          id: "asked-scene-question",
          text: "I asked what the code assumes exists in the scene "
            + "before pressing Play",
        },
        {
          id: "two-gates",
          text: "I checked gate one (compiles clean) and gate two "
            + "(behaves correctly in Play mode) separately",
        },
        {
          id: "graded-honestly",
          text: "I graded the result against my own Done-when list, "
            + "item by item, instead of accepting a general 'it works'",
        },
      ],
      reflection: [
        "Which part of the brief did your AI actually use — did",
        "stating the scene context change what it wrote, versus a",
        "version of the same ask with that section left out? That's",
        "the real measure of whether the Unity twist on briefing",
        "earned its keep.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Keep using the web library's brief, slice, review,",
        "interrogate, and verify moves exactly as taught there — this",
        "lesson adds detail, it doesn't replace any of them.",
        "- Every Unity brief gets one extra section the web library",
        "never needed: the relevant GameObject's current components",
        "and your Unity/package versions, pulled from the Inspector,",
        "not from memory.",
        "- Add two questions to your interrogation habit: \"what must",
        "already exist in the scene for this?\" and \"which lifecycle",
        "method does this depend on?\"",
        "- Never call a Unity change verified on a clean compile",
        "alone — gate two is Play-mode evidence, checked against your",
        "own done-when list, not a feeling that it \"seems fine.\"",
      ].join("\n"),
    },
  ],
};
