// Lesson 2-5 — Async: Code That Isn't Done Yet
// Module 2: Following the Data
// Assumes all of module 0, module 1, and 2-1 through 2-4 (values,
// scope, state, events/addEventListener, handlers/callbacks named
// gently). No errors/try-catch yet — that's lesson 2-6.

export default {
  id: "2-5",
  title: "Async: Code That Isn't Done Yet",
  minutes: 24,
  objectives: [
    "Recognize async code on sight: `async`, `await`, `.then`, `fetch`",
    "Explain why JavaScript keeps running instead of waiting, " +
      "unless you explicitly tell it to pause",
    "Predict the order console logs print around an `await`, " +
      "including the surprising ones",
    "Name the three states every loading operation passes through",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI adds a \"load my orders\" feature. The code looks",
        "clean, the words `async` and `await` are sprinkled through",
        "it, and when you run the app... nothing shows up for a",
        "second, then the orders appear. You didn't write a pause",
        "anywhere. Where did the second go?",
        "",
        "It went to the network. Fetching data from a server takes",
        "real time — sometimes ten milliseconds, sometimes two",
        "seconds on bad wifi — and your computer refuses to just sit",
        "there frozen while it waits. So it doesn't. It moves on to",
        "other work and comes back to your fetch the moment the",
        "answer arrives. That's **async** code: code that starts a",
        "slow task now and picks up the result *later*, without",
        "blocking everything else in the meantime.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this trips up almost everyone at first",
      body: [
        "Every line you've read so far in this course ran the",
        "instant its turn came up. Async code breaks that rule on",
        "purpose, and the break is invisible in the code's shape —",
        "you have to know the keywords to spot it. Once you can spot",
        "async code and predict its order, you've explained the",
        "single most common \"why did this print in a weird order\"",
        "confusion in reading AI-built apps.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Some things just take time",
        "",
        "A handful of operations in a program can't finish instantly",
        "no matter how fast the computer is: asking a server for",
        "data, reading a big file off a disk, waiting on a payment",
        "to process. These all leave your program and go ask *some",
        "other system* for an answer — and that system doesn't",
        "answer on your program's schedule.",
        "",
        "JavaScript's rule for this is blunt: it never pauses and",
        "waits unless a piece of code specifically tells it to.",
        "Left alone, it starts the slow task and immediately moves to",
        "the very next line, even though the slow task hasn't",
        "finished. That's not a bug — it's the only way your app",
        "stays responsive instead of freezing every time it talks to",
        "a server.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Asynchronous (\"async\")",
      body: [
        "Describes code whose result isn't ready right away. An",
        "async operation gets *started* on one line, but the value",
        "it produces doesn't exist yet at that moment — it shows up",
        "some short time later, once the slow part (usually a",
        "network request) finishes.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The pager that buzzes when your table's ready",
        "",
        "Picture handing your name to a host at a busy restaurant.",
        "You don't stand frozen at the counter until a table opens —",
        "you take a little pager, wander off, check your phone, chat",
        "with whoever you came with. The pager sits quietly, doing",
        "nothing, until the moment your table is ready. Then it",
        "buzzes, and *that's* your cue to go collect the thing you",
        "were promised.",
        "",
        "In JavaScript, that pager is called a **Promise**: an object",
        "that stands in for a value you don't have yet, but will —",
        "or, occasionally, won't (more on that in lesson 2-6). Code",
        "that starts a slow task, like asking a server for your",
        "orders, hands you back a Promise immediately. The real data",
        "isn't in your hand yet — the Promise is the pager, your",
        "claim on a result that's still being prepared.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Promise",
      body: [
        "An object that represents a value which isn't ready yet",
        "but will be (or will fail trying). It's a placeholder you",
        "can hold onto now and unwrap later, once the slow operation",
        "behind it finishes.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## `await`: stand right here until the pager buzzes",
        "",
        "You could unwrap a Promise the old way, with a method called",
        "`.then(...)` — hand it a function to run once the buzz",
        "happens, and walk away in the meantime. You'll see `.then`",
        "in other people's code, so it's worth recognizing. But most",
        "AI tools today reach for a cleaner phrasing: **`await`**.",
        "",
        "`await` means exactly what it says: *wait right here for",
        "this Promise to buzz before doing the next thing — but only",
        "inside this one function.* It doesn't freeze your whole",
        "app; it only pauses the function that used it, and only at",
        "that one line. Everything else your program was doing —",
        "other functions, the rest of the page — keeps going",
        "normally. `await` is only legal inside a function marked",
        "**`async`**, which is your signal, reading top to bottom,",
        "that \"this function contains a wait point somewhere inside",
        "it.\"",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "js",
      title: "Loading a profile, traced in the order things happen",
      intro: [
        "Watch what actually runs first. It is not \"line 1, then",
        "line 2, then line 3\" in strict order — one line hands off",
        "to the network and the rest of the program moves on",
        "without it.",
      ].join("\n"),
      code: [
        "async function loadProfile(userId) {",
        '  console.log("Fetching profile...");',
        "  const res = await fetch(`/api/users/${userId}`);",
        "  const profile = await res.json();",
        '  console.log("Got it:", profile.name);',
        "  return profile;",
        "}",
        "",
        'console.log("Page starting");',
        "loadProfile(7);",
        'console.log("Page finished setting up");',
      ].join("\n"),
      steps: [
        {
          lines: [1, 7],
          title: "First, notice the shape",
          text: [
            "`loadProfile` is marked `async` — a promise, before you",
            "read a word of its body, that somewhere inside it there's",
            "a wait point. Two lines use `await`: line 3 waits on the",
            "network request itself, line 4 waits on turning the",
            "response into usable data. Nothing has run yet.",
          ].join("\n"),
        },
        {
          lines: [9, 9],
          title: "The plain lines run first, in order",
          text: [
            "`console.log(\"Page starting\")` is ordinary, instant",
            "code. It runs the moment its turn comes, no waiting",
            "involved, and prints immediately.",
          ].join("\n"),
        },
        {
          lines: [10, 10],
          title: "loadProfile gets called — and starts running",
          text: [
            "This call (lesson 1-5) actually starts executing",
            "`loadProfile`'s body. It doesn't skip straight to \"wait",
            "for the whole thing\" — it runs top to bottom exactly",
            "like any other function, right up until it hits an",
            "`await`.",
          ].join("\n"),
        },
        {
          lines: [2, 2],
          title: "\"Fetching profile...\" prints",
          text: [
            "Line 2 is plain, synchronous code sitting inside an",
            "async function. It runs immediately, same as always —",
            "being inside an `async` function doesn't slow down the",
            "lines that don't use `await`.",
          ].join("\n"),
        },
        {
          lines: [3, 3],
          title: "Here's the pause point",
          text: [
            "`await fetch(...)` starts the network request and",
            "immediately hands back a Promise (the pager). `await`",
            "tells `loadProfile` to stop right here and wait for it —",
            "but the *rest of the program*, outside this function,",
            "does not wait. Control returns to wherever `loadProfile`",
            "was called from, so it can keep going.",
          ].join("\n"),
        },
        {
          lines: [11, 11],
          title: "The line after the call runs next",
          text: [
            "With `loadProfile` paused mid-flight, the very next line",
            "in the outer script runs: \"Page finished setting up\"",
            "prints. This is the surprising part — it prints *before*",
            "\"Got it\", even though it's written *after* the call, on",
            "line 11.",
          ].join("\n"),
        },
        {
          lines: [4, 6],
          title: "Later, the pager buzzes",
          text: [
            "Once the network actually responds (a few milliseconds",
            "later, maybe longer), `loadProfile` resumes exactly",
            "where it left off: line 4 unpacks the response, line 5",
            "prints \"Got it\", and line 6 hands the profile back. All",
            "of this happens *after* line 11 already ran.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "Same file, two clocks",
      body: [
        "Read async code as if two clocks are running: the \"normal\"",
        "clock, ticking straight down through every line that isn't",
        "waiting on anything, and a second clock for each `await`,",
        "which fires whenever its Promise actually buzzes — a moment",
        "that has nothing to do with its position on the page. The",
        "line number tells you nothing about when a line after an",
        "`await` actually runs; only the buzz does.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Loading, success, or error — every fetch has three acts",
        "",
        "Because the answer isn't there yet, well-built async code",
        "always accounts for three states. **Loading** is the moment",
        "right after you start the request — you have no data, and",
        "you usually show a spinner or \"Loading...\" message so the",
        "screen isn't just blank. **Success** is the pager buzzing",
        "with good news: the data arrived, and you show it. **Error**",
        "is the pager buzzing with bad news instead — the network",
        "dropped, the server choked — and you show a message rather",
        "than leaving the user staring at a spinner forever.",
        "",
        "You'll learn to handle the error branch properly in lesson",
        "2-6. For now, the reading skill is recognizing that these",
        "three states exist and that an AI's fetch code should",
        "account for all three, not only the happy one where",
        "everything works.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The seam in the pager analogy",
      body: [
        "A restaurant pager only ever buzzes once, with one table.",
        "A Promise is similar, but code often *chains* several",
        "awaits back to back — wait for the network response, then",
        "wait again to unpack it, like line 3 and line 4 above. Each",
        "`await` is its own small pause, not one giant wait for",
        "everything at once. That's 90% of what you need; the exact",
        "mechanics of chaining several promises together belong to a",
        "deeper lesson than this one.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "js",
      code: [
        "function getDiscount() {",
        "  return Promise.resolve(0.2);",
        "}",
        "",
        "async function checkout() {",
        '  console.log("A: starting checkout");',
        "  const discount = await getDiscount();",
        '  console.log("B: discount applied");',
        "}",
        "",
        "checkout();",
        'console.log("C: checkout() was called");',
      ].join("\n"),
      prompt: [
        "This is the whole script. In what order do `A`, `B`, and",
        "`C` print?",
      ].join("\n"),
      choices: [
        {
          text: "A, then C, then B",
          correct: true,
          feedback: [
            "Right. `checkout()` runs immediately up to its `await`,",
            "printing A. The `await` line then hands control back —",
            "even though `getDiscount()`'s Promise resolves instantly",
            "— so the very next line in the outer script runs before",
            "`checkout` resumes: C prints. Only after that does B",
            "print, once the pause is over.",
          ].join("\n"),
        },
        {
          text: "A, then B, then C",
          correct: false,
          feedback: [
            "This is reading `checkout()` as one uninterrupted block",
            "that fully finishes — both its logs — before the script",
            "moves to the next line. But `await` really does hand",
            "control back to the outer script the instant it's hit,",
            "so C prints before B gets the chance to.",
          ].join("\n"),
        },
        {
          text: "C, then A, then B",
          correct: false,
          feedback: [
            "This treats the whole `async` function as delayed —",
            "as if nothing inside it can run until later, so the",
            "plain log outside it, C, wins the race. But only the",
            "code *after* an `await` gets delayed. Everything before",
            "it, including A, runs the instant the function is",
            "called, same as any normal code would.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The trap here is assuming code runs straight down the page",
        "with no gaps. It mostly does — right up until it hits an",
        "`await`. `checkout()` is called, runs synchronously through",
        "its first `console.log` (A), then hits `await getDiscount()`",
        "and pauses *at that exact line*, handing control back to",
        "whatever called it. The script's very next line, `C`, runs",
        "next. Only once that finishes does JavaScript circle back",
        "and let `checkout` continue from where it paused, printing",
        "B. Notice this holds true even though `getDiscount()`'s",
        "Promise is already resolved with no real delay — `await`",
        "always yields at least once before continuing, regardless",
        "of how fast its Promise settles.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The move: spot the keywords, then ask \"what pauses?\"",
        "",
        "You don't need to trace every microsecond by hand. You need",
        "two habits. First, spot the signals: `async`, `await`,",
        "`.then`, and `fetch` all mean \"this code has a wait point",
        "somewhere.\" Second, when order matters — a log printing",
        "unexpectedly, a value that's `undefined` right when you'd",
        "expect it filled in — ask which lines are *before* an",
        "`await` (they run right away) and which come *after* one",
        "(they wait for the buzz). That question resolves almost",
        "every \"why did this happen out of order\" moment you'll hit",
        "reading AI-built code.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What makes a piece of code \"async\" rather than",
            "ordinary, instant code?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Its result isn't ready the instant it starts " +
                "— it arrives some short time later",
              correct: true,
              feedback: [
                "Yes. Async code kicks off a slow operation (usually",
                "a network request) and hands you a Promise right",
                "away, with the real value showing up once that",
                "operation actually finishes.",
              ].join("\n"),
            },
            {
              text: "It always runs before any ordinary code in the " +
                "file",
              correct: false,
              feedback: [
                "The opposite is usually true — plain synchronous",
                "lines tend to run *first*, since async code only",
                "pauses at its own `await` points and lets everything",
                "else keep going in the meantime.",
              ].join("\n"),
            },
            {
              text: "It's any code inside a function, async or not",
              correct: false,
              feedback: [
                "Plenty of functions are entirely ordinary and finish",
                "instantly (lesson 1-5's `lineTotal`, for instance).",
                "What makes code async is specifically that it's",
                "waiting on something slow, like a network response.",
              ].join("\n"),
            },
            {
              text: "It's code that never finishes running",
              correct: false,
              feedback: [
                "Async code finishes just fine — it just finishes",
                "*later* than the line it started on, once whatever",
                "it's waiting for comes back. \"Later\" isn't \"never\".",
              ].join("\n"),
            },
          ],
          explanation: [
            "Async describes *timing*, not permanence or priority:",
            "code whose value isn't available the moment it starts,",
            "because it's waiting on something outside your program",
            "— usually a server. It always finishes; it just finishes",
            "on the network's schedule, not the page's line order.",
          ].join("\n"),
        },
        {
          prompt: [
            "A Promise is best described as which of these?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A placeholder standing in for a value that " +
                "isn't ready yet, but will be",
              correct: true,
              feedback: [
                "Exactly — the pager, not the meal. You get the",
                "Promise immediately; you get the actual data once",
                "the slow operation behind it finishes.",
              ].join("\n"),
            },
            {
              text: "A guarantee that a value will definitely arrive " +
                "successfully",
              correct: false,
              feedback: [
                "Not quite — a Promise can also fail (the network",
                "drops, the server errors), which you'll handle",
                "properly in lesson 2-6. \"Promise\" describes the",
                "placeholder, not a guarantee of success.",
              ].join("\n"),
            },
            {
              text: "A function that runs a task repeatedly until it " +
                "succeeds",
              correct: false,
              feedback: [
                "A Promise doesn't retry anything on its own. It's an",
                "object standing in for one eventual result — success",
                "or failure — not a retry loop.",
              ].join("\n"),
            },
            {
              text: "Another name for the `async` keyword",
              correct: false,
              feedback: [
                "They work together but they're different things.",
                "`async` marks a *function* as containing a wait",
                "point; a Promise is the *object* that represents",
                "the eventual result of a slow operation.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A Promise is the pager, not the table. It's handed to",
            "you the instant you start a slow operation, long before",
            "the real result exists — and `await` is how you tell",
            "your code to stop and wait for that specific pager to",
            "buzz before moving on.",
          ].join("\n"),
        },
        {
          prompt: [
            "Read this signature. What does the `async` keyword " +
              "promise you about `fetchInvoice`, before you read " +
              "a line of its body?",
          ].join("\n"),
          code: [
            "async function fetchInvoice(invoiceId) {",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: "Somewhere inside it, there's likely an `await` " +
                "— a point where it pauses for something slow",
              correct: true,
              feedback: [
                "Right. `async` is your advance warning: this",
                "function contains a wait point, so reading its body",
                "you should expect an `await` and expect some lines",
                "to run before it and some after.",
              ].join("\n"),
            },
            {
              text: "The whole program will freeze while this " +
                "function runs",
              correct: false,
              feedback: [
                "The opposite — `async` functions specifically avoid",
                "freezing the program. Only the async function itself",
                "pauses at its `await`; everything else keeps going.",
              ].join("\n"),
            },
            {
              text: "It will run before any other code in the file, " +
                "regardless of where it's called",
              correct: false,
              feedback: [
                "`async` doesn't change *when* a function starts —",
                "it still only runs once something calls it, in the",
                "normal order. It only changes what happens once the",
                "function hits an `await` partway through.",
              ].join("\n"),
            },
            {
              text: "It can never return a value",
              correct: false,
              feedback: [
                "Async functions return values constantly — they just",
                "hand them back wrapped in a Promise, since the value",
                "isn't ready the instant the function is called.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Seeing `async` on a signature is a heads-up, not a",
            "behavior change for the whole program: this function",
            "probably pauses partway through, at an `await`, and",
            "resumes once whatever it's waiting on comes back. The",
            "rest of your app never freezes because of it.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI's code logs a user's name right after fetching",
            "their profile, but it prints `undefined` the first",
            "time and the correct name if you log it again a moment",
            "later. What's the most likely explanation?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Something is reading the profile data before " +
                "the `await` for it has actually finished",
              correct: true,
              feedback: [
                "Exactly the fingerprint of this lesson: a value that",
                "depends on an async result is being read too early",
                "— probably a missing `await`, or code running outside",
                "the async function that assumed the data would",
                "already be there.",
              ].join("\n"),
            },
            {
              text: "The user's name was spelled wrong in the " +
                "database",
              correct: false,
              feedback: [
                "A spelling mistake would show the *wrong* name",
                "consistently, not `undefined` on the first try and",
                "the right value moments later. That pattern points",
                "at timing, not at the data itself.",
              ].join("\n"),
            },
            {
              text: "`console.log` is broken and needs to run twice " +
                "to work",
              correct: false,
              feedback: [
                "`console.log` isn't the problem — it prints whatever",
                "value it's handed, instantly, every time. The value",
                "itself is what changes between the two attempts,",
                "which points at an async timing issue.",
              ].join("\n"),
            },
            {
              text: "The function was never called at all",
              correct: false,
              feedback: [
                "If it were never called, you'd get `undefined` every",
                "single time, not just the first. Getting the correct",
                "value on a second attempt means the call did happen",
                "— it just wasn't finished yet the first time you",
                "checked.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Wrong the first time, right a moment later\" is the",
            "signature of reading an async value before its `await`",
            "has actually resumed — the data genuinely wasn't there",
            "yet. The fix is making sure nothing reads the result",
            "until the function has paused-and-resumed past its",
            "`await`, not a data or spelling problem.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which pair of lines is guaranteed to run in the order " +
              "written, no matter what?",
          ].join("\n"),
          code: [
            "async function checkStock(itemId) {",
            '  console.log("checking stock");',
            "  const count = await getStockCount(itemId);",
            '  console.log("stock:", count);',
            "}",
          ].join("\n"),
          lang: "js",
          multi: false,
          choices: [
            {
              text: "Line 2, then line 3 starting to run",
              correct: true,
              feedback: [
                "Right. Everything up to and including the start of",
                "the `await` on line 3 is ordinary synchronous code —",
                "it runs top to bottom with no gap, same as any",
                "function. The gap only opens once line 3's `await`",
                "actually pauses execution.",
              ].join("\n"),
            },
            {
              text: "Line 3, then line 4, with nothing else able to " +
                "run in between",
              correct: false,
              feedback: [
                "This is the one pair that's *not* guaranteed — line",
                "3's `await` is exactly where other code gets a",
                "chance to run first. Line 4 waits for the pager to",
                "buzz; other lines outside this function can and do",
                "run in the gap.",
              ].join("\n"),
            },
            {
              text: "Neither pair is guaranteed — async code has no " +
                "reliable order at all",
              correct: false,
              feedback: [
                "Async code is very orderly, just not purely by line",
                "number. Everything before an `await` always runs",
                "immediately and in order; it's only the code *after*",
                "an `await` whose timing depends on when the Promise",
                "settles.",
              ].join("\n"),
            },
            {
              text: "Both pairs are equally uncertain, since the " +
                "whole function is async",
              correct: false,
              feedback: [
                "Being marked `async` doesn't make every line inside",
                "uncertain — only the lines *after* an `await` wait on",
                "anything. Lines before the first `await` run exactly",
                "as written, back to back, like ordinary code.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An `async` function isn't uncertain from top to bottom —",
            "it's ordinary code right up until it hits an `await`,",
            "and that's precisely where the guarantee ends. Lines 2",
            "and the start of line 3 always run back to back; line 4",
            "waits on the network and can be interleaved with other",
            "code that happens to be waiting for its turn.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Scan any AI-written feature for `async`, `await`, `.then`,",
        "and `fetch`. Each one is a flag that a wait point exists",
        "somewhere nearby — read the lines around it with that in",
        "mind.",
        "- If output prints in a surprising order, or a value reads",
        "`undefined` right when you expected data, ask: \"is anything",
        "here reading an async result before its `await` has had a",
        "chance to finish?\" That question catches most timing bugs.",
        "- When you ask your AI to add a fetch, ask it directly: \"show",
        "me what this does for the loading state and the error",
        "state, not just the success case.\" A fetch with only a",
        "happy path is unfinished work wearing a finished coat.",
        "- If you truly can't predict an order by reading, ask your",
        "AI to \"number each console.log with the order you expect",
        "it to print, and explain why\" — it forces the explanation",
        "you can then check against what actually happens.",
      ].join("\n"),
    },
  ],
};
