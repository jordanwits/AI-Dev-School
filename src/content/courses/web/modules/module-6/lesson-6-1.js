// Lesson 6-1 — Specify What, Not How
// Module 6: Driving the AI
// Assumes modules 0-5 in full. Knows: functions and reading a
// signature (1-5), state (2-3), frontend vs backend (3-4),
// dependencies and node_modules (4-3), that an LLM predicts the
// typical-looking answer rather than reasoning from a spec (5-1),
// that it only sees what's in its context (5-2), and the six
// named failure modes — hallucinated API, stale knowledge, scope
// creep, silent breakage, overengineering, security naivety (5-3).
// No diff reading (6-3), no interrogation prompts (6-4), no
// review ritual yet — this lesson is about the ask, not the review.

export default {
  id: "6-1",
  title: "Specify What, Not How",
  minutes: 22,
  objectives: [
    "Explain why a vague prompt produces confident but wrong code",
    "Write a brief using What, Why, Done-when, and Don't-touch",
    "Turn a feature idea into testable acceptance criteria",
    "Separate specifying behavior from dictating implementation",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You type \"add a way to save items for later\" into your",
        "AI tool. It comes back fast, confident, and wrong — not",
        "broken, just not what you meant. Maybe it built a wishlist",
        "page nobody asked for. Maybe it quietly changed how the",
        "cart total is calculated. Maybe it's fine, and you won't",
        "find out it isn't until a customer hits the one case you",
        "never described.",
        "",
        "None of that is the AI being careless. You handed it one",
        "sentence and it had to invent the other nine hundred",
        "decisions a real feature needs. This lesson is about",
        "writing the sentence differently — so the decisions it",
        "invents are the small ones, not the ones that matter.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Vague in, confident garbage out",
      body: [
        "You learned in lesson 5-1 that an AI predicts the",
        "*typical* answer to what you asked — it doesn't reason",
        "from a spec you never wrote. A vague ask has no spec at",
        "all, so \"typical\" is the only thing left to predict from.",
        "You get a real feature, built with total confidence, that",
        "happens to be someone else's typical guess at what you",
        "meant. The fix isn't a better AI. It's a better ask.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The gap between what you meant and what you said",
        "",
        "\"Add a way to save items for later\" feels complete to",
        "you, because your head is already full of context the",
        "sentence never mentions: which page, what happens to the",
        "price, whether it survives a page reload, whether it",
        "touches checkout. None of that made it into the words.",
        "The AI can't read the context in your head — only your",
        "context window (the AI's entire working memory for this",
        "request, from lesson 5-2) — so it fills every gap with",
        "its own typical guess. Fill enough gaps with guesses and",
        "the result stops being *your* feature.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Brief",
      body: [
        "A short, structured description of a feature you want",
        "built: what it does, why it matters, how you'll know it's",
        "done, and what it must leave alone. Not code, not a design",
        "doc — just enough specifics that an AI (or a person) has",
        "no gaps left to guess at.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Four questions that close the gaps",
        "",
        "A brief answers four questions, always in the same order.",
        "Skip one and that's exactly where the AI starts guessing:",
        "",
        "- **What** — the behavior, described from the outside. What",
        "does the person using your app see and do?",
        "- **Why** — the reason this matters. Why does an AI need",
        "this? Because \"why\" resolves ties the \"what\" left open —",
        "if two designs both satisfy the ask, the reason tells it",
        "which one you'd actually want.",
        "- **Done-when** — a list of testable sentences. Not \"it",
        "should feel smooth,\" but \"when X happens, Y is true.\"",
        "- **Don't-touch** — the parts of your app that must come",
        "out exactly as they went in. Files, features, behavior.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Behavior, not implementation",
      body: [
        "Notice what's missing from that list: *how* to build it.",
        "\"Use a `Set` for this,\" \"add a new column called",
        "`savedAt`,\" \"put this in a new file\" — those are",
        "implementation choices, and a brief mostly leaves them to",
        "the AI. Specify the outside — what a person experiences —",
        "and let it choose the inside. You only dictate",
        "implementation when you have a real constraint: an",
        "existing helper it should reuse, a shape the data already",
        "has, a file it must stay inside.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Acceptance criteria are sentences you can test",
        "",
        "\"Done-when\" is the section that does the most work, and",
        "it's the one people write laziest. \"The feature works\" is",
        "not a done-when — nobody, human or AI, can check it against",
        "anything. An **acceptance criterion** is a sentence with a",
        "condition and a checkable result: *when* this happens,",
        "*then* this is true. \"When you click save, the item leaves",
        "the cart total\" is a sentence you can actually go verify",
        "by clicking it. \"It should work well\" isn't.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Acceptance criteria",
      body: [
        "The testable sentences that define \"done\": each one names",
        "a condition and the result that must follow. Written as",
        "\"when X, then Y\" so that anyone — you, a teammate, the AI",
        "itself — can check a finished feature against them one by",
        "one, instead of just eyeballing whether it \"seems right.\"",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "Building one brief, section by section",
      intro: [
        "Here's a real brief for the save-for-later feature, all",
        "four sections. Read it once end to end, then trace what",
        "each section is doing and why it's shaped that way.",
      ].join("\n"),
      code: [
        "What: Add a \"save for later\" button on each",
        "product card. Clicking it moves that item from",
        "the cart into a separate saved list, without",
        "changing its price or quantity.",
        "",
        "Why: Customers keep emptying their cart to",
        "remove things they're not ready to buy, then",
        "can't find them again. A saved list lets them",
        "clear the cart without losing the item.",
        "",
        "Done when:",
        "- Clicking \"save for later\" removes the item",
        "  from the cart total immediately.",
        "- The item appears in a new \"Saved\" section,",
        "  showing its name, image, and price.",
        "- Reloading the page keeps saved items saved.",
        "- The cart's total price updates to exclude",
        "  any item that was saved.",
        "",
        "Don't touch: checkout, payment, or anything in",
        "src/api/. Use the existing Item type — don't",
        "add new fields to it.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 4],
          title: "What describes the outside, not the code",
          text: [
            "This says what a person clicks and what happens next",
            "— \"moves that item,\" \"without changing its price.\" It",
            "never says how the list is stored or which function",
            "does the moving. That's on purpose: the AI chooses the",
            "implementation, you choose the behavior.",
          ].join("\n"),
        },
        {
          lines: [6, 9],
          title: "Why breaks ties the What leaves open",
          text: [
            "There are several ways to build \"save for later\" that",
            "all satisfy line 1–4. Knowing customers are losing",
            "items they weren't ready to buy tells the AI this needs",
            "to feel like a safety net, not a wishlist for browsing —",
            "a nudge toward the right shape when it has a choice.",
          ].join("\n"),
        },
        {
          lines: [11, 18],
          title: "Every done-when line is checkable by clicking",
          text: [
            "Each bullet names a trigger and a result: click this,",
            "then that becomes true. You could hand this list to",
            "anyone with no context on the feature and they could",
            "still verify it, one line at a time, without asking you",
            "a single question.",
          ].join("\n"),
        },
        {
          lines: [14, 14],
          title: "One line quietly prevents a whole guess",
          text: [
            "Without this line, an AI predicting the *typical* saved-",
            "items feature might reasonably build a totally separate",
            "wishlist page. This sentence rules that out in five",
            "words — cheaper than discovering the wrong shape after",
            "it's built.",
          ].join("\n"),
        },
        {
          lines: [20, 22],
          title: "Don't-touch is where you name the blast radius",
          text: [
            "Checkout and payment have nothing to do with saving an",
            "item, but a real feature can drift there if nobody says",
            "otherwise — this is your fence against scope creep",
            "(from lesson 5-3) before the AI ever gets the chance.",
            "Naming the existing `Item` type here is a real",
            "constraint: reuse what exists instead of inventing a",
            "parallel shape for the same data.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## Watch the same one-sentence ask, two ways",
        "",
        "The clearest way to feel the difference a brief makes is",
        "to watch the same request go in twice — once as the",
        "one-liner you'd type without thinking, once through the",
        "template. Same feature. Very different amount of guessing",
        "left for the AI to do.",
      ].join("\n"),
    },
    {
      type: "compare",
      left: {
        label: "The vague ask",
        code: [
          "Add a way for users to leave a review",
          "on a product.",
        ].join("\n"),
        lang: "text",
      },
      right: {
        label: "The brief",
        code: [
          "What: Let a signed-in user leave a 1-5",
          "star rating and an optional text comment",
          "on a product they've purchased. Show all",
          "reviews on that product's page, newest",
          "first.",
          "",
          "Why: Shoppers keep asking support whether",
          "an item runs small or holds up well.",
          "Real reviews answer that without a human",
          "in the loop.",
          "",
          "Done when:",
          "- A user who never bought the product",
          "  cannot submit a review for it.",
          "- Submitting a rating with no comment is",
          "  allowed and displays with stars only.",
          "- The product page shows the average",
          "  rating and the total review count.",
          "- A user can only leave one review per",
          "  product they own.",
          "",
          "Don't touch: the checkout flow or the",
          "existing Product type. Reviews are a new,",
          "separate piece of data.",
        ].join("\n"),
        lang: "text",
      },
      caption: [
        "Both sentences describe \"reviews.\" Only one of them",
        "answers the questions an AI actually has to resolve before",
        "it can write a single line: who's allowed to review, what",
        "happens with no comment, what happens on a repeat review,",
        "whether this can reach into checkout. Left unanswered,",
        "the AI picks *a* typical answer to each — maybe letting",
        "anyone review anything, maybe silently requiring text,",
        "maybe allowing five reviews from the same person. None of",
        "those are bugs. They're guesses you never corrected,",
        "because you never asked the question.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "A brief isn't a guarantee",
      body: [
        "A great brief massively narrows the guessing — it doesn't",
        "eliminate review. The AI can still reach for a hallucinated",
        "method, overengineer the storage, or miss an edge case your",
        "done-when list didn't think to name. A brief fixes the",
        "*input* problem. You'll spend the rest of this module on",
        "the *output* problem: reviewing what actually comes back.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the line sits",
        "",
        "New builders often overcorrect once they feel this gap —",
        "they start specifying variable names, file structure, even",
        "which loop to use. That's not a stronger brief, it's you",
        "quietly doing the AI's job for it and losing the speed",
        "that made this whole way of building worth it. The line to",
        "hold: **describe the outside, constrain only what genuinely",
        "must not move.** \"Don't touch checkout\" is a real",
        "constraint — checkout breaking is expensive. \"Name the",
        "variable `savedItem`\" almost never is.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Why does a vague, one-sentence ask tend to produce",
            "confident code that's still wrong?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "The AI fills every gap you left with its own",
                "typical guess, and that guess may not match what",
                "you actually meant",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. From lesson 5-1, the AI predicts the typical",
                "answer when there's no spec to reason from. A vague",
                "ask leaves gaps, and every gap gets filled with a",
                "confident guess that may not be your guess.",
              ].join("\n"),
            },
            {
              text: "The AI deliberately ignores short prompts",
              correct: false,
              feedback: [
                "It doesn't ignore anything — it answers a short",
                "prompt exactly as confidently as a detailed one. The",
                "problem isn't that it tries less; it's that it has",
                "less of your actual intent to work from.",
              ].join("\n"),
            },
            {
              text: "Short prompts always trigger a hallucinated API",
              correct: false,
              feedback: [
                "A hallucinated API (from lesson 5-3) is a specific",
                "failure — an invented method call — and it can",
                "happen on any prompt, long or short. Vagueness",
                "causes wrong *decisions*, not that one specific bug.",
              ].join("\n"),
            },
            {
              text: "The AI asks clarifying questions instead of coding",
              correct: false,
              feedback: [
                "Most AI coding tools won't stop to interview you by",
                "default — they proceed and guess. That's exactly why",
                "the guessing has to be closed off in the prompt",
                "itself, before it ever starts.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An AI predicts the typical answer to whatever you gave",
            "it (lesson 5-1). A one-sentence ask carries almost none",
            "of the context in your head, so it gets replaced with",
            "the AI's own guess at every decision you didn't make —",
            "confidently, and not necessarily correctly.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which sentence is a real **acceptance criterion** —",
            "one you could actually go test?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "When a user with an empty cart clicks checkout,",
                "they see an error and no order is created",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right shape. It names a trigger (\"clicks checkout\"",
                "with an empty cart) and a checkable result (an",
                "error shows, no order exists). Anyone could verify",
                "this by doing exactly that.",
              ].join("\n"),
            },
            {
              text: "The checkout experience should feel fast and easy",
              correct: false,
              feedback: [
                "\"Fast and easy\" has no trigger and no checkable",
                "result — there's nothing to click or measure that",
                "proves it true or false. It's a feeling, not a",
                "criterion.",
              ].join("\n"),
            },
            {
              text: "Use a well-structured, maintainable checkout flow",
              correct: false,
              feedback: [
                "This is about implementation quality, not behavior,",
                "and it isn't testable by clicking anything. Also",
                "worth noticing: it's dictating *how* to build, not",
                "describing *what* it does.",
              ].join("\n"),
            },
            {
              text: "The AI should be careful with the checkout code",
              correct: false,
              feedback: [
                "\"Be careful\" gives the AI nothing concrete to check",
                "itself against. A real criterion names a specific",
                "trigger and a specific, verifiable result.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A real acceptance criterion is a \"when X, then Y\"",
            "sentence: a trigger and a checkable result. \"Feels",
            "fast,\" \"be careful,\" and \"well-structured\" all fail",
            "that test — nobody can click something and confirm",
            "them true or false.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your brief's What section says: \"store saved items",
            "using a `Map`, in a new file called",
            "`savedItemsStore.js`.\" What's the issue with this line?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "It specifies implementation details instead of",
                "behavior, taking away a choice the AI should make",
              ].join("\n"),
              correct: true,
              feedback: [
                "Exactly. `Map` and the file name are how, not what.",
                "Unless there's a real reason (an existing pattern",
                "it must match), this kind of line does the AI's",
                "job for it and adds no behavior information at all.",
              ].join("\n"),
            },
            {
              text: [
                "It belongs in Don't-touch instead of What",
              ].join("\n"),
              correct: false,
              feedback: [
                "Don't-touch is for things that must stay unchanged",
                "— it isn't the right home for this sentence either.",
                "The real issue is that it's an implementation",
                "choice, not a behavior description, in any section.",
              ].join("\n"),
            },
            {
              text: "It's too short to be useful",
              correct: false,
              feedback: [
                "Length isn't the problem — plenty of short lines in",
                "a brief are exactly right (\"reloading the page keeps",
                "saved items saved\" is short and great). This one is",
                "long *and* still not describing behavior.",
              ].join("\n"),
            },
            {
              text: "It contradicts the Why section",
              correct: false,
              feedback: [
                "Nothing about storing data in a `Map` conflicts with",
                "any stated reason — there's no contradiction here.",
                "The problem is that it's dictating how to build,",
                "which crowds out the AI's own implementation choice.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A brief specifies the outside — what a person",
            "experiences — and leaves implementation choices like",
            "data structures and file names to the AI, unless a",
            "real constraint (matching an existing pattern, reusing",
            "a helper) makes that detail necessary.",
          ].join("\n"),
        },
        {
          prompt: [
            "You wrote a brief for \"save for later\" but forgot a",
            "Don't-touch section. The AI's diff turns out to touch",
            "your checkout code. What does this most resemble?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Scope creep — with no fence named, the AI had no",
                "signal that checkout was off-limits",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right call. Scope creep (lesson 5-3) is work outside",
                "the boundary of the ask — and without a Don't-touch",
                "line, there was no stated boundary for checkout to",
                "be outside of.",
              ].join("\n"),
            },
            {
              text: [
                "A hallucinated API, since checkout code shouldn't",
                "have been touched at all",
              ].join("\n"),
              correct: false,
              feedback: [
                "A hallucinated API is a specific bug — a call to a",
                "method or package that doesn't exist. Touching an",
                "unrelated file isn't that; it's an unbounded change",
                "reaching somewhere you never fenced off.",
              ].join("\n"),
            },
            {
              text: "Proof that the AI cannot be trusted with any brief",
              correct: false,
              feedback: [
                "One missing section doesn't mean briefs don't work —",
                "it means this particular brief left a gap. Add the",
                "Don't-touch line next time and that same gap closes.",
              ].join("\n"),
            },
            {
              text: [
                "A sign the What section was too vague to be",
                "understood",
              ].join("\n"),
              correct: false,
              feedback: [
                "The What section can be perfectly clear about saving",
                "items and still say nothing about checkout — those",
                "are two different sections doing two different",
                "jobs. The missing fence is a Don't-touch problem.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Don't-touch exists specifically to name the blast",
            "radius before the AI starts. Skip it, and an otherwise",
            "clear ask still leaves the door open to drift into",
            "code you never mentioned — the textbook shape of scope",
            "creep from lesson 5-3.",
          ].join("\n"),
        },
        {
          prompt: [
            "What job does the Why section do that What alone",
            "can't?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "It breaks ties — when more than one design satisfies",
                "the What, Why points toward the one you'd actually",
                "want",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. Several valid designs can all satisfy the",
                "same What. Knowing the reason behind the ask nudges",
                "the AI toward the shape that actually solves your",
                "problem, not just any shape that fits the words.",
              ].join("\n"),
            },
            {
              text: "It lists the testable done-when sentences",
              correct: false,
              feedback: [
                "Testable, checkable sentences are the job of the",
                "Done-when section specifically. Why is about the",
                "reason behind the feature, not the verification",
                "list.",
              ].join("\n"),
            },
            {
              text: "It tells the AI which files it's allowed to touch",
              correct: false,
              feedback: [
                "Naming what must stay untouched is Don't-touch's",
                "job. Why doesn't fence off any part of the codebase",
                "— it explains motivation, which is a different",
                "kind of information entirely.",
              ].join("\n"),
            },
            {
              text: "It's optional flavor text the AI mostly ignores",
              correct: false,
              feedback: [
                "It's doing real work, not decoration. When the What",
                "leaves more than one design possible, Why is the",
                "thing that steers the AI toward the version that",
                "actually fits your reason for building it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "What describes behavior from the outside, but often",
            "more than one implementation satisfies the same",
            "behavior. Why supplies the motivation that resolves",
            "that ambiguity — it's what lets the AI choose *your*",
            "typical answer instead of just *a* typical answer.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before you send a feature request, write four short",
        "sections first: **What**, **Why**, **Done-when**,",
        "**Don't-touch**. Even three bullets each beats one",
        "sentence with none.",
        "- Turn every done-when item into a \"when X, then Y\"",
        "sentence you could actually go test by hand.",
        "- Describe the outside — what a person sees and does —",
        "and let the AI choose the implementation. Only dictate",
        "specifics you have a real reason for.",
        "- Always name a Don't-touch list for anything expensive to",
        "break: checkout, payment, auth, existing data shapes. An",
        "unnamed boundary isn't a boundary at all.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Write a real brief and grade what comes back",
      estMinutes: 15,
      scenario: [
        "Pick one real feature you actually want in one of your",
        "own projects — something you'd normally just type as a",
        "one-liner. You're going to write it as a full brief",
        "instead, hand it to your AI tool, and grade the result",
        "against your own list.",
      ].join("\n"),
      steps: [
        "Write the What: describe the behavior from the outside " +
          "— what a user sees and does — in 2-4 sentences. No " +
          "file names, no data structures, no code.",
        "Write the Why: one or two sentences on the real reason " +
          "this feature matters to your app or your users.",
        "Write Done-when: 3-6 \"when X, then Y\" sentences you " +
          "could personally go test by clicking through the " +
          "finished feature.",
        "Write Don't-touch: name anything expensive to break " +
          "(payments, auth, existing data) plus anything existing " +
          "the AI should reuse instead of reinventing.",
        "Hand the whole brief to your AI tool as one message and " +
          "let it build.",
        "When it says it's done, go through your own Done-when " +
          "list one line at a time and mark each as pass or fail " +
          "— don't just skim the result and feel satisfied.",
      ],
      checklist: [
        {
          id: "wrote-what",
          text: "I described behavior only — no implementation " +
            "details in the What",
        },
        {
          id: "wrote-why",
          text: "I stated a real reason the feature matters",
        },
        {
          id: "testable-criteria",
          text: "Every done-when line is a testable \"when X, " +
            "then Y\" sentence",
        },
        {
          id: "named-boundary",
          text: "I named at least one real Don't-touch constraint",
        },
        {
          id: "graded-result",
          text: "I checked the finished feature against my own " +
            "done-when list, line by line",
        },
      ],
      reflection: [
        "Did writing the Done-when list before you asked change",
        "what you asked for? And when you graded the result — did",
        "any line fail that a one-sentence ask would have let you",
        "miss entirely?",
      ].join("\n"),
    },
  ],
};
