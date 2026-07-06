# House Style Guide — how every lesson is written

Read this whole file before writing a lesson. Deviating from it is the #1 reason a lesson
gets sent back.

## Who you're writing for

A smart adult who has shipped real things with AI tools but has never read a programming
book and doesn't want to. They are not "learning to code" — they are learning to *read*
code and *direct* an AI. Respect their intelligence; assume zero prior CS vocabulary.

Every lesson answers three reader questions, in order:
1. **Why do I care?** (open with the pain or payoff, in their world)
2. **How does it actually work?** (the mechanism, with real code they read)
3. **What do I do with this when driving my AI?** (the practical move)

## Voice

- Direct, warm, confident. A sharp friend explaining over coffee — not a professor, not a hype-man.
- Second person ("you"), present tense, active voice.
- Contractions welcome. Humor allowed in small doses; never at the reader's expense.
- Short sentences. Short paragraphs (1–4 sentences). No wall of text survives review.
- **Never** condescending: banned phrases — "simply", "just" (as in "just do X"), "obviously",
  "of course", "easy", "trivial", "as we all know".
- No academic hedging ("it could be argued..."), no filler ("in this lesson we will...").
  Start lessons in the middle of the action: first sentence earns attention.

## The prime directive: jargon debt is always paid

Every technical term is defined **at first use** in plain English — inline, or with a
`callout(term)` block. If a term was defined in an earlier lesson, you may use it freely
but add a parenthetical nudge on first reuse: "the state (the data your app remembers,
from lesson 2-3)". Check the curriculum map to know what's already been taught — never
use a concept from a *later* lesson.

## Analogies

- One **primary analogy** per concept, developed properly (3+ sentences), then reused
  consistently through the lesson. Don't stack three different metaphors for one idea.
- Always show the seam: one sentence on where the analogy breaks down, when it matters.
- Analogies come from everyday adult life (kitchens, contracts, mail, hotels, traffic),
  not from other technical domains.

## Code samples

- Realistic app-flavored scenarios: carts, todos, profiles, bookings, invoices, playlists.
  Never `foo`/`bar`, never abstract math examples.
- Modern JS: `const`/`let`, arrow functions where natural, template literals, `===`.
- Small: teaching snippets 5–15 lines; walkthrough listings up to ~40 lines.
- Every sample must actually work (mentally execute it; check your quiz answers against it).
- Comments inside teaching code only when the lesson is *about* the comment; the
  annotations/walkthrough steps do the explaining.

## Interactives — what each is for

- **walkthrough**: the workhorse. Use when the skill is *following* code. Steps tell a
  story; each step's text says what happens AND why it matters. First step often orients
  ("before running anything, notice the shape of this file").
- **predict-output**: use to surface a misconception (the wrong choices are the point —
  each wrong choice is a real belief a learner might hold, and its feedback names it).
- **spot-the-bug**: use to train the reviewer's eye. The bug must be one a real AI tool
  plausibly writes; the explanation states the mechanism ("line 7 compares a string to a
  number, so the condition is never true").
- **sandbox**: use when *feeling* it beats reading it (change a value, press run, see it).
  Instructions must give a concrete experiment, not "play around".
- **quiz**: every lesson ends with one (it may also appear mid-lesson). Questions test
  understanding, not memory of the lesson's phrasing. At least one question shows code.
  At least one question is scenario-flavored ("your AI just did X — what do you suspect?").
- **mission**: written like a quest briefing: concrete scenario, numbered steps with
  copy-paste-able prompts in fenced blocks, a checklist the learner can honestly verify
  alone, and a reflection that connects back to the lesson's objective.

## Connecting the web

- Open by hooking backward when natural ("You met state in lesson 2-3; here's where it
  gets dangerous").
- Close every lesson with a short **"When you're driving"** text block: 2–4 bullet points
  translating the lesson into moves the learner makes with their AI tool from now on.
- Reference lessons by id in plain text ("lesson 2-3") — never as links.

## AI-tool neutrality

The learner may use Claude Code, Cursor, ChatGPT, Copilot, Lovable, anything. Write
prompts and missions tool-agnostically ("your AI tool", "your assistant"). Named tools
appear only in lesson 5-5's landscape survey.

## Length and rhythm

- 700–1,600 words of prose per lesson; 20–40 minutes of learner time including interactives.
- Rhythm rule: after every 2–3 prose blocks, something non-prose happens (code, callout,
  interactive, table).
- Headings inside `text` blocks (##) every 200–350 words; heading text is a claim or a
  question, not a label ("The machine does exactly what you said" beats "Execution").

## Honesty rules

- Simplifications are flagged: "this is 90% true; the missing 10% won't bite you until
  much later" beats a lie that unravels in module 4.
- Never promise the learner they'll "master" anything. Promise recognition and leverage.
- When a topic is genuinely deep (closures, the event loop), say so and draw the line:
  "there's more here, but this is all the reading skill you need."
