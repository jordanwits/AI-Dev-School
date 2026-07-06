// Lesson 6-7 — Guardrails: Making the AI Prove Its Work
// Module 6: Driving the AI
// Assumes modules 0-5 and lessons 6-1 through 6-6. Knows: the
// brief (6-1), scoping small (6-2), diff literacy and the
// 5-question ritual (6-3), interrogation prompts (6-4), the
// doom loop and reset (6-5), the bug-report template and
// verify-beyond-error-gone (6-6). Knows from 5-4 the trust
// gradient and "guilty until proven working." Knows functions
// and return values (1-5), comparison operators incl. === and
// !== (1-6). "Test" is introduced here at reading level only —
// full coverage (arrange/act/assert) is lesson 7-2. Nothing
// from module 7 onward otherwise (no security module, no bug
// family names).

export default {
  id: "6-7",
  title: "Guardrails: Making the AI Prove Its Work",
  minutes: 22,
  objectives: [
    "Explain why 'it works' from an AI is a claim, not evidence",
    "Ask for a verification artifact instead of accepting a " +
      "verbal done",
    "Recognize a check that can't actually fail as no check " +
      "at all",
    "Request the guardrails that make future changes safer to " +
      "accept",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI to fix the coupon code so it stops",
        "applying twice at checkout. It edits a few lines and",
        "says, \"Fixed! This now applies the discount exactly",
        "once.\" You skim the diff, it looks reasonable, you",
        "accept it.",
        "",
        "Notice what actually convinced you: a sentence. Not a",
        "run, not a number, not anything you watched happen —",
        "just confident text saying the word \"fixed.\" By lesson",
        "5-4 you already know an AI's explanations are generated",
        "the same way its code is: fluently, and independent of",
        "whether they're true. This lesson is about refusing to",
        "let a sentence stand in for proof, on both code *and*",
        "the AI's account of it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "From trusting output to demanding evidence",
      body: [
        "6-3 taught you to read the diff instead of the summary.",
        "6-6 taught you to verify a fix beyond \"the error's gone.\"",
        "This lesson generalizes both into one habit: don't grade",
        "\"done\" on how it's described. Grade it on an artifact —",
        "something you can run, read, or watch fail — that the",
        "claim has to survive.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## \"Done\" is a claim. A run is a fact.",
        "",
        "An AI telling you a change works is exactly as reliable",
        "as its confidence always is: not very, on its own. It",
        "isn't lying to you — it doesn't have a way to *feel*",
        "uncertain. It generates \"this is fixed\" with the same",
        "fluency it generates the code itself, whether or not the",
        "fix actually holds.",
        "",
        "The fix isn't to distrust everything it says. It's to",
        "stop treating a description of a result as the result.",
        "Ask for something with a pass/fail outcome you can watch",
        "happen — a **verification artifact**: a test, a printed",
        "output, a self-review against the actual diff. Something",
        "that could, in principle, come back and say \"no.\"",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Test",
      body: [
        "A small piece of code whose whole job is to run your",
        "code with a known input and check whether the answer",
        "matches what you expected. It doesn't do anything for a",
        "user — it exists purely to fail loudly the moment the",
        "real code stops behaving. You'll go deeper on tests in a",
        "later lesson; for now, treat one as a tripwire you can",
        "read: does it check a real answer, or does it just run",
        "without exploding?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The prompt that changes everything: prove it can fail",
        "",
        "The single highest-leverage ask in this lesson is one",
        "sentence: **\"write a test that fails without your change",
        "and passes with it.\"** That second half is the whole",
        "trick. A test that would pass no matter what the code",
        "does isn't checking anything — it's decoration. Demanding",
        "that it *fail* on the old, broken behavior is what proves",
        "the test is actually watching the thing you care about.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "js",
      title: "The AI says it wrote a test. Did it?",
      code: [
        "function applyDiscount(price, code) {",
        "  if (code === \"SAVE10\") {",
        "    return price * 0.9;",
        "  }",
        "  return price;",
        "}",
        "",
        "const result = applyDiscount(100, \"SAVE10\");",
        "console.log(\"Test passed:\", result !== undefined);",
      ].join("\n"),
      prompt: [
        "You asked for a test proving the discount code applies",
        "correctly. This is what came back, and it prints",
        "`Test passed: true`. Click the line that makes this a",
        "test that can't actually catch a wrong discount.",
      ].join("\n"),
      buggyLines: [9],
      hint: [
        "Ask what `result` would have to be for line 9 to print",
        "`false`. Is `undefined` the only wrong answer this",
        "function could possibly hand back?",
      ].join("\n"),
      explanation: [
        "The function itself is fine: `applyDiscount(100,",
        "\"SAVE10\")` matches the code and returns `100 * 0.9`, so",
        "`result` is `90`. The problem is what line 9 actually",
        "checks. `result !== undefined` is true for almost any",
        "value a function could return — `90` passes, but so",
        "would `100` (no discount applied at all), `0`, or even a",
        "typo'd `\"90\"`. The only way this check fails is if the",
        "function forgets to `return` anything (1-5) — a real bug,",
        "but not the one you asked it to verify. This \"test\"",
        "would print `Test passed: true` for a completely broken",
        "discount. It runs, it doesn't crash, and it proves",
        "nothing — the exact gap 5-4 warned about, now showing up",
        "inside the verification itself.",
      ].join("\n"),
      fixedCode: [
        "function applyDiscount(price, code) {",
        "  if (code === \"SAVE10\") {",
        "    return price * 0.9;",
        "  }",
        "  return price;",
        "}",
        "",
        "const result = applyDiscount(100, \"SAVE10\");",
        "console.log(\"Test passed:\", result === 90);",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "That's the whole skill: read a claimed test the same way",
        "you read a diff — line by line, asking what it would take",
        "to make it fail. `result === 90` fails the instant the",
        "discount logic breaks. `result !== undefined` almost",
        "never fails. Same green checkmark, completely different",
        "amount of proof behind it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The guardrail prompt bank",
      body: [
        "Keep these on hand and reach for the one that fits.",
        "Each demands a specific artifact, not a reassurance:",
        "",
        "- **\"Write a test that fails without your change and",
        "passes with it.\"** Proves the fix actually fixes the",
        "thing, not just that some test exists.",
        "- **\"Run it and show me the real output, not a",
        "description of it.\"** For anything you can execute — a",
        "script, a function call — this closes the gap between",
        "\"it should print 90\" and *watching* it print 90.",
        "- **\"Review your own diff as a skeptical senior dev",
        "would — what would you push back on?\"** Turns the same",
        "model against its own work. It won't always find the",
        "real issue, but a self-review that finds *nothing* on a",
        "risky change is itself a signal to look harder yourself.",
        "- **\"What input would make this fail, and what happens",
        "if you actually try it?\"** Forces a specific edge case",
        "(5-4) and a real run, instead of a general assurance.",
        "- **\"Add a check that rejects bad input here, and show",
        "me it rejecting one.\"** Requests a guardrail and a",
        "demonstration in the same breath.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Guardrails aren't just for one change — ask for them " +
          "in the project",
        "",
        "Everything so far verifies *one* change. **Guardrails**",
        "are code you ask the AI to build into the project itself,",
        "so future changes get caught automatically instead of",
        "needing you to remember to ask every time. Three are worth",
        "requesting by name:",
        "",
        "- **Input validation** — code that checks incoming data",
        "before trusting it (a real email address, a positive",
        "number, a non-empty name) and refuses the bad kind instead",
        "of quietly running with it.",
        "- **Error messages that say something** — \"Email is",
        "required\" instead of a blank screen or a generic",
        "\"Something went wrong.\" A useless error message is a",
        "guardrail that didn't do its job.",
        "- **Types at boundary points** — a plain-language shape",
        "for what a piece of data must look like right where it",
        "enters your code (an order needs a price *number* and an",
        "email *string*), so a wrong shape gets caught at the door",
        "instead of causing a strange bug three functions later.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The meta-rule: it won't volunteer this",
      body: [
        "An AI is generally happy to write a real test, add",
        "validation, or review its own diff honestly — if you ask.",
        "None of it is the default. Left alone, it optimizes for",
        "handing you working-looking code fast, not for building",
        "you a safety net. The safety net is something you have to",
        "order, every time it matters.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Your AI says a bug is fixed. What's the most reliable",
            "next move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Ask for something you can run or watch fail — " +
                "a test, a real printed output, or a self-review " +
                "against the diff",
              correct: true,
              feedback: [
                "Right. \"Fixed\" is a claim generated the same way",
                "the code was. A verification artifact — something",
                "with a pass/fail outcome you can see — is what",
                "actually backs it up.",
              ].join("\n"),
            },
            {
              text: "Accept it if the explanation sounds confident " +
                "and detailed",
              correct: false,
              feedback: [
                "Confidence and detail are properties of generated",
                "text, not evidence of correctness — the same fact",
                "from lesson 5-4 about code applies to the AI's",
                "claims about that code.",
              ].join("\n"),
            },
            {
              text: "Ask the AI whether it's really sure this time",
              correct: false,
              feedback: [
                "Asking for more certainty just produces another",
                "confident sentence — it doesn't add proof. The move",
                "is to ask for an artifact with a real pass/fail",
                "outcome, not a stronger-sounding claim.",
              ].join("\n"),
            },
            {
              text: "Re-read the original bug report you wrote in 6-6",
              correct: false,
              feedback: [
                "Useful context, but it only tells you what the bug",
                "was — not whether this specific fix actually holds.",
                "That still needs a runnable check against the fix",
                "itself.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An AI's account of its own work is text generated the",
            "same way as the code — fluent regardless of whether",
            "it's true. The reliable move is to demand an artifact",
            "with a real outcome: a test, a run you watch, or a",
            "self-review checked against the actual diff.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why does asking for a test that \"fails without your",
            "change and passes with it\" matter more than just",
            "asking for \"a test\"?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It proves the test actually reacts to the code " +
                "— a test that would pass either way checks nothing",
              correct: true,
              feedback: [
                "Exactly. A test has to be capable of failing to",
                "mean anything. Requiring it to fail on the old,",
                "broken code is what rules out a check that just",
                "runs without exploding.",
              ].join("\n"),
            },
            {
              text: "It makes the test run faster",
              correct: false,
              feedback: [
                "Speed isn't the concern here at all — a slow test",
                "that genuinely checks the right thing is still",
                "worth far more than a fast one that can't fail.",
              ].join("\n"),
            },
            {
              text: "It guarantees the AI wrote the test before " +
                "writing the fix",
              correct: false,
              feedback: [
                "The order the two were written in isn't what this",
                "phrasing checks. What it checks is whether the test",
                "responds to the code at all — whether it can tell",
                "broken from working.",
              ].join("\n"),
            },
            {
              text: "It's required for the test to run without " +
                "crashing",
              correct: false,
              feedback: [
                "A test can run cleanly and still be worthless, like",
                "the spot-the-bug example — it printed `true` with",
                "no crash while checking almost nothing. Not",
                "crashing and actually verifying are different claims.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A test only means something if it's capable of coming",
            "back \"no.\" Requiring it to fail on the old, broken",
            "behavior and pass on the fix is what separates a real",
            "check from one that would print the same happy result",
            "no matter what the code does.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading this claimed test, what makes it unable to " +
              "catch a wrong discount?",
          ].join("\n"),
          code: [
            "const result = applyDiscount(100, \"SAVE10\");",
            "console.log(\"Test passed:\", result !== undefined);",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: "It only checks that something was returned, " +
                "not what value it was",
              correct: true,
              feedback: [
                "Right. Nearly any return value — the discounted",
                "price, the full price, even a typo — is",
                "`!== undefined`. The check passes regardless of",
                "whether the discount math is correct.",
              ].join("\n"),
            },
            {
              text: "`applyDiscount` was called with the wrong " +
                "arguments",
              correct: false,
              feedback: [
                "`100` and `\"SAVE10\"` are perfectly reasonable",
                "arguments for this function — the call itself isn't",
                "the problem. The weak spot is what the result of",
                "that call gets compared against.",
              ].join("\n"),
            },
            {
              text: "`console.log` doesn't actually run in this " +
                "environment",
              correct: false,
              feedback: [
                "`console.log` runs fine and prints",
                "`Test passed: true` — that's exactly the trap. It",
                "looks like a passing test because it runs and",
                "prints something reassuring.",
              ].join("\n"),
            },
            {
              text: "`!==` is the wrong operator to use in JavaScript",
              correct: false,
              feedback: [
                "`!==` is a normal, correct comparison operator",
                "(1-6) — nothing is wrong with the syntax. The issue",
                "is *what* it's comparing: \"not undefined\" is far",
                "too weak a bar for \"the discount was applied",
                "correctly.\"",
              ].join("\n"),
            },
          ],
          explanation: [
            "A meaningful check compares the result to the specific",
            "answer you expect — here, `90`. Checking only",
            "`result !== undefined` lets through any non-empty",
            "return value, including a full price with no discount",
            "applied at all. It runs, it doesn't error, and it",
            "verifies almost nothing.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which of these is a **guardrail** in the sense this",
            "lesson uses the word?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "Code that rejects an order with a negative " +
                "price instead of silently accepting it",
              correct: true,
              feedback: [
                "Yes — that's input validation, one of the three",
                "guardrails named in the lesson: checking incoming",
                "data and refusing the bad kind before it causes harm",
                "downstream.",
              ].join("\n"),
            },
            {
              text: "An error message that says \"Email is required\" " +
                "instead of a blank screen",
              correct: true,
              feedback: [
                "Yes — a useful error message is one of the three",
                "named guardrails. It turns a silent failure into",
                "something you (or a user) can actually act on.",
              ].join("\n"),
            },
            {
              text: "A one-time confident sentence from the AI " +
                "saying a bug is fixed",
              correct: false,
              feedback: [
                "That's the opposite of a guardrail — it's exactly",
                "the kind of unverified claim this lesson asks you to",
                "stop accepting on its own. A guardrail is code built",
                "into the project, not a sentence about a change.",
              ].join("\n"),
            },
            {
              text: "A check at the top of a function confirming " +
                "the price it received is actually a number",
              correct: true,
              feedback: [
                "Yes — that's a type check at a boundary point,",
                "catching a wrong-shaped value right where it enters",
                "the function instead of letting it cause a strange",
                "bug further downstream.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Guardrails are project code that catches problems",
            "automatically going forward: input validation, error",
            "messages that actually say what went wrong, and type",
            "checks at the points where data enters your code. A",
            "confident claim from the AI about one change is the",
            "thing guardrails exist to stop you from relying on.",
          ].join("\n"),
        },
        {
          prompt: [
            "You ask your AI to review its own diff \"as a",
            "skeptical senior dev\" and it replies that everything",
            "looks solid, no concerns. The change touches how",
            "refunds are calculated. What's the sound read?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Treat a clean self-review on a money-touching " +
                "change as a reason to look closer yourself, not " +
                "to relax",
              correct: true,
              feedback: [
                "Right. The self-review prompt helps, but it's the",
                "same model marking its own work. On anything",
                "touching money — the never-skip end of 5-4's trust",
                "gradient — a clean self-review earns you a closer",
                "look, not less scrutiny.",
              ].join("\n"),
            },
            {
              text: "Accept it — asking it to self-review is enough " +
                "diligence for any change",
              correct: false,
              feedback: [
                "A self-review is one more useful input, not a",
                "substitute for review altogether — especially here,",
                "since refunds sit squarely in the money category",
                "that 5-4 said never gets a pass.",
              ].join("\n"),
            },
            {
              text: "Distrust it completely and ignore anything the " +
                "self-review says",
              correct: false,
              feedback: [
                "The self-review prompt is still a useful signal —",
                "it can occasionally surface a real concern. The",
                "point isn't to ignore it, it's to not let a clean",
                "one be the *only* check on a high-stakes change.",
              ].join("\n"),
            },
            {
              text: "Ask it to self-review again until it finds " +
                "something",
              correct: false,
              feedback: [
                "Repeating the same prompt tends to produce more",
                "confident text, not more real scrutiny. The better",
                "move on a money-touching change is your own read " +
                "plus a real test, not a re-roll of the same ask.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A self-review is one more artifact to weigh, not proof",
            "on its own — it's still the same model, checking its",
            "own work. For anything touching money, security, or",
            "deleted data, a clean self-review is a reason to read",
            "the change yourself, not a reason to skip that read.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Never accept \"fixed\" or \"done\" as the proof. Ask for",
        "a **verification artifact** — a test, a real run you",
        "watch, or a self-review checked against the actual diff.",
        "- Before trusting any test the AI hands you, ask what it",
        "would take to make it **fail**. A check that passes no",
        "matter what the code does is decoration, not proof.",
        "- Reach for the guardrail prompt bank by name: \"write a",
        "test that fails without your change,\" \"run it and show",
        "me the real output,\" \"review this like a skeptical",
        "senior dev,\" \"what input breaks this, and what actually",
        "happens?\"",
        "- Ask for standing **guardrails** in the project itself —",
        "input validation, error messages that say something real,",
        "types checked at boundary points — so the next change gets",
        "caught automatically instead of relying on you to remember.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Demand proof before you accept the next feature",
      estMinutes: 15,
      scenario: [
        "The next real feature or fix you build with AI, don't",
        "accept it on a confident sentence. Require a verification",
        "artifact first, and keep track of whether it actually",
        "caught anything.",
      ].join("\n"),
      steps: [
        "Pick your next real change — a feature, a fix, anything " +
          "with actual logic in it, in one of your own projects.",
        "Before asking for the change, tell your AI: \"After you " +
          "make this change, write a test that fails without it " +
          "and passes with it.\" Then make your request as usual.",
        "When it hands back the test, read it the way you " +
          "practiced here: what exact value does it check the " +
          "result against? Would it actually fail on broken code?",
        "Ask it to run the test and show you the real output — " +
          "not a description, the actual printed result — with:" +
          "\n\n```\nRun this test and show me the exact output,\n" +
          "not a summary of what it should show.\n```",
        "Now ask for a self-review with: \"Review your own diff " +
          "as a skeptical senior dev — what's the weakest part of " +
          "this change?\" Compare its answer to what you can see " +
          "in the diff yourself.",
        "If the change touches data, money, or anything security- " +
          "related, also request one guardrail by name — input " +
          "validation or a real error message — and ask it to " +
          "demonstrate the guardrail rejecting a bad input.",
      ],
      checklist: [
        {
          id: "requested-test",
          text: "I asked for a test that fails without the change " +
            "and passes with it, before accepting anything",
        },
        {
          id: "checked-test-quality",
          text: "I read the test and confirmed it checks a real " +
            "expected value, not just that something ran",
        },
        {
          id: "saw-real-output",
          text: "I saw the actual run output, not just a claim " +
            "that it works",
        },
        {
          id: "got-self-review",
          text: "I asked for a self-review and weighed it against " +
            "the diff myself",
        },
        {
          id: "noted-catch",
          text: "I can say in one sentence whether any of this " +
            "caught something I'd otherwise have missed",
        },
      ],
      reflection: [
        "Did the requested test turn out to be a real check or a",
        "vacuous one like the spot-the-bug example? And on a scale",
        "from \"changed nothing\" to \"caught a real problem,\" what",
        "did demanding proof actually buy you this time?",
      ].join("\n"),
    },
  ],
};
