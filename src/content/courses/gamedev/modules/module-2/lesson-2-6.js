// Lesson 2-6 — Coroutines and Events: Code Across Time
// Module 2: How Unity Actually Runs Your Code
// Assumes 0-1..0-3, all of module 1 (types, methods, classes,
// collections/loops, properties/null/NRE, the reading ritual), and
// 2-1..2-5: GameObject/component (2-1), the MonoBehaviour lifecycle
// and Time.deltaTime (2-2), [SerializeField]/Inspector overrides
// (2-3), GetComponent/Find/references (2-4), Rigidbody/colliders/
// triggers and OnCollisionEnter/OnTriggerEnter (2-5). Does NOT
// assume NetworkVariable, RPCs, or anything from module 5 — this
// lesson's "publisher/subscriber" idea is the plain-C# ancestor
// that 5-3's OnValueChanged callback will later rhyme with, but
// that rhyme is not made explicit here (forward reference).
// Plants the subscribe-without-unsubscribe leak for 8-1's event-
// leak family, and previews nothing else from later modules.

export default {
  id: "2-6",
  title: "Coroutines and Events: Code Across Time",
  minutes: 24,
  objectives: [
    "Read an IEnumerator coroutine as code that pauses and resumes "
      + "instead of running start-to-finish in one shot",
    "Distinguish `yield return null` (wait one frame) from "
      + "`yield return new WaitForSeconds(n)` (wait n seconds)",
    "Explain why a coroutine is not a second thread, and what "
      + "that honestly means for when its code runs",
    "Read a C# event subscription (`+=` / `-=`) as a promise: "
      + "\"call me back when this happens\" — and spot one broken",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Every method you've read since module 1 runs the same way:",
        "start at the top, execute every line, hit the closing brace,",
        "done, in milliseconds. Then your AI hands you a script for",
        "Foxfire Valley's night wave, and one method signature looks",
        "wrong: `IEnumerator CountToNightfall()`. No `void`, no `int`.",
        "The body has a `while` loop printing \"Night in 3\", \"Night in",
        "2\", \"Night in 1\" — three full seconds apart. A method that",
        "takes three seconds should freeze your whole game. It doesn't.",
        "",
        "This lesson is about the piece of C# that makes that possible",
        "— code that pauses itself, on purpose, and lets the rest of",
        "the game keep breathing while it waits.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A method that can put itself on hold",
        "",
        "A **coroutine** is a method that can pause partway through and",
        "pick up later, right where it left off. Think of it as a",
        "recipe card with a sticky note halfway down: *\"put the bread",
        "in the oven, then come back to this exact spot in 40 minutes.\"*",
        "You don't stand at the oven doing nothing for 40 minutes — you",
        "fold laundry, answer the door — and when the timer's up, you",
        "walk back and resume from the sticky note, not from step one.",
        "",
        "A coroutine's pause point is the keyword `yield`. Every time a",
        "coroutine hits a `yield return` line, it hands control back to",
        "Unity and says \"wake me up later — here's when.\" Unity keeps",
        "running everything else — every other script's `Update`, every",
        "frame render — and checks back only when the wake-up condition",
        "is met.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Coroutine",
      body: [
        "A **coroutine** is a method, written with `IEnumerator` as",
        "its return type, that can suspend its own execution at a",
        "`yield return` line and resume later without blocking",
        "anything else in the game. You start one with",
        "`StartCoroutine(MethodName())` instead of calling it directly.",
        "It's still just C# code running on your one game thread — it",
        "takes turns, it doesn't run alongside everything else at the",
        "same instant. More on exactly what that means below.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The two wake-up calls you'll see constantly",
        "",
        "Almost every coroutine you'll read uses one of two `yield`",
        "lines, and reading them correctly is the whole skill:",
        "",
        "- **`yield return null`** — wake me up next frame, roughly",
        "1/60th of a second later at 60 frames per second.",
        "- **`yield return new WaitForSeconds(2f)`** — wake me up in 2",
        "real seconds, however many frames that takes. This is the one",
        "in countdowns, cooldowns, and delays.",
        "",
        "Notice the difference in units. `yield return null` counts",
        "*frames* — tie it to a variable frame rate and it drifts.",
        "`WaitForSeconds` counts *time*, the same way `Time.deltaTime`",
        "did in lesson 2-2 — it doesn't care how fast the machine runs.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's the night-wave countdown your AI actually wrote for",
        "`WaveSpawner`, in full. `Start()` fires once — you know that",
        "rhythm from 2-2 — and it hands the real waiting job off to a",
        "coroutine. Watch where the pauses live and what resumes after",
        "each one.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "WaveSpawner counting down to nightfall",
      intro: [
        "Read this top to bottom once for shape, then follow the",
        "steps — they trace what actually happens, in order, across",
        "real seconds of gameplay.",
      ].join("\n"),
      code: [
        "using System.Collections;",
        "using UnityEngine;",
        "",
        "public class WaveSpawner : MonoBehaviour",
        "{",
        "    public int secondsUntilNight = 3;",
        "",
        "    void Start()",
        "    {",
        "        Debug.Log(\"Dusk falls. Counting down.\");",
        "        StartCoroutine(CountToNightfall());",
        "    }",
        "",
        "    IEnumerator CountToNightfall()",
        "    {",
        "        int secondsLeft = secondsUntilNight;",
        "",
        "        while (secondsLeft > 0)",
        "        {",
        "            Debug.Log(\"Night in \" + secondsLeft);",
        "            yield return new WaitForSeconds(1f);",
        "            secondsLeft--;",
        "        }",
        "",
        "        Debug.Log(\"Night has fallen. Spawning wave.\");",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [1, 2],
          title: "A new toolbox, borrowed for one reason",
          text: [
            "`System.Collections` is the toolbox `IEnumerator` lives",
            "in — that's the only reason this `using` line exists. Seeing",
            "it at the top of a file is a strong hint a coroutine is",
            "coming before you've read a single method.",
          ].join("\n"),
        },
        {
          lines: [8, 12],
          title: "Start fires once, then delegates the waiting",
          text: [
            "`Start()` runs exactly once, like you'd expect from 2-2.",
            "It logs immediately, then calls",
            "`StartCoroutine(CountToNightfall())`. That call does NOT",
            "wait three seconds before `Start()` moves on — it hands the",
            "counting job to Unity and `Start()` finishes right away.",
          ].join("\n"),
        },
        {
          lines: [14, 14],
          title: "The signature that marks this as a coroutine",
          text: [
            "`IEnumerator` as a return type is the tell. This method",
            "can never be called normally like `CountToNightfall();` —",
            "it only makes sense handed to `StartCoroutine(...)`, which",
            "is exactly how line 11 used it.",
          ].join("\n"),
        },
        {
          lines: [16, 16],
          title: "A local copy, so the field stays untouched",
          text: [
            "`secondsLeft` copies the starting value out of the",
            "`secondsUntilNight` field into its own local variable. The",
            "loop below counts this copy down to zero — the field",
            "itself never changes, so the next night could reuse it.",
          ].join("\n"),
        },
        {
          lines: [18, 23],
          title: "The pause point, run three times",
          text: [
            "This is the heart of the lesson. Each pass through the",
            "loop logs the count, then hits",
            "`yield return new WaitForSeconds(1f)` and pauses — handing",
            "control back to Unity for a full second — before",
            "`secondsLeft--` even runs. The loop condition is only",
            "rechecked after that second has actually passed.",
          ].join("\n"),
        },
        {
          lines: [25, 25],
          title: "What only runs once the loop lets go",
          text: [
            "Once `secondsLeft` hits `0`, the `while` condition is",
            "false and the loop exits for good. This line runs exactly",
            "once, after three real seconds have ticked by one `yield`",
            "at a time — never before.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "Trace the timeline in real seconds: at 0, `Start()` logs and",
        "kicks off the coroutine, which immediately logs \"Night in 3\"",
        "before pausing. One second later it wakes and logs \"Night in",
        "2\", pauses again. Another second, \"Night in 1\". A third",
        "second later, the loop ends and \"Night has fallen\" prints.",
        "Five log lines, three real seconds apart — and through all",
        "three seconds, the rest of your game (movement, physics, every",
        "other script's `Update`) kept running normally.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Honesty check: a coroutine is not a thread",
      body: [
        "This is the one idea in this lesson worth getting exactly",
        "right, because AI explanations blur it constantly. A",
        "**thread** is a genuinely separate stream of execution — two",
        "threads can run two lines of code at the same literal instant,",
        "on different CPU cores. A coroutine is nothing like that. It's",
        "ordinary code on Unity's one main thread, same as every",
        "`Update()` you've read. `yield return` launches nothing in",
        "parallel — it just tells Unity \"pause me here, check back",
        "later.\" Between pauses, a coroutine runs to completion like",
        "any method; it never overlaps your other code at the same",
        "instant. That's *why* it's safe: no two coroutines, and no",
        "coroutine and `Update`, are ever mid-line at once fighting over",
        "the same variable. You get the *feel* of things happening over",
        "time without the real hazards of true parallelism.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## StartCoroutine doesn't wait — but it isn't lazy either",
        "",
        "One more wrinkle, and it's the one that trips people up on a",
        "first prediction. When `Start()` calls",
        "`StartCoroutine(CountToNightfall())`, Unity doesn't wait for",
        "the whole coroutine to finish before letting `Start()`",
        "continue — that's the \"doesn't block\" part you already believe.",
        "But it also doesn't defer the coroutine to some later frame: it",
        "runs the coroutine's body **immediately, synchronously** — up",
        "through the *first* `yield return` it hits — before control",
        "ever returns to the line after `StartCoroutine(...)`.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "IEnumerator FlashMessage()",
        "{",
        "    Debug.Log(\"A\");",
        "    yield return null;",
        "    Debug.Log(\"B\");",
        "    yield return new WaitForSeconds(1f);",
        "    Debug.Log(\"C\");",
        "}",
        "",
        "void Start()",
        "{",
        "    Debug.Log(\"Start\");",
        "    StartCoroutine(FlashMessage());",
        "    Debug.Log(\"After StartCoroutine\");",
        "}",
      ].join("\n"),
      prompt: [
        "In what order do these `Debug.Log` lines actually print,",
        "reading the timing honestly (some print immediately, some",
        "print later)?",
      ].join("\n"),
      choices: [
        {
          text: "`Start`, `A`, `After StartCoroutine`, `B` (next "
            + "frame), `C` (~1s later)",
          correct: true,
          feedback: [
            "Right. `Start()` logs `Start`, then calls",
            "`StartCoroutine(FlashMessage())`. That call runs",
            "`FlashMessage` immediately and synchronously up to its",
            "first pause: `A` prints, then `yield return null` pauses",
            "it. Control returns to `Start()`, which logs",
            "`After StartCoroutine`. Only on the next frame does the",
            "coroutine resume and print `B`, then pause again for a",
            "full second before printing `C`.",
          ].join("\n"),
        },
        {
          text: "`Start`, `After StartCoroutine`, `A`, `B`, `C` — the "
            + "coroutine runs on its own thread",
          correct: false,
          feedback: [
            "This treats `StartCoroutine` like spinning up a thread",
            "that runs off on its own while `Start()` immediately moves",
            "past it. Coroutines aren't threads. `StartCoroutine` runs",
            "the coroutine's code synchronously, right there, until it",
            "hits its first `yield` — which means `A` prints *before*",
            "`After StartCoroutine`, not after.",
          ].join("\n"),
        },
        {
          text: "`Start`, `A`, `B`, `After StartCoroutine`, `C` — "
            + "`yield return null` doesn't actually pause anything",
          correct: false,
          feedback: [
            "This assumes `yield return null` is a no-op that lets",
            "the coroutine barrel straight through to the next line in",
            "the same synchronous burst. It doesn't — it's a real pause",
            "until next frame. `Start()`'s own remaining line",
            "(`After StartCoroutine`) runs before that next frame ever",
            "arrives, so it prints before `B`, not after.",
          ].join("\n"),
        },
        {
          text: "`Start`, `A`, `B`, `C`, `After StartCoroutine` — "
            + "StartCoroutine waits for the whole coroutine to finish",
          correct: false,
          feedback: [
            "This is the opposite error: treating `StartCoroutine` as",
            "fully blocking, as if it behaves like an ordinary method",
            "call that only returns once `FlashMessage` is completely",
            "done. It only runs synchronously up to the *first* `yield`",
            "— after that, control returns to `Start()` right away,",
            "well before `B` or `C` ever print.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The rule worth memorizing: `StartCoroutine(...)` runs the",
        "coroutine synchronously through its first `yield`, then hands",
        "control back immediately — it neither defers everything (a",
        "thread's behavior) nor blocks until the end (an ordinary",
        "method's behavior). It's a third thing, and reading it",
        "correctly means tracing yields one at a time rather than",
        "assuming either extreme.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The other kind of \"later\": when X happens, not when time "
          + "passes",
        "",
        "Coroutines handle *time* — wait a frame, wait a few seconds.",
        "But plenty of Foxfire code needs to react to *something",
        "happening*, whenever that turns out to be: the camp reaching",
        "zero health, a resource node getting emptied. That's a",
        "different shape of \"later,\" and C# has a dedicated tool for",
        "it: the **event**.",
        "",
        "Think of an event like a building's fire alarm. The landlord",
        "(the **publisher**) doesn't know or care which tenants are",
        "home — they install one alarm and one rule: *when smoke is",
        "detected, every registered box goes off.* Tenants",
        "(**subscribers**) sign up by registering their unit. When smoke",
        "triggers the alarm, every registered box rings automatically —",
        "no landlord in the hallway personally knocking on doors.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Publisher and subscriber",
      body: [
        "A **publisher** declares an event and fires it when something",
        "happens, without knowing or caring who's listening. A",
        "**subscriber** registers a method to be called automatically",
        "whenever that event fires. In C#, a script subscribes with",
        "`+=` (\"call this method too, when it fires\") and unsubscribes",
        "with `-=` (\"stop calling it\"). The publisher never lists",
        "subscribers by name in its own code — it just shouts, and",
        "whoever's still registered hears it.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's `CampHealth` as the publisher. It declares an event —",
        "read `event Action OnCampDestroyed` as \"a slot for zero or more",
        "methods to plug into, called `OnCampDestroyed`, that take no",
        "arguments and return nothing.\" `CampHealth` fires it once",
        "health hits zero, using `?.Invoke()` — the `?.` guards against",
        "firing an event nobody subscribed to yet (the same null-safety",
        "shorthand from lesson 1-6, doing the same job here).",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "CampHealth.cs — the publisher",
      code: [
        "using System;",
        "using UnityEngine;",
        "",
        "public class CampHealth : MonoBehaviour",
        "{",
        "    public event Action OnCampDestroyed;",
        "",
        "    public int currentHealth = 100;",
        "",
        "    public void TakeDamage(int amount)",
        "    {",
        "        currentHealth -= amount;",
        "        if (currentHealth <= 0)",
        "        {",
        "            OnCampDestroyed?.Invoke();",
        "        }",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 6,
          text: "The event declaration — an empty slot, subscribers "
            + "fill it in from outside this file.",
        },
        {
          line: 15,
          text: "Firing the event: every subscribed method runs, in "
            + "the order it subscribed. CampHealth never names them.",
        },
      ],
    },
    {
      type: "text",
      body: [
        "Now the subscriber side — a UI script that shows a game-over",
        "banner. It doesn't poll `CampHealth.currentHealth` every frame",
        "asking \"are we dead yet?\" (that's the AI performance sin",
        "lesson 8-2 names). It just registers once and waits to be told.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "NightBanner.cs — the subscriber",
      code: [
        "public class NightBanner : MonoBehaviour",
        "{",
        "    public CampHealth campHealth;",
        "",
        "    void OnEnable()",
        "    {",
        "        campHealth.OnCampDestroyed += ShowGameOver;",
        "    }",
        "",
        "    void ShowGameOver()",
        "    {",
        "        Debug.Log(\"The camp has fallen.\");",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 7,
          text: "Subscribing with += in OnEnable — \"call ShowGameOver "
            + "when CampHealth fires OnCampDestroyed.\"",
        },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "The subscribe with no matching unsubscribe",
      body: [
        "Look again at `NightBanner`. It subscribes in `OnEnable` with",
        "`+=` — but there's no `OnDisable` unsubscribing with `-=`.",
        "That's not a style nitpick. A subscription keeps the",
        "subscriber alive in the publisher's memory, on purpose —",
        "that's the whole mechanism. If this GameObject gets destroyed",
        "or disabled without ever running",
        "`campHealth.OnCampDestroyed -= ShowGameOver;`, the event still",
        "holds a reference to it, and `?.Invoke()` later can try to run",
        "a method on an object that's already gone. AI tools write the",
        "`+=` half constantly and forget the `-=` half almost as often —",
        "file this pattern away, because lesson 8-1 comes back to",
        "exactly this failure by name: the **event leak**.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The Inspector has its own version of this idea",
        "",
        "One more shape of the same pattern, and it lives entirely in",
        "the editor half. A **UnityEvent** is a publisher/subscriber",
        "pair you wire up by dragging in the Inspector instead of",
        "writing `+=` in code — a button's `OnClick()` list is the one",
        "you've likely already seen. A designer can hook up \"when this",
        "fires, call that method on that GameObject\" with zero C#.",
        "Reading a script with a `UnityEvent` field, remember it's",
        "still a publisher — you just won't find its subscribers by",
        "searching the code. They're wired in the scene, and only the",
        "Inspector shows the list (0-2's two-halves split, once more).",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What does `yield return new WaitForSeconds(2f);` actually",
            "do inside a coroutine?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Pauses this coroutine and resumes it about 2 real "
                + "seconds later, without blocking the rest of the game",
              correct: true,
              feedback: [
                "Right. It's a real-time pause scoped to this one",
                "coroutine. Every other script keeps running normally —",
                "`Update` methods, physics, rendering — while this one",
                "method waits for its clock to run out.",
              ].join("\n"),
            },
            {
              text: "Freezes the whole game for 2 seconds",
              correct: false,
              feedback: [
                "That's what a genuinely blocking wait would do — and",
                "it's precisely what coroutines avoid. Only the coroutine",
                "itself pauses; every other script's `Update` and every",
                "frame render continue on schedule.",
              ].join("\n"),
            },
            {
              text: "Skips ahead 2 seconds of game logic instantly",
              correct: false,
              feedback: [
                "It waits through real time rather than skipping over",
                "it — the 2 seconds actually pass, frame by frame, with",
                "everything else in the game running normally, before",
                "this coroutine's next line executes.",
              ].join("\n"),
            },
            {
              text: "Runs the rest of the coroutine on a background "
                + "thread for 2 seconds",
              correct: false,
              feedback: [
                "No thread gets created. This line is still ordinary",
                "code on Unity's one main thread — it just tells Unity",
                "\"don't resume this particular method until 2 seconds",
                "have passed.\"",
              ].join("\n"),
            },
          ],
          explanation: [
            "`WaitForSeconds` is a real-time pause for one coroutine,",
            "not a freeze and not a thread. The game keeps running in",
            "full around it; only this one method's next line waits.",
          ].join("\n"),
        },
        {
          prompt: [
            "A coroutine and a GameObject's `Update()` method both try",
            "to change the same field in the same script. Based on this",
            "lesson, why is that safer than it would be with two real",
            "threads doing the same thing?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Because a coroutine never runs at the exact same "
                + "instant as any other code — they take turns on one "
                + "thread",
              correct: true,
              feedback: [
                "Exactly the honesty callout. Coroutines and `Update`",
                "all run on Unity's single main thread, one line at a",
                "time, never overlapping mid-line. Two real threads could",
                "genuinely collide changing the same value at once; a",
                "coroutine and `Update` structurally can't.",
              ].join("\n"),
            },
            {
              text: "Because Unity automatically locks fields that "
                + "coroutines touch",
              correct: false,
              feedback: [
                "Unity does nothing like that, and nothing like it is",
                "needed — there's no invented locking mechanism here. The",
                "safety comes from coroutines never truly running at the",
                "same instant as anything else, not from a lock.",
              ].join("\n"),
            },
            {
              text: "Because coroutines can only read fields, never "
                + "write them",
              correct: false,
              feedback: [
                "Coroutines write fields constantly — the walkthrough's",
                "`secondsLeft--` is exactly that. The safety isn't about",
                "read-only access; it's that no two pieces of code, "
                + "coroutine or otherwise, ever execute at the same "
                + "instant.",
              ].join("\n"),
            },
            {
              text: "It isn't actually safer — coroutines have the same "
                + "risks as threads",
              correct: false,
              feedback: [
                "This is the misconception the honesty callout exists",
                "to correct. Coroutines run on one thread and never",
                "overlap with other code at the same instant, which rules",
                "out the classic threading hazard entirely.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the payoff of \"not a thread.\" Because a coroutine",
            "only ever runs between its own yields, and never at the",
            "same literal instant as `Update` or any other method, the",
            "classic multi-threading hazards (two things editing the",
            "same value simultaneously) simply don't apply here.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading `CampHealth`, what does `OnCampDestroyed?.Invoke()`",
            "actually do?",
          ].join("\n"),
          code: [
            "public event Action OnCampDestroyed;",
            "// ...",
            "OnCampDestroyed?.Invoke();",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Calls every method currently subscribed to "
                + "OnCampDestroyed, in one line, only if someone "
                + "subscribed",
              correct: true,
              feedback: [
                "Right. `Invoke()` fires the event, running every",
                "subscribed method. The `?.` (from 1-6) guards the call",
                "so nothing breaks if zero scripts have subscribed —",
                "`OnCampDestroyed` would be `null` in that case, and `?.`",
                "skips the call cleanly instead of crashing.",
              ].join("\n"),
            },
            {
              text: "Destroys the CampHealth GameObject",
              correct: false,
              feedback: [
                "The name is describing what happened in the game (the",
                "camp was destroyed), not an instruction to destroy",
                "anything. This line only notifies subscribers — it never",
                "calls `Destroy(...)` on any GameObject.",
              ].join("\n"),
            },
            {
              text: "Subscribes CampHealth to its own event",
              correct: false,
              feedback: [
                "Subscribing uses `+=`, not `Invoke()`. This line does",
                "the opposite job: it fires the event that other scripts",
                "already subscribed to, using `+=`, somewhere else.",
              ].join("\n"),
            },
            {
              text: "Throws an error if nobody has subscribed yet",
              correct: false,
              feedback: [
                "That's exactly what `?.` prevents. Without it, calling",
                "`.Invoke()` on a `null` event (nobody subscribed) would",
                "throw a `NullReferenceException`. With `?.`, an",
                "unsubscribed event is silently, safely skipped.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`Invoke()` runs every subscribed method; `?.` makes that",
            "safe when there are zero subscribers. It's the publisher",
            "half of the pattern: fire the event, let whoever's",
            "listening react, and don't crash if nobody's listening yet.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes a script that subscribes to an event in",
            "`OnEnable` with `+=` but never unsubscribes anywhere in the",
            "file. What should you suspect, based on this lesson?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A potential event leak — the subscription can "
                + "outlive the object and get called on something "
                + "that's gone",
              correct: true,
              feedback: [
                "Exactly the pattern this lesson planted. A missing",
                "`-=` (usually in `OnDisable`) means the publisher keeps",
                "a reference to this subscriber forever, even after the",
                "GameObject is destroyed or disabled — and firing the",
                "event later can try to call a method on something that",
                "no longer exists. Ask your AI to pair every `+=` with a",
                "matching `-=`.",
              ].join("\n"),
            },
            {
              text: "Nothing — subscriptions don't need to be cleaned "
                + "up if the game keeps running",
              correct: false,
              feedback: [
                "They do need cleanup. A subscription is a live",
                "reference held by the publisher; if the subscriber goes",
                "away without unsubscribing, that reference doesn't clean",
                "itself up, and the event can still try to call it later.",
              ].join("\n"),
            },
            {
              text: "A compile error, because every += needs a matching "
                + "-= in the same file",
              correct: false,
              feedback: [
                "The compiler enforces no such pairing — this code",
                "compiles and runs completely fine at first. The failure",
                "shows up later, at runtime, which is exactly what makes",
                "event leaks sneaky: nothing catches them early.",
              ].join("\n"),
            },
            {
              text: "The event will fire twice instead of once",
              correct: false,
              feedback: [
                "A missing unsubscribe doesn't duplicate calls by",
                "itself — subscribing twice would do that. The risk here",
                "is a subscription outliving the object that made it, not",
                "an extra call count.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Every `+=` is a promise to eventually `-=`. AI tools write",
            "the subscribe half far more reliably than the unsubscribe",
            "half — reviewing event code means checking both halves",
            "exist, every time.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When you read `IEnumerator` and `StartCoroutine`, trace",
        "the `yield return` lines one at a time instead of guessing —",
        "each one is a real pause with a specific wake-up condition",
        "(next frame, or n seconds).",
        "- If an AI's explanation of a coroutine uses the word",
        "\"thread,\" \"parallel,\" or \"simultaneously,\" push back. Ask:",
        "\"does this actually run on a separate thread, or does it just",
        "pause and resume on the main one?\" — the honest answer is",
        "always the second one.",
        "- Whenever you see a script subscribe to an event with `+=`,",
        "search the same file for the matching `-=`. If it's missing,",
        "ask your AI directly: \"where does this unsubscribe, and what",
        "happens if it never does?\"",
        "- When a UI element or manager seems to \"just know\" when",
        "something happened elsewhere, suspect an event subscription",
        "before assuming polling — then go find the publisher.",
      ].join("\n"),
    },
  ],
};
