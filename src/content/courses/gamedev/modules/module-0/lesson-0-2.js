// Lesson 0-2 — The Two Halves of Unity
// Module 0: Orientation: From Player to Director
// Comes BEFORE all of module 1, so it assumes ONLY lesson 0-1:
// the player-to-director shift, that games fail differently from
// web apps (feel, frames, state across machines), and what this
// course covers. The learner CANNOT read C# yet — module 1 is
// still ahead. So every C# symbol here is introduced at pure
// recognition level with a plain-English gloss, never assuming
// the reader can parse the code. No prior knowledge of
// MonoBehaviour, colliders, [SerializeField], the Inspector's
// mechanics, or references is assumed; each is named and defined
// in one plain sentence at first use.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): the C# script
// shown uses only real Unity APIs — MonoBehaviour, Transform,
// Collider, OnTriggerEnter, Transform.Rotate — and it is presented
// as a listing to READ, never executed. The hierarchy and
// Inspector "listings" are drawn as annotated text per the
// addendum's editor-half conventions; the prose says plainly that
// in the real editor you'd see these as panels, not text.
// Ground truth: Unity 6.

export default {
  id: "0-2",
  title: "The Two Halves of Unity",
  minutes: 22,
  objectives: [
    "Explain that a Unity game is two halves: C# scripts plus "
      + "editor state (scenes, prefabs, wired-up values)",
    "Name which half your AI can read well and which it is "
      + "mostly blind to",
    "Ask the golden question of any bug: does this live in the "
      + "code or in the scene?",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Here's a scene you'll live through more than once. You ask",
        "your AI to fix a door that won't open. It reads your script,",
        "finds a real mistake, rewrites it, and says \"fixed.\" You",
        "press Play. The door still won't open. Nothing changed. The",
        "AI was confident, the code looks right, and you're stuck.",
        "",
        "This is the single most common way AI game dev goes sideways,",
        "and it almost always comes down to one fact nobody told you:",
        "a Unity game isn't one thing. It's **two halves that live in",
        "two different places** — and your AI can see one of them",
        "clearly and the other barely at all. Once you can tell the",
        "halves apart, that maddening \"it fixed it but nothing",
        "changed\" moment turns into a five-second diagnosis.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is lesson two, before you read any code",
      body: [
        "You could learn to read C# for a month and still be stumped",
        "by the door, because half the time the door isn't a code",
        "problem at all. The split between the two halves is the",
        "mental map that everything else in this course hangs on. Get",
        "it now, in plain English, and every later lesson has a place",
        "to land.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A recipe is not a kitchen",
        "",
        "Think about the difference between a recipe and the kitchen",
        "it's cooked in. The recipe is a list of instructions:",
        "*sauté the onions in the pan, then add them to the pot.* It's",
        "precise, it's portable, you can email it to a friend. But the",
        "recipe is not dinner. Dinner also needs the actual kitchen —",
        "a pan sitting on the stove, the stove plugged in, onions in",
        "the drawer. A flawless recipe makes nothing if there's no pan",
        "on the burner.",
        "",
        "A Unity game is exactly this pair. The **recipe** is the C#",
        "scripts: text files full of instructions, like *when the",
        "player touches the door, rotate it open.* The **kitchen** is",
        "everything you set up visually inside the Unity editor — which",
        "objects exist, what parts they're built from, and which pieces",
        "are plugged into which. Both halves have to be right, or the",
        "door just sits there.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "The two halves, named",
      body: [
        "**The code half** = your `.cs` files (C# scripts). Instructions",
        "written as text. This is what people usually mean by \"the",
        "code.\"",
        "",
        "**The editor half** = everything you arrange inside Unity and",
        "it saves for you: the **scene** (the arrangement of objects",
        "in a level), the objects' parts, and the values and",
        "connections you set by hand. It isn't written in your scripts",
        "— it's stored in the project as saved editor state.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The half your AI can read, and the half it can't",
        "",
        "Here's why the distinction is urgent rather than academic.",
        "Your AI tool is, at heart, a text reader and text writer.",
        "The code half *is* text — clean, self-contained `.cs` files —",
        "so the AI reads and writes it fluently. That's the half it's",
        "genuinely good at.",
        "",
        "The editor half is a different story. When you drag things",
        "together in Unity, the result gets saved in a dense, machine-",
        "generated format the AI usually never sees and couldn't",
        "comfortably read if it did. So your AI is mostly **blind to",
        "the kitchen.** It can rewrite the recipe perfectly while",
        "having no idea there's no pan on the stove — which is the",
        "source of a huge share of \"the AI fixed it but nothing",
        "changed.\"",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "\"Fixed it, nothing changed\" is a location clue",
      body: [
        "When your AI confidently edits the code and the behavior",
        "doesn't budge, that's not usually the AI being wrong. It's a",
        "signal that the real problem is in the **editor half** — the",
        "half the AI can't see. The unchanged behavior is telling you",
        "you're looking in the wrong half.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## One door, traced across both halves",
        "",
        "Let's make this concrete with the door. Here's the recipe —",
        "the whole script. You can't read C# yet, and you don't need",
        "to; just follow the plain-English notes. The point isn't the",
        "syntax, it's noticing how much of this script quietly depends",
        "on things that live in the *other* half.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "DoorTrigger.cs — the code half",
      code: [
        "public class DoorTrigger : MonoBehaviour",
        "{",
        "    public Transform doorHinge;",
        "    public float openAngle = 90f;",
        "",
        "    void OnTriggerEnter(Collider other)",
        "    {",
        "        doorHinge.Rotate(0f, openAngle, 0f);",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: "Names this script `DoorTrigger`. `MonoBehaviour` "
            + "just means \"this is a script Unity can attach to an "
            + "object in a scene\" — more in module 2.",
        },
        {
          line: 3,
          text: "A slot the script needs filled: *which* object is "
            + "the hinge to swing? It's blank in the code — someone "
            + "must plug in the answer in the editor half.",
        },
        {
          line: 6,
          text: "Plain English: \"when something enters my trigger "
            + "zone, run the lines below.\" A trigger zone is an "
            + "editor-half part, not something written here.",
        },
        {
          line: 8,
          text: "The actual action: rotate the hinge open by "
            + "`openAngle` degrees. This is the one line that does "
            + "the visible work.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Read as a recipe, it's sensible: when something enters the",
        "door's zone, swing the hinge open by 90 degrees. But notice",
        "the two quiet dependencies. Line 3 has an empty slot —",
        "`doorHinge` — that the code never fills; it just assumes",
        "*someone* will point it at the real hinge. And line 6 only",
        "runs if a **trigger zone** actually exists on this object.",
        "Neither is written in the script. Both live in the kitchen.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Two kitchen parts this recipe needs",
      body: [
        "**A trigger zone** (Unity calls it a *trigger collider*): an",
        "invisible sensor volume attached to an object that quietly",
        "notices when something enters it. No trigger zone, and line 6",
        "of the script never fires — nothing is watching the doorway.",
        "",
        "**A wired reference**: the act of dragging the real hinge",
        "object into that empty `doorHinge` slot, by hand, in the",
        "editor. Until you do, the slot holds *nothing*, and the",
        "script has no hinge to rotate.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Now the other half — the kitchen. In Unity you'd see this as",
        "panels you click through, but we can write it out as an",
        "indented list. This is the **hierarchy**: the objects in the",
        "scene, with their parts and the values set on them. Read it",
        "the way you'd read a stage: what's on the stage, and what's",
        "plugged into what.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "The editor half of the same door, wired correctly",
      intro: [
        "Six passes over the scene's setup. Notice that not one of",
        "these facts appears anywhere in the `.cs` file — this is a",
        "whole half of the game the script can't show you.",
      ].join("\n"),
      code: [
        "Scene: FoxfireCamp",
        "  Fox (the player)",
        "  Gatehouse",
        "    DoorFrame",
        "      DoorHinge        <- the object that swings",
        "      DoorTriggerZone",
        "",
        "Selected: DoorTriggerZone",
        "  Transform",
        "    position: (0, 1, 4)",
        "  Box Collider",
        "    isTrigger: true",
        "  DoorTrigger (script)",
        "    doorHinge: DoorHinge",
        "    openAngle: 90",
      ].join("\n"),
      steps: [
        {
          lines: [1, 6],
          title: "The hierarchy: what's actually on the stage",
          text: [
            "This tree is the scene's cast list. `FoxfireCamp` is the",
            "scene; indented under it are the objects in it — the",
            "`Fox`, the `Gatehouse`, and inside the gatehouse a",
            "`DoorFrame` holding a `DoorHinge` and a `DoorTriggerZone`.",
            "Indentation means \"lives inside.\" None of these names",
            "were in the script; they exist only because someone",
            "placed them here in the editor.",
          ].join("\n"),
        },
        {
          lines: [5, 5],
          title: "The hinge is a real object, not code",
          text: [
            "`DoorHinge` is the thing that will physically swing. It's",
            "an object sitting in the scene — you could click it, move",
            "it, delete it. The script's line 8 said \"rotate the",
            "hinge,\" but *this* is the hinge it meant, and the script",
            "has no way to know it exists until someone connects them.",
          ].join("\n"),
        },
        {
          lines: [8, 10],
          title: "Selecting an object shows its parts",
          text: [
            "Click `DoorTriggerZone` and you see what it's built from —",
            "its list of parts, called **components**. The first,",
            "`Transform`, every object has: it's just where the object",
            "sits in the world. Think of components as the parts bolted",
            "onto one object; the object is the sum of its parts.",
          ].join("\n"),
        },
        {
          lines: [11, 12],
          title: "The trigger zone the recipe was counting on",
          text: [
            "Here's the trigger zone in the flesh: a `Box Collider`",
            "part with `isTrigger: true`. That box-shaped sensor is",
            "exactly what makes line 6 of the script — \"when something",
            "enters my trigger zone\" — able to fire. Remove this part,",
            "or flip `isTrigger` to false, and the code is perfect but",
            "the doorway is unwatched. Pure editor-half failure.",
          ].join("\n"),
        },
        {
          lines: [13, 14],
          title: "The wired reference: the slot is filled",
          text: [
            "The `DoorTrigger (script)` part is our recipe, now attached",
            "to this object. Under it, `doorHinge: DoorHinge` is the",
            "slot from line 3 — and it's filled in, pointing at the",
            "real `DoorHinge` object above. Someone dragged the hinge",
            "into that slot by hand. *This connection is the whole",
            "ballgame,* and it lives entirely in the editor half.",
          ].join("\n"),
        },
        {
          lines: [14, 14],
          title: "Now picture the same line reading: None",
          text: [
            "Imagine this line said `doorHinge: None` instead — the slot",
            "empty. The script would be untouched and still \"correct,\"",
            "yet at Play the door would refuse to move, because line 8",
            "has no hinge to rotate. That one blank in the kitchen is a",
            "classic editor-half bug — and no amount of the AI",
            "rewriting the recipe will fill it.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## The golden question",
        "",
        "So the door depends on both halves at once: a correct recipe",
        "*and* a kitchen where the trigger zone exists and the hinge is",
        "plugged in. When the door won't open, there are now several",
        "very different culprits, and they live in different places.",
        "That's why the most valuable habit in this whole course is a",
        "single question you ask before touching anything:",
        "",
        "**Does this bug live in the code, or in the scene?**",
        "",
        "Answer that first and you know which half to search — and",
        "whether your AI can even help. Code-half bugs are the AI's",
        "home turf. Scene-half bugs are yours to spot, because the AI",
        "is squinting through a keyhole at the kitchen. The table below",
        "is your starter guide to guessing the half from the symptom.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["The symptom", "Likely half", "Why"],
      rows: [
        [
          "Red error text before you even press Play",
          "Code",
          "The script won't build — a text mistake the AI can "
            + "read and usually fix.",
        ],
        [
          "AI rewrote the code, behavior is identical",
          "Editor",
          "The fix was real but aimed at the wrong half; the "
            + "cause is in the scene.",
        ],
        [
          "\"Works on my machine, not my teammate's scene\"",
          "Editor",
          "The code is the same for both; what differs is the "
            + "wiring saved in each scene.",
        ],
        [
          "One object behaves, an identical-looking one doesn't",
          "Editor",
          "Same script, different wired values — one got a "
            + "connection the other is missing.",
        ],
        [
          "Behavior is wrong in a consistent, logical way",
          "Code",
          "A recipe that does the wrong thing every time is "
            + "usually a genuine code mistake.",
        ],
      ],
      caption: [
        "A starting guess, not a law — but \"AI changed the code and",
        "nothing moved\" pointing at the editor half is reliable enough",
        "to bet on.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "The editor half being invisible to AI is a default, not a law",
        "of nature. Claude Code paired with the Unity MCP can actually",
        "read your hierarchy, inspect an object's parts, and see",
        "whether that `doorHinge` slot is filled or empty — the exact",
        "kitchen facts a plain chat window can't reach. It shrinks the",
        "blind half without erasing it: the MCP still can't feel",
        "whether the door *swings well*. More on this in lesson 0-3.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the recipe-and-kitchen picture cracks",
        "",
        "Every analogy has a seam, and this one's is worth saying out",
        "loud because it's the reason the editor half bites so often. A",
        "real cook reads a recipe and *improvises*: no pan on the",
        "stove, they grab one; out of onions, they substitute. Human",
        "judgment fills the gaps. Unity has no judgment. It runs only",
        "what is literally wired in the scene — if the hinge slot is",
        "empty, it doesn't go find a nearby hinge and use that. It",
        "does exactly, and only, what the kitchen is set up to do.",
        "",
        "That's the whole reason editor-half bugs are so quietly",
        "deadly. A missing connection isn't a loud error; it's a silent",
        "gap the engine walks right past. Nothing crashes, nothing",
        "turns red — the door simply doesn't move. Learning to look in",
        "the kitchen, not just the recipe, is a skill this entire",
        "course keeps sharpening.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "In one sentence, what are the \"two halves\" of a Unity",
            "game?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The C# scripts (code half) and the editor state you "
                + "set up and Unity saves — scenes, parts, wiring "
                + "(editor half)",
              correct: true,
              feedback: [
                "Yes. The recipe (text instructions in `.cs` files) and",
                "the kitchen (the scene, the objects' parts, and the",
                "connections you make by hand). A working feature needs",
                "both halves right.",
              ].join("\n"),
            },
            {
              text: "The front end the player sees and the back end on a "
                + "server",
              correct: false,
              feedback: [
                "That's a web-app split, not Unity's. The two halves here",
                "aren't about who sees what — they're the *scripts* versus",
                "the *editor setup* those scripts run inside, on the same",
                "machine.",
              ].join("\n"),
            },
            {
              text: "The code you write and the code the AI writes",
              correct: false,
              feedback: [
                "Both of those are still the same half — the code half.",
                "The other half isn't written as code at all; it's the",
                "scene and wiring you arrange in the editor and Unity",
                "saves for you.",
              ].join("\n"),
            },
            {
              text: "The 3D graphics and the sound",
              correct: false,
              feedback: [
                "Graphics and sound are both content inside the game, not",
                "the structural split we mean. The two halves are the",
                "scripts (code) and the editor setup those scripts depend",
                "on (scene, parts, wiring).",
              ].join("\n"),
            },
          ],
          explanation: [
            "The whole lesson in one line: a Unity game is C# scripts",
            "*plus* editor state. The recipe and the kitchen. Miss",
            "either and the feature doesn't work — and the two live in",
            "different places, which is why finding the right half",
            "first matters so much.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which half is your AI tool genuinely good at reading and",
            "changing — and which is it mostly blind to?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Good at the code half (plain text `.cs` files); "
                + "mostly blind to the editor half (scene wiring)",
              correct: true,
              feedback: [
                "Correct. The code half is clean text, which is the AI's",
                "home turf. The editor half is saved in a dense format the",
                "AI usually never sees — so it can rewrite the recipe",
                "while having no idea what's in the kitchen.",
              ].join("\n"),
            },
            {
              text: "Good at the editor half (it can see your scene); "
                + "blind to the code",
              correct: false,
              feedback: [
                "It's the reverse. The code is text the AI reads easily;",
                "the scene and its wiring are what it typically can't see.",
                "That blindness to the editor half is what causes so many",
                "\"fixed it, nothing changed\" moments.",
              ].join("\n"),
            },
            {
              text: "Equally good at both — it sees the whole project",
              correct: false,
              feedback: [
                "If it saw both halves equally, the door mystery wouldn't",
                "happen. The gap is real: the AI reads scripts well but is",
                "mostly blind to the editor half, which is exactly why you",
                "have to watch that half yourself.",
              ].join("\n"),
            },
            {
              text: "Mostly blind to both — you should never trust it with "
                + "either",
              correct: false,
              feedback: [
                "Too grim, and wrong on the code half. The AI is genuinely",
                "strong at reading and writing `.cs` files. It's the",
                "editor half — the scene wiring — where its vision fails",
                "and your judgment has to cover.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The AI is a text engine: the code half is text, so it",
            "thrives there; the editor half is saved editor state it",
            "rarely sees, so it's mostly blind there. Knowing which half",
            "the AI can help with is half of driving it well.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're looking at the wired-up door from the lesson. Which",
            "one of these facts lives in the **editor half**?",
          ].join("\n"),
          code: [
            "Selected: DoorTriggerZone",
            "  Box Collider",
            "    isTrigger: true",
            "  DoorTrigger (script)",
            "    doorHinge: DoorHinge",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "`doorHinge` pointing at the real `DoorHinge` object",
              correct: true,
              feedback: [
                "Right. That connection was made by hand in the editor and",
                "saved with the scene — the script only left an empty slot.",
                "It's a textbook editor-half fact: a wired reference the",
                "code itself never sets.",
              ].join("\n"),
            },
            {
              text: "The instruction \"rotate the hinge\" that runs on entry",
              correct: false,
              feedback: [
                "That instruction is written in the `.cs` file — it's the",
                "code half. What's in the editor half is *which* hinge it",
                "acts on (the filled `doorHinge` slot), not the",
                "rotate command itself.",
              ].join("\n"),
            },
            {
              text: "The name of the script, `DoorTrigger`",
              correct: false,
              feedback: [
                "The script's name comes from the `.cs` file — code half.",
                "The editor-half fact on display is the connection into",
                "the script (the `doorHinge` slot being filled) and the",
                "trigger part it's attached to.",
              ].join("\n"),
            },
            {
              text: "The 90 degrees the door opens, because it's a number",
              correct: false,
              feedback: [
                "Careful — being a number doesn't decide the half. Here",
                "`openAngle` starts at 90 in the code. The clearest",
                "editor-half fact shown is the `doorHinge` connection,",
                "which the code never makes on its own.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The reference wiring — `doorHinge` pointing at a real",
            "object — is the purest editor-half fact here: the script",
            "leaves the slot blank and a person fills it in the editor.",
            "The rotate instruction and the script's name are code-half;",
            "they live in the `.cs` file.",
          ].join("\n"),
        },
        {
          prompt: [
            "Before pressing Play, red error text appears and the game",
            "won't run at all. Which half is this almost certainly in,",
            "and can your AI likely help?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Code half — and yes, this is exactly what the AI is "
                + "good at",
              correct: true,
              feedback: [
                "Correct. A red error that stops the game from running is",
                "usually the script failing to build — a text mistake the",
                "AI can read and fix. Errors *before* Play are the code",
                "half's signature.",
              ].join("\n"),
            },
            {
              text: "Editor half — errors always mean the scene is set up "
                + "wrong",
              correct: false,
              feedback: [
                "A hard error that blocks the game from even starting is",
                "typically the *code* refusing to build, not the scene.",
                "Editor-half trouble more often runs silently and just",
                "misbehaves — no red text, the thing simply doesn't work.",
              ].join("\n"),
            },
            {
              text: "Editor half — and the AI can see the scene, so it'll "
                + "fix it",
              correct: false,
              feedback: [
                "Two errors in one. A build-blocking red error is a",
                "code-half symptom, and the AI generally *can't* see the",
                "scene anyway. This one is the AI's strong suit precisely",
                "because it's in the code.",
              ].join("\n"),
            },
            {
              text: "Impossible to tell without running the game",
              correct: false,
              feedback: [
                "The timing is the tell. An error that appears *before*",
                "you press Play means the code didn't build — you don't",
                "need to run anything to place it in the code half.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Timing is a clue to the half. A red error before Play means",
            "the recipe won't compile — code half, and the AI's home",
            "turf. Silent misbehavior with no error, especially after an",
            "AI code change that did nothing, points the other way: the",
            "editor half.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI \"fixes\" the door twice, editing the script both",
            "times, and both times the door still won't budge in Play.",
            "What's the smartest next move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Stop editing code and inspect the editor half — is "
                + "the trigger zone there, is `doorHinge` actually "
                + "wired?",
              correct: true,
              feedback: [
                "Exactly the lesson's payoff. Two code edits with zero",
                "change is a loud signal the bug isn't in the code at",
                "all. Ask the golden question, switch halves, and go check",
                "the kitchen: the trigger part and the wired slot.",
              ].join("\n"),
            },
            {
              text: "Ask the AI to rewrite the whole script from scratch",
              correct: false,
              feedback: [
                "If two edits to the recipe changed nothing, a third",
                "rewrite of the recipe is likely to change nothing too.",
                "The unmoved door is telling you the problem lives in the",
                "half you haven't looked at — the editor.",
              ].join("\n"),
            },
            {
              text: "Assume the AI is broken and try a different AI tool",
              correct: false,
              feedback: [
                "A different AI is still a text engine reading the same",
                "code half. If the real gap is an empty `doorHinge` slot",
                "in the scene, no AI editing the script will fix it —",
                "you'd just get a fresh confident \"fixed\" and an unmoved",
                "door.",
              ].join("\n"),
            },
            {
              text: "Delete the door and add a brand-new one",
              correct: false,
              feedback: [
                "That might accidentally work by forcing you to re-wire",
                "everything — but you'd learn nothing and could repeat the",
                "same missing connection. Diagnosing the half first is",
                "faster and teaches you where these bugs hide.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Edited the code, nothing changed\" — twice — is the single",
            "clearest tell that a bug is in the editor half. The move is",
            "always the same: ask *code or scene?*, and when the code",
            "keeps not mattering, go look in the scene the AI can't see.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before you ask your AI to fix anything, ask yourself the",
        "golden question first: **does this bug live in the code or in",
        "the scene?** It decides whether the AI can even help.",
        "- Treat **\"you edited the code and nothing changed\"** as a",
        "location clue, not a failure. It usually means the real",
        "problem is in the editor half — go inspect the scene wiring",
        "yourself.",
        "- When you hand your AI a task, tell it the kitchen facts it",
        "can't see: which objects exist, what parts they have, and",
        "what's wired to what. You're its eyes on the editor half.",
        "- Remember Unity never improvises. A blank slot or a missing",
        "part won't throw a loud error — it just silently does nothing.",
        "If a feature is quietly dead, suspect a missing connection",
        "before you suspect broken code.",
      ].join("\n"),
    },
  ],
};
