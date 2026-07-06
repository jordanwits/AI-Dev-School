// Lesson 3-3 — The Browser: Your App's Home
// Module 3: The Web Stack: Where Your App Lives
// Assumes modules 0-2 (files, variables, types, arrays/objects,
// functions, control flow, whole-file reading, data flow, scope,
// state, events, async/fetch, errors/stack traces) plus 3-1 (HTML)
// and 3-2 (CSS). No frontend/backend split, no HTTP verbs/status
// codes, no React/components yet — those start at 3-4.

export default {
  id: "3-3",
  title: "The Browser: Your App's Home",
  minutes: 24,
  objectives: [
    "Explain the DOM as the live, current version of a page, " +
      "distinct from the HTML that only describes its starting shape",
    "Open DevTools and use the Elements tab to inspect any element " +
      "on a real page",
    "Read the Console tab as the first place to look before asking " +
      "an AI why something's broken",
    "Use the Network tab to see a request your app made and read " +
      "its outcome",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI says \"fixed it.\" You reload the page. Nothing",
        "looks different. Now what — do you just ask again and hope",
        "for a better answer?",
        "",
        "No. You open the one tool that shows you what's *actually*",
        "happening in your app right now, not what the code says",
        "should happen. It's sitting in every browser you own,",
        "free, and most people who ship apps with AI never open it.",
        "That tool is DevTools, and this lesson is your tour of the",
        "three tabs that matter most: Elements, Console, and",
        "Network.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this changes how you work with your AI",
      body: [
        "Right now, when something looks wrong, you probably",
        "describe the *symptom* to your AI in words: \"the button",
        "doesn't work.\" DevTools lets you hand it *evidence*",
        "instead: the exact error text, the exact element, the",
        "exact request and its answer. Evidence gets better fixes",
        "than descriptions do, every time.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The page you see isn't the file you wrote",
        "",
        "In lesson 3-1 you read HTML as a tree of tags — the",
        "blueprint for a page. Here's the twist: the moment a",
        "browser loads that HTML, it builds a *second*, separate",
        "copy — a live, in-memory version of that same tree. This",
        "live copy is called the **DOM**.",
        "",
        "The blueprint-versus-building analogy holds up well here.",
        "Architectural plans describe a house before it exists.",
        "Once builders finish, the actual house can diverge from",
        "the plans — a wall moved, a window added on site. The",
        "plans on paper don't update themselves; the house is now",
        "the real, current truth. Your HTML file is the plans. The",
        "DOM is the house, sitting there, changeable, right now.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "DOM",
      body: [
        "Short for **Document Object Model**: the browser's live,",
        "in-memory tree of everything currently on the page. It",
        "starts as a copy of your HTML, but JavaScript can add,",
        "remove, or change parts of it after the page loads — a",
        "new item appended to a list, an error message that",
        "appears, a menu that opens. The DOM is what's really",
        "there. Your HTML file is only ever the starting sketch.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "This is exactly why \"view page source\" (which shows the",
        "original HTML file) can mislead you, while DevTools never",
        "does — DevTools always shows the DOM as it stands *this",
        "second*. If your AI added a button with JavaScript after",
        "the page loaded, view-source won't show it. The Elements",
        "tab will, because it's reading the actual house, not the",
        "old plans.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "html",
      title: "Reading one element in the Elements tab",
      intro: [
        "Here's what you'd see in the Elements tab after",
        "right-clicking an \"Add to cart\" button and choosing",
        "\"Inspect.\" This is a slice of the live DOM, not a file on",
        "disk — trace it the way you traced HTML in 3-1.",
      ].join("\n"),
      code: [
        "<div class=\"cart-row\">",
        "  <span class=\"item-name\">Wireless Mouse</span>",
        "  <button class=\"add-btn\" disabled>",
        "    Add to cart",
        "  </button>",
        "</div>",
      ].join("\n"),
      steps: [
        {
          lines: [1, 1],
          title: "This element is highlighted on the real page",
          text: [
            "The Elements tab syncs both ways: click this line and",
            "the browser draws a highlighted box around the",
            "matching `cart-row` on the actual page. Click something",
            "on the page instead, and its line lights up here. That",
            "two-way link is the whole superpower of this tab.",
          ].join("\n"),
        },
        {
          lines: [3, 5],
          title: "The button is disabled — right now, for real",
          text: [
            "The word `disabled` on line 3 isn't a guess from",
            "reading a file — it's the *current, true* state (data",
            "your app remembers, from lesson 2-3) of this button in",
            "the DOM. If a user says \"the add to cart button won't",
            "click,\" this is where you'd confirm it: not by",
            "rereading the source file, but by looking at the live",
            "element.",
          ].join("\n"),
        },
        {
          lines: [2, 2],
          title: "Every property is editable, right there",
          text: [
            "DevTools lets you double-click text or attributes in",
            "this tree and change them on the spot — rename",
            "\"Wireless Mouse,\" delete `disabled` from the button,",
            "anything. It only changes the live DOM in your",
            "browser, never the actual file. Reload the page and",
            "it's gone. It's a scratchpad for testing a theory, not",
            "a way to edit your app.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Right-click, then Inspect",
      body: [
        "The fastest way into any element: right-click it on the",
        "page and choose **Inspect**. DevTools opens with that",
        "exact element already selected and highlighted in the",
        "Elements tab — no hunting through the tree required.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The console is where the truth doesn't hide",
        "",
        "The **Console** tab is a running feed of messages your",
        "app's JavaScript sends out — including every error. You",
        "already know two ways messages land here. `console.log`,",
        "which you've been reading in walkthroughs since module 1,",
        "prints on purpose. And when code throws an error (lesson",
        "2-6), the browser prints the error and its stack trace",
        "here whether anyone asked for it or not.",
        "",
        "Think of the console as a truth serum. Your app's screen",
        "can look calm and finished while something underneath is",
        "quietly failing — a request that never came back, a value",
        "that's `undefined` when it shouldn't be. The console",
        "doesn't care how the page looks. It reports what actually",
        "ran and what actually broke.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Check the console before you ask your AI anything",
      body: [
        "This is the single highest-leverage habit in this lesson.",
        "Before typing \"it's not working\" into a chat, open the",
        "console. If there's a red error, copy its exact text",
        "(lesson 2-6: verbatim, never paraphrased) into your",
        "message. You'll go from \"guess what's wrong\" to \"here's",
        "the stack trace, what's on that line\" in one message.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Network shows every conversation your app has",
        "",
        "Some code doesn't just compute — it talks to a server:",
        "fetching a list of products, saving a new item, checking",
        "whether a login is correct. Lesson 2-5 called this async",
        "code, the kind that isn't done yet the instant it starts.",
        "The **Network** tab lists every one of those",
        "conversations — every request your page has sent since it",
        "loaded, and what came back.",
        "",
        "Click any row and you can read both halves: what your app",
        "asked for, and what the server answered — including",
        "whether it succeeded, how long it took, and the raw data",
        "in the response. If a page seems stuck \"loading,\" this is",
        "where you look: is the request still pending, did it",
        "fail, or did it come back with something your app didn't",
        "expect?",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Hard refresh when the page seems stale",
      body: [
        "Browsers save copies of files (the cache) so pages load",
        "faster next time. Occasionally that means you're looking",
        "at yesterday's version of your app even after the AI",
        "changed the code. If a fix \"isn't showing up,\" do a hard",
        "refresh — usually Ctrl+Shift+R (Windows/Linux) or",
        "Cmd+Shift+R (Mac) — before assuming the change failed.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["You're asking...", "Open this tab", "What you'll see"],
      rows: [
        [
          "Is this element even on the page? What's its class?",
          "Elements",
          "The live DOM tree; click to highlight it on-screen",
        ],
        [
          "Why did my app just break?",
          "Console",
          "The error message and its stack trace, in red",
        ],
        [
          "Did my app talk to the server? What did it get back?",
          "Network",
          "Every request sent, its status, and its response data",
        ],
        [
          "Is this button really disabled right now?",
          "Elements",
          "The element's current, live attributes — not the file",
        ],
        [
          "The page looks stuck loading — why?",
          "Network",
          "A request that's still pending, or one that failed",
        ],
      ],
      caption: [
        "Keep this table in your back pocket. Most \"what's going",
        "on?\" questions map cleanly to one of these three tabs.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "This is the actual `index.html` file on disk. In the",
            "Elements tab, you double-click the text and change it",
            "to `Checkout`. It updates on the page. You reload the",
            "page. What happens to your edit?",
          ].join("\n"),
          code: [
            "<h1>Your Cart</h1>",
          ].join("\n"),
          lang: "html",
          multi: false,
          choices: [
            {
              text: "It disappears — the page rebuilds the DOM from " +
                "the HTML file again",
              correct: true,
              feedback: [
                "Right. Editing the Elements tab changes the live",
                "DOM only, in memory, in your browser. It never",
                "touches the actual file on disk. Reloading throws",
                "that copy away and builds a fresh DOM from the",
                "unchanged HTML, so your edit is gone.",
              ].join("\n"),
            },
            {
              text: "It's saved permanently to the project's HTML file",
              correct: false,
              feedback: [
                "DevTools has no connection to your project's files",
                "at all — it only shows and edits the live, in-memory",
                "DOM. Nothing you do in the Elements tab is written",
                "to disk.",
              ].join("\n"),
            },
            {
              text: "The browser asks whether you want to keep the change",
              correct: false,
              feedback: [
                "There's no save prompt, because there's nothing to",
                "save back to. The edit only ever lived in the",
                "browser's current, temporary copy of the page — the",
                "DOM — which a reload wipes and rebuilds.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The DOM is a live, in-memory tree the browser builds",
            "from your HTML. Editing it in DevTools is a scratchpad",
            "move for testing an idea — it never reaches the file on",
            "disk. A reload always rebuilds the DOM fresh from",
            "whatever the HTML file actually says, so any manual",
            "edit vanishes.",
          ].join("\n"),
        },
        {
          prompt: [
            "A user reports \"the save button does nothing.\" Before",
            "messaging your AI, you open DevTools. Which tab should",
            "you check *first*?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Console — see if an error is being thrown when " +
                "the button is clicked",
              correct: true,
              feedback: [
                "Good instinct. \"Does nothing\" is exactly the kind of",
                "vague symptom the console is built to unmask. If",
                "clicking the button throws an error, it'll show up",
                "here immediately, red and specific — far more useful",
                "than the phrase \"does nothing.\"",
              ].join("\n"),
            },
            {
              text: "Elements — check whether the button's class name " +
                "is spelled correctly",
              correct: false,
              feedback: [
                "A misspelled class would usually cause a *styling*",
                "problem (from 3-2) — wrong look, not \"does nothing\"",
                "on click. For a button that doesn't respond at all,",
                "an error in the console is a far more likely and",
                "faster lead.",
              ].join("\n"),
            },
            {
              text: "Network — look for a request that returned a " +
                "large response body",
              correct: false,
              feedback: [
                "Response size isn't the clue here — you don't even",
                "know yet whether the button's click handler tried to",
                "talk to a server at all. Check the console first for",
                "an error; it may point you toward Network next, or",
                "it may not involve a request at all.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Does nothing\" is a symptom, not a diagnosis. The",
            "console is the fastest way to turn a vague symptom into",
            "concrete evidence: a thrown error, printed the instant",
            "it happens, with a stack trace pointing at a specific",
            "line. Only after checking there would you widen out to",
            "Elements or Network based on what the error suggests.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the Network tab, what does a single row actually",
            "represent?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "One request your page sent, and the response " +
                "that came back for it",
              correct: true,
              feedback: [
                "Exactly. Each row is one conversation: what your app",
                "asked for (the request) and what the server sent",
                "back (the response) — including whether it succeeded",
                "and how long it took.",
              ].join("\n"),
            },
            {
              text: "One element currently rendered on the page",
              correct: false,
              feedback: [
                "That's what a row in the *Elements* tab represents.",
                "Network rows are about conversations with a server,",
                "not pieces of the page's structure.",
              ].join("\n"),
            },
            {
              text: "One error message logged by the JavaScript on " +
                "the page",
              correct: false,
              feedback: [
                "Logged errors and messages live in the *Console*",
                "tab. A Network row only appears when your page sends",
                "a request somewhere — it's not related to",
                "`console.log` or thrown errors directly.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Network is a list of conversations, one row per request.",
            "That's different from Elements (a tree of what's on the",
            "page) and Console (a feed of logged messages and",
            "errors). Knowing which tab holds which *kind* of",
            "information is what lets you go straight to the right",
            "one instead of clicking around.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI says it fixed a bug, but the page still shows",
            "the old, broken behavior after you reload. What's a",
            "sensible thing to try before concluding the fix",
            "failed?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A hard refresh, in case the browser is showing " +
                "a cached copy of the page",
              correct: true,
              feedback: [
                "Right — this is a common enough trap that it's worth",
                "ruling out first. Browsers cache files to load pages",
                "faster, and a plain reload doesn't always fetch",
                "every changed file fresh. A hard refresh forces it.",
              ].join("\n"),
            },
            {
              text: "Editing the element directly in the Elements tab " +
                "to match the fix",
              correct: false,
              feedback: [
                "That would only change the live DOM temporarily, in",
                "your browser — it wouldn't tell you anything about",
                "whether the actual code changed, and the edit",
                "vanishes on the next reload anyway.",
              ].join("\n"),
            },
            {
              text: "Assuming the AI is lying and starting over from " +
                "scratch",
              correct: false,
              feedback: [
                "A cached, stale page is a far more common and far",
                "more boring explanation than the AI fabricating a",
                "fix. Rule out the cache with a hard refresh before",
                "assuming the worst.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Caching is a mundane but very real source of \"the fix",
            "isn't showing up\" confusion — the browser is happily",
            "showing you a saved copy instead of fetching the",
            "changed files. A hard refresh (Ctrl+Shift+R or",
            "Cmd+Shift+R) forces a clean reload and rules this out in",
            "one step, before you spend time debugging a fix that",
            "may already be working.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Run the three-tab tour on a site you use daily",
      estMinutes: 15,
      scenario: [
        "Pick any website you use often — email, a shopping site,",
        "social media, whatever's open in a tab right now. You're",
        "going to open DevTools on it and find real evidence in",
        "all three tabs, on an app you didn't build and don't need",
        "to trust blindly.",
      ].join("\n"),
      steps: [
        "Open DevTools (right-click anywhere on the page and " +
          "choose Inspect, or press F12 / Cmd+Option+I).",
        "In the **Elements** tab, click the arrow icon in the " +
          "top-left of the panel (or press Ctrl+Shift+C / " +
          "Cmd+Shift+C), then click any button or heading on the " +
          "page. Confirm its line highlights in the tree.",
        "Still in Elements, find one attribute on that element " +
          "(a `class`, an `id`, or similar) and read it out loud " +
          "as a sentence, the way you learned in lesson 3-1.",
        "Switch to the **Console** tab. Reload the page and " +
          "watch for a few seconds. Note whether anything prints " +
          "— a harmless log, or a red error. Either is a valid, " +
          "interesting finding.",
        "Switch to the **Network** tab, then reload the page " +
          "again. Watch requests appear in the list as the page " +
          "loads. Click one and look for its status and the data " +
          "in its response.",
        "Ask your AI tool this prompt, then compare its answer " +
          "against what you actually saw:\n```\nI just looked at " +
          "DevTools on a real site. Explain, in plain English, " +
          "what the Elements, Console, and Network tabs are each " +
          "showing me, and how they're different from each " +
          "other.\n```",
      ],
      checklist: [
        {
          id: "highlighted-element",
          text: "I clicked an element on the page and saw its " +
            "matching line light up in the Elements tab (or vice " +
            "versa)",
        },
        {
          id: "read-an-attribute",
          text: "I found and read at least one real attribute " +
            "off a live element",
        },
        {
          id: "checked-console",
          text: "I looked at the Console tab after a reload and " +
            "noted whether anything printed",
        },
        {
          id: "watched-a-request",
          text: "I watched at least one request appear in the " +
            "Network tab and opened it to see its response",
        },
        {
          id: "compared-ai-explanation",
          text: "I compared my AI's explanation of the three tabs " +
            "against what I actually observed",
        },
      ],
      reflection: [
        "Which tab surprised you most — showed you something you",
        "didn't expect was happening under the hood? If you'd",
        "hit a real bug on this site, which tab do you think",
        "you'd reach for first?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before you tell your AI something's broken, **open the",
        "console**. A copied error message beats a described",
        "symptom every time — you're handing over evidence, not a",
        "guess.",
        "- When a bug is about *what's on screen* — wrong text, a",
        "button that looks disabled, a style that isn't applying —",
        "**inspect the live element** instead of rereading the",
        "source file. The DOM is the current truth; the file is",
        "only the starting point.",
        "- When a feature involves loading, saving, or fetching",
        "anything, **check the Network tab** to see whether the",
        "request even happened, and what came back, before assuming",
        "the problem is in your app's own logic.",
        "- If a fix \"isn't showing up\" after your AI says it's",
        "done, **hard refresh** before you panic — you might just",
        "be looking at a cached, stale page.",
      ].join("\n"),
    },
  ],
};
