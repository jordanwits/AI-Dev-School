// Lesson 4-2 — Reading React: Components, Props, State
// Module 4: Reading a Real Project
// Assumes modules 0-3 and 4-1 (functions, arrays/objects incl.
// .map as "transform every item," control flow, state as data
// that survives between moments and the screen as a readout of
// it, events/handlers/callbacks, HTML tags/attributes/nesting,
// and 4-1's framing: components as custom LEGO bricks, declarative
// vs imperative, "the framework calls you"). No hooks besides
// useState, no effects, no context, no TypeScript, no routing —
// none of that vocabulary is used here.

export default {
  id: "4-2",
  title: "Reading React: Components, Props, State",
  minutes: 26,
  objectives: [
    "Identify what a component shows, what's passed into it, " +
      "and what it remembers, from reading it alone",
    "Read JSX as HTML-shaped JS, and spot the {} that drops " +
      "back into plain JavaScript",
    "Read a useState call as a value plus its setter, and " +
      "explain why calling the setter is what triggers a re-render",
    "Read a .map call that renders a list and explain what the " +
      "key prop is for",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You ask your AI for a \"like\" button on a song card, and it",
        "hands you back something that looks like HTML wearing a",
        "disguise: angle brackets, but also curly braces, but also a",
        "line near the top that says `function`. It's not broken and",
        "it's not a typo. It's a **component** — the unit almost",
        "every AI-built frontend is made of now, lesson 4-1's custom",
        "LEGO brick that describes *what should be on screen*, not",
        "the steps to put it there.",
        "",
        "This lesson opens that brick up. By the end you'll answer",
        "three questions about any component: what does it show,",
        "what got handed to it from outside, and what does it",
        "remember on its own between clicks.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is the reading skill for modules 5 and 6",
      body: [
        "Once AI tools default to a framework, they default to",
        "*this shape* for basically every screen you'll ever ask",
        "for. A component, its props, and its state are the nouns",
        "you'll use in almost every review and every bug report from",
        "here on. Skip this lesson and every later one gets harder to",
        "follow.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A component is a function. That's the whole trick.",
        "",
        "Strip away the unfamiliar punctuation and a component is a",
        "**function that returns UI** instead of a number or a",
        "string. Same rules from lesson 1-5 apply: it has a name, it",
        "can take inputs, and calling it runs its body. The only new",
        "part is what it hands back — not `18`, not a formatted",
        "string, but a description of what should appear on the",
        "page.",
        "",
        "Think of it as a **form letter template**: \"Dear {name},",
        "your order of {item} has shipped.\" The template is written",
        "once. Every time you run it with a different name and item,",
        "you get a different finished letter — same shape, different",
        "details, and the template itself never changes. A component",
        "is that template; each time something in your app uses it,",
        "it \"prints\" a fresh copy filled in with that use's details.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Component",
      body: [
        "A function that returns a description of UI instead of a",
        "plain value. Its name is capitalized by convention",
        "(`Greeting`, not `greeting`) so it stands apart from an",
        "ordinary function at a glance.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## JSX: HTML-shaped JS, with one trapdoor",
        "",
        "The angle-bracket stuff a component returns is called",
        "**JSX**. It's built to *look* like the HTML you read in",
        "lesson 3-1 — tags, nesting, attributes, all the same",
        "vocabulary. But it's JavaScript, written in a shape that's",
        "easier to read as UI than a wall of function calls would be.",
        "",
        "The one thing HTML never had: curly braces, `{ }`, dropped",
        "directly into the markup. Every time you see one, it's a",
        "**trapdoor back into plain JavaScript** — whatever variable",
        "or expression sits inside gets evaluated and its value",
        "shows up right there on the page. `{name}` isn't the text",
        "\"name\"; it's \"whatever the variable `name` currently",
        "holds.\"",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "JSX",
      body: [
        "The HTML-shaped syntax a component returns to describe UI.",
        "Read it exactly like HTML, except any `{...}` you meet is",
        "JavaScript, not a tag.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "jsx",
      title: "Greeting.jsx",
      code: [
        "function Greeting({ name }) {",
        "  return <h2>Welcome back, {name}!</h2>;",
        "}",
        "",
        "<Greeting name=\"Priya\" />",
        "<Greeting name=\"Sam\" />",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "The `{ name }` inside the parentheses pulls one",
            "property straight out of the object handed to",
            "`Greeting` — you'll meet that object in a moment.",
          ].join("\n"),
        },
        {
          line: 2,
          text: [
            "This looks like an `<h2>` tag, but `{name}` is the",
            "trapdoor: it inserts whatever `name` currently holds,",
            "not the literal text \"name\".",
          ].join("\n"),
        },
        {
          line: 5,
          text: [
            "Using a component looks like a custom HTML tag:",
            "`<Greeting ... />`. This one use prints \"Welcome back,",
            "Priya!\" — one filled-in copy of the template.",
          ].join("\n"),
        },
        {
          line: 6,
          text: [
            "Same template, different detail. This use prints",
            "\"Welcome back, Sam!\" — the component never changed,",
            "only what was handed to it.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## Props: what the parent hands down",
        "",
        "The `name=\"Priya\"` in `<Greeting name=\"Priya\" />` is a",
        "**prop** (short for \"property\") — a value the *using*",
        "component, called the parent, hands down into the one it's",
        "using, called the child. Every prop passed to `Greeting`",
        "arrives bundled into one object, and `{ name }` on line 1",
        "unpacks the `name` field out of it — the object-unpacking",
        "shorthand from lesson 1-4, used on a function's one input.",
        "",
        "Props always flow **one direction: down.** A parent decides",
        "what a child gets; the child can read its props but never",
        "reach back up and change them. If `Greeting` wants to show",
        "something different, that has to come from whoever is using",
        "it, not from `Greeting` deciding on its own.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Props",
      body: [
        "The inputs a parent component passes down into a child,",
        "written as attributes on its tag (`<Greeting name=\"Sam\" />`)",
        "and received as one bundled object inside the child",
        "(`function Greeting({ name })`). Read-only from the child's",
        "side, like ingredients a recipe was handed.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## State: what the component remembers on its own",
        "",
        "Props explain *inputs from outside*. But plenty of what a",
        "component shows isn't handed to it — a song card's like",
        "count, whether a menu is open, text half-typed into a box.",
        "That's **state** from lesson 2-3: data that survives between",
        "moments. React gives every component its own private state",
        "through a function called `useState`.",
        "",
        "`useState` hands back exactly two things: the **current",
        "value**, and a **setter** function whose only job is",
        "changing that value. You'll almost always see it written",
        "like this:",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "jsx",
      title: "reading a useState call",
      code: [
        "const [likes, setLikes] = useState(0);",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "Read it as one sentence: \"`likes` starts at `0`, and",
            "`setLikes` is the only way to change it.\" The two names",
            "are yours to choose, but the pairing — value, then its",
            "matching setter — is always in that order.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "useState",
      body: [
        "A function that gives a component one piece of state: a",
        "current value plus a setter for changing it. The value",
        "passed to `useState(...)` is only used the first time the",
        "component ever shows up — after that, React remembers",
        "whatever the setter last set it to.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "The setter is the whole point",
      body: [
        "Here's the one fact this entire lesson is building toward:",
        "**calling the setter is what makes React redraw the",
        "screen.** Lesson 2-3 taught you the screen is a readout of",
        "the state, computed fresh each time. In React, \"computed",
        "fresh\" means the component function *runs again* — and the",
        "only thing that tells React \"it's time to run it again\" is",
        "a call to a setter like `setLikes(...)`. Change the value",
        "any other way and React never finds out.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "jsx",
      title: "A full component, read top to bottom",
      intro: [
        "Before running anything, notice the shape: line 1 is the",
        "signature — one prop object coming in. Lines 2-3 are two",
        "pieces of state. Everything from `return` down is JSX, the",
        "description of what shows on screen. Read it exactly like",
        "that, in order.",
      ].join("\n"),
      code: [
        "function PlaylistCard({ title, songs }) {",
        "  const [isOpen, setIsOpen] = useState(false);",
        "  const [likes, setLikes] = useState(0);",
        "",
        "  return (",
        "    <div className=\"playlist-card\">",
        "      <h3>{title}</h3>",
        "      <p>{songs.length} songs · {likes} likes</p>",
        "",
        "      <button onClick={() => setLikes(likes + 1)}>",
        "        Like",
        "      </button>",
        "",
        "      <button onClick={() => setIsOpen(!isOpen)}>",
        "        {isOpen ? \"Hide songs\" : \"Show songs\"}",
        "      </button>",
        "",
        "      {isOpen && (",
        "        <ul>",
        "          {songs.map((song) => (",
        "            <li key={song.id}>",
        "              {song.title} — {song.artist}",
        "            </li>",
        "          ))}",
        "        </ul>",
        "      )}",
        "    </div>",
        "  );",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [1, 1],
          title: "Two props arrive, bundled and unpacked",
          text: [
            "`PlaylistCard` is used somewhere as",
            "`<PlaylistCard title=\"Road Trip\" songs={...} />`. Both",
            "values land bundled in one object, and `{ title, songs }`",
            "unpacks the two fields this component cares about — the",
            "same shorthand you saw in `Greeting`.",
          ].join("\n"),
        },
        {
          lines: [2, 3],
          title: "Two pieces of private state",
          text: [
            "`isOpen` starts `false` — the song list starts hidden.",
            "`likes` starts `0`. Neither came from a prop; both belong",
            "to this one card alone, and only `setIsOpen` or",
            "`setLikes` can ever change them.",
          ].join("\n"),
        },
        {
          lines: [5, 5],
          title: "return ( opens the JSX",
          text: [
            "Everything from here to the matching `)` on line 28 is",
            "one JSX expression: a description of this card's UI,",
            "rebuilt fresh every time the component runs.",
          ].join("\n"),
        },
        {
          lines: [6, 8],
          title: "Two trapdoors show the current props and state",
          text: [
            "`{title}` inserts the prop straight from line 1.",
            "`{songs.length} songs · {likes} likes` has two",
            "trapdoors in one line — `songs.length` reads a prop,",
            "`likes` reads state. Both get re-evaluated every time",
            "this function runs.",
          ].join("\n"),
        },
        {
          lines: [10, 12],
          title: "Clicking Like calls the setter, not the variable",
          text: [
            "`onClick={() => setLikes(likes + 1)}` hands the button a",
            "small function to run later (a callback, from lesson",
            "2-4) — nothing fires until it's clicked. When it is,",
            "`setLikes` is called with one bigger number, and that",
            "call is what tells React to redraw this card.",
          ].join("\n"),
        },
        {
          lines: [14, 16],
          title: "The label reads state to decide what to say",
          text: [
            "The button's own text is a trapdoor too:",
            "`{isOpen ? \"Hide songs\" : \"Show songs\"}` reads current",
            "state to pick one of two strings — no separate variable",
            "tracks the label; it's computed from `isOpen` every time,",
            "the same readout idea from lesson 2-3.",
          ].join("\n"),
        },
        {
          lines: [18, 26],
          title: "isOpen decides whether the list renders at all",
          text: [
            "`{isOpen && (...)}` is a common JSX pattern: if `isOpen`",
            "is `false`, the whole expression stops there and nothing",
            "renders; if it's `true`, the `<ul>` renders. Toggling",
            "`isOpen` is the entire mechanism behind \"Show songs\"",
            "actually showing anything.",
          ].join("\n"),
        },
        {
          lines: [20, 24],
          title: ".map turns each song into one <li>, tagged with a key",
          text: [
            "`songs.map(...)` (lesson 1-6's \"transform every item\")",
            "turns the `songs` array into an array of `<li>` elements",
            "— one per song. `key={song.id}` isn't shown on screen; it",
            "gives React a stable way to tell each `<li>` apart across",
            "re-renders, especially once songs get added or reordered.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "key",
      body: [
        "A special prop you add whenever you render a list with",
        "`.map`, one per item, usually the item's own id",
        "(`key={song.id}`). React uses it to match up each item across",
        "re-renders — without it, React can only guess by position,",
        "which quietly scrambles state when a list gets reordered.",
        "It never appears in what the user sees.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The render-cycle habit worth building now",
      body: [
        "Every time you read a component, ask three questions in",
        "order: what props came in, what state it keeps for itself,",
        "and which setter is wired to which interaction. Answer",
        "those and you can predict what any click will actually do —",
        "before you ever run the app.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where AI quietly breaks this",
        "",
        "That setter rule gets forgotten mid-task constantly, and",
        "it's a spot AI tools genuinely get wrong: reaching for a method",
        "that changes an array or object in place — `.push`,",
        "`.splice`, `.sort` — directly on a piece of state, instead",
        "of calling the setter with a new value. Watch what that",
        "does below.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "jsx",
      code: [
        "function Cart({ initialItems }) {",
        "  const [items, setItems] = useState(initialItems);",
        "",
        "  function removeItem(id) {",
        "    const index = items.findIndex((i) => i.id === id);",
        "    items.splice(index, 1);",
        "  }",
        "",
        "  return (",
        "    <ul>",
        "      {items.map((item) => (",
        "        <li key={item.id}>",
        "          {item.name}",
        "          <button onClick={() => removeItem(item.id)}>",
        "            Remove",
        "          </button>",
        "        </li>",
        "      ))}",
        "    </ul>",
        "  );",
        "}",
      ].join("\n"),
      prompt: [
        "Click Remove on an item and it stays on screen — but log",
        "`items` right after clicking and the item really is gone",
        "from the array. Click the line causing the mismatch.",
      ].join("\n"),
      buggyLines: [6],
      hint: [
        "`items` came from `useState`, so there's a setter sitting",
        "right there on line 2: `setItems`. Is it called anywhere in",
        "`removeItem`?",
      ].join("\n"),
      explanation: [
        "Line 6, `items.splice(index, 1)`, does exactly what it",
        "looks like — it removes the item from the `items` array,",
        "in place. That's not the bug; the array is genuinely",
        "shorter afterward. The bug is that nothing on this page",
        "ever calls `setItems`. React has no idea the array changed,",
        "because the only thing that tells it to re-run",
        "`Cart` and redraw the `<ul>` is a setter call — and this",
        "function never makes one. The fix keeps the array read-only",
        "and hands React a fresh one through the setter instead:",
        "`setItems(items.filter((i) => i.id !== id))`, which builds",
        "a new array without the removed item and, critically,",
        "calls `setItems` to announce it.",
      ].join("\n"),
      fixedCode: [
        "function Cart({ initialItems }) {",
        "  const [items, setItems] = useState(initialItems);",
        "",
        "  function removeItem(id) {",
        "    setItems(items.filter((i) => i.id !== id));",
        "  }",
        "",
        "  return (",
        "    <ul>",
        "      {items.map((item) => (",
        "        <li key={item.id}>",
        "          {item.name}",
        "          <button onClick={() => removeItem(item.id)}>",
        "            Remove",
        "          </button>",
        "        </li>",
        "      ))}",
        "    </ul>",
        "  );",
        "}",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "\"It updated the data but not the screen\" is this bug",
      body: [
        "If your AI reports success, the underlying array or object",
        "really did change, but the screen doesn't move — before",
        "anything else, ask it to show you every place `removeItem`",
        "(or whatever the handler is) touches state, and check each",
        "one calls a setter. A direct `.push`/`.splice`/`.sort` on",
        "state with no matching setter call is the signature.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What is a React component, read at the level this",
            "lesson taught it?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A function that returns a description of UI, " +
                "instead of a plain value",
              correct: true,
              feedback: [
                "Right. Same function rules from lesson 1-5 — a",
                "name, inputs, a body that runs — it hands back JSX",
                "instead of a number or string.",
              ].join("\n"),
            },
            {
              text: "A special file extension React looks for",
              correct: false,
              feedback: [
                "Components usually live in `.jsx` files, but the",
                "file extension isn't what makes something a",
                "component — being a function that returns UI is.",
              ].join("\n"),
            },
            {
              text: "A block of HTML that React copies onto the page",
              correct: false,
              feedback: [
                "It looks like HTML, but it's JSX — JavaScript in an",
                "HTML-shaped syntax, with `{}` trapdoors HTML never",
                "had. It's built by running a function, not by",
                "copying a static file.",
              ].join("\n"),
            },
            {
              text: "A piece of state that a page remembers",
              correct: false,
              feedback: [
                "That's what a component's state does *for* it, not",
                "what the component itself is. The component is the",
                "function; the state is one thing it can hold.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A component is a function whose return value is UI.",
            "Everything else in this lesson — props, state, JSX —",
            "describes what goes on *inside* that function and what",
            "it hands back.",
          ].join("\n"),
        },
        {
          prompt: [
            "In `<Greeting name=\"Sam\" />`, what is `\"Sam\"`?",
          ].join("\n"),
          code: [
            "function Greeting({ name }) {",
            "  return <h2>Welcome back, {name}!</h2>;",
            "}",
          ].join("\n"),
          lang: "jsx",
          multi: false,
          choices: [
            {
              text: "A prop — a value the parent is passing down " +
                "into Greeting",
              correct: true,
              feedback: [
                "Yes. Written as an attribute on the tag, received",
                "as a field on the object `Greeting` unpacks with",
                "`{ name }` — that's a prop, flowing down from",
                "whoever is using `Greeting`.",
              ].join("\n"),
            },
            {
              text: "Part of Greeting's own state",
              correct: false,
              feedback: [
                "State is created inside a component with `useState`",
                "and belongs to it privately. `\"Sam\"` comes from",
                "outside, handed in by whoever wrote",
                "`<Greeting name=\"Sam\" />` — that's the signature of",
                "a prop, not state.",
              ].join("\n"),
            },
            {
              text: "A JSX trapdoor back into JavaScript",
              correct: false,
              feedback: [
                "The trapdoor is the curly-brace syntax, `{ }` — this",
                "is a plain quoted attribute value, no braces",
                "involved. It's an ordinary prop being set.",
              ].join("\n"),
            },
            {
              text: "The key React uses to track this element in a " +
                "list",
              correct: false,
              feedback: [
                "`key` is its own specific prop used only when",
                "rendering a list with `.map`, and it isn't shown",
                "here at all. `name` is an ordinary prop, used for",
                "the greeting text.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Anything written as `attribute=\"value\"` on a",
            "component's tag is a prop — a value the parent hands",
            "down. Inside the component, `{ name }` unpacks that",
            "same value out of the bundled props object.",
          ].join("\n"),
        },
        {
          prompt: [
            "A component has `const [count, setCount] = " +
              "useState(0);`. Which line actually causes React to " +
              "redraw the component?",
          ].join("\n"),
          code: [
            "count = count + 1;",
            "setCount(count + 1);",
          ].join("\n"),
          lang: "jsx",
          multi: false,
          choices: [
            {
              text: "`setCount(count + 1);` — calling the setter is " +
                "what triggers a re-render",
              correct: true,
              feedback: [
                "Exactly. `useState` only reacts to its own setter.",
                "Calling `setCount` is the one signal that tells",
                "React to run this component again and redraw.",
              ].join("\n"),
            },
            {
              text: "`count = count + 1;` — reassigning the variable " +
                "updates it directly",
              correct: false,
              feedback: [
                "This is the trap the lesson warned about. React",
                "never sees a plain reassignment — it only reacts to",
                "a setter call. This line either does nothing React",
                "notices, or errors, depending on how `count` was",
                "declared.",
              ].join("\n"),
            },
            {
              text: "Both lines equally trigger a redraw",
              correct: false,
              feedback: [
                "Only the setter is wired to React's redraw",
                "mechanism. A direct reassignment of `count` isn't",
                "seen by React at all — the two lines are not",
                "equivalent, even though they look like they'd do the",
                "same math.",
              ].join("\n"),
            },
            {
              text: "Neither — a component only redraws on a page " +
                "refresh",
              correct: false,
              feedback: [
                "Calling a setter redraws the component immediately,",
                "with no page refresh involved — that's the entire",
                "reason `useState` exists instead of a plain variable.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`useState` hands back a value and a setter, and only",
            "the setter is connected to React's redraw mechanism.",
            "Changing the value any other way leaves React unaware",
            "anything happened, which is exactly the bug from this",
            "lesson's spot-the-bug.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why does a `.map` call that renders a list need a " +
              "`key` on each item?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "So React can reliably match each item across " +
                "re-renders instead of guessing by position",
              correct: true,
              feedback: [
                "Right. `key` gives React a stable identity per",
                "item. Without it, React falls back to position,",
                "which breaks down the moment a list gets reordered",
                "or an item is removed from the middle.",
              ].join("\n"),
            },
            {
              text: "So the key's value shows up as visible text on " +
                "the page",
              correct: false,
              feedback: [
                "`key` is never shown to the user — it's information",
                "for React alone, not part of the rendered UI.",
              ].join("\n"),
            },
            {
              text: "Because .map doesn't work at all without a key " +
                "somewhere in the callback",
              correct: false,
              feedback: [
                "`.map` itself works fine either way — it's plain",
                "JavaScript from lesson 1-6. Leaving `key` off a list",
                "of JSX elements doesn't stop it from rendering; it",
                "makes React's tracking of the list unreliable instead.",
              ].join("\n"),
            },
            {
              text: "Because it sorts the list into a consistent order",
              correct: false,
              feedback: [
                "`key` doesn't reorder anything — the list still",
                "renders in whatever order the array is already in.",
                "Its job is identity across re-renders, not ordering.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`key` exists purely so React can tell items in a list",
            "apart from one render to the next, usually using each",
            "item's own id. It's invisible in the UI and unrelated to",
            "sorting — it's about not losing track of which item is",
            "which.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI just \"fixed\" a delete button. It reports the",
            "array is shorter when you log it, but the item still",
            "shows up on screen. What do you suspect first?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The handler mutated the state array directly " +
                "(like .splice) without calling its setter",
              correct: true,
              feedback: [
                "That's the pattern from this lesson's spot-the-bug",
                "exactly — the data changed, but with no setter call,",
                "React never learned to redraw.",
              ].join("\n"),
            },
            {
              text: "The .map call is missing a key prop",
              correct: false,
              feedback: [
                "A missing `key` causes React's list-tracking to get",
                "unreliable (wrong item's state following the wrong",
                "row), not \"the whole screen never updates at all.\"",
                "That symptom points more directly at a missing",
                "setter call.",
              ].join("\n"),
            },
            {
              text: "The component's props were spelled wrong",
              correct: false,
              feedback: [
                "A prop typo tends to show up as `undefined` showing",
                "on screen, or a loud error — not \"data changed",
                "underneath but the screen didn't move.\" That specific",
                "symptom is the mutation-without-setter pattern.",
              ].join("\n"),
            },
            {
              text: "The browser needs a hard refresh to see new data",
              correct: false,
              feedback: [
                "React redraws the page itself the instant a setter",
                "is called — no refresh required. Needing a refresh",
                "to see a change is not how this framework is",
                "supposed to work, and points at something being",
                "wired up incorrectly, not at your browser being",
                "stale.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"The data changed but the screen didn't\" is the exact",
            "fingerprint of mutating state in place and skipping the",
            "setter. The fix to ask for by name: replace the array",
            "or object entirely, and pass the replacement to its",
            "setter, instead of changing the existing one directly.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Read any component in three passes: what props come in,",
        "what state it keeps for itself with `useState`, and which",
        "setter is wired to which click or interaction.",
        "- Every `{}` inside JSX is a trapdoor into real JavaScript —",
        "when you don't recognize what's inside one, that's exactly",
        "the snippet to hand your AI and ask \"what does this",
        "evaluate to?\"",
        "- If a screen doesn't update after a change your AI says it",
        "made, ask it to show every setter call involved. \"Data",
        "changed, screen didn't\" almost always means a state array",
        "or object got mutated directly instead of passed through",
        "its setter.",
        "- Whenever you see a list rendered with `.map`, check for a",
        "`key` alongside it — and if it's missing, that's a fair",
        "thing to ask your AI to add before you move on.",
      ].join("\n"),
    },
  ],
};
