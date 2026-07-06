// Lesson 0-3 — How to Learn Here (and Your AI as Unity Tutor)
// Module 0: Orientation: From Player to Director
// Assumes ONLY 0-1 and 0-2 (the only lessons before this one):
// the player->director shift and "which half is my problem?"
// (0-1), and Unity's two halves — the code half (.cs files) vs
// the editor half (scenes, prefabs, Inspector values) with the
// diagnostic question "does this bug live in code or in the
// scene?" (0-2). NO C# reading skill yet — module 1 teaches that.
// So nothing in this lesson asks the learner to trace C#; the
// interactive teaches them to read an AI's EXPLANATION, and the
// mission hands the C# to the AI, not the reader.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): the only C#
// shown is the mission's 10-line snippet. It uses nothing but a
// plain class, an int field, a plain method, and int arithmetic
// — no engine APIs, no invented names, nothing that can rot. It
// is deliberately a throwaway teaching class (DayTracker), not a
// Foxfire canon script, so it can't contradict later lessons.
// This lesson also introduces the "The Claude Code way" sidebar
// convention to the learner for the first time.

export default {
  id: "0-3",
  title: "How to Learn Here (and Your AI as Unity Tutor)",
  minutes: 22,
  objectives: [
    "Recognize each drill type here and what skill it trains",
    "Explain why there's no in-browser sandbox for C# — and "
      + "why prediction trains a sharper eye anyway",
    "Use a tutor prompt bank to make any AI explain Unity code, "
      + "including what must exist in the scene",
    "Run a mission in your own Unity project and check the "
      + "result honestly",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI just handed you thirty lines of C#, and you can't",
        "read a word of it yet. That's not a problem — it's the exact",
        "spot this whole course starts from. But it does raise a fair",
        "question: if you can't read the code, how are you supposed to",
        "*learn* from a page full of it?",
        "",
        "This lesson is the answer. It's a tour of the equipment —",
        "the drills you'll do on every page, the reason none of them",
        "make you run C# in your browser, and the handful of prompts",
        "that turn whatever AI you already use into a patient Unity",
        "tutor sitting next to you. Ten minutes here saves you a lot",
        "of confusion across the next forty lessons.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "You're training a reviewer's eye, not a typist's hands",
      body: [
        "In lesson 0-1 you traded the player's seat for the",
        "director's. A director doesn't operate the camera — they",
        "recognize a bad shot and say so. Every drill here builds that",
        "recognition: reading code, predicting what it does, spotting",
        "the one line that's wrong. You're not here to memorize C#",
        "syntax. You're here to look at what the AI produced and know",
        "whether it's right.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The five things a lesson can throw at you",
        "",
        "Most of a lesson is short prose broken up by drills. There",
        "are five kinds, and each one trains a different muscle. Learn",
        "to recognize them and you'll always know what a page is",
        "asking of you.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Drill", "What you do", "The muscle it builds"],
      rows: [
        [
          "**Walkthrough**",
          "Read a listing while the page spotlights it a few "
            + "lines at a time",
          "Following code in order without getting lost",
        ],
        [
          "**Predict-output**",
          "Guess what a snippet prints *before* the answer is "
            + "revealed",
          "Running code in your head — the reviewer's core skill",
        ],
        [
          "**Spot-the-bug**",
          "Click the line you think is broken",
          "Catching the plausible-looking mistake AI tools make",
        ],
        [
          "**Quiz**",
          "Answer a few questions; every wrong answer explains "
            + "itself",
          "Turning recognition into something you can state",
        ],
        [
          "**Mission**",
          "Do a real task in your own Unity project with your AI",
          "The whole skill, on your actual game",
        ],
      ],
      caption: [
        "Every lesson ends with a quiz. Most have one or two of the",
        "others. The bigger lessons end with a mission.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "You may have noticed one familiar tool is missing from that",
        "list: there's no editable box where you press Run and watch",
        "C# execute. That's on purpose, and it's worth being straight",
        "about why.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Why there's no \"press Run\" box for C# here",
      body: [
        "C# for Unity doesn't run in a web browser. Real Unity code",
        "leans on the engine — GameObjects, the scene, physics — none",
        "of which exists on this page. Faking it would teach you a",
        "toy that behaves differently from your actual project, which",
        "is worse than not faking it. So instead of running code, you",
        "*predict* it. The honest version of \"try it\" lives in your",
        "own Unity Editor, which is where the missions send you.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Prediction is the better drill anyway",
        "",
        "Here's the part that sounds like a consolation prize but",
        "isn't. When you press Run and read the output, the machine",
        "did the thinking; you just watched. When you *predict* the",
        "output first and then check, you did the thinking, and the",
        "reveal tells you whether your model of the code was right.",
        "",
        "That second loop is exactly what you do when reviewing an",
        "AI's work: you look at a script, form an expectation of what",
        "it does, and catch it when reality disagrees. A reviewer who",
        "can only recognize a bug *after* running the game is a slow",
        "reviewer. Predicting on paper is how you get fast — so a",
        "wrong prediction here is worth more than a right one. It's",
        "the cheapest place you'll ever find a hole in your",
        "understanding.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "How to actually do a prediction drill",
      body: [
        "Commit to an answer *before* you reveal — out loud, or in",
        "your head, but commit. The wrong choices are written to",
        "match real misunderstandings, so when you miss one, read its",
        "feedback slowly: it names the exact belief that tripped you.",
        "That named misconception is the whole point of the drill.",
        "Guessing to move on wastes the best tool on the page.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Your AI is the tutor this page can't be",
        "",
        "This page can show you a drill, but it can't answer the",
        "follow-up question forming in your head. Your AI can. Any",
        "assistant you already use — the one that writes your game's",
        "code — will also explain that code, line by line, as slowly",
        "as you want, and it never gets impatient.",
        "",
        "The trick is asking well. A vague \"what does this do?\" gets",
        "you a vague paragraph. A specific request gets you a specific",
        "tour. Here's a small bank of prompts worth keeping — the",
        "first two work for any code, and the last two are the *Unity*",
        "twist that plain-C# tutorials never mention.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The tutor prompt bank",
      body: [
        "- **\"Explain this script line by line, in plain English,",
        "assuming I don't know C#.\"** The everyday workhorse.",
        "- **\"What is the one job of this whole file, in a single",
        "sentence?\"** Forces a summary you can sanity-check.",
        "- **\"What must already exist in my Unity scene for this",
        "script to work?\"** The editor half (from 0-2) that the code",
        "alone can't show you.",
        "- **\"If this misbehaves, is it more likely a code problem or",
        "a scene-setup problem?\"** Aims your search at the right half",
        "before you waste an hour in the wrong one.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Those last two prompts are the reason this course exists. In",
        "lesson 0-2 you learned that a Unity game is two halves: the",
        "code half (the `.cs` files your AI reads and writes well) and",
        "the editor half (the scenes, prefabs, and Inspector values it",
        "mostly can't see). A script on its own never tells the whole",
        "story, because the other half is sitting in your Editor.",
        "Asking your AI \"what must exist in the scene?\" drags that",
        "hidden half into the conversation.",
        "",
        "But there's a catch with a tutor who's always confident: it",
        "can be confidently wrong. So the skill isn't just asking — it",
        "is *reading the answer with a slightly raised eyebrow*. Let's",
        "practice that.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "Reading a tutor's answer like a reviewer",
      intro: [
        "This is a real-shaped exchange: you paste a script and ask",
        "your AI to explain it, and this is what comes back. You",
        "can't read C# yet — that's fine. The skill on display is",
        "reading the *explanation* and knowing which parts to trust,",
        "which to pin down, and which to double-check against your",
        "own Editor. The spotlight moves one part at a time.",
      ].join("\n"),
      code: [
        "You: Explain this script in plain English, and tell me",
        "     what must exist in my scene for it to work.",
        "",
        "AI:  Sure! Here's what PlayerGatherer.cs does:",
        "",
        "  1. It runs every frame and checks for the gather key.",
        "  2. When you press it, the fox picks up nearby wood.",
        "  3. The wood total is added to the camp's inventory.",
        "",
        "  For this to work, your scene needs:",
        "  - A Player object with this script attached.",
        "  - A CampInventory somewhere for it to add wood to.",
        "  - The gather key set up in your Input settings.",
        "",
        "  Note: I couldn't see your scene, so I'm assuming the",
        "  CampInventory reference is wired up in the Inspector.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 2],
          title: "You set the terms of the answer",
          text: [
            "You didn't ask \"what does this do?\" You asked for plain",
            "English *and* what the scene needs. That second half is",
            "the Unity-specific prompt from the bank. Because you asked",
            "for it, the answer will cover the editor half — not just",
            "the code.",
          ].join("\n"),
        },
        {
          lines: [6, 8],
          title: "The plain-English summary — trust, but verify later",
          text: [
            "This is the tour you wanted: three sentences, no jargon.",
            "It's probably right, but \"probably\" is the operative word.",
            "You'll confirm it later by reading the code yourself (that",
            "starts in module 1) or by watching the game actually run.",
            "For now, it's a reasonable map, not gospel.",
          ].join("\n"),
        },
        {
          lines: [10, 13],
          title: "The half the code can't show you",
          text: [
            "This is gold, and it only appeared because you asked. A",
            "script needs things *around* it in the scene to function.",
            "This list — a Player with the script attached, a",
            "CampInventory to talk to, an input binding — is your",
            "checklist for the editor half. None of it is visible in",
            "the code itself.",
          ].join("\n"),
        },
        {
          lines: [15, 16],
          title: "The most valuable sentence is the confession",
          text: [
            "\"I couldn't see your scene, so I'm assuming...\" is the",
            "single most useful line in the whole answer. The AI is",
            "flagging exactly where its knowledge stops and your Editor",
            "begins. A tutor that admits what it can't see is one you",
            "can work with — because now you know precisely what to go",
            "check yourself.",
          ].join("\n"),
        },
        {
          lines: [10, 16],
          title: "What a reviewer does next",
          text: [
            "You don't take this on faith. You open your Editor and",
            "check: is the script actually attached? Is the",
            "CampInventory reference filled in, or is it empty? The",
            "explanation gave you a checklist; the reviewer's move is",
            "to walk it. That loop — ask, then verify the half the AI",
            "couldn't see — is this entire course in miniature.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Throughout this course you'll see a sidebar with this exact",
        "title. It's the one place we name a specific tool: Claude",
        "Code paired with the Unity MCP, a connection that lets your",
        "AI read your Editor's scene and even run it. That matters",
        "because it closes the gap the transcript just showed — the AI",
        "no longer has to *assume* your CampInventory is wired; it can",
        "look. Everywhere else the course stays tool-agnostic, and no",
        "mission ever requires this. When the sidebar appears, it's",
        "pointing out where that Editor-seeing power genuinely changes",
        "the job.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Missions happen in your Unity, not in your browser",
        "",
        "The drills build the eye; the missions put it to work on a",
        "real engine. A mission is a short quest you run in an actual",
        "Unity project — yours if you have one, or a throwaway empty",
        "project you spin up just to practice. Each one gives you a",
        "scenario, a few concrete steps with prompts you can copy",
        "straight into your AI, and a checklist you finish by being",
        "honest with yourself.",
        "",
        "You don't need a finished game to start. For most missions,",
        "an empty Unity project and your AI are enough. The point is",
        "to do the thing on a running engine, where the editor half is",
        "real and your predictions get tested for keeps.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Make your AI explain a script — then check its work",
      estMinutes: 12,
      scenario: [
        "You're going to run the whole loop once, on a snippet small",
        "enough to hold in your head. You'll ask your AI to explain",
        "ten lines of C#, then compare its answer to the plain-English",
        "version below — so you learn to grade a tutor, not just",
        "believe one. No Unity project needed for this first one; any",
        "AI chat window will do.",
      ].join("\n"),
      steps: [
        "Paste this exact snippet into your AI tool. It's a tiny "
          + "throwaway class — not from any real game — built so the "
          + "answer is quick to check:\n\n```\npublic class DayTracker"
          + "\n{\n    private int day = 0;\n\n    public int NextDay()"
          + "\n    {\n        day = day + 1;\n        return day;"
          + "\n    }\n}\n```",
        "Ask it to explain, using a prompt from the bank:\n\n```"
          + "\nExplain this C# class in plain English, assuming I "
          + "don't know how to read code. In one sentence, what is "
          + "the one job of this whole file?\n```",
        "Read the AI's answer, then compare it to this plain-English"
          + " version: \"This class remembers a day number that starts"
          + " at 0. Each time its NextDay method is called, it adds 1"
          + " to that number and hands back the new value — so the"
          + " first call returns 1, the next returns 2, and so on.\"",
        "Decide honestly: did the AI's explanation match that? If it"
          + " added confident detail the code doesn't support (say, a"
          + " calendar or a date), that's a confidently-wrong tutor —"
          + " note it. If it matched, you just graded a tutor and it"
          + " passed.",
        "Optional Unity twist: ask the follow-up \"if I put this in a"
          + " Unity project, would anything call NextDay on its own,"
          + " or does other code have to call it?\" and see whether"
          + " the answer squares with what you'd expect.",
      ],
      checklist: [
        {
          id: "pasted-and-asked",
          text: "I pasted the snippet and asked for a plain-English "
            + "explanation and a one-sentence job",
        },
        {
          id: "compared",
          text: "I compared the AI's answer to the provided "
            + "plain-English version",
        },
        {
          id: "graded",
          text: "I decided whether the AI matched, and noted any "
            + "confident detail the code didn't support",
        },
      ],
      reflection: [
        "Was the AI's explanation right, close, or confidently off?",
        "Whichever it was — notice that *you* were the one who",
        "decided. That judgment, not the AI's answer, is the thing",
        "this whole course is teaching you to build.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "This course has no editable box where you press Run and",
            "watch C# execute in the browser. Why not?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Unity's C# depends on the engine and scene, which "
                + "don't exist in a browser — faking it would teach a "
                + "misleading toy",
              correct: true,
              feedback: [
                "Right. Real Unity code leans on GameObjects, the scene,",
                "and physics — none of which exists on a web page. A",
                "fake that behaves differently from your real project",
                "would mislead you, so the course predicts code instead",
                "and sends the hands-on part to your own Editor.",
              ].join("\n"),
            },
            {
              text: "Running code is too dangerous to allow in a "
                + "learning tool",
              correct: false,
              feedback: [
                "It's not a safety issue. Plenty of courses run code",
                "safely in a sandbox. The reason here is specific to",
                "Unity: its C# needs the engine and your scene to mean",
                "anything, and neither is present in a browser.",
              ].join("\n"),
            },
            {
              text: "Reading code is more important than understanding "
                + "what it does",
              correct: false,
              feedback: [
                "Understanding what code *does* is exactly the goal —",
                "that's why prediction drills exist. The missing Run box",
                "isn't a judgment about what matters; it's that Unity C#",
                "can't run meaningfully without the engine around it.",
              ].join("\n"),
            },
            {
              text: "The browser is too slow to compile C# quickly enough",
              correct: false,
              feedback: [
                "Speed isn't the blocker. Even if compiling were",
                "instant, the code would still have no scene, no",
                "GameObjects, and no engine to act on — so the result",
                "wouldn't reflect your real project.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The honest reason is dependency, not danger or speed:",
            "Unity C# only means something with the engine and a scene",
            "around it, and those live in your Editor, not a browser.",
            "So the course trains prediction on the page and pushes the",
            "real \"try it\" into missions you run in Unity.",
          ].join("\n"),
        },
        {
          prompt: [
            "In a predict-output drill you commit to an answer, reveal",
            "it, and find out you were *wrong*. According to this",
            "lesson, what did that just get you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The cheapest possible look at a hole in your "
                + "understanding — arguably worth more than a right "
                + "guess",
              correct: true,
              feedback: [
                "Exactly. A wrong prediction on paper exposes a flawed",
                "mental model at zero cost, and the wrong-choice feedback",
                "names the exact misconception. Finding that gap here is",
                "far cheaper than finding it after your game ships the",
                "bug.",
              ].join("\n"),
            },
            {
              text: "Nothing useful — you should reset and keep guessing "
                + "until you get it right",
              correct: false,
              feedback: [
                "Guessing to reach a green checkmark throws away the",
                "drill's whole value. The miss is the signal: its",
                "feedback tells you which belief was wrong, which is the",
                "thing you actually came to learn.",
              ].join("\n"),
            },
            {
              text: "Proof that the drill was too hard and should be "
                + "skipped",
              correct: false,
              feedback: [
                "A miss isn't a sign the drill is broken — it's the",
                "drill working. Surfacing a wrong assumption is the",
                "point; the point isn't a perfect score on the first",
                "pass.",
              ].join("\n"),
            },
            {
              text: "A reason to go run the code to see the real answer",
              correct: false,
              feedback: [
                "The real answer is already revealed, with an",
                "explanation of why. And for Unity C# you can't just run",
                "it in the browser anyway. The value is in reading *why*",
                "you were wrong, not in re-running it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Prediction trains the reviewer's eye precisely because a",
            "miss is informative: it pinpoints a wrong assumption while",
            "it's still free to fix. The named misconception in the",
            "feedback is the lesson — a wrong guess you read carefully",
            "beats a lucky right one.",
          ].join("\n"),
        },
        {
          prompt: [
            "You asked your AI to explain a Unity script, and it",
            "finished with: \"I couldn't see your scene, so I'm",
            "assuming the CampInventory reference is wired up in the",
            "Inspector.\" How should you read that sentence?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "As the most useful line in the answer — it marks "
                + "exactly what you must go check in your Editor",
              correct: true,
              feedback: [
                "Yes. That sentence draws the line between what the AI",
                "knows (the code) and what it can't see (your scene, the",
                "editor half from 0-2). It hands you a precise thing to",
                "verify: open the Editor and confirm that reference is",
                "actually filled in.",
              ].join("\n"),
            },
            {
              text: "As a sign the AI failed and you should ask a "
                + "different tool",
              correct: false,
              feedback: [
                "The opposite — a tutor that admits the edge of its",
                "knowledge is more trustworthy, not less. It can't see",
                "your scene because no code-reading AI can; flagging that",
                "honestly is exactly what you want it to do.",
              ].join("\n"),
            },
            {
              text: "As boilerplate you can ignore — the explanation "
                + "above it is what matters",
              correct: false,
              feedback: [
                "That line is the least ignorable part. The explanation",
                "covers the code half; this sentence points at the",
                "editor half, which is where a huge share of \"it doesn't",
                "work\" problems actually live.",
              ].join("\n"),
            },
            {
              text: "As the AI telling you the script has a bug in it",
              correct: false,
              feedback: [
                "It's not claiming a bug. It's saying part of the answer",
                "depends on scene setup it can't observe. The script",
                "might be perfect; whether it *works* also depends on",
                "wiring only you can check.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A code-reading AI is blind to your editor half by nature.",
            "When it says so out loud, it's not failing — it's handing",
            "you a targeted checklist. The reviewer's move is to take",
            "that flagged assumption and verify it in the Editor, which",
            "is the loop the walkthrough demonstrated.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Treat every prediction drill as a real test: **commit to an",
        "answer before you reveal**, and when you miss, read the",
        "feedback for the named misconception. The miss is the lesson.",
        "- Keep the **tutor prompt bank** within reach. \"Explain this",
        "line by line, assuming I don't know C#\" and \"what must exist",
        "in my scene for this to work?\" turn any AI into a Unity",
        "tutor.",
        "- Read a tutor's answer with a **raised eyebrow**. Trust the",
        "plain-English summary as a map, but hunt for the sentence",
        "where it admits what it couldn't see — then go check that in",
        "your Editor.",
        "- Do the **missions on a real engine**, even a throwaway empty",
        "project. The drills sharpen the eye; only your own Unity",
        "tests whether the editor half is actually wired the way the",
        "AI assumed.",
      ].join("\n"),
    },
  ],
};
