# AI Dev School — Curriculum Map

**Audience:** "Vibe coders" — people who build real apps by prompting AI tools (Claude Code, Cursor, Lovable, v0) but cannot yet read the code those tools produce. They are smart, motivated, product-minded, and allergic to academic CS framing.

**Promise of the school:** You will not learn to write code by hand. You will learn to *read* code, understand *how it works*, and use that understanding to *drive* an AI — to specify what you want, review what it built, catch its mistakes, and steer it when it goes wrong.

**The arc (9 modules, 48 lessons):**
- Modules 0–2: read code at the line and function level (JavaScript).
- Modules 3–4: understand the web stack and real project structure.
- Modules 5–6: understand how AI writes code and how to drive it — the payoff.
- Modules 7–8: judge quality, stay safe, and ship.

**Every lesson includes:** prose teaching blocks, at least one interactive element (walkthrough, spot-the-bug, predict-output, or sandbox), and a quiz. Most lessons in modules 5–8 and one lesson per earlier module include an **AI mission** — a structured exercise done in the learner's own AI tool.

Lesson IDs are `module-lesson` (e.g. `1-5`). Files live at `src/content/modules/module-<m>/lesson-<id>.js`.

---

## Module 0 — Orientation: From Passenger to Driver (3 lessons)

Tone-setter. Why this school exists, what code fundamentally is, how to learn here.

