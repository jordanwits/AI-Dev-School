// Glossary — every jargon term the curriculum introduces, in one place.
// Alphabetical (case-insensitive) by term. Each entry: term, one plain-
// English sentence (school voice), and seeLesson where the term is
// properly taught. Written after all 48 lessons exist — see docs/
// CURRICULUM.md's Glossary section and docs/CONTENT-SCHEMA.md for the
// contract this file honors.

export default [
  {
    term: "Acceptance criteria",
    def: "The testable \"when X, then Y\" sentences that define a feature as done, so anyone can check the finished work against them instead of eyeballing whether it seems right.",
    seeLesson: "6-1",
  },
  {
    term: "Agentic",
    def: "Describes an AI tool that reads across your whole project on its own, decides what to change, and can edit many files or run commands before you see anything.",
    seeLesson: "5-5",
  },
  {
    term: "API",
    def: "Short for Application Programming Interface — the fixed set of questions a backend agrees to answer and the exact shape each question and answer takes, like a menu rather than the kitchen itself.",
    seeLesson: "3-5",
  },
  {
    term: "Argument",
    def: "The actual value you place inside the parentheses of a function call, filling in one of that function's parameters.",
    seeLesson: "1-5",
  },
  {
    term: "Array",
    def: "An ordered list of values, written with square brackets, where you find an item by its position rather than by a name.",
    seeLesson: "1-4",
  },
  {
    term: "Async (asynchronous)",
    def: "Describes code whose result isn't ready right away — it gets started on one line, but the value it produces only shows up later, once the slow part (usually a network request) finishes.",
    seeLesson: "2-5",
  },
  {
    term: "Attribute",
    def: "An extra setting written inside an HTML opening tag, in the form `name=\"value\"`, such as `class=\"card\"`.",
    seeLesson: "3-1",
  },
  {
    term: "Authentication",
    def: "The check that answers \"who is this?\" — confirming a login, not whether that person is allowed to do any particular thing.",
    seeLesson: "7-3",
  },
  {
    term: "Authorization",
    def: "The check that answers \"is this specific person allowed to do this specific thing?\" — a separate question from authentication that a logged-in user can still fail.",
    seeLesson: "7-3",
  },
  {
    term: "Autonomy",
    def: "How much an AI tool can decide and do on its own before a human steps back in, ranging from answering only what you type to editing many files unsupervised.",
    seeLesson: "5-5",
  },
  {
    term: "Backend",
    def: "The half of an app that runs on a machine you control — never downloaded to a visitor's browser, and the only place a rule can be truly enforced rather than merely suggested.",
    seeLesson: "3-4",
  },
  {
    term: "Boolean",
    def: "A data type with exactly two possible values, `true` or `false`, used for yes/no questions in code.",
    seeLesson: "1-3",
  },
  {
    term: "Boundary value",
    def: "The exact input sitting right at the edge of a rule, like the price that should just barely qualify for a discount, where a logic bug loves to hide.",
    seeLesson: "7-1",
  },
  {
    term: "Branch",
    def: "A parallel timeline in a project's git history, letting a separate line of changes exist without touching the main line until it's merged in.",
    seeLesson: "8-1",
  },
  {
    term: "Brief",
    def: "A short, structured description of a feature you want built — what it does, why it matters, how you'll know it's done, and what it must leave alone — written so an AI has no gaps left to guess at.",
    seeLesson: "6-1",
  },
  {
    term: "Bug",
    def: "An instruction, or ordering of instructions, that makes a program do something other than what was intended, even though the machine ran it exactly as written.",
    seeLesson: "0-2",
  },
  {
    term: "Callback",
    def: "Any function you hand to other code to be run later, instead of running it yourself right now — every event handler is one example.",
    seeLesson: "2-4",
  },
  {
    term: "Closure",
    def: "What happens when an inner function keeps access to variables from the room it was born in, even after that outer room has finished running, as if it packed them in a backpack on the way out.",
    seeLesson: "2-2",
  },
  {
    term: "Code smell",
    def: "Something about working code that's a warning sign rather than a bug — it runs and gives the right answer, but its shape makes future changes more likely to go wrong.",
    seeLesson: "7-5",
  },
  {
    term: "Commit",
    def: "A named snapshot of your entire project at one moment in git, permanent once made and ready to compare against or return to later.",
    seeLesson: "8-1",
  },
  {
    term: "Comparison operator",
    def: "A symbol like `===`, `!==`, `<`, or `>=` used to ask a true-or-false question comparing two values, the backbone of every if-statement.",
    seeLesson: "1-6",
  },
  {
    term: "Component",
    def: "A reusable, self-contained piece of a screen — its markup and behavior bundled under one name — written in modern frontend frameworks as a function that returns a description of UI.",
    seeLesson: "4-2",
  },
  {
    term: "Config file",
    def: "A file holding settings for a tool involved in building, running, or checking your project, read by that specific tool rather than run for your app's users.",
    seeLesson: "4-4",
  },
  {
    term: "console.log",
    def: "The everyday JavaScript instruction for printing a value to the screen so a human can see it — how a program talks back to you while it runs.",
    seeLesson: "0-2",
  },
  {
    term: "Context pollution",
    def: "What happens when an AI chat's context window fills up with failed fixes and their side effects, so every new answer gets built on top of that wreckage instead of the original working code.",
    seeLesson: "6-5",
  },
  {
    term: "Context window",
    def: "Everything an AI tool can \"see\" while answering you — your messages so far plus any files or text it read — and nothing else exists for it beyond that window, no matter how relevant.",
    seeLesson: "5-2",
  },
  {
    term: "Database",
    def: "Software that stores data on disk so it survives restarts and can be safely read and written by many users and many parts of an app at once, unlike a variable that dies with the program.",
    seeLesson: "3-6",
  },
  {
    term: "Declaration",
    def: "The first appearance of a variable, marked by `const` or `let` before its name, which creates the box before anything is stored in it.",
    seeLesson: "1-2",
  },
  {
    term: "Declarative",
    def: "A style of code that describes the end state you want (\"this element should always show the current count\") and leaves something else to keep the screen matching it, in contrast to imperative code.",
    seeLesson: "4-1",
  },
  {
    term: "Dependency",
    def: "A package of someone else's code that your project needs to run, installed instead of written yourself — nearly every real app depends on dozens of these.",
    seeLesson: "4-3",
  },
  {
    term: "Deploy",
    def: "Building your app and putting a running copy on a public, always-on address so anyone can visit it, as distinct from running it only on your own machine.",
    seeLesson: "8-2",
  },
  {
    term: "Deprecated",
    def: "Marked by a tool's maintainers as \"still works, but don't use this anymore,\" usually because a newer or safer replacement exists — deprecated code can run fine today and stop working later.",
    seeLesson: "5-3",
  },
  {
    term: "Diff",
    def: "A listing of exactly what changed between two versions of code, with removed lines marked `-`, added lines marked `+`, and unchanged context lines shown plain.",
    seeLesson: "6-3",
  },
  {
    term: "DOM",
    def: "Short for Document Object Model — the browser's live, in-memory tree of everything currently on the page, which JavaScript can change after the page loads even though your HTML file never does.",
    seeLesson: "3-3",
  },
  {
    term: "Doom loop",
    def: "A run of AI replies where each fix creates a new problem instead of narrowing toward a working state, so the conversation gets longer without the app getting more correct.",
    seeLesson: "6-5",
  },
  {
    term: "Edge case",
    def: "A valid but unusual input that a demo run rarely hits by accident, like an empty list or a failed network request, as opposed to the happy path a function was clearly built for.",
    seeLesson: "5-4",
  },
  {
    term: "Endpoint",
    def: "One specific URL-plus-method combination that a backend answers, such as `GET /api/todos`, with `POST /api/todos` counting as a different endpoint even though the URL matches.",
    seeLesson: "3-5",
  },
  {
    term: "Entry point",
    def: "The one file a project is set up to open first, the front door everything else in the project gets reached through.",
    seeLesson: "1-1",
  },
  {
    term: "Environment variable",
    def: "A named setting, like `API_KEY`, handed to a running app from outside its code rather than written literally into a file, so the same code can behave differently depending on where it runs.",
    seeLesson: "4-4",
  },
  {
    term: "Event",
    def: "Something the browser notices happening — a click, a keystroke, a page finishing loading — that code reacts to only because the browser watches for it and announces each one.",
    seeLesson: "2-4",
  },
  {
    term: "Event listener",
    def: "The line of code that tells the browser \"watch this thing, and when this event happens on it, run that function,\" usually written as `.addEventListener(eventName, handlerFunction)`.",
    seeLesson: "2-4",
  },
  {
    term: "Export",
    def: "A line, usually near the bottom of a file, that makes something defined in that file available for other files to import and use.",
    seeLesson: "1-7",
  },
  {
    term: "Frontend",
    def: "The half of an app that runs on a visitor's own device, downloaded into their browser, visible in DevTools, and changeable by anyone curious enough to try — so it can never be trusted with secrets or rules.",
    seeLesson: "3-4",
  },
  {
    term: "Function",
    def: "A named block of instructions, written once, that runs only when called — the basic unit for bundling steps under one reusable name.",
    seeLesson: "1-5",
  },
  {
    term: "git",
    def: "The tool that saves named snapshots (commits) of your project's history, giving you an undo button that makes letting an AI experiment on your code safe.",
    seeLesson: "8-1",
  },
  {
    term: "Hallucinated API",
    def: "A call to a method or package that looks completely real but doesn't exist, invented by an AI because it fit the shape of real code rather than because it was checked — usually surfacing as an immediate thrown error.",
    seeLesson: "5-3",
  },
  {
    term: "Hallucination",
    def: "Confident, fluent output from an AI that is flatly wrong or invented, never flagged as uncertain — a hallucinated API is the specific version of this you meet in code.",
    seeLesson: "5-3",
  },
  {
    term: "Handler",
    def: "The function you hand over to an event listener to run later, written and named like any other function but never called directly by you.",
    seeLesson: "2-4",
  },
  {
    term: "Happy path",
    def: "The normal, expected input a function is clearly built for and gets tested against first, if it gets tested at all — the opposite of an edge case.",
    seeLesson: "5-4",
  },
  {
    term: "Horizontal layer",
    def: "One whole layer of an app's stack — just the database, or just the forms — built alone with nothing runnable until every layer is finished, the riskier opposite of a vertical slice.",
    seeLesson: "6-2",
  },
  {
    term: "HTTP",
    def: "Short for Hypertext Transfer Protocol — the shared format frontend and backend both follow to send requests and read replies, so any frontend can talk to any backend that speaks it.",
    seeLesson: "3-5",
  },
  {
    term: "Imperative",
    def: "A style of code that lists the steps to take in order (\"find this element, set its text\") rather than describing the end state you want, in contrast to declarative code.",
    seeLesson: "4-1",
  },
  {
    term: "Import",
    def: "A line at the top of a file that borrows something written in another file, or a library someone else wrote, so this file can use it.",
    seeLesson: "1-7",
  },
  {
    term: "JSON",
    def: "A text format for writing arrays and objects down so they can travel between programs — it's the shared language most APIs use to send data back and forth.",
    seeLesson: "1-4",
  },
  {
    term: "JSX",
    def: "The HTML-shaped syntax a React component returns to describe UI — read it exactly like HTML, except any `{...}` you meet inside it is plain JavaScript.",
    seeLesson: "4-2",
  },
  {
    term: "key (prop)",
    def: "A special prop added to each item when rendering a list with `.map`, usually the item's own id, that lets React match up items correctly across re-renders instead of guessing by position.",
    seeLesson: "4-2",
  },
  {
    term: "LLM (large language model)",
    def: "A program trained on huge amounts of text and code to predict what comes next after any given input — what people mean by \"AI assistant\" or \"AI coding tool\" once it's wired up to read and write code.",
    seeLesson: "5-1",
  },
  {
    term: "Localhost",
    def: "The address your own computer uses to refer to itself, meaning nothing running only there is reachable by anyone else's machine.",
    seeLesson: "8-2",
  },
  {
    term: "localStorage",
    def: "A built-in box the browser gives every website to store small bits of text on a visitor's own machine under a chosen name, surviving even after the tab closes.",
    seeLesson: "4-5",
  },
  {
    term: "Lockfile",
    def: "A file like `package-lock.json` that records the exact version of every package your project actually installed, so a teammate installing later gets the identical setup instead of whatever is newest that day.",
    seeLesson: "4-3",
  },
  {
    term: "Logic bug",
    def: "Code that runs without crashing and produces an answer, but the wrong one, because a condition or calculation says something other than what the author intended.",
    seeLesson: "7-1",
  },
  {
    term: "N+1",
    def: "A pattern where code fetches a list with one request, then loops over it firing one more request per item — eight items becomes nine round trips instead of one or two, getting worse the more data you have.",
    seeLesson: "7-4",
  },
  {
    term: "node_modules",
    def: "The folder `npm install` creates, holding the actual code for every dependency your project needs — entirely generated, so it's always safe to delete and never worth editing by hand.",
    seeLesson: "4-3",
  },
  {
    term: "npm",
    def: "The command-line tool that reads `package.json` and does the actual work of fetching every listed dependency into `node_modules` when you run `npm install`.",
    seeLesson: "4-3",
  },
  {
    term: "null",
    def: "A value meaning \"this is empty, and someone meant it to be\" — a deliberate, chosen absence, as opposed to `undefined`'s \"nobody has set this yet.\"",
    seeLesson: "1-3",
  },
  {
    term: "Object",
    def: "A labeled record of values written with curly braces, where you find each value by its name rather than by position.",
    seeLesson: "1-4",
  },
  {
    term: "ORM",
    def: "Short for Object-Relational Mapper — a library that translates method calls like `Booking.findMany(...)` into SQL for you and turns the rows that come back into ordinary JavaScript objects.",
    seeLesson: "3-6",
  },
  {
    term: "package.json",
    def: "The file at the root of a JavaScript project listing its dependencies and the commands (like `npm run dev`) used to build and run it — the ingredient list, not the pantry itself.",
    seeLesson: "4-3",
  },
  {
    term: "Parameter",
    def: "A placeholder name in a function's definition, waiting for a real value to be filled in — every argument at a function call lands into one of these.",
    seeLesson: "1-5",
  },
  {
    term: "Pipeline",
    def: "A short chain of functions where each one's returned value feeds straight into the next one's call — first do this, hand the result to that, hand that result to a third thing.",
    seeLesson: "2-1",
  },
  {
    term: "Promise",
    def: "An object that represents a value which isn't ready yet but will be, or will fail trying — a placeholder you can hold onto now and unwrap once the slow operation behind it finishes.",
    seeLesson: "2-5",
  },
  {
    term: "Props",
    def: "The inputs a parent component passes down into a child, written as attributes on its tag and received as one bundled object inside the child — read-only from the child's side.",
    seeLesson: "4-2",
  },
  {
    term: "Query",
    def: "A request asking a database for something, or telling it to change something, written in a language like SQL or through an ORM call that means the same sentence in a different accent.",
    seeLesson: "3-6",
  },
  {
    term: "React",
    def: "A widely used JavaScript framework, favored by most AI coding tools by default, that lets you build a UI out of components instead of writing manual step-by-step DOM updates.",
    seeLesson: "4-1",
  },
  {
    term: "Reassignment",
    def: "Giving a new value to a variable that already exists, written as a plain `name = ...` with no `const` or `let` — only variables declared with `let` allow this.",
    seeLesson: "1-2",
  },
  {
    term: "Remote",
    def: "A copy of a project's commit history stored elsewhere, typically on a host like GitHub, that you send commits to with `git push` and pull other people's commits from with `git pull`.",
    seeLesson: "8-1",
  },
  {
    term: "Return value",
    def: "The single value a function hands back to whatever called it, produced by a `return` line inside the function's body.",
    seeLesson: "1-5",
  },
  {
    term: "Route",
    def: "The block of backend code that answers one specific endpoint, saying in effect \"when a request like this arrives, run this.\"",
    seeLesson: "3-5",
  },
  {
    term: "Schema",
    def: "The full collection of tables and the columns each one holds in a database, standing in for the nouns your app's features are built around.",
    seeLesson: "3-6",
  },
  {
    term: "Scope",
    def: "The region of code where a given variable can be read or changed, fixed the moment that variable is declared by which room its declaration sits inside.",
    seeLesson: "2-2",
  },
  {
    term: "Shadowing",
    def: "Declaring a second variable with the same name as one already visible in an outer scope, so the inner one temporarily hides the outer one wherever it's in effect.",
    seeLesson: "2-2",
  },
  {
    term: "Side effect",
    def: "Anything a function does besides computing and returning a value — printing, saving, sending, or changing something outside itself — which is exactly where it's worth reading closely when money or data is involved.",
    seeLesson: "1-5",
  },
  {
    term: "Source code",
    def: "The written instructions of a program as text in a file — readable and inert until a machine actually runs them.",
    seeLesson: "0-2",
  },
  {
    term: "SQL",
    def: "Short for Structured Query Language — the language most relational databases use for asking for data, adding it, changing it, or removing it, in commands like `SELECT` and `INSERT`.",
    seeLesson: "3-6",
  },
  {
    term: "Stack trace",
    def: "The wall of text an error prints, listing the chain of function calls that led to it, with the message first and the topmost line from your own code telling you where to start reading.",
    seeLesson: "2-6",
  },
  {
    term: "State",
    def: "Data an app holds onto between separate moments — a shopping cart, a login status, a running balance — that sits somewhere and survives until something next checks or changes it.",
    seeLesson: "2-3",
  },
  {
    term: "Status code",
    def: "The one-word verdict attached to every HTTP response, like `200` for success, `404` for nothing found at that URL, or `500` for the server's own code breaking.",
    seeLesson: "3-5",
  },
  {
    term: "String",
    def: "A data type for text, written between quote marks — `\"42\"` is a string and behaves completely differently from the number `42`.",
    seeLesson: "1-3",
  },
  {
    term: "Test",
    def: "A small piece of code whose whole job is to run your code with a known input and check whether the answer matches what you expected, existing purely to fail loudly if the real code stops behaving.",
    seeLesson: "7-2",
  },
  {
    term: "Threat model",
    def: "A plain statement of who might attack your app and what they could do — often as simple as assuming any input might be hostile and the frontend can't be trusted with secrets.",
    seeLesson: "7-3",
  },
  {
    term: "Throw",
    def: "The moment code decides something has gone wrong enough to stop right now, written as `throw new Error(\"message\")`, which halts the function immediately and passes the problem up to any caller prepared to catch it.",
    seeLesson: "2-6",
  },
  {
    term: "Token",
    def: "A small chunk of text — roughly a word or word-piece — that's the basic unit an LLM reads and generates one at a time, and the unit its context window is measured in.",
    seeLesson: "5-2",
  },
  {
    term: "undefined",
    def: "The default, automatic value JavaScript gives a variable before anything has been set — \"nobody has set this yet,\" distinct from the deliberate emptiness of `null`.",
    seeLesson: "1-3",
  },
  {
    term: "useState",
    def: "A React function that gives a component one piece of state — a current value plus a setter for changing it — remembering whatever the setter last set across re-renders.",
    seeLesson: "4-2",
  },
  {
    term: "Variable",
    def: "A named label stuck on a piece of data so later instructions can refer to it by name instead of repeating the value itself.",
    seeLesson: "1-2",
  },
  {
    term: "Vertical slice",
    def: "One thin path through a feature, built all the way from front to back so it's fully working and testable on its own, even without covering every case yet — the safer opposite of a horizontal layer.",
    seeLesson: "6-2",
  },
];
