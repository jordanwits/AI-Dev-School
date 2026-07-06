// Lesson 5-2 — Context: What the AI Can and Can't See
// Module 5: How AI Writes Code
// Assumes modules 0-4 and lesson 5-1 only. 5-1 established:
// code generation is prediction over patterns, not lookup or
// reasoning from a spec; confidence isn't correlated with
// correctness. No failure catalog (5-3), no plausible-vs-correct
// (5-4), no tool taxonomy (5-5), no module 6 vocabulary yet.

export default {
  id: "5-2",
  title: "Context: What the AI Can and Can't See",
  minutes: 22,
  objectives: [
    "Define the context window as the AI's entire working memory",
    "List what a tool does NOT automatically see: repo, database, " +
      "env, running app",
    "Explain why an AI reinvents code that already exists in " +
      "your project",
    "State the practical fix: tell it where to look, every time",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You already have a `formatPhone` helper buried in",
        "`src/utils/format.js`. You ask your AI for \"a function",
        "that formats a phone number for display,\" and it writes",
        "you a brand new one — different name, same job, sitting a",
        "few files away from the one you forgot you had.",
        "",
        "The AI didn't miss it because it's careless. It missed it",
        "because it never saw it. Lesson 5-1 covered *how* an AI",
        "writes code — matching patterns, not reasoning from a full",
        "picture of your app. This lesson covers *what it was",
        "looking at* when it wrote that code. Once you can answer",
        "that question for any AI reply, a whole category of its",
        "mistakes stops being mysterious.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "The question worth asking about any AI reply",
      body: [
        "Before you judge an AI's code as smart or sloppy, ask what",
        "it actually had in front of it when it wrote that code.",
        "That single question reframes a surprising number of",
        "\"weird\" AI moments — starting with the one below.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Everything it knows fits on one table",
        "",
        "Picture hiring a consultant for the afternoon. You sit",
        "them down at a table and hand over the documents that",
        "matter for the job. They read fast, they're sharp, and",
        "everything they tell you is built entirely from what's on",
        "that table — nothing from the filing cabinets down the",
        "hall, unless you get up and bring a folder over yourself.",
        "",
        "That table is the AI's **context**: your messages in this",
        "conversation, plus whatever files or text you've shown it",
        "or it has read. Nothing else. Not your whole project, not",
        "your database, not the app running in your browser right",
        "now — only what's physically on the table.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Context window",
      body: [
        "The **context window** is everything an AI tool can \"see\"",
        "while it answers you: your messages so far in this chat,",
        "plus any files, snippets, or text that were shown to it or",
        "that it read itself. It is the AI's entire working memory",
        "for the task — nothing exists for it outside that window,",
        "no matter how closely related it is.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "That's the whole idea, and it's easy to state but hard to",
        "keep in mind mid-conversation, because the AI never *tells",
        "you* the table is nearly empty. It just answers, fluently,",
        "using only what's there — the same fluent confidence from",
        "lesson 5-1, now aimed at whatever slice of your app it",
        "happens to have in front of it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "What's NOT automatically on the table",
      body: [
        "Unless you hand it over (or the tool actively goes and",
        "fetches it), the AI does not automatically have:",
        "",
        "- **Your whole repo** — every other file in the project,",
        "including the helper you wrote last week",
        "- **Your database** — the tables and rows from lesson 3-6",
        "live on a server; the AI can't peek in",
        "- **Your `.env` file** — the environment variables from",
        "lesson 4-4 that hold your real settings and secrets",
        "- **Your running app** — what's actually on screen right",
        "now, in the browser, from lesson 3-3",
        "",
        "A plain chat tool sees exactly what you pasted. Nothing",
        "more, however obvious the connection seems to you.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Long chats lose their beginning",
        "",
        "The table has a size limit, too. Keep a conversation going",
        "long enough — dozens of messages, several files pasted in",
        "— and older material starts getting pushed off to make room",
        "for new. Think of the table as also being a conveyor belt:",
        "new documents come in one side, and once it's full, the",
        "oldest ones quietly slide off the other side to the floor.",
        "",
        "That decision you and the AI agreed on message six? By",
        "message forty, it may no longer be on the table. The AI",
        "won't announce that it forgot — it will just answer",
        "message forty using whatever's currently in front of it,",
        "confidently, as if the missing decision never happened.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "A rough gauge, not a rule",
      body: [
        "You can't see the table's edge from where you sit, and",
        "the exact size varies by tool and changes over time — this",
        "isn't a number worth memorizing. The practical signal is",
        "behavioral: if the AI starts contradicting an early",
        "decision or re-asking something you already settled, treat",
        "that as \"the table's probably full\" and restate what",
        "matters, rather than assuming it changed its mind.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Watching it happen, live",
        "",
        "Here's a real shape of conversation: you ask for a small",
        "feature, the AI delivers clean, working-looking code, and",
        "it's only afterward that the actual problem surfaces. Read",
        "this one like you'd read any transcript — the bug isn't in",
        "the code's logic at all. It's in what was and wasn't on",
        "the table when the code got written.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "The AI writes a helper that already exists",
      intro: [
        "This is a chat transcript, not a code file — read it the",
        "way you'd read messages going back and forth. Watch for",
        "the moment the human has to physically hand over a file",
        "the AI should have already had.",
      ].join("\n"),
      code: [
        "You: Add a helper that formats a US phone number",
        "for display, like (555) 123-4567. Use it on the",
        "contact card.",
        "",
        "AI: Sure! Here's a formatPhoneNumber helper and",
        "the updated contact card:",
        "",
        "function formatPhoneNumber(digits) {",
        "  const clean = digits.replace(/\\D/g, \"\");",
        "  const area = clean.slice(0, 3);",
        "  const mid = clean.slice(3, 6);",
        "  const last = clean.slice(6, 10);",
        "  return `(${area}) ${mid}-${last}`;",
        "}",
        "",
        "// ContactCard.jsx",
        "<p>{formatPhoneNumber(contact.phone)}</p>",
        "",
        "You: Wait — check src/utils/format.js first.",
        "",
        "AI: You're right, I hadn't read that file. It",
        "already has formatPhone(digits), doing the exact",
        "same job:",
        "",
        "// src/utils/format.js (already existed)",
        "export function formatPhone(digits) {",
        "  const clean = digits.replace(/\\D/g, \"\");",
        "  const area = clean.slice(0, 3);",
        "  const mid = clean.slice(3, 6);",
        "  const last = clean.slice(6, 10);",
        "  return `(${area}) ${mid}-${last}`;",
        "}",
        "",
        "I'll delete my new copy and import the existing",
        "one instead.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 3],
          title: "A perfectly reasonable ask",
          text: [
            "Nothing wrong with this request — it's small and",
            "specific, the way lesson 6-1 will later teach you to",
            "ask. The catch is invisible here: the human knows a",
            "`formatPhone` helper already exists. The AI has no way",
            "to know that yet, because nothing on this line tells",
            "it to look.",
          ].join("\n"),
        },
        {
          lines: [8, 14],
          title: "A brand new helper, written from scratch",
          text: [
            "This code is genuinely fine on its own terms — it does",
            "exactly what was asked, cleanly. That's the trap. There",
            "is nothing about *this function* that's wrong. The",
            "problem is one file over, completely outside what the",
            "AI had in front of it.",
          ].join("\n"),
        },
        {
          lines: [16, 17],
          title: "It gets wired straight into the app",
          text: [
            "The AI plugs its new helper into the contact card",
            "immediately. From its side of the table, this is just",
            "finishing the job it was asked to do — competently,",
            "confidently, and completely unaware that it just",
            "duplicated something.",
          ].join("\n"),
        },
        {
          lines: [19, 19],
          title: "The human has to hand over the missing folder",
          text: [
            "This is the whole lesson in one line. The human knows",
            "something the AI's table didn't have on it, and has to",
            "physically point at the file before the AI can react",
            "to it. Nothing forced that file onto the table — someone",
            "had to put it there.",
          ].join("\n"),
        },
        {
          lines: [26, 32],
          title: "Same job, same shape, already written",
          text: [
            "Once the file is on the table, the AI reads it fine —",
            "there's no comprehension problem here. `formatPhone`",
            "does the identical work as `formatPhoneNumber`. This is",
            "what \"reinventing code that already exists\" actually",
            "looks like: not a dumber AI, just a different table.",
          ].join("\n"),
        },
        {
          lines: [34, 35],
          title: "The fix is easy once the gap is visible",
          text: [
            "Deleting the duplicate and importing the real one takes",
            "seconds. The expensive part was never the fix — it was",
            "however long the duplicate might have lived unnoticed",
            "if nobody had checked. That's the move to take away:",
            "check before you ask, not after.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## \"Just read my repo\" is a real feature, with a catch",
        "",
        "Some AI tools are **agentic** — a term you'll meet fully in",
        "lesson 5-5, but the short version here: instead of only",
        "reading what you paste, an agentic tool can go open files",
        "in your project itself, the way you would. That's a real",
        "upgrade. It's also not a blank check.",
        "",
        "An agentic tool still has to *choose* what to open, out of",
        "everything in your project — it isn't reading all of it at",
        "once any more than you'd reread an entire filing cabinet",
        "before answering one question. It might search for",
        "`formatPhone` and find it, or it might search for",
        "different words and miss it entirely. More access narrows",
        "the odds of a duplicate like this one. It doesn't erase",
        "them.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this matters more than it sounds like it should",
      body: [
        "\"It didn't see the file\" sounds like a small technical",
        "footnote. It's actually the root cause behind a wide range",
        "of AI mistakes that look, on the surface, like completely",
        "different problems — duplicated helpers, code that ignores",
        "a rule you set three files away, a fix that contradicts a",
        "decision from earlier in a long chat. One question — *what",
        "was in context when this was written?* — explains all of",
        "them at once.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The practical rule: tell it where to look",
      body: [
        "Before asking for anything that touches existing code,",
        "name the relevant files or folders yourself: \"there's",
        "already a formatting helper in src/utils — check there",
        "before writing a new one.\" Don't assume a tool has looked",
        "around just because it *could have*. Naming the table's",
        "contents yourself is the cheapest fix on this whole",
        "lesson.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's the seam in the consultant analogy, and it matters:",
        "a real consultant, handed an empty table, will usually ask",
        "\"do you have anything else on this?\" before answering. A",
        "plain AI chat tool typically won't — it just answers with",
        "what it has, as fluently as if the table were full. That's",
        "the same confidence-without-a-confidence-signal from lesson",
        "5-1, and it's exactly why the burden sits on you to hand",
        "over the folder before asking, not to wait and see if it",
        "asks for it.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Which of these is the most accurate description of an",
            "AI tool's context window?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Everything it can currently see: this chat's " +
                "messages, plus any files or text shown to it or " +
                "read by it",
              correct: true,
              feedback: [
                "Right. Context is the AI's entire working memory —",
                "bounded by exactly what's been handed over or read,",
                "and nothing beyond that.",
              ].join("\n"),
            },
            {
              text: "Your entire project, since the AI was trained " +
                "on code like yours",
              correct: false,
              feedback: [
                "Training and context are different things. Lesson",
                "5-1 covered training — general patterns learned",
                "long before your chat existed. Context is what's on",
                "the table *right now*, for this specific task, and",
                "your project isn't there unless someone put it",
                "there.",
              ].join("\n"),
            },
            {
              text: "Whatever is technically possible for the tool " +
                "to access, like your database or your files",
              correct: false,
              feedback: [
                "\"Could access in theory\" isn't the same as \"has",
                "in front of it right now.\" A tool might be capable",
                "of reading a file, but until it (or you) actually",
                "does, that file isn't part of its context.",
              ].join("\n"),
            },
            {
              text: "Only the single most recent message you sent",
              correct: false,
              feedback: [
                "Context is bigger than one message — it's the",
                "running total of the conversation and anything",
                "shared in it, up to whatever limit the tool has.",
                "Older messages can fall out of it, but a single",
                "most-recent message understates it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Context is everything currently \"on the table\": the",
            "conversation so far, plus files or text that were",
            "pasted in or read. It's not your whole project by",
            "default, and it's not the same as what the AI learned",
            "during training — it's the specific, bounded material",
            "in front of it for this task.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the transcript, why did the AI write a brand new",
            "`formatPhoneNumber` instead of using the existing",
            "`formatPhone`?",
          ].join("\n"),
          code: [
            "You: Add a helper that formats a US phone number",
            "for display...",
            "",
            "AI: Sure! Here's a formatPhoneNumber helper...",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "src/utils/format.js was never shown to or " +
                "read by the AI before it answered",
              correct: true,
              feedback: [
                "Exactly. The existing helper wasn't on the table.",
                "The AI didn't ignore it or judge it inadequate —",
                "it had no way to know the file existed until",
                "the human named it directly.",
              ].join("\n"),
            },
            {
              text: "The AI decided its own version would perform " +
                "better",
              correct: false,
              feedback: [
                "There's no comparison happening here at all — the",
                "transcript shows no evidence the AI weighed one",
                "option against another. It never encountered",
                "the other option in the first place.",
              ].join("\n"),
            },
            {
              text: "formatPhone and formatPhoneNumber do slightly " +
                "different jobs",
              correct: false,
              feedback: [
                "Look again at both functions once the file is",
                "shared — line by line, they do the identical work.",
                "Same regex, same slicing, same returned string. The",
                "only difference is which one got written twice.",
              ].join("\n"),
            },
            {
              text: "The AI can't read files with a .js extension",
              correct: false,
              feedback: [
                "Nothing about a file extension blocks an AI from",
                "reading it — plenty of the code you've read all",
                "through this course lives in .js files an AI reads",
                "constantly. The barrier here was that the file was",
                "never shown to it, not what kind of file it was.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The duplicate exists purely because of context, not",
            "capability or judgment. The AI could read the file",
            "perfectly well once it was pointed at line 19 — it",
            "just hadn't been, and an AI doesn't go looking for what",
            "nobody mentioned.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're 45 messages into a long chat. The AI proposes a",
            "solution that quietly contradicts a naming rule you",
            "both agreed on back at message 6. What's the most",
            "likely explanation?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "That early decision has likely aged off the " +
                "context window as the conversation grew",
              correct: true,
              feedback: [
                "Yes. Long conversations push older material off",
                "the table to make room for newer messages. The",
                "agreement from message 6 may no longer be",
                "part of what the AI can see.",
              ].join("\n"),
            },
            {
              text: "The AI changed its mind about the naming rule",
              correct: false,
              feedback: [
                "An AI doesn't hold opinions that persist and later",
                "change on their own. If it's ignoring a rule it",
                "once used, the far more likely story is that the",
                "rule isn't on the table anymore — not that it was",
                "reconsidered and rejected.",
              ].join("\n"),
            },
            {
              text: "The rule was only ever a suggestion, not " +
                "something the AI has to follow",
              correct: false,
              feedback: [
                "If the AI applied the rule at message 6, it treated",
                "it as real then. What changed is more likely",
                "visibility into the earlier agreement, not the",
                "rule's authority.",
              ].join("\n"),
            },
            {
              text: "45 messages is short enough that this " +
                "shouldn't happen, so something else is wrong",
              correct: false,
              feedback: [
                "There's no fixed message count where this becomes",
                "safe to rule out — the exact size varies by tool,",
                "and it also depends on how much text (code included)",
                "each message carried. Forty-five messages of pasted",
                "files can fill the table faster than you'd expect.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Long chats are exactly where the conveyor-belt effect",
            "shows up: older messages, including agreements you",
            "made early on, can slide out of context to make room",
            "for new material. The fix is to restate what matters",
            "rather than assume it's still on the table.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which statement about agentic AI tools — the kind " +
              "that can open files in your project themselves — is",
            "most accurate?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "They still choose what to open, so they can " +
                "still miss a relevant file",
              correct: true,
              feedback: [
                "Right. Being able to look isn't the same as",
                "looking at everything. An agentic tool searches",
                "and picks files, and a poor search or an",
                "unexpected file name can still leave something",
                "important off the table.",
              ].join("\n"),
            },
            {
              text: "Once a tool can read your files, duplicates " +
                "like formatPhone become impossible",
              correct: false,
              feedback: [
                "Better odds, not a guarantee. The tool has to",
                "decide to look, and to look in the right place. A",
                "helper with an unexpected name or an unusual folder",
                "can still slip past a search.",
              ].join("\n"),
            },
            {
              text: "Agentic tools read every file in the project " +
                "before answering any question",
              correct: false,
              feedback: [
                "That would be enormously wasteful, and it isn't",
                "how these tools work — they search and select",
                "files relevant to the task, not the whole project",
                "every time.",
              ].join("\n"),
            },
            {
              text: "Agentic tools no longer have a context window " +
                "at all",
              correct: false,
              feedback: [
                "Every AI tool still has some working-memory limit;",
                "an agentic one just has an extra ability — going",
                "and fetching more material to put on that same",
                "table. The table still exists and still has an",
                "edge.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Agentic access narrows the chance of a miss like the",
            "formatPhone duplicate, because the tool can go find",
            "files instead of waiting to be handed them. It doesn't",
            "remove the chance, because the tool still has to choose",
            "correctly what to search for and open.",
          ].join("\n"),
        },
        {
          prompt: [
            "You're about to ask your AI to add a \"total price\" " +
              "calculation to a shopping cart feature. Based on " +
              "this lesson, what's the single best move before you",
            "send that message?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Tell it where any related existing code lives" +
                ", e.g. \"there's a priceUtils.js with tax and " +
                "discount helpers — use those\"",
              correct: true,
              feedback: [
                "That's the rule from this lesson. Naming the",
                "relevant files yourself puts them on the table",
                "before the AI writes anything, instead of hoping it",
                "either already has them or goes and finds them.",
              ].join("\n"),
            },
            {
              text: "Trust that the AI will search your whole " +
                "project automatically before answering",
              correct: false,
              feedback: [
                "Only some tools search automatically, and even",
                "those only look at what they decide is relevant.",
                "\"It might find it\" is a worse bet than \"I told it",
                "exactly where to look.\"",
              ].join("\n"),
            },
            {
              text: "Wait until after it answers, then check for " +
                "duplicates",
              correct: false,
              feedback: [
                "Checking afterward works, but it's the more",
                "expensive order — you're now reviewing code that",
                "may need to be thrown away. Handing over the",
                "relevant files first prevents the duplicate instead",
                "of catching it after the fact.",
              ].join("\n"),
            },
            {
              text: "Avoid mentioning existing files, so the AI " +
                "writes a clean, independent version",
              correct: false,
              feedback: [
                "A \"clean, independent version\" of something you",
                "already have is exactly the duplicate this lesson",
                "is about. Mentioning existing code isn't clutter —",
                "it's the one piece of information that prevents",
                "the rewrite.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The cheapest fix in this whole lesson is naming the",
            "table's contents yourself: point at the relevant file",
            "or folder before you ask. It costs one sentence and it",
            "heads off the exact mistake you just watched happen in",
            "the transcript.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before asking for anything that touches existing",
        "behavior, name the relevant files yourself — don't assume",
        "the AI has already seen them.",
        "- If a long chat starts contradicting an earlier decision,",
        "suspect the table filled up before assuming the AI changed",
        "its mind — restate the decision rather than re-litigate",
        "it.",
        "- When output looks oddly disconnected from the rest of",
        "your app, ask yourself what was in context when it was",
        "written — that question explains more AI mistakes than any",
        "other single check.",
        "- Even with an agentic tool that can open files itself,",
        "don't assume it found everything relevant — it searched",
        "and chose, and it can still choose wrong.",
      ].join("\n"),
    },
  ],
};