### 0-1 · From Passenger to Driver
- **Objective:** Learner can articulate why reading code matters even when AI writes it, and what "driving the AI" means concretely.
- **Cover:** The vibe coder's dilemma (you shipped it but can't explain it); the passenger/driver metaphor; real failure stories (AI deletes a feature while adding another, plausible-looking auth that isn't secure); the literacy analogy — you don't need to be a novelist to read a contract; what this school will and won't do.
- **Blocks:** text-heavy, one callout(why), one short quiz (3–4 q on mindset/expectations, self-check style). No mission.
- **Pitfall to avoid:** don't shame the reader for vibe coding — this school celebrates building with AI and upgrades it.

### 0-2 · What a Program Actually Is
- **Objective:** Learner can explain a program as ordered instructions operating on data, executed by a machine that does exactly what's written — nothing more.
- **Cover:** Instructions + data; the machine is fast and obedient but literal-minded (recipe/robot analogy); source code vs running program; what "running" means; where code runs (your machine, the browser, a server); why one wrong instruction = bug, not "computer being weird."
- **Blocks:** text, one tiny annotated `code` block (5-line JS snippet read in plain English), walkthrough of the same snippet line by line, quiz (4–5 q).
- **Pitfall:** no jargon debt — every term used here must be defined here (instruction, execute, bug, source code).

### 0-3 · How to Use This School (and Your AI Tutor)
- **Objective:** Learner knows the lesson anatomy, how progress works, and how to use their AI assistant as a study partner rather than an answer machine.
- **Cover:** Lesson anatomy tour (walkthroughs, spot-the-bug, sandboxes, quizzes, missions); the "ask your AI to explain, then verify against what you learned" loop; the one prompt to memorize: "Explain this code line by line as if I'm a smart non-programmer"; how missions work and why they're done in your own tool.
- **Blocks:** text, callout(tip) with the tutor prompt, one demo sandbox (js) they can press Run on, mission (a tiny one: ask your AI to explain a 5-line snippet, compare against the provided plain-English answer), quiz (3 q).

---

## Module 1 — The Anatomy of Code (7 lessons)

Line-level JavaScript literacy. After this module the learner can look at a screen of JS and name what every line *is*, even if the details are fuzzy.

### 1-1 · What You're Looking At: Files and Project Structure
- **Objective:** Learner can open an AI-generated project and identify what kinds of files they're seeing and which ones matter.
- **Cover:** The project tree; file extensions as job descriptions (.js/.jsx, .html, .css, .json, .md, config dotfiles); source vs generated vs dependencies (src/ vs dist/ vs node_modules — never edit the last two); "entry point" idea; a real mini file-tree annotated.
- **Blocks:** text, code block showing an annotated file tree, quiz, spot-the-bug variant: "which file would you edit to change X" as quiz questions instead.
- **Mission:** open one of your own AI-built projects (or ask AI to scaffold a tiny one) and have the AI walk you through the tree; verify with the extension table from the lesson.

### 1-2 · Variables: Names for Things
- **Objective:** Learner can spot every variable declaration/assignment in a snippet and track what a variable holds at each point.
- **Cover:** Declaration vs assignment vs reassignment; `const` vs `let` (and legacy `var` in one sentence); naming as the biggest readability clue AI gives you; reading `=` as "gets," not "equals"; box-with-a-label analogy and where it breaks.
- **Blocks:** text, walkthrough (tracking a value through 6–8 lines), predict-output, quiz.

### 1-3 · Data Types: Kinds of Stuff
- **Objective:** Learner can name the type of any literal value in code and explain why types cause a whole category of bugs.
- **Cover:** string, number, boolean, null/undefined (as "deliberately empty" vs "never set"); quotes mean string — `"42"` is not `42`; type-mixing bugs AI sometimes writes; `typeof` as an inspection tool.
- **Blocks:** text, predict-output (string + number concatenation surprise), spot-the-bug (comparing a number to a string), quiz.

### 1-4 · Arrays and Objects: Lists and Records
- **Objective:** Learner can read nested array/object literals and access expressions (`user.name`, `items[0]`, `data.users[2].email`) without getting lost.
- **Cover:** Array = ordered list, object = labeled record; nesting; reading access chains left to right; JSON is just this written down; zero-indexing; the shape-of-the-data mindset (most app code is reshaping arrays and objects).
- **Blocks:** text, code (a realistic API-response-shaped object, annotated), walkthrough (evaluating an access chain step by step), predict-output, quiz.

### 1-5 · Functions: Named Recipes ★ GOLD STANDARD — written by hand before fan-out
- **Objective:** Learner can identify a function's inputs, output, and job from its signature and body; can follow a call from argument to return value.
- **Cover:** Definition vs call (the #1 beginner confusion); parameters vs arguments; return values; arrow functions as "same thing, different outfit"; reading a function signature like a contract; pure "in→out" functions vs functions that *do* things (side effects, gently).
- **Blocks:** text, walkthrough (a call traced end to end), compare (function declaration vs arrow — same behavior), predict-output, spot-the-bug (missing return), quiz.

### 1-6 · Control Flow: Decisions and Repetition
- **Objective:** Learner can trace which branch runs and how many times a loop body executes.
- **Cover:** if/else if/else as a flowchart in text; comparison operators (`===`, `!==`, `<`, `>=`) and `&&`/`||`/`!`; early return as "bail out now"; `for...of` and `.forEach`/`.map` at reading level (map = transform each item); infinite-loop concept in one callout.
- **Blocks:** text, walkthrough (an if/else chain with specific input), predict-output (loop), spot-the-bug (`=` vs `===` or inverted condition), quiz.

### 1-7 · Reading a Whole File, Top to Bottom
- **Objective:** Capstone read: learner can take a ~40-line real-ish JS file and produce a plain-English summary of what it does.
- **Cover:** The reading ritual: (1) imports = what it borrows, (2) constants/config, (3) function definitions = its vocabulary, (4) the part that actually runs / exports; skimming vs deep reading; comments and what to trust about them.
- **Blocks:** text (short), one big walkthrough (a ~40-line file, e.g. a "fetch todos, filter, render" script, 8–10 steps), quiz asking "what does this file do / where would you change X."
- **Mission:** paste one real file from your own project into your AI, ask for a section-by-section explanation, then write your own one-paragraph summary and have the AI critique it.

---

## Module 2 — Following the Data (6 lessons)

From lines to behavior: where values live, how they move, and the three concepts (state, async, errors) behind most real-world bugs.

### 2-1 · The Life of a Value: Data Flowing Through Functions
- **Objective:** Learner can trace a value from origin through 2–3 transformations to its destination (screen/server/storage).
- **Cover:** Pipelines; input → transform → output as the universal app pattern; following a value across function calls; naming drift (same data, different variable names at each hop — a top confusion when reading AI code).
- **Blocks:** text, walkthrough (form input → validate → format → display, across 3 small functions), quiz.

### 2-2 · Scope: Who Can See What
- **Objective:** Learner can predict whether a variable is visible at a given line, and recognize shadowing.
- **Cover:** Blocks `{}` as rooms; inner sees outer, not vice versa; function scope; global scope and why AI polluting it is a smell; shadowing (two variables, same name) as a bug source; closures in exactly one gentle callout ("inner functions keep a backpack").
- **Blocks:** text, code (nested scopes annotated), predict-output (shadowing surprise), spot-the-bug, quiz.

### 2-3 · State: Data That Remembers
- **Objective:** Learner can point at the state in a snippet and explain why "what is the state right now?" is the first debugging question.
- **Cover:** State = data that survives between events; UI = function of state (the single most important idea in modern frontend); state getting out of sync with what's shown; why most "it's acting weird" bugs are state bugs; local vs shared state (concept level).
- **Blocks:** text, walkthrough (a counter or cart: event updates state, state updates UI), sandbox (js — mutate state, log it), quiz.

### 2-4 · Events: Code That Waits
- **Objective:** Learner can read an event listener registration and explain "nothing happens until X, then this function runs."
- **Cover:** The browser as an event loop (doorbell analogy — the code is instructions for *when the doorbell rings*); addEventListener / onClick shape; handler = function handed over to be called later (callbacks, named gently); the registration-vs-execution time gap.
- **Blocks:** text, walkthrough (button click → handler → state change → re-render), sandbox (web mode: button + counter they can edit), quiz.

### 2-5 · Async: Code That Isn't Done Yet
- **Objective:** Learner can spot async code (`await`, `.then`, `fetch`) and correctly predict execution order around it.
- **Cover:** Some things take time (network, disk); JS doesn't wait unless told; the restaurant-pager analogy for promises; `async/await` as "pause here until it's back"; loading/error/success as the three states of every fetch; predict-order exercise (log before/inside/after await).
- **Blocks:** text, walkthrough (a fetch with await, traced in time order), predict-output (execution order — the classic), quiz.

### 2-6 · Errors: When Things Go Wrong (On Purpose)
- **Objective:** Learner can read a stack trace top-down, find the relevant line, and read try/catch as "attempt this, fall back to that."
- **Cover:** Errors are thrown, not just "happen"; try/catch shape; the anatomy of a stack trace (message first, topmost *your-code* line next, ignore the library noise); error messages are the single best debugging input to give your AI — verbatim, not paraphrased.
- **Blocks:** text, code (an annotated real stack trace), walkthrough (error thrown in inner function, caught in outer), spot-the-bug (swallowed error: empty catch), quiz.
- **Mission:** cause a real error in one of your projects (or ask AI to plant one), read the stack trace yourself first, *then* hand it to the AI and compare diagnoses.

---

## Module 3 — The Web Stack: Where Your App Lives (6 lessons)

The map of the territory: browser, server, database, and the pipes between them.

### 3-1 · HTML: The Skeleton
- **Objective:** Learner can read an HTML snippet as a tree, identify elements/attributes, and find "the thing that renders X."
- **Cover:** Tags, nesting = tree; attributes (id, class, href, src) as settings; semantic elements as self-description (button, nav, form); how JS and CSS hook into HTML via ids/classes — the three-layer handshake.
- **Blocks:** text, code (annotated HTML), sandbox (web — edit text/attributes, see result), quiz.

### 3-2 · CSS: The Skin
- **Objective:** Learner can read a CSS rule (selector → declarations), predict what it targets, and reason about why a style isn't applying.
- **Cover:** Selector / property / value anatomy; class selectors as the workhorse; the cascade in one rule of thumb (more specific wins, later wins ties); box model in one diagram-ish walkthrough; flex row/column at recognition level; "why isn't my style applying" checklist.
- **Blocks:** text, code (annotated rule), sandbox (web — change colors/spacing live), spot-the-bug (selector typo doesn't match the class in HTML), quiz.

### 3-3 · The Browser: Your App's Home (DevTools Tour)
- **Objective:** Learner can open DevTools and use the Elements, Console, and Network tabs to answer "what is actually happening?"
- **Cover:** DOM = the live tree (HTML was just the starting blueprint); inspect element; the console as truth serum (errors live here — check it before asking the AI anything); Network tab = every conversation your app has; hard refresh and cache in one tip.
- **Blocks:** text, table (which tab answers which question), quiz, mission (open DevTools on any site you use daily: find an element, read the console, watch a request fire — guided checklist).

### 3-4 · Frontend vs Backend: The Two Halves
- **Objective:** Learner can say which half a given feature/bug/change belongs to, and why the split exists.
- **Cover:** Frontend = runs on their machine, visible, untrusted; backend = runs on yours, private, trusted; why secrets and rules must live backend-side (the cheat-at-cards analogy); "serverless/BaaS" (Supabase, Firebase) = still a backend, just rented; mapping a feature request to the halves it touches.
- **Blocks:** text, table (task → which half), quiz (scenario-based: "where does this bug live?").

### 3-5 · APIs and HTTP: How the Halves Talk
- **Objective:** Learner can read a `fetch` call and an API route and describe the request/response as a sentence: "the frontend asks GET /api/todos, the server answers with JSON."
- **Cover:** Request anatomy (method + URL + body); GET/POST/PUT/DELETE as verbs; JSON as the shared language (callback to 1-4); status codes worth memorizing (200, 201, 400, 401, 403, 404, 500); reading both ends of one conversation.
- **Blocks:** text, compare (frontend fetch ↔ backend route, side by side), walkthrough (one request traced end to end), quiz.

### 3-6 · Databases: Where Data Sleeps
- **Objective:** Learner can read a simple schema and a simple query and explain what data exists and what's being asked of it.
- **Cover:** Why a database and not a variable (persistence, many users); tables/rows/columns (and "documents" in one aside); a schema as the app's nouns; reading `SELECT`/`INSERT` and an ORM call as the same sentence in two accents; relations via id references (order.userId → users.id); why schema changes are the scariest AI changes (data outlives code).
- **Blocks:** text, code (tiny schema + two queries, annotated), compare (SQL vs ORM call saying the same thing), quiz.
- **Mission:** ask your AI to draw (in text) the schema of one of your projects and explain each table's job; verify the nouns match your app's features.

---

## Module 4 — Reading a Real Project (5 lessons)

Zoom out from snippets to an actual codebase with a framework, dependencies, and config.

### 4-1 · Why Frameworks Exist
- **Objective:** Learner can explain what React-class frameworks do for you and recognize framework code vs your app's code.
- **Cover:** The pain before frameworks (manual DOM surgery everywhere); components = custom LEGO bricks; declarative ("describe the end state") vs imperative ("list the steps") — the mindset shift; "the framework calls you"; why AI tools default to React.
- **Blocks:** text, compare (vanilla DOM update vs React version of same feature), quiz.

### 4-2 · Reading React: Components, Props, State
- **Objective:** Learner can read a JSX component and identify: what it shows, what's passed in (props), what it remembers (state), and what happens on interaction.
- **Cover:** A component = a function returning UI; JSX = HTML-shaped JS ({} = trapdoor back to JS); props down (parent configures child); useState at reading level (value + setter, setting triggers re-render — callback to 2-3); lists via .map and the key prop; the render-cycle mental model.
- **Blocks:** text, walkthrough (a ~30-line component read fully), spot-the-bug (mutating state directly / missing setter), quiz.

### 4-3 · Packages and Dependencies: Code You Didn't Write
- **Objective:** Learner can read package.json, explain what npm install does, and reason about "should this be a dependency?"
- **Cover:** Standing on strangers' shoulders; package.json as the ingredient list (deps vs devDeps); the lockfile in one sentence; node_modules is generated — never edit, never fear deleting; version ranges and why "it broke after install" happens; supply-chain caution in one callout (an AI-suggested package is a stranger's code — check it's real, popular, maintained).
- **Blocks:** text, code (annotated real package.json — this project's own), quiz.

### 4-4 · Config Files, Decoded
- **Objective:** Learner can look at the config clutter in a project root and classify each file: what tool reads it, when it matters, whether to touch it.
- **Cover:** Config = settings for tools, not app logic; tour of the usual suspects (vite.config, .env and env vars — secrets live here and never in code, .gitignore, README, eslint/prettier-ish files); the "which tool reads this?" question; rule of thumb — you rarely edit config, but you should recognize when the AI does and ask why.
- **Blocks:** text, table (file → tool → when you'd care), spot-the-bug (API key hardcoded in source instead of .env), quiz.

### 4-5 · Case Study: Reading This School's Own Code
- **Objective:** Learner applies modules 1–4 to a real shipped app: this portal. The meta-payoff: "you can already read a real codebase."
- **Cover:** Guided tour of THIS repo: package.json, index.html, src/main.jsx (entry), App + router, one content file (a lesson is just an array of objects!), the quiz engine component, progress store (localStorage). Written *after* the platform is built; must reference the real files by name and quote real snippets.
- **Blocks:** text, walkthrough (2–3 short ones through real files), quiz.
- **Mission:** open this project's folder in your own AI tool and ask it to explain a component the lesson didn't cover; verify against what you now know.

---

## Module 5 — How AI Writes Code (5 lessons)

Know your co-developer: what LLMs actually do, what they can't see, and their signature failure modes.

### 5-1 · What an LLM Actually Does
- **Objective:** Learner can explain code generation as next-token prediction over training patterns, and derive from it why AI is confident, fast, pattern-loving — and sometimes wrong.
- **Cover:** Prediction, not lookup or reasoning-from-spec; trained on public code = writes the *most typical* solution, not necessarily *your* solution; confidence is not correlated with correctness (it never says "I'm not sure" unprompted); why it's superb at boilerplate and weakest at your app's unique logic.
- **Blocks:** text, callout(why), quiz (scenario: which of these tasks would an LLM likely nail / fumble, and why).

### 5-2 · Context: What the AI Can and Can't See
- **Objective:** Learner can explain the context window and predict what a tool did/didn't know when it wrote a given piece of code.
- **Cover:** Context = the AI's entire working memory: your messages + files it read/was given; it does NOT automatically see your whole repo, your DB, your env, your running app; long chats = old decisions fall out the back; why it reinvents things that already exist in your codebase (it never saw them); agentic tools that search your repo help but choose what to read; practical rule — tell it where to look.
- **Blocks:** text, walkthrough (a realistic transcript where the AI duplicates an existing helper because it wasn't in context — annotated), quiz.

### 5-3 · The Failure Catalog
- **Objective:** Learner can name the six signature AI failure modes and match real symptoms to them.
- **Cover:** (1) Hallucinated APIs — methods/packages that don't exist; (2) stale knowledge — deprecated syntax, old library versions; (3) scope creep — "improved" things you didn't ask about; (4) silent breakage — fixed A, quietly broke B; (5) overengineering — 10 files where 1 would do; (6) security naivety — trusts input, leaks secrets, client-side "auth". Each with a realistic mini-example and its tell-tale smell.
- **Blocks:** text, table (failure → smell → the question to ask), spot-the-bug (an AI-flavored snippet with a hallucinated method), quiz (symptom → failure mode matching).

### 5-4 · Plausible vs Correct: Why AI Code Looks Right
- **Objective:** Learner internalizes that fluency ≠ correctness and adopts the reviewer's stance: code is guilty until proven working.
- **Cover:** LLM output is optimized to be *likely*, and likely code looks clean; clean ≠ correct; the "compiles and runs" trap (it ran ≠ it's right — it ran *for the one case you tried*); happy path vs edge cases (empty list, no user, network fails); trust gradient — boilerplate high, business logic medium, security/money/data-deletion never unreviewed.
- **Blocks:** text, predict-output or spot-the-bug (beautiful-looking function with an edge-case hole, e.g. divide by zero / empty array), quiz.
- **Mission:** take one AI-written function from your own project and ask the AI: "list every input that would make this fail." Then ask it to prove each claim. Grade its honesty.

### 5-5 · The Tool Landscape: Chats, Copilots, and Agents
- **Objective:** Learner can classify AI coding tools by autonomy level and match tool to task.
- **Cover:** Chat (you paste context) → autocomplete/copilot (sees the open file) → agentic (reads your repo, runs commands, edits many files: Claude Code/Cursor-class) → app builders (Lovable/v0-class: own the whole stack for you); what each sees and can break; more autonomy = more leverage = more review duty; picking the right tool per task size.
- **Blocks:** text, table (tool class → sees what → best for → risk), quiz.

---

## Module 6 — Driving the AI (7 lessons)

The payoff module: the workflow of a human who directs, reviews, and verifies.

### 6-1 · Specify What, Not How: Writing a Build Brief
- **Objective:** Learner can turn a vague feature idea into a brief with behavior, constraints, and acceptance criteria.
- **Cover:** Vague in = confident garbage out; the brief template (What / Why / Done-when / Don't-touch); acceptance criteria as testable sentences ("when X, then Y"); specify *behavior* and let AI choose implementation — but state constraints (keep it in one file, use the existing helper, no new packages); examples: bad ask vs great ask for the same feature.
- **Blocks:** text, compare (vague prompt vs brief — and sketches of resulting divergence), quiz.
- **Mission:** write a brief for a real feature you want, using the template; feed it to your AI; grade the result against your own done-when list.

### 6-2 · Scope Small: One Bite at a Time
- **Objective:** Learner can slice a feature into AI-sized steps and explain why big asks fail.
- **Cover:** Why "build me a marketplace" fails (context limits, compounding assumptions, unreviewable output); vertical slices (one thin working path) over horizontal layers; the review-window rule — never ask for more than you're willing to read; checkpoint after each slice (it works, you understood it) before the next.
- **Blocks:** text, walkthrough (slicing "add user accounts" into 5 reviewable steps), quiz.

### 6-3 · Reading the Diff: Review What Actually Changed ★ GOLD STANDARD — written by hand before fan-out
- **Objective:** Learner can read a diff (+/- lines), spot the change that doesn't belong, and run a 5-question review ritual on any AI change.
- **Cover:** Diff literacy (-, +, context lines, file headers); the ritual: (1) which files changed — expected? (2) what was *removed*? (3) does each change serve the ask? (4) anything touching data/security/money? (5) what would I test first?; scope-creep and silent-removal spotting drills; "explain every line of this diff" as a legitimate prompt.
- **Blocks:** text, code (annotated diff), spot-the-bug (a diff where an unrelated guard clause was silently deleted), quiz.
- **Mission:** next real AI change you make, run the 5-question ritual out loud before accepting; note what you caught.

### 6-4 · Interrogating the AI
- **Objective:** Learner has a bank of interrogation prompts and can use answers to find weak spots (knowing the AI may bluff).
- **Cover:** Make it explain: "walk me through this like I'm a smart non-programmer"; make it doubt: "what are the three weakest points of this code?"; make it enumerate: "what inputs would break this?"; make it simplify: "could this be half the length? what would we lose?"; make it localize: "which exact lines handle X?"; the bluff problem — explanations are also generated text; cross-check against the code (you can read now).
- **Blocks:** text, callout(tip — the prompt bank, copyable), walkthrough (an interrogation transcript where question #2 exposes a real flaw), quiz.

### 6-5 · Iterating Without Spiraling
- **Objective:** Learner can recognize a doom loop by round 3 and knows the exits: reset, re-scope, or re-specify.
- **Cover:** The doom loop anatomy (fix A breaks B, fix B breaks A, chat is 40 messages deep); why loops happen (context pollution — the AI is now pattern-matching on its own failed attempts); the 3-strikes rule; the clean-restart move (new chat, current code, fresh brief describing *desired end state*, not the saga); when to revert to last-known-good instead (git callback, fully taught in 8-1); asking for a diagnosis before another fix.
- **Blocks:** text, walkthrough (a doom-loop transcript, annotated with the moment it should have been reset), quiz.

### 6-6 · Debugging With AI
- **Objective:** Learner can write a proper bug report to an AI (symptom, expected, actual, error text, when it started) and verify a fix beyond "error gone."
- **Cover:** "It's broken, fix it" = worst prompt in the world; the bug-report template; paste errors verbatim (2-6 callback); reproduce first — a bug you can't trigger is a bug you can't verify fixed; make the AI explain the *cause* before accepting the *fix* (no cause = suspect a symptom-patch); verify: original case fixed AND neighbors still work.
- **Blocks:** text, compare (bad bug report vs great one, same bug), callout(tip — the template), quiz.
- **Mission:** next real bug, follow the full protocol end to end; keep score of what the template surfaced that you'd have omitted.

### 6-7 · Guardrails: Making the AI Prove Its Work
- **Objective:** Learner can demand verification artifacts — tests, runnable checks, self-review — instead of taking "done" on faith.
- **Cover:** Shift from trusting output to demanding evidence; "write a test that fails without your change and passes with it"; "run it and show me the output"; asking for a self-review ("review your own diff as a skeptical senior dev"); guardrails to *request* in projects (input validation, error messages that say something, types at boundary points); the meta-rule — the AI will happily do verification work, but only if you ask.
- **Blocks:** text, callout(tip — guardrail prompt bank), quiz.
- **Mission:** for your next feature, require a test or demonstrable check before you accept the change; record whether it caught anything.

---

## Module 7 — Quality and Safety (5 lessons)

Judgment: recognizing good, bad, and dangerous — without needing to write the fix yourself.

### 7-1 · A Field Guide to Bugs
- **Objective:** Learner can classify a bug (logic, state, async/timing, type/shape, integration, config/env) and use the class to aim the investigation.
- **Cover:** Six bug families with one vivid specimen each — logic (wrong condition), state (stale/out-of-sync UI), async (works on fast wifi, breaks on slow), type/shape (undefined is not a function — the data wasn't the shape the code assumed), integration (two halves disagree about the API), config/env (works on my machine); the diagnostic question each family answers to.
- **Blocks:** text, table (family → specimen → signature symptom → first question), quiz (symptom → family matching), spot-the-bug.

### 7-2 · Testing: Proof It Works
- **Objective:** Learner can read a simple test file, explain what's covered and what isn't, and ask the AI for the right tests.
- **Cover:** A test = code that calls your code and checks the answer (arrange/act/assert at reading level); reading `expect(x).toBe(y)`; the point isn't 100% coverage — it's locking down what must not break (money, auth, data); tests as tripwires for future AI changes (silent breakage from 5-3 gets caught); "what should we test?" is a great AI question — reviewing its list is your job.
- **Blocks:** text, walkthrough (a small function + its 3 tests, read fully), quiz.

### 7-3 · Security Basics for AI-Built Apps
- **Objective:** Learner can run a 6-point security pass on an AI-built feature and knows the non-negotiables.
- **Cover:** Threat model in one line (every input is a stranger, the frontend is enemy territory — 3-4 callback); the six: (1) secrets in .env, never in code/frontend; (2) never trust client input — validate server-side; (3) authn ≠ authz (logged in ≠ allowed); (4) injection idea (input treated as code — SQL/HTML) at recognition level; (5) don't roll your own auth — use the platform's; (6) HTTPS/don't log secrets hygiene. The security prompt: "review this feature as a hostile pentester; list attacks in order of likelihood."
- **Blocks:** text, spot-the-bug (API key in frontend code AND a route missing an ownership check — two-stage), quiz.
- **Mission:** run the 6-point pass + pentester prompt on one feature of your own app; triage what comes back with the AI.

### 7-4 · Performance: When to Care
- **Objective:** Learner can distinguish "actually slow for users" from theoretical slowness, and spot the three classic sins in AI code.
- **Cover:** Measure before optimizing (feel it, time it, then care); the three sins worth recognizing — N+1 (a query per item in a loop), fetching everything to use one field, doing heavy work on every keystroke/render; premature optimization as AI-flavored overengineering (5-3 callback); the performance prompt: "what's the slowest part of this code under real load, and does it matter at my scale?"
- **Blocks:** text, code (an N+1 loop, annotated), quiz.

### 7-5 · Code Smell: Recognizing Bad AI Output
- **Objective:** Learner can review a working feature and flag smells — because "it works" is the floor, not the bar.
- **Cover:** Smells a non-writer can spot: duplication (same 5 lines in 3 places), god files (one file doing everything), dead code (defined, never used — often AI leftovers), magic numbers, misleading names, commented-out corpses, 10 dependencies for 1 task; why smells matter to a vibe coder — smelly code makes *future AI changes* fail more; the cleanup ask: "simplify this without changing behavior, and list what you changed."
- **Blocks:** text, spot-the-bug variant (a smelly-but-working file; find 4 smells), quiz.
- **Mission:** run the smell checklist on one AI-built file of yours; commission the cleanup; review the cleanup diff with the 6-3 ritual.

---

## Module 8 — Shipping and Beyond (4 lessons)

The last mile: version control as a safety net, getting to production, staying informed once it's live.

### 8-1 · Git: The Save System
- **Objective:** Learner can explain commits/branches/remotes at reading level, read a git status/log, and use git as the undo button that makes AI experimentation safe.
- **Cover:** Commit = named snapshot; the golden workflow for AI coding — commit *before* letting the AI loose, commit after each working slice (6-2 callback), revert when the doom loop hits (6-5 callback); branch = parallel timeline (recognition level); push/pull and GitHub in two sentences; reading `git status` and a log; you don't need git mastery — you need snapshot discipline.
- **Blocks:** text, code (annotated git status + log output), walkthrough (the commit-experiment-revert cycle as a story), quiz.
- **Mission:** in your own project (AI can drive the commands): make a commit, let the AI make a change, view the diff, then revert it. Feel the safety.

### 8-2 · Environments and Deploys
- **Objective:** Learner can explain local vs production, what a deploy does, and why env vars differ per environment.
- **Cover:** localhost = your private copy; deploy = build + upload + serve (what Vercel/Netlify-class hosts automate); environment variables as per-environment settings (dev DB vs prod DB, test keys vs live keys — 4-4 callback); "works locally, breaks in prod" and its usual suspects (env vars, build step, paths); never experiment directly on prod.
- **Blocks:** text, table (local vs prod differences), quiz.

### 8-3 · Reading the Wild: Logs and Production Errors
- **Objective:** Learner can use logs/error reports to answer "what actually happened?" and hand the AI a production-grade bug report.
- **Cover:** print/console logging as breadcrumbs (asking the AI to add logging is a legit move); reading a log line (timestamp, level, message); error tracking exists (Sentry-class, one paragraph); the prod-bug protocol: symptom + log lines + recent deploys → then the 6-6 template; user reports are symptoms, logs are evidence.
- **Blocks:** text, code (annotated log excerpt with an error in it), quiz.

### 8-4 · Capstone: Drive a Real Feature End to End
- **Objective:** Integration exam-as-mission: learner ships one real feature using the full playbook, producing evidence at each step.
- **Cover:** The full arc as a checklist with rubric: write the brief (6-1) → slice it (6-2) → commit first (8-1) → build slice by slice, reading every diff (6-3) → interrogate anything unclear (6-4) → demand a verification artifact (6-7) → run the security pass (7-3) → smell check (7-5) → ship it (8-2) → write a one-paragraph "what I'd explain to a friend about how it works." Self-grading rubric included. This lesson is mostly a mission; keep prose short and ceremonial — this is graduation.
- **Blocks:** text (short), mission (the big one, with full checklist + rubric), quiz (a final 8-question integration quiz drawing on all modules).

---

## Glossary
`src/content/glossary.js` — ~90 terms, each: term, one-sentence plain-English definition, optional "see lesson" id. Every jargon term introduced anywhere in the curriculum must appear here. Written by a dedicated agent after all lessons exist.
