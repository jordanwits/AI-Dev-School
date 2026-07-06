// Lesson 3-5 — APIs and HTTP: How the Halves Talk
// Module 3: The Web Stack: Where Your App Lives
// Assumes modules 0-2 (functions, arrays/objects/JSON, async/
// await/fetch/Promise, errors) and 3-1 through 3-4 (HTML, CSS,
// DOM/Console/Network tab, frontend-vs-backend split, secrets
// belong backend-side). No React/components, no databases/SQL/
// schemas, no npm/packages yet — those start at 3-6 and module 4.

export default {
  id: "3-5",
  title: "APIs and HTTP: How the Halves Talk",
  minutes: 24,
  objectives: [
    "Read a request as method + URL + body, and a response as " +
      "status + body",
    "Match GET/POST/PUT/DELETE to the kind of ask each one makes",
    "Recognize a fetch call and the backend route that answers " +
      "it as one conversation, not two unrelated files",
    "Read a status code and say whether it means success, a " +
      "mistake by the caller, or a failure on the server",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Lesson 3-4 drew the line: frontend on the user's machine,",
        "backend on yours. But a line isn't a wall — the two halves",
        "talk constantly. Your app can't show a todo list, save a",
        "booking, or check a login without the frontend asking the",
        "backend a question and getting an answer back.",
        "",
        "That conversation has a name — an **API** — and it follows",
        "a strict format both sides agree on ahead of time. Once you",
        "can read that format, a `fetch` call on the frontend and a",
        "route on the backend stop looking like two unrelated files",
        "and start reading like one sentence, split across a wire.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this is the lesson where the two halves click",
      body: [
        "Every bug report you'll ever hand your AI eventually needs",
        "an answer to \"which side is wrong — what we asked, or what",
        "came back?\" You can't answer that without reading both",
        "ends of the request. This lesson gives you that reading",
        "skill directly, on real shapes you'll see in every AI-built",
        "app from here on.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "API",
      body: [
        "Short for **Application Programming Interface**: the set",
        "of questions a backend agrees to answer, and the exact",
        "shape each question and answer takes. Think of it as a",
        "menu — not the kitchen itself, just the fixed list of what",
        "you're allowed to order and how to ask for it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A request is an envelope, not a mystery",
        "",
        "Picture mailing a request instead of typing one. You'd need",
        "an **address** (where is this going?), a **type of ask**",
        "(are you requesting something, or delivering a package?),",
        "and sometimes **contents** (a form filled out, tucked",
        "inside). Every request the frontend sends to a backend has",
        "exactly those three parts, and they all travel over the",
        "same protocol — a shared set of rules for formatting a",
        "request and its reply — called **HTTP**.",
        "",
        "The address is a **URL**, usually something like",
        "`/api/todos`. The type of ask is the **method** — a single",
        "word like `GET` that tells the backend what kind of favor",
        "you're asking for. And the contents, when there are any,",
        "are the **body** — data riding along with the request, like",
        "the todo you're trying to create.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "HTTP",
      body: [
        "Short for **Hypertext Transfer Protocol**: the shared",
        "format frontend and backend both follow to send requests",
        "and read replies. Neither side invented its own private",
        "way of asking — HTTP is the agreed-upon envelope shape, so",
        "any frontend can talk to any backend that speaks it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The method says what kind of favor you're asking",
        "",
        "There are a handful of methods, but four cover almost",
        "everything you'll read: **GET** (\"show me something,",
        "don't change anything\"), **POST** (\"here's a new thing,",
        "create it\"), **PUT** (\"here's a full replacement for an",
        "existing thing, update it\"), and **DELETE** (\"remove",
        "this\"). Read them as verbs, the same way you read a",
        "function's name (lesson 1-5) — the method is the first",
        "clue to what a request is trying to do, before you look at",
        "anything else.",
        "",
        "`GET /api/todos` reads as a full sentence: *fetch the list",
        "of todos, and don't change anything while you're at it.*",
        "`POST /api/todos` reads differently: *here's a new todo,",
        "add it to the list.* Same address, different verb, entirely",
        "different job.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "GET never carries a body",
      body: [
        "A `GET` request only asks a question — it has no reason to",
        "carry a body along, since it isn't delivering anything to",
        "create or change. `POST` and `PUT` almost always carry one:",
        "the new todo, the updated profile, whatever data the",
        "backend needs to act on. If you see a `GET` with a body in",
        "AI-written code, that's worth a second look.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Endpoint",
      body: [
        "One specific URL-plus-method combination that a backend",
        "answers — `GET /api/todos` is one endpoint, `POST",
        "/api/todos` is a different one, even though the URL",
        "matches. On the backend, the code that answers one",
        "endpoint is called a **route**: a small block that says",
        "\"when a request like this arrives, run this.\"",
      ].join("\n"),
    },
    {
      type: "compare",
      left: {
        label: "The frontend: asking",
        code: [
          "async function loadTodos() {",
          "  const res = await fetch(\"/api/todos\");",
          "  const todos = await res.json();",
          "  return todos;",
          "}",
        ].join("\n"),
        lang: "js",
      },
      right: {
        label: "The backend: answering",
        code: [
          "app.get(\"/api/todos\", (req, res) => {",
          "  const todos = getAllTodos();",
          "  res.json(todos);",
          "});",
        ].join("\n"),
        lang: "js",
      },
      caption: [
        "Same endpoint, read from both ends. The left side calls",
        "`fetch` with a URL — no method written out, because `GET`",
        "is `fetch`'s default. The right side registers a **route**:",
        "`app.get(...)` reads as \"when a `GET` request hits",
        "`/api/todos`, run this function.\" Notice the function on",
        "the right takes two blanks (lesson 1-5's parameters),",
        "`req` and `res` — the incoming request and the tool for",
        "sending a response back. `res.json(todos)` is the reply:",
        "it packages `todos` as JSON and ships it home.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## JSON is what actually travels",
        "",
        "You met JSON back in lesson 1-4 — the same array-and-object",
        "shape you already read, written as plain text so it can",
        "move between programs. This is exactly where that payoff",
        "lands: a request's body and a response's body are almost",
        "always JSON. The frontend has real JavaScript objects,",
        "packs them into JSON text to send, and the backend does the",
        "reverse on arrival — same shape, just wearing travel",
        "clothes for the trip over the wire and back.",
        "",
        "That's what `res.json(todos)` does on the backend, and what",
        "`await res.json()` undoes on the frontend: turn real data",
        "into JSON to send it, then turn JSON back into real data",
        "once it arrives. Different verbs, same idea, one on each",
        "end of the wire.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The status code is the one-word verdict",
        "",
        "Every response comes back with a **status code** — a",
        "three-digit number stating, before you read a single byte",
        "of the body, whether the request worked. You don't need to",
        "memorize all of them. A handful come up constantly, and",
        "their first digit alone tells you the category: `2xx` means",
        "success, `4xx` means the request itself was flawed, and",
        "`5xx` means the server choked trying to handle it.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Code", "Means", "When you'd see it"],
      rows: [
        [
          "200",
          "OK",
          "A `GET`, `PUT`, or `DELETE` succeeded",
        ],
        [
          "201",
          "Created",
          "A `POST` succeeded and made a new thing",
        ],
        [
          "400",
          "Bad request",
          "The body or URL was malformed or missing a field",
        ],
        [
          "401",
          "Unauthorized",
          "No one's logged in, and this needs someone to be",
        ],
        [
          "403",
          "Forbidden",
          "Someone's logged in, but not allowed to do this",
        ],
        [
          "404",
          "Not found",
          "That URL, or that specific record, doesn't exist",
        ],
        [
          "500",
          "Server error",
          "The backend's own code broke while handling it",
        ],
      ],
      caption: [
        "The first digit is the fast read: `2` for success, `4` for",
        "\"you (the caller) got something wrong,\" `5` for \"the",
        "server broke while trying.\" That split alone tells you",
        "which side of the wire to start debugging.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "401 and 403 aren't the same excuse",
      body: [
        "It's tempting to read both as \"not allowed\" and move on,",
        "but the distinction matters when you're debugging. A `401`",
        "means the backend doesn't know who you are yet — no valid",
        "login. A `403` means it knows exactly who you are, and the",
        "answer is still no. Mixing them up sends you chasing a",
        "login bug when the real problem is a permissions check.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "js",
      title: "One request, traced end to end",
      intro: [
        "Same two functions as the compare block, shown together.",
        "Before tracing, notice: neither block runs on its own.",
        "`loadTodos` waits to be called; the route waits for a",
        "matching request to arrive. Now follow one real request.",
      ].join("\n"),
      code: [
        "async function loadTodos() {",
        "  console.log(\"Asking for todos\");",
        "  const res = await fetch(\"/api/todos\");",
        "  const todos = await res.json();",
        "  console.log(\"Got\", todos.length, \"todos\");",
        "  return todos;",
        "}",
        "",
        "app.get(\"/api/todos\", (req, res) => {",
        "  const todos = getAllTodos();",
        "  res.json(todos);",
        "});",
      ].join("\n"),
      steps: [
        {
          lines: [1, 11],
          title: "Two definitions, both waiting",
          text: [
            "`loadTodos` (lines 1–7) is a function definition — it",
            "runs only once something calls it. The route on lines",
            "9–11 is the backend equivalent: registered once, but its",
            "inner function only runs when a matching request shows",
            "up. Nothing here has executed yet.",
          ].join("\n"),
        },
        {
          lines: [1, 2],
          title: "loadTodos gets called, and starts",
          text: [
            "Say a button's click handler (lesson 2-4) calls",
            "`loadTodos()`. Line 2 runs immediately and logs — this",
            "is ordinary code, no waiting yet.",
          ].join("\n"),
        },
        {
          lines: [3, 3],
          title: "The envelope goes out",
          text: [
            "`fetch(\"/api/todos\")` sends a `GET` request — `fetch`",
            "defaults to `GET` when you don't say otherwise. `await`",
            "pauses `loadTodos` right here (the pager from lesson",
            "2-5) while the request travels to the backend.",
          ].join("\n"),
        },
        {
          lines: [9, 9],
          title: "The route matches, and its handler runs",
          text: [
            "The request arrives. `/api/todos` and the method `GET`",
            "match this exact route, so its handler — the function",
            "on lines 9–11 — is the one that runs. A different URL or",
            "a different method would have matched a different route",
            "entirely, or none.",
          ].join("\n"),
        },
        {
          lines: [10, 10],
          title: "The backend gathers the answer",
          text: [
            "`getAllTodos()` stands in for however this backend",
            "actually keeps track of todos — a question lesson 3-6",
            "opens up properly. For now, treat it as a function that",
            "hands back an array of todo objects (lesson 1-4's",
            "shape), whatever's really behind it.",
          ].join("\n"),
        },
        {
          lines: [11, 11],
          title: "res.json sends the reply home",
          text: [
            "`res.json(todos)` is the response leaving the backend:",
            "it packs `todos` as JSON, attaches a `200` status code",
            "(success, from the table above), and sends it back over",
            "the same wire the request came in on.",
          ].join("\n"),
        },
        {
          lines: [4, 6],
          title: "Back on the frontend, the pager buzzes",
          text: [
            "`fetch`'s Promise resolves, and line 3's `await` resumes.",
            "Line 4 unpacks the JSON body into a real array. Line 5",
            "logs the count. Line 6 hands `todos` back to whatever",
            "called `loadTodos` in the first place — one full round",
            "trip, frontend to backend and back.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "predict-output",
      lang: "js",
      code: [
        "async function addTodo(title) {",
        "  const res = await fetch(\"/api/todos\", {",
        "    method: \"POST\",",
        "    body: JSON.stringify({ title }),",
        "  });",
        "  console.log(res.status);",
        "}",
        "",
        "// Server route:",
        "// app.post(\"/api/todos\", (req, res) => {",
        "//   const todo = createTodo(req.body.title);",
        "//   res.status(201).json(todo);",
        "// });",
        "",
        "addTodo(\"Buy milk\");",
      ].join("\n"),
      prompt: [
        "The route on the server (shown commented out, for",
        "reference) runs exactly as written. What does",
        "`console.log(res.status)` print?",
      ].join("\n"),
      choices: [
        {
          text: "`201`",
          correct: true,
          feedback: [
            "Right. The route explicitly sets `res.status(201)`",
            "before sending JSON — `201` means \"created,\" the code",
            "for a successful `POST` that made a new thing. The",
            "frontend reads that same number back on `res.status`.",
          ].join("\n"),
        },
        {
          text: "`200`",
          correct: false,
          feedback: [
            "`200` is the default success code, but this route",
            "overrides it on purpose with `res.status(201)` before",
            "calling `.json(todo)`. `201` specifically means",
            "\"created\" — the right code for a `POST` that added",
            "something new, which is exactly what happened here.",
          ].join("\n"),
        },
        {
          text: "`\"Buy milk\"`",
          correct: false,
          feedback: [
            "That's the request's *body* going out, not the",
            "response's status coming back. `res.status` is a number",
            "describing the outcome; the todo's title never gets",
            "logged anywhere in this script.",
          ].join("\n"),
        },
        {
          text: "`undefined`, because `fetch` doesn't return a status",
          correct: false,
          feedback: [
            "`fetch`'s response object always carries a `status` —",
            "it's one of the first things worth checking on any",
            "response. Here it's set to `201` by the route, and",
            "that's exactly what prints.",
          ].join("\n"),
        },
      ],
      explanation: [
        "This request is a `POST`, not the default `GET` — the",
        "`method: \"POST\"` line says so, and the `body` carries the",
        "new todo's title as JSON. On the server, the matching route",
        "creates the todo and calls `res.status(201).json(todo)`,",
        "explicitly marking this a `201 Created` before sending the",
        "reply. The frontend never touches the todo's title in this",
        "snippet — it only logs `res.status`, which is `201`.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Which method fits: \"the user wants to permanently",
            "remove one item from their cart\"?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "`DELETE`",
              correct: true,
              feedback: [
                "Right. Removing something that already exists is",
                "exactly what `DELETE` is for — no body needed, just",
                "the address of the thing to remove.",
              ].join("\n"),
            },
            {
              text: "`GET`",
              correct: false,
              feedback: [
                "`GET` only asks to look at something without",
                "changing it. Removing an item changes the cart's",
                "contents, so a `GET` wouldn't fit — you'd reach for",
                "`DELETE` instead.",
              ].join("\n"),
            },
            {
              text: "`POST`",
              correct: false,
              feedback: [
                "`POST` means \"here's something new, create it.\"",
                "Removing an existing item isn't creating anything,",
                "so `DELETE` describes the intent more precisely.",
              ].join("\n"),
            },
            {
              text: "`PUT`",
              correct: false,
              feedback: [
                "`PUT` replaces an existing thing with a full new",
                "version — updating a quantity, say. Removing the",
                "item entirely is a different job, one `DELETE`",
                "names directly.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Read methods as verbs matching intent: `GET` looks,",
            "`POST` creates, `PUT` replaces, `DELETE` removes.",
            "\"Permanently remove one item\" maps directly onto",
            "`DELETE` — no other method says that as clearly.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate says an endpoint is \"`GET /api/orders/9`\".",
            "What does that phrase tell you, on its own?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "It's a request to fetch order 9, without changing",
                "anything",
              ].join("\n"),
              correct: true,
              feedback: [
                "Yes. The method `GET` says \"just show me,\" and the",
                "URL `/api/orders/9` is the address — this order,",
                "specifically. Together that's a full request",
                "description, method plus address.",
              ].join("\n"),
            },
            {
              text: "It's a request that will create a 9th order",
              correct: false,
              feedback: [
                "Creating something is `POST`'s job, not `GET`'s.",
                "`GET` only ever asks to look — this line is reading",
                "order 9, not making a new one.",
              ].join("\n"),
            },
            {
              text: "It's a variable named `orders` holding the value 9",
              correct: false,
              feedback: [
                "This isn't variable syntax at all (lesson 1-2) — no",
                "`=`, no declaration. It's a method plus a URL: the",
                "shape of an HTTP request, not a piece of JavaScript.",
              ].join("\n"),
            },
            {
              text: "It's the JSON body the server will send back",
              correct: false,
              feedback: [
                "A response's JSON body would be curly braces and",
                "data (lesson 1-4's shape) — this is a method and a",
                "URL, which describes the *request*, not what comes",
                "back in reply.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"`GET /api/orders/9`\" names one endpoint: the method",
            "(`GET`, meaning look-don't-change) plus the URL",
            "(`/api/orders/9`, meaning this specific order). Read",
            "together, method and URL form one sentence describing",
            "exactly what's being asked for.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI's frontend code calls `fetch(\"/api/todos\")`",
            "and gets back a `404` every time. What does that",
            "status code tell you to check first?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "Whether a route matching that exact URL exists on",
                "the backend at all",
              ].join("\n"),
              correct: true,
              feedback: [
                "Exactly right. `404` means \"nothing here answered",
                "that address\" — maybe the route was never written,",
                "or it's registered under a slightly different URL",
                "like `/api/todo` (singular) instead.",
              ].join("\n"),
            },
            {
              text: "Whether the user is logged in",
              correct: false,
              feedback: [
                "A missing login shows up as `401`, not `404`. `404`",
                "specifically means the address itself wasn't found —",
                "it's a different problem from who's asking.",
              ].join("\n"),
            },
            {
              text: "Whether the server's own code threw an error",
              correct: false,
              feedback: [
                "A broken server-side function typically shows up as",
                "`500`, not `404`. `404` means the request never even",
                "found a matching route to run.",
              ].join("\n"),
            },
            {
              text: "Whether the JSON body was formatted correctly",
              correct: false,
              feedback: [
                "A malformed body usually pairs with `400`, and only",
                "after a route was found to complain about it. `404`",
                "means no route matched in the first place — the body",
                "was never even inspected.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`404` means the URL itself didn't match any registered",
            "route — the backend never found a handler to even try",
            "running. That's a different failure than a bad login",
            "(`401`), a bad body (`400`), or broken server code",
            "(`500`), so the first move is comparing the exact URL",
            "the frontend requested against the exact URL the route",
            "is registered under.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which of these correctly matches a status code to " +
              "its category?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "`201` is a success code",
              correct: true,
              feedback: [
                "Correct. Anything starting with `2` is success —",
                "`201` specifically means something new was created.",
              ].join("\n"),
            },
            {
              text: "`403` means the caller isn't recognized at all",
              correct: false,
              feedback: [
                "That description fits `401`. `403` means the",
                "opposite in one sense — the backend *does* know who",
                "you are, and still says no.",
              ].join("\n"),
            },
            {
              text: "`500` means the server's own code broke",
              correct: true,
              feedback: [
                "Correct. Any `5xx` points at the backend failing",
                "while handling a request — not a mistake the caller",
                "made.",
              ].join("\n"),
            },
            {
              text: "`400` means the request itself was malformed",
              correct: true,
              feedback: [
                "Correct. `4xx` codes mean the caller's request had a",
                "problem — `400` specifically flags a bad or missing",
                "piece of it, like a malformed body.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`2xx` is success, `4xx` is a flaw in the request itself,",
            "`5xx` is the server breaking while trying to handle a",
            "valid request. `403` is a common mix-up: it means",
            "\"I know who you are, and the answer's still no,\" which",
            "is `401`'s job to say \"I don't know who you are yet.\"",
          ].join("\n"),
        },
        {
          prompt: [
            "You're reading an AI-built feature. Which pair of " +
              "files do you need to read together to understand " +
              "one full request-response conversation?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: [
                "The frontend file with the `fetch` call, and the",
                "backend file with the matching route",
              ].join("\n"),
              correct: true,
              feedback: [
                "Right. A `fetch` call is only half a sentence — the",
                "route that answers its exact method and URL is the",
                "other half. Read them together and you get the",
                "whole conversation.",
              ].join("\n"),
            },
            {
              text: "Two different frontend files that both use fetch",
              correct: false,
              feedback: [
                "Two frontend files might both send requests, but",
                "neither one *answers* the other. The half you need",
                "is on the backend — the route matching that URL and",
                "method.",
              ].join("\n"),
            },
            {
              text: "The HTML file and the CSS file for that page",
              correct: false,
              feedback: [
                "HTML and CSS (lessons 3-1 and 3-2) describe how a",
                "page looks, not how it talks to a server. Neither",
                "one is part of an API conversation.",
              ].join("\n"),
            },
            {
              text: "Only the backend route — the frontend doesn't matter",
              correct: false,
              feedback: [
                "The route only tells you how the server answers. To",
                "know what's actually being asked — and what the",
                "frontend does with the reply — you need the `fetch`",
                "call too. It's one conversation, not one file.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An API conversation always has two speaking parts: the",
            "`fetch` call that sends a method and URL (and sometimes",
            "a body), and the backend route registered for that exact",
            "method and URL. Reading only one side leaves you guessing",
            "at the other half of the sentence.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When you hand your AI a bug, name the **endpoint**:",
        "\"the `POST /api/todos` call is failing\" gets a sharper fix",
        "than \"saving doesn't work.\" Method plus URL is the address",
        "of the bug.",
        "- If a request is failing, read the **status code** before",
        "guessing why. `4xx` means look at what you sent; `5xx`",
        "means look at the backend's own code — that split alone",
        "cuts your search in half.",
        "- When reviewing a new feature, ask to see **both** the",
        "`fetch` call and its matching route in the same message.",
        "One half read alone is half a conversation.",
        "- If a `fetch` call and a route look related but you're",
        "not sure they actually match, check the method **and** the",
        "URL on both sides — a `GET` calling out to a route",
        "registered as `POST`, or a typo'd URL, will silently miss",
        "entirely and show up as a `404`.",
      ].join("\n"),
    },
  ],
};
