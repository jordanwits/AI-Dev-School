// Lesson 6-6 — Debugging With AI
// Module 6: Driving the AI
// Assumes modules 0-5 and lessons 6-1 through 6-5. May reference
// stack traces / verbatim errors (2-6), the failure catalog and
// silent breakage (5-3), the brief template (6-1), the diff review
// ritual (6-3), and the doom loop (6-5).

export default {
  id: "6-6",
  title: "Debugging With AI",
  minutes: 23,
  objectives: [
    "Write a bug report with symptom, expected, actual, error " +
      "text, and when it started",
    "Explain why reproducing a bug always comes before fixing it",
    "Demand a stated cause before accepting a fix, not just a diff",
    "Verify a fix by checking the original case and its neighbors",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "\"It's broken, fix it.\" Four words, and they're the worst",
        "bug report you can hand an AI. Not because the AI is lazy —",
        "because those four words contain zero information it can",
        "act on. What's broken? Broken how? Broken since when?",
        "",
        "You already know how to write a good ask for a *new*",
        "feature — the brief from lesson 6-1, with what, why, and",
        "done-when. A bug report is the same idea aimed backward: instead",
        "of describing a feature that doesn't exist yet, you're",
        "describing a behavior that exists and shouldn't. Get just as",
        "specific, and your AI stops guessing and starts diagnosing.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "The AI can't see your screen",
      body: [
        "When you say \"it's broken,\" you're picturing the exact",
        "moment it went wrong — the button you clicked, the number",
        "that looked off. The AI is picturing nothing. It has no",
        "screen, no click history, no idea what \"normal\" even looks",
        "like for your app. Every detail you leave out, it has to",
        "guess — and a guess dressed up as confident code is exactly",
        "how a five-minute bug turns into a forty-message doom loop",
        "(lesson 6-5).",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The five things a bug report needs",
        "",
        "A complete bug report answers five questions. Skip one and",
        "you've handed the AI a guessing game instead of a diagnosis:",
        "",
        "- **Symptom** — what you actually see happening, described",
        "plainly.",
        "- **Expected** — what should happen instead.",
        "- **Actual** — what happens instead, as specifically as",
        "possible (a wrong number, a missing item, a blank screen).",
        "- **Error text** — the exact message and stack trace, if",
        "there is one, pasted **verbatim** — never paraphrased (the",
        "same rule from lesson 2-6). Some bugs throw nothing at all;",
        "\"no error, just a wrong answer\" is itself useful information.",
        "- **When it started** — today, after a specific change,",
        "always been this way. This is often the single fastest clue",
        "you can give.",
      ].join("\n"),
    },
    {
      type: "compare",
      left: {
        label: "The bug report that wastes everyone's time",
        body: [
          "\"The cart page is broken, the totals are wrong. Please",
          "fix it.\"",
        ].join("\n"),
      },
      right: {
        label: "The bug report that gets a real diagnosis",
        body: [
          "**Symptom:** On the cart page, clicking the \"−\" button on",
          "an item that's already at quantity 1 keeps going — the",
          "number drops below zero.",
          "",
          "**Expected:** Quantity should stop at 1. Clicking \"−\"",
          "again shouldn't do anything (or should offer to remove the",
          "item).",
          "",
          "**Actual:** Quantity shows -1, -2, and so on, and the line",
          "total turns negative too.",
          "",
          "**Error text:** None. No error in the console — the page",
          "just displays the wrong numbers.",
          "",
          "**When it started:** Noticed it today. The stepper worked",
          "fine last week; the only recent change to that file was",
          "adding a \"remove item\" button yesterday.",
        ].join("\n"),
      },
      caption: [
        "Same bug, two reports. The left gives the AI a feeling",
        "(\"wrong\"). The right gives it a reproducible case, a",
        "before/after, and a place to start looking — the file",
        "changed yesterday. Notice the right side has no error",
        "message to paste, and says so anyway. \"No error, wrong",
        "output\" rules out entire classes of cause.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The bug report template",
      body: [
        "Keep this shape handy for the next bug you hit — five",
        "fill-in-the-blanks, in order:",
        "",
        "- **Symptom:** what you see, in plain words.",
        "- **Expected:** what should happen instead.",
        "- **Actual:** what happens instead, specifically.",
        "- **Error text:** the exact message and stack trace,",
        "verbatim — or \"none\" if nothing was thrown.",
        "- **When it started:** today / after a change / always.",
        "",
        "Five short lines, thirty seconds to fill in, and you've",
        "already done more diagnosis than most bug reports ever get.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reproduce it before you report it",
        "",
        "Before you write any of those five lines, make the bug",
        "happen on purpose, in front of you, at least once. This",
        "matters more than it sounds like it should: a bug you can't",
        "**reproduce** — trigger again, reliably, on demand — is a bug",
        "you can't verify fixed. If you can't make it happen twice,",
        "you have no way to tell \"the AI fixed it\" apart from \"the",
        "AI got lucky\" or \"I misremembered what I saw.\"",
        "",
        "Reproducing first also hands the AI your best clue for free:",
        "the exact steps. \"Click − three times on an item at quantity",
        "1\" is worth more than any paragraph of description, because",
        "the AI (or you) can run those steps again after the fix and",
        "get a real yes-or-no answer.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "js",
      title: "The code behind the cart stepper bug",
      code: [
        "function decreaseQuantity(item) {",
        "  item.quantity = item.quantity - 1;",
        "  renderCart();",
        "}",
        "",
        "function lineTotal(item) {",
        "  return item.price * item.quantity;",
        "}",
      ].join("\n"),
      prompt: [
        "This is the real code behind the bug report above. Click",
        "the line that lets quantity — and the total — go negative.",
      ].join("\n"),
      buggyLines: [2],
      hint: [
        "Walk it forward from quantity 1. What does line 2 do the",
        "first time you click −? What does it do if you click again",
        "after that? Is there anything stopping it from going lower?",
      ].join("\n"),
      explanation: [
        "Line 2 subtracts 1 with no floor. At quantity 1, one click",
        "makes it 0; nothing stops a second click from making it -1,",
        "a third from making it -2, and so on. `lineTotal` then",
        "multiplies `item.price` by a negative number, so the total",
        "goes negative too — `lineTotal` isn't broken, it's just",
        "faithfully reporting a bad `quantity` it was handed. The",
        "actual cause lives one function upstream of where the wrong",
        "number shows up, which is exactly the kind of thing a good",
        "bug report (reproduce steps + \"when it started\") points an",
        "AI toward quickly instead of it patching the wrong spot.",
      ].join("\n"),
      fixedCode: [
        "function decreaseQuantity(item) {",
        "  if (item.quantity <= 1) return;",
        "  item.quantity = item.quantity - 1;",
        "  renderCart();",
        "}",
        "",
        "function lineTotal(item) {",
        "  return item.price * item.quantity;",
        "}",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Make it explain the cause before you accept the fix",
        "",
        "An AI can produce a diff that makes a bug's symptom vanish",
        "without ever understanding why the symptom happened. That's",
        "how you get a fix like \"if the total is negative, show $0",
        "instead\" — the negative number never reaches your eyes, but",
        "`item.quantity` is still silently negative underneath,",
        "waiting to cause the next weird thing. This is a **symptom",
        "patch**: it treats where the bug became visible as if that",
        "were where the bug lives.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Ask this before you accept any fix",
      body: [
        "**\"What was actually causing this, and where?\"** A real",
        "answer names a specific line and a specific reason — \"line",
        "2 subtracts with no lower bound.\" A vague answer — \"I added",
        "a check to handle it\" with no cause named — is your signal",
        "to ask again, or to go read the diff yourself with the 6-3",
        "ritual before trusting it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## \"The error is gone\" is not the same as \"it's fixed\"",
        "",
        "Once you've got a fix, verify it in two directions, not one.",
        "First, the case you actually reported: run your exact",
        "reproduce steps again and confirm the original symptom is",
        "really gone. Second, its **neighbors** — the behaviors near",
        "the fix that weren't broken before. Does quantity 1 still",
        "increase normally? Does removing an item at quantity 1 still",
        "work? A fix that solves the reported case while quietly",
        "breaking something beside it is silent breakage (lesson",
        "5-3) wearing a different hat.",
        "",
        "\"No error in the console\" only tells you nothing *crashed*.",
        "It says nothing about whether the number on screen is now",
        "correct. Checking that takes running your reproduce steps",
        "and reading the actual output — the same habit that made",
        "the bug reproducible in the first place now makes the fix",
        "verifiable.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What's the core problem with handing your AI \"it's",
            "broken, fix it\"?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "It gives the AI nothing to act on — no symptom, no",
                "expected behavior, no repro steps",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. The AI has no screen and no memory of your",
                "click — those four words leave every useful detail",
                "for it to guess, and a confident guess dressed up as",
                "code is how small bugs turn into long chats.",
              ].join("\n"),
            },
            {
              text: "It's too polite, and AI tools respond better to direct commands",
              correct: false,
              feedback: [
                "Tone isn't the issue — information is. \"Fix it\" could",
                "be phrased any number of ways and still fail, because",
                "it never says what's actually wrong, expected, or when",
                "it started.",
              ].join("\n"),
            },
            {
              text: "It doesn't include any code, and AI can't read code without being shown it",
              correct: false,
              feedback: [
                "Agentic AI tools can often open and read your files",
                "themselves. The deeper problem is that even with the",
                "code in view, the AI still doesn't know what you",
                "expected, what you saw, or when it changed.",
              ].join("\n"),
            },
            {
              text: "It doesn't ask the AI to write any tests",
              correct: false,
              feedback: [
                "Tests are useful for proving a fix (lesson 6-7 covers",
                "demanding them), but that's a separate habit from",
                "describing the bug itself. This report fails before",
                "you'd even get to testing — it never says what's",
                "wrong.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"It's broken, fix it\" contains no symptom, no expected",
            "behavior, no actual behavior, no error text, and no",
            "timing. Every one of those is a question the AI now has",
            "to guess the answer to, and a guess is exactly where a",
            "wrong fix comes from.",
          ].join("\n"),
        },
        {
          prompt: [
            "You can't get a bug to happen a second time — it fired",
            "once and you're not sure what you clicked. What's the",
            "risk of asking your AI to fix it anyway?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "You'll have no way to confirm the fix actually",
                "worked, since you can't trigger the case to re-test it",
              ].join("\n"),
              correct: true,
              feedback: [
                "Exactly. A bug you can't reproduce is a bug you can't",
                "verify fixed. The AI might change something plausible,",
                "but without repro steps neither of you can tell",
                "\"fixed\" apart from \"never happens to trigger again.\"",
              ].join("\n"),
            },
            {
              text: "The AI will refuse to look at the code without repro steps",
              correct: false,
              feedback: [
                "An AI will usually take a swing at it regardless — that's",
                "exactly the danger. It'll happily produce a confident",
                "fix for a bug neither of you can actually confirm is",
                "gone.",
              ].join("\n"),
            },
            {
              text: "Nothing — the AI can read the code and spot any bug on sight",
              correct: false,
              feedback: [
                "Reading code can surface *a* bug, but you still can't",
                "confirm it's *the* bug you saw, or that the fix",
                "addresses it, without being able to trigger the",
                "original case again.",
              ].join("\n"),
            },
            {
              text: "It will take longer, but the end result is the same",
              correct: false,
              feedback: [
                "The end result isn't guaranteed the same — you might",
                "accept a fix for the wrong problem and never know,",
                "because you have no repeatable case to check it",
                "against.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Reproducing a bug isn't busywork before the \"real\" step —",
            "it's what makes verification possible at all. Without a",
            "reliable trigger, there's no way to tell a genuine fix",
            "apart from a coincidence.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI proposes this change for the cart stepper bug.",
            "What's the problem with it?",
          ].join("\n"),
          code: [
            "function displayQuantity(item) {",
            "  if (item.quantity < 0) return 0;",
            "  return item.quantity;",
            "}",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: [
                "It only hides the negative number on screen —",
                "`item.quantity` itself is still allowed to go negative",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. This never touches `decreaseQuantity`, so",
                "clicking − below 1 still sets `item.quantity` to -1,",
                "-2, and so on underneath. The display shows 0, but the",
                "real stored number is still wrong and can still cause",
                "trouble anywhere else that reads it.",
              ].join("\n"),
            },
            {
              text: "It has a syntax error and won't run",
              correct: false,
              feedback: [
                "It runs fine — this is valid, ordinary JavaScript. The",
                "problem isn't that it's broken code; it's that it",
                "fixes the wrong spot.",
              ].join("\n"),
            },
            {
              text: "It changes the function's name, which will break every caller",
              correct: false,
              feedback: [
                "A new function alongside the old ones doesn't break",
                "existing callers by itself — the real issue is what",
                "this function *does*, not what it's called.",
              ].join("\n"),
            },
            {
              text: "It's actually a correct and complete fix",
              correct: false,
              feedback: [
                "It makes the visible symptom disappear, which can feel",
                "like \"fixed\" — but the underlying `item.quantity` is",
                "still negative. That's the definition of a symptom",
                "patch, not a real fix.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is a textbook symptom patch: it clamps what gets",
            "*displayed* without ever preventing `item.quantity` from",
            "going negative in the first place. Ask \"what was actually",
            "causing this, and where?\" and an honest answer names",
            "`decreaseQuantity`, not `displayQuantity`.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI fixes a bug, and the error message you originally",
            "pasted no longer appears. Is the bug fixed?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Not necessarily — you still need to re-run your",
                "original repro steps and check nearby behavior too",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. \"The error is gone\" only proves nothing is",
                "crashing anymore. It doesn't prove the number on",
                "screen is correct, or that behavior next to the fix",
                "still works — both need an actual check.",
              ].join("\n"),
            },
            {
              text: "Yes — if the exact error text is gone, the underlying cause is gone too",
              correct: false,
              feedback: [
                "An error disappearing can also mean it's being",
                "swallowed, or that the *display* was patched instead",
                "of the cause. The error text vanishing is a hint, not",
                "proof.",
              ].join("\n"),
            },
            {
              text: "Yes, as long as the AI says it explained the cause",
              correct: false,
              feedback: [
                "An AI's explanation is generated text, same as the",
                "fix — it's worth asking for, but it's not a",
                "substitute for actually re-running your repro steps",
                "and looking at the result.",
              ].join("\n"),
            },
            {
              text: "No — any fix that removes an error message should be rejected on sight",
              correct: false,
              feedback: [
                "Removing an error is often exactly the right outcome —",
                "the point isn't to distrust every fix, it's to verify",
                "this one by re-running the original case and checking",
                "its neighbors before calling it done.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Error gone\" proves the crash stopped. It doesn't prove",
            "the output is correct or that nothing nearby broke.",
            "Verifying a fix means re-running the exact case you",
            "reproduced earlier and checking the behaviors sitting",
            "right next to what changed.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which item is missing from this bug report?",
            "",
            "\"Clicking submit on the profile form does nothing. It",
            "should save my changes and show a confirmation. Instead",
            "the page just sits there with no confirmation and no",
            "error in the console.\"",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "When it started — today, after a specific change, or always",
              correct: true,
              feedback: [
                "Right. This report nails symptom, expected, actual, and",
                "error text (\"none\") — but never says whether this is",
                "new behavior or how long it's been broken, which is",
                "often the fastest clue toward the cause.",
              ].join("\n"),
            },
            {
              text: "The symptom — what's actually happening",
              correct: false,
              feedback: [
                "The symptom is right there: \"clicking submit does",
                "nothing... the page just sits there.\" That part of the",
                "report is present and specific.",
              ].join("\n"),
            },
            {
              text: "The expected behavior",
              correct: false,
              feedback: [
                "Also present: \"it should save my changes and show a",
                "confirmation.\" That's a clear statement of what should",
                "happen instead.",
              ].join("\n"),
            },
            {
              text: "The error text",
              correct: false,
              feedback: [
                "This one's covered too, just with \"none\" as the",
                "answer — \"no error in the console\" is a real, useful",
                "value for that field, not a gap.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The report is strong on symptom, expected, actual, and",
            "error text — including correctly reporting that there is",
            "no error. What it never says is *when this started*,",
            "which would tell you (or the AI) whether to go look at a",
            "recent change first.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before you type anything, **reproduce the bug on",
        "purpose** and write down the exact steps. A bug you can't",
        "trigger again is a bug you can never confirm is fixed.",
        "- Fill in all **five fields** — symptom, expected, actual,",
        "error text (verbatim, or \"none\"), and when it started —",
        "before you hand a bug to your AI.",
        "- Ask **\"what was actually causing this, and where?\"**",
        "before accepting any fix. A vague answer with no specific",
        "line named is your cue to dig further, not to accept.",
        "- Verify in **two directions**: re-run your original repro",
        "steps, then check the behavior right next to the fix. \"No",
        "error\" only means nothing crashed — it doesn't mean the",
        "number on screen is right.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Run the full protocol on your next real bug",
      estMinutes: 20,
      scenario: [
        "The next time something breaks in one of your own projects,",
        "don't paste \"it's broken, fix it\" and move on. Run the full",
        "protocol from this lesson, start to finish, and keep score of",
        "what it surfaced that a lazier report would have missed.",
      ].join("\n"),
      steps: [
        "Reproduce the bug on purpose. Write down the exact " +
          "clicks or steps that trigger it, and confirm you can " +
          "make it happen a second time before moving on.",
        "Fill in the template for real: symptom, expected, " +
          "actual, error text (verbatim from the console, or " +
          "\"none\"), and when it started.\n\n" +
          "```\nSymptom:\nExpected:\nActual:\n" +
          "Error text:\nWhen it started:\n```",
        "Hand the filled-in report to your AI tool and let it " +
          "propose a fix.",
        "Before accepting, ask directly: \"What was actually " +
          "causing this, and where?\" Require a specific line or " +
          "reason, not a vague summary.",
        "Re-run your exact repro steps from step 1 against the " +
          "fixed code. Confirm the original case is actually " +
          "gone, not just quieter.",
        "Check one neighboring behavior — something near the fix " +
          "that worked before — and confirm it still works.",
      ],
      checklist: [
        {
          id: "reproduced-first",
          text: "I reproduced the bug on purpose before reporting it",
        },
        {
          id: "filled-template",
          text: [
            "I filled in all five fields, including error text",
            "verbatim or \"none\"",
          ].join(" "),
        },
        {
          id: "demanded-cause",
          text: "I asked for the cause and got a specific line, not a vague summary",
        },
        {
          id: "reran-repro",
          text: "I re-ran my original repro steps against the fix",
        },
        {
          id: "checked-neighbor",
          text: "I checked at least one neighboring behavior still works",
        },
      ],
      reflection: [
        "Which of the five fields would you normally have skipped —",
        "and did filling it in this time change what the AI told you",
        "or what it fixed? If nothing changed, was that because the",
        "bug was simple, or because you were already reporting it",
        "well without a template?",
      ].join("\n"),
    },
  ],
};
