// Lesson 0-1 — From Player to Director
// Module 0: Orientation. The FIRST lesson in the course —
// assumes nothing. The learner is a "vibe game dev" who builds
// Unity games by prompting AI and cannot yet read C#. Every term
// is defined at first use. No C# is shown (module 1 starts that);
// the one interactive is a text-lang timeline of the falling-fox
// dilemma. No mission (per curriculum brief). Ends with the
// required "## When you're driving" block.

export default {
  id: "0-1",
  title: "From Player to Director",
  minutes: 14,
  objectives: [
    "Say why reading Unity code still matters when the AI "
      + "writes all of it",
    "Name the three ways games break that web apps don't: "
      + "feel, frames, and state across machines",
    "Describe what 'directing' an AI means for a game dev — "
      + "and what this course hands off to Course 1",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You typed \"give me a script that moves my fox with WASD,\"",
        "and thirty lines of code appeared. You pasted them in, the",
        "editor showed no red errors, you pressed Play — and your fox",
        "dropped straight through the ground and kept falling into the",
        "void.",
        "",
        "So you told the AI, \"the character falls through the floor,",
        "fix it.\" It apologized, rewrote something, and handed you a",
        "new version. You pressed Play again. Still falling. A third",
        "round. Still falling. Nothing on your screen tells you why,",
        "and the AI is now cheerfully guessing.",
        "",
        "That loop — ask, paste, still broken, ask again — is where",
        "most people building games with AI get stuck. This course is",
        "about climbing out of it, and the way out is not learning to",
        "write the code yourself.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "A few words, defined once",
      body: [
        "**Unity** is the program you build the game in — the thing you",
        "press Play inside. **C#** (say \"C-sharp\") is the programming",
        "language Unity games are written in; it's what your AI hands",
        "you. **The engine** is Unity's machinery running underneath —",
        "gravity, collisions, the 60-times-a-second heartbeat — the",
        "part you don't write but always answer to. You'll meet all",
        "three properly over the next few lessons; for now, just the",
        "names.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading beats writing, and here's why",
        "",
        "You are not here to become a programmer. You're here to become",
        "the person in the room who can *see* what went wrong. Those are",
        "different jobs, and the second one is the one that gets your",
        "game shipped.",
        "",
        "When your fox falls through the floor, someone who can read the",
        "script glances at it and thinks: *this moves the fox by setting",
        "its position directly, but it never told the engine to respect",
        "the ground.* They don't rewrite anything. They recognize what",
        "the code is doing and what it's missing — and then tell the AI",
        "exactly what to fix instead of begging it to guess.",
        "",
        "That recognition is the entire skill. The AI is a fast,",
        "confident, occasionally wrong writer. You are the reader who",
        "catches it. A writer with no reader ships bugs.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why not just get better at prompting?",
      body: [
        "Better prompts help, but they can't replace reading. When the",
        "AI is wrong, the only way to know *how* it's wrong — and to",
        "say something more useful than \"still broken\" — is to look at",
        "what it wrote and understand it. Prompting is talking; reading",
        "is listening. You need both, and games punish you hardest for",
        "skipping the listening.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Games break in ways websites never do",
        "",
        "If you've built web apps with AI before, you've earned real",
        "instincts — but games will surprise you, because they fail",
        "along three axes a website doesn't have.",
        "",
        "**Feel.** A web form is either right or wrong. A game can be",
        "*technically working and still bad*: the fox moves, but it",
        "floats like it's on ice, or the jump feels mushy, or the",
        "camera lags a beat behind. No error message fires. Nothing is",
        "\"broken.\" It just feels wrong, and only a human pressing Play",
        "can judge it.",
        "",
        "**Frames.** A game redraws itself around sixty times every",
        "second, and a surprising number of bugs live in that heartbeat",
        "— something that should happen once happens every frame, or",
        "movement that's smooth on your fast machine turns into a blur",
        "on someone else's. Timing is a whole category of problem here",
        "that a mostly-static web page never has to think about.",
        "",
        "**State across machines.** Foxfire Valley — the game you'll",
        "follow all course — is co-op for up to eight players. That's",
        "eight separate computers each running the game, all needing to",
        "agree on one shared truth: how much health the camp has, which",
        "resources were gathered, where every fox is standing. When",
        "they disagree, one player sees a wall the others don't. The",
        "web has nothing quite this cruel.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "This is why the course is shaped the way it is",
      body: [
        "Feel, frames, and shared state are exactly the things an AI",
        "writing code can't feel, can't time-test, and can't see across",
        "machines. That gap is the whole reason a reader is worth so",
        "much in game dev — and it's why later modules spend real time",
        "on the engine's heartbeat (module 2) and on multiplayer",
        "(modules 5 and 6).",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## You're the director, not the camera operator",
        "",
        "Picture a film director on set. They don't operate the camera,",
        "hang the lights, or run the sound board — and they couldn't do",
        "each job as well as the specialists. What they *do* need is to",
        "know what each department is responsible for, so that when a",
        "shot looks wrong they can say \"the key light is too hard\"",
        "instead of \"something's off, everyone try again.\"",
        "",
        "That's your job now. Your AI is the crew — it operates the",
        "camera, rigs the lights, writes the code. You direct. You don't",
        "hand-write the C#, but you know what the movement code is",
        "supposed to do, what the engine handles, and what lives in",
        "Unity's visual editor (the drag-things-around side you'll meet",
        "in lesson 0-2). Knowing the departments is what lets you give a",
        "note precise enough to act on.",
        "",
        "Where the analogy frays: a film director trusts the gaffer to",
        "get the lighting right without checking every bulb. You can't",
        "fully trust your crew — the AI will confidently wire something",
        "wrong and report success. So a director of AI is also the",
        "quality inspector, reviewing the crew's work, not just calling",
        "for it. That inspecting eye is what these lessons build.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Let's replay the falling fox as a director would see it — not",
        "as thirty lines of code (you can't read those yet, and that's",
        "fine), but as a sequence of moments. Watch where the director",
        "would stop and point.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "The falling fox, seen by a director",
      intro: [
        "This is the story of one bug, told as a timeline. No code —",
        "just what happened, in order. Each step asks the question a",
        "director would ask at that moment.",
      ].join("\n"),
      code: [
        "1. You prompt: \"move my fox with WASD.\"",
        "2. The AI writes a movement script and you paste it in.",
        "3. Unity shows no red errors. The code is accepted.",
        "4. You press Play.",
        "5. The fox drops through the ground, falling forever.",
        "6. You say: \"it falls through the floor, fix it.\"",
        "7. The AI rewrites the script and apologizes.",
        "8. You press Play. The fox still falls.",
        "9. Rounds 3, 4, 5. Same fall. The AI keeps guessing.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 2],
          title: "A note handed to the crew",
          text: [
            "You gave the crew a direction and they produced something.",
            "This part works fine — the AI is a fast writer. Nothing has",
            "gone wrong *yet*. The trouble is that you accepted the work",
            "without being able to read it, so you're trusting blind.",
          ].join("\n"),
        },
        {
          lines: [3, 3],
          title: "\"No red errors\" is a trap, not a green light",
          text: [
            "No errors means only that the code is grammatically valid —",
            "the computer accepts the sentences. It says nothing about",
            "whether the fox behaves. A director learns fast that \"it",
            "compiled\" and \"it works\" are two completely different",
            "claims. (Lesson 0-3 pulls this apart properly.)",
          ].join("\n"),
        },
        {
          lines: [4, 5],
          title: "The department that got ignored",
          text: [
            "Play mode is the only judge of feel and behavior. The fox",
            "falls because the movement code sets the fox's position",
            "directly and never asks the engine's physics department to",
            "keep it on the ground. A reader recognizes that gap on",
            "sight; a guesser can't. You don't need to write the fix —",
            "you need to *name* the missing piece.",
          ].join("\n"),
        },
        {
          lines: [6, 8],
          title: "\"Fix it\" is a note no crew can act on",
          text: [
            "\"It falls, fix it\" is the film equivalent of \"something's",
            "off, everyone try again.\" It gives the AI nothing to aim",
            "at, so it changes something at random and hopes. A director",
            "who could read the script would instead say: \"this moves",
            "the fox without physics — make it respect collisions.\"",
          ].join("\n"),
        },
        {
          lines: [9, 9],
          title: "The doom loop, and the way out",
          text: [
            "This spiral — ask, still broken, ask again — is the *doom",
            "loop*: rounds of blind guessing that drift further from a",
            "fix. The exit isn't a better apology from the AI. It's a",
            "human who can read what's there, see what's missing, and",
            "give one precise note. Building that human is what the rest",
            "of this course does.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## What this course teaches — and what it doesn't",
        "",
        "This course makes you a fluent *reader* of the things that are",
        "special about games. In plain terms, you'll learn to read the",
        "C# your AI writes, understand the engine's rules (when your",
        "code runs and who runs it), see the two halves of a Unity",
        "project — code and the visual editor — reason about multiplayer",
        "where many machines share one truth, and read the Steam code",
        "that ships your game to players. Every example comes from",
        "Foxfire Valley, so it builds into one real game, not scattered",
        "toys.",
        "",
        "Here's the honest boundary. There's a second, universal set of",
        "AI-driving skills that isn't specific to games: writing a brief",
        "the AI can follow, slicing a big job into small ones, reviewing",
        "a change before you accept it, escaping the doom loop. Those",
        "live in our other course — the web library — and this course",
        "does **not** re-teach them. Lesson 4-5 is the bridge: it points",
        "you there and shows the Unity-flavored version. You never need",
        "the web course as a prerequisite; it's the fuller drill if you",
        "want it.",
        "",
        "So: universal driving skills, over there. The game-specific",
        "reading eye, right here. Together they're what turns \"paste and",
        "pray\" into directing.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check your bearings",
      questions: [
        {
          prompt: [
            "You paste an AI-written script, Unity shows no red errors,",
            "and you press Play — but the fox behaves wrong. Based on",
            "this lesson, what does \"no red errors\" actually tell you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Only that the code is grammatically valid — not "
                + "that it behaves correctly",
              correct: true,
              feedback: [
                "Right. \"No errors\" means the computer accepts the",
                "sentences, nothing more. Whether the fox actually moves",
                "the way you want is a separate question that only",
                "pressing Play can answer — which is exactly why a",
                "reader's eye matters.",
              ].join("\n"),
            },
            {
              text: "That the feature works and you can move on",
              correct: false,
              feedback: [
                "This is the trap the lesson warns about. \"It compiled\"",
                "and \"it works\" are two different claims. The fox falling",
                "through the floor is proof: no error fired, yet the",
                "behavior is wrong.",
              ].join("\n"),
            },
            {
              text: "That the AI understood your prompt correctly",
              correct: false,
              feedback: [
                "A clean compile says nothing about intent. The AI can",
                "perfectly, grammatically write code that does the wrong",
                "thing — a valid sentence that means something you didn't",
                "ask for.",
              ].join("\n"),
            },
            {
              text: "That there are no bugs in the script",
              correct: false,
              feedback: [
                "Errors and bugs aren't the same. An error stops the code",
                "from being accepted at all; a bug is accepted code that",
                "misbehaves. The falling fox is a bug living inside code",
                "with zero errors.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The gap between \"compiles\" and \"works\" is the reason this",
            "whole course exists. A clean compile is the lowest bar — it",
            "only confirms the grammar. Judging behavior needs a human",
            "who reads the code and watches it run. Lesson 0-3 returns to",
            "this directly.",
          ].join("\n"),
        },
        {
          prompt: [
            "A friend says: \"AI writes all my Unity code now, so I don't",
            "need to understand any of it.\" What's the strongest reply",
            "from this lesson?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "When the AI is wrong, only a reader can tell how — "
                + "and give a note precise enough to fix it",
              correct: true,
              feedback: [
                "Exactly the director's point. You don't write the code,",
                "but you have to read it, because \"still broken, try",
                "again\" keeps you in the doom loop. Recognizing what's",
                "wrong is what lets you direct the fix.",
              ].join("\n"),
            },
            {
              text: "They're right — reading code is obsolete now that AI "
                + "writes it",
              correct: false,
              feedback: [
                "This is the belief the whole lesson pushes against. A",
                "confident writer with no reader ships bugs. The falling",
                "fox never gets fixed by asking a guesser to guess again.",
              ].join("\n"),
            },
            {
              text: "They need to learn to write C# by hand before "
                + "trusting the AI",
              correct: false,
              feedback: [
                "The course explicitly isn't about hand-writing C#. The",
                "goal is *reading* and directing, not becoming a",
                "programmer. Writing it yourself is a different, larger",
                "job you don't need for this.",
              ].join("\n"),
            },
            {
              text: "They should switch to a different AI tool",
              correct: false,
              feedback: [
                "Any AI tool, however good, is a confident writer that's",
                "sometimes wrong. Swapping tools doesn't remove the need",
                "for a reader who can catch it — that's a skill in you,",
                "not the tool.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The director metaphor is the answer: you direct the crew,",
            "you don't replace it. But directing requires knowing what",
            "each department does well enough to give an actionable note.",
            "Reading is how you earn that, and it's the skill these",
            "lessons build.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which of these is a way games break that a mostly-static web",
            "page usually doesn't have to worry about?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "Feel — it runs with no errors but moves floaty or "
                + "mushy, and only a human can judge it",
              correct: true,
              feedback: [
                "Yes. Feel is judged, not compiled. Code can be valid and",
                "still feel wrong, and no error message will ever tell you",
                "so — a human at the controls has to notice.",
              ].join("\n"),
            },
            {
              text: "State across machines — eight players' computers "
                + "must agree on one shared truth",
              correct: true,
              feedback: [
                "Yes. Foxfire's co-op means many machines running the",
                "game at once, all needing to agree on the camp's health",
                "and where each fox stands. Disagreement is a whole class",
                "of bug the web rarely faces this sharply.",
              ].join("\n"),
            },
            {
              text: "Frames — the same action wrongly repeats sixty times "
                + "a second, or runs at different speeds per machine",
              correct: true,
              feedback: [
                "Yes. The sixty-times-a-second heartbeat is a category of",
                "timing bug all its own — something meant to happen once",
                "happening every frame, or motion that's fine on a fast",
                "machine and a blur on a slow one.",
              ].join("\n"),
            },
            {
              text: "A typo in a word that shows up on screen",
              correct: false,
              feedback: [
                "A visible typo is just as possible on a web page — it's",
                "not special to games. The three game-specific axes are",
                "feel, frames, and state across machines. This one belongs",
                "to both worlds equally.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Feel, frames, and state across machines are the three axes",
            "the lesson names — and they're exactly what an AI writing",
            "code can't feel, can't time-test, and can't see across",
            "computers. A plain typo isn't game-specific; it happens",
            "anywhere text appears.",
          ].join("\n"),
        },
        {
          prompt: [
            "This course teaches you to read Unity's C#, the engine's",
            "rules, and multiplayer. Where do the *universal* AI-driving",
            "skills — writing briefs, reviewing changes, escaping doom",
            "loops — live?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "In the other course (the web library); lesson 4-5 "
                + "bridges to them, and they're never a prerequisite",
              correct: true,
              feedback: [
                "Right, and the lesson says it plainly. The universal",
                "driving playbook lives in the web library; lesson 4-5",
                "points you there with the Unity-flavored version. You",
                "never have to take that course first — it's the fuller",
                "drill if you want it.",
              ].join("\n"),
            },
            {
              text: "They're taught again from scratch here, so you can "
                + "ignore the other course",
              correct: false,
              feedback: [
                "The lesson is explicit that this course does *not*",
                "re-teach the universal skills. It hands them off to the",
                "web library and bridges via lesson 4-5, rather than",
                "duplicating them.",
              ].join("\n"),
            },
            {
              text: "You must finish the web course before you're allowed "
                + "to start this one",
              correct: false,
              feedback: [
                "The web course is never a prerequisite. This course",
                "stands on its own; the other one is offered as the fuller",
                "drill on the universal skills, not a gate you must pass",
                "first.",
              ].join("\n"),
            },
            {
              text: "Nowhere — driving skills aren't part of learning game "
                + "dev",
              correct: false,
              feedback: [
                "They very much are — directing the AI *is* the point.",
                "They simply live in a different course because they're",
                "not game-specific, and lesson 4-5 connects the two.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The honest boundary is worth remembering: game-specific",
            "reading lives here; the universal driving playbook lives in",
            "the web library and is bridged, not duplicated, by lesson",
            "4-5. Knowing where each half lives keeps you from hunting",
            "for the wrong thing in the wrong place.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Treat **\"no red errors\" as the starting line, not the finish**",
        "— it means the code was accepted, not that it works. Always",
        "press Play and judge the behavior with your own eyes.",
        "- When something's wrong, **give a note, not a groan.** Replace",
        "\"it's broken, fix it\" with the most specific thing you can see:",
        "*where* it breaks, *what* you expected, *what* happened instead.",
        "- If you've asked the AI to fix the same thing three times and",
        "it's still broken, **stop — you're in a doom loop.** Slow down,",
        "read what's actually there (the next lessons teach you how), and",
        "aim one precise note instead of another blind round.",
        "- Keep the **director's stance**: you don't write the code, but",
        "you own knowing what each part is *supposed* to do — the movement",
        "script, the engine, the editor. That's what makes your notes",
        "worth acting on.",
      ].join("\n"),
    },
  ],
};
