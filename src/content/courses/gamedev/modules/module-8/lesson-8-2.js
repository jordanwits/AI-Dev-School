// Lesson 8-2 — Performance: Frames Are a Budget
// Module 8: Quality, Performance, Shipping
// Assumes 0-1..0-3, all of module 1, all of module 2 (MonoBehaviour
// lifecycle + Update every frame 2-2, GetComponent/FindFirstObjectByType/
// GameObject.Find ranked by smell 2-4, physics/coroutines/events),
// all of module 3, all of module 4 (4-2's six-mode failure catalog —
// this lesson deliberately reopens mode 4, "Update-loop abuse," and
// gives it the millisecond-cost lens 4-2 didn't have room for), all of
// module 5 (NetworkVariable 5-3), module 6 (6-2's three buckets —
// replicate/derive/local-only — and its explicit forward-promise:
// "you'll meet the frame budget properly in lesson 8-2 — the 16.6
// milliseconds you get per frame at 60fps," delivered here verbatim),
// module 7 (Steam achievements at recognition, 7-1/7-4), and 8-1
// immediately before this lesson (the six-family bug field guide,
// including "frame-dependence" — this lesson is a different angle:
// not "is the fox's speed wrong," but "is any given frame taking too
// long, and why").
//
// NOT yet taught and not assumed: builds (8-3), the capstone (8-4).
// Garbage collection, allocation-as-a-cost, the Profiler, and frame
// time in milliseconds are ALL new concepts introduced at first use
// in this lesson — 4-2's mode 4 only ever framed Update-loop abuse as
// "this runs 60x/sec for no reason," never in terms of GC or ms cost.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C# symbol
// used is real and already established — MonoBehaviour, Update,
// [SerializeField], FindFirstObjectByType<T>() (2-4's current
// spelling), GetComponent<T>(), Physics.OverlapSphere, List<T>,
// Debug.Log, NetworkVariable<T> (mentioned, not re-declared). The
// Unity Profiler window and its GC Alloc column are named at
// recognition level only, per the addendum's editor-menu convention —
// no click-path precision, no invented window/tab names beyond
// "the Profiler" and "the CPU/Memory modules," which are the window's
// actual top-level names. Debug.Log output in the predict-adjacent
// reasoning is exact only where it's the sample's own literal string;
// nothing about exact GC pause duration or exact profiler numbers is
// asserted, since those genuinely vary by machine and are flagged as
// such in prose.
//
// Canon check: NightCreature, CampHealth, WaveSpawner, CampInventory,
// ResourceNode, foxes all reused exactly as prior lessons named them.
// No new parallel systems invented. CampInventory.CountOf(string) is
// the exact method 1-7 defined; reused verbatim, not reinvented.

export default {
  id: "8-2",
  title: "Performance: Frames Are a Budget",
  minutes: 24,
  objectives: [
    "Explain the frame budget — 16.6 milliseconds per frame at "
      + "60fps — and why games fail by milliseconds, not seconds",
    "Recognize the three performance sins AI-written Unity code "
      + "commits most often: allocation in Update, a Find or "
      + "GetComponent call repeated every frame, and log floods "
      + "in a hot path",
    "Read the Unity Profiler at look-don't-touch level: know what "
      + "a CPU spike is telling you, without yet knowing how to fix it",
    "State the measure-then-care rule: don't spend time optimizing "
      + "a piece of code nothing has shown you is actually slow",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "A web app that's slow is annoying. A game that's slow is",
        "broken — the fox's walk turns into a slideshow, night",
        "creatures teleport instead of moving, and nobody in your co-op",
        "session can tell if that's a bug or just bad luck. The gap",
        "between \"fine\" and \"broken\" in a game isn't measured in",
        "seconds of load time. It's measured in **thousandths of a",
        "second**, over and over, sixty times every single second your",
        "game runs.",
        "",
        "That's the mental shift this lesson asks for. You've already",
        "met `Update` (lesson 2-2) and you've already seen an AI put a",
        "scene-wide search inside it for no reason (4-2's mode 4,",
        "Update-loop abuse) — and lesson 2-6 promised you'd meet this",
        "exact family of mistake by name eventually. This lesson gives",
        "it a number — three numbers, in fact — and puts a millisecond",
        "cost on each one.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "The frame budget: 16.6 milliseconds, no more",
      body: [
        "A game running at 60 frames per second has to finish",
        "**everything** for one frame — physics, your scripts,",
        "rendering, all of it — inside 1,000 milliseconds ÷ 60, which",
        "is **16.6 milliseconds**. Miss that window even once and the",
        "frame runs long: the screen holds the previous image a beat",
        "extra, which is what a player feels as a stutter or a hitch.",
        "Miss it constantly and the whole game visibly slows down.",
        "There's no partial credit — a frame that takes 17ms instead of",
        "16.6ms didn't fail a little, it just plain missed the train.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Every frame is a kitchen during the dinner rush",
        "",
        "Picture a restaurant kitchen with one hard rule: every ticket",
        "that comes in has to be plated and out the pass before the",
        "next ticket arrives, sixty times a minute, no exceptions. Most",
        "tickets are routine — the line cooks know the moves cold and",
        "clear the pass with time to spare. Then one ticket needs",
        "someone to run down to the walk-in for an ingredient that",
        "should've been pre-portioned at the station already. That one",
        "extra trip doesn't just slow down that dish — it makes the",
        "*entire kitchen* late for the next ticket, because the whole",
        "line waits on the slowest thing happening in it.",
        "",
        "`Update` is that ticket, arriving every 16.6 milliseconds",
        "whether your code is ready or not. Most of what you'd write in",
        "it — reading input, nudging a position — is a line cook's",
        "routine move. The three sins in this lesson are all,",
        "underneath, the same story: a trip to the walk-in that should",
        "never have been necessary, happening on every single ticket.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Frame budget",
      body: [
        "The **frame budget** is the total time available to finish",
        "one full frame — at 60fps, that's 16.6 milliseconds. Every",
        "script's `Update`, every physics step, and rendering itself",
        "all draw from the same shared budget. It doesn't reset if",
        "you're behind; it just keeps arriving every 16.6ms, and code",
        "that runs long doesn't get an extension — it makes the frame",
        "late.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The AI walk-in run, all three trips in one script",
        "",
        "Here's a `NightCreature` your AI wrote to chase nearby foxes",
        "and watch the camp's health. It compiles cleanly, it works in",
        "a quick playtest with one creature on screen, and it commits",
        "every single one of this lesson's three sins in nineteen lines.",
        "Read it once for the shape before the annotations name each",
        "trip to the walk-in.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "csharp",
      title: "NightCreature.cs — three sins in one Update",
      code: [
        "public class NightCreature : MonoBehaviour",
        "{",
        "    [SerializeField] private float chaseRange = 8f;",
        "",
        "    private void Update()",
        "    {",
        "        CampHealth camp =",
        "            FindFirstObjectByType<CampHealth>();",
        "",
        "        Collider[] hits = Physics.OverlapSphere(",
        "            transform.position, chaseRange);",
        "        List<Transform> nearbyFoxes =",
        "            new List<Transform>();",
        "        foreach (Collider hit in hits)",
        "        {",
        "            nearbyFoxes.Add(hit.transform);",
        "        }",
        "",
        "        Debug.Log(\"Scanned \" + nearbyFoxes.Count",
        "            + \" foxes near \" + gameObject.name);",
        "",
        "        if (camp.CurrentValue <= 0)",
        "        {",
        "            Debug.Log(\"No camp left to defend.\");",
        "        }",
        "    }",
        "}",
      ].join("\n"),
      annotations: [
        {
          line: 8,
          text: "**Sin 1: the same lookup, sixty times a second.** "
            + "`FindFirstObjectByType` (2-4) searches the whole loaded "
            + "scene — and this call happens on every single frame for "
            + "a `CampHealth` reference that never moves once the game "
            + "starts.",
        },
        {
          line: 13,
          text: "**Sin 2: a fresh allocation, every frame, forever.** "
            + "`new List<Transform>()` asks C# for a brand-new chunk "
            + "of memory this frame, only to throw it away next frame "
            + "and ask again. One allocation is nothing. Sixty a "
            + "second, for the life of every creature on screen, adds "
            + "up to real cleanup work later in this lesson.",
        },
        {
          line: 19,
          text: "**Sin 3: a log flood in a hot path.** `Debug.Log` "
            + "runs every frame this creature exists, whether or not "
            + "anything worth reporting happened. In a real playtest "
            + "with a dozen creatures, that's hundreds of lines a "
            + "second scrolling past — genuinely slower to write out "
            + "than the number itself is expensive to compute.",
        },
      ],
    },
    {
      type: "callout",
      variant: "term",
      title: "Garbage collection (GC)",
      body: [
        "C# manages memory for you: when your code creates something",
        "with `new`, C# hands it a chunk of memory, and later a",
        "background process called the **garbage collector** finds",
        "memory nothing's using anymore and reclaims it. That's a gift",
        "most of the time — you never manually free anything. The cost",
        "shows up when the collector has a lot of small, short-lived",
        "chunks to clean up all at once — say, a fresh `List` thrown",
        "away every frame by every creature in a night wave. The",
        "cleanup itself takes real time, on top of everything else",
        "competing for that frame's 16.6ms, and it's usually what a",
        "sudden stutter in an otherwise smooth game turns out to be.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "A GC spike is a hitch with a specific fingerprint",
      body: [
        "Players describe it as \"random\" stutter, but it isn't random",
        "at all — it's the garbage collector deciding, on its own",
        "schedule, that it's time to clean up the pile of throwaway",
        "allocations your `Update` methods have been quietly leaving",
        "behind. The fingerprint: frame time is smooth, smooth, smooth,",
        "then one frame spikes hard, then it's smooth again — not a",
        "steady slowdown, a sudden jolt. Repeated per-frame allocation",
        "(sin 2 above) is the single most common cause of that exact",
        "pattern in AI-written Unity code.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The Profiler tells you where — you still decide what to do",
        "",
        "You don't need to guess which script is over budget. Unity",
        "ships a window called the **Profiler** that graphs, frame by",
        "frame, exactly how many milliseconds your CPU work, your",
        "rendering, and — in its Memory module — your allocations are",
        "each costing. Press Play with the Profiler open and a spike in",
        "that graph points you straight at the frame that went over",
        "budget; a `GC Alloc` column next to a script's method tells you",
        "it's the one handing out fresh memory every frame.",
        "",
        "For this lesson, that's the whole skill: recognize the",
        "Profiler by name, know a spike means \"this frame missed 16.6ms",
        "and here's roughly why,\" and know the Memory module's GC Alloc",
        "numbers point at exactly the allocation sin above. Actually",
        "living in the Profiler day to day — reading its deeper views,",
        "comparing builds — is a real skill with more depth than one",
        "lesson can responsibly cover; this is look-don't-touch, not",
        "mastery.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Measure first, care second",
      body: [
        "Not every allocation or lookup is worth chasing — a script",
        "that runs once when a menu opens can allocate all it wants;",
        "nothing's timing it against a 16.6ms window. Optimizing code",
        "the Profiler hasn't flagged is its own smell: the",
        "overengineering instinct from lesson 3-3, wearing a",
        "performance costume. The discipline is measure-then-care: let",
        "a real spike in the Profiler tell you where to spend your",
        "attention, instead of guessing and \"fixing\" code that was",
        "never actually slow.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Multiplayer adds a second budget on top",
        "",
        "Lesson 6-2 promised you'd meet this properly here, so: every",
        "frame has the 16.6ms CPU budget above, and a multiplayer game",
        "*also* has a bandwidth budget — how many bytes you can send",
        "over the network per second before players see stutter and",
        "rubber-banding, regardless of how fast any single machine's CPU",
        "is. That's why 6-2 sorted state into replicate, derive, and",
        "local-only — a `NetworkVariable` that didn't need to exist is",
        "spending from a budget just as real as the one this lesson",
        "covers, just measured in bytes instead of milliseconds.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Claude Code with the Unity MCP can enter play mode and read",
        "the Editor console for you — which means it can literally",
        "watch sin 3 happen: a log flood shows up as the same message",
        "scrolling past hundreds of times a second, plain to see without",
        "you scrolling through it by hand. It can also read rendering",
        "and memory stats through the MCP. It can't yet read the",
        "Profiler's frame-by-frame timeline the way you would with your",
        "own eyes on the window — that visual read is still yours.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Now find them yourself",
        "",
        "Your AI wrote a `WaveSpawner` next, meant to check whether the",
        "camp is running low on wood and log a warning. It's a fresh",
        "script, but it's built from the exact same three trips to the",
        "walk-in you just read annotated. Nobody's pointing at the lines",
        "for you this time.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "public class WaveSpawner : MonoBehaviour",
        "{",
        "    [SerializeField] private int maxActive = 6;",
        "",
        "    private void Update()",
        "    {",
        "        CampInventory camp =",
        "            FindFirstObjectByType<CampInventory>();",
        "",
        "        List<string> lowResources =",
        "            new List<string>();",
        "        if (camp.CountOf(\"wood\") < 5)",
        "        {",
        "            lowResources.Add(\"wood\");",
        "        }",
        "",
        "        Debug.Log(\"Low on \" + lowResources.Count",
        "            + \" resources this frame\");",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "This compiles and the warning is technically correct every",
        "time it fires. But a teammate's frame rate tanks the moment a",
        "few `WaveSpawner`s exist in the scene. Click the three lines",
        "that are each, on their own, a performance sin from this",
        "lesson.",
      ].join("\n"),
      buggyLines: [8, 11, 17],
      hint: [
        "Walk the annotated `NightCreature` example one more time and",
        "match its three sins to this script, sin for sin: a lookup, an",
        "allocation, and a log call. All three live inside `Update` here",
        "too — just wearing `CampInventory`'s clothes instead of",
        "`CampHealth`'s.",
      ].join("\n"),
      explanation: [
        "All three sins, present and correct. Line 8:",
        "`FindFirstObjectByType<CampInventory>()` runs a whole-scene",
        "search every single frame for a reference that's the same",
        "camp every time — sin 1. Line 11: `new List<string>()` asks",
        "for fresh memory every frame just to hold at most one string,",
        "then throws it away next frame — sin 2, and exactly the",
        "pattern that produces a GC spike once enough `WaveSpawner`s are",
        "doing it at once. Line 17: `Debug.Log` fires every frame,",
        "wood-shortage or not, flooding the console the instant more",
        "than one of these exists in the scene — sin 3. None of these",
        "lines are wrong C# — `CountOf(string)` (1-7) is called",
        "correctly, the logic reads fine. The bug in every case is",
        "*placement*: work that only needed to happen once, or only when",
        "something actually changed, is instead paying its full cost",
        "every 16.6ms, for as long as the object exists.",
      ].join("\n"),
      fixedCode: [
        "public class WaveSpawner : MonoBehaviour",
        "{",
        "    [SerializeField] private int maxActive = 6;",
        "    [SerializeField] private CampInventory camp;",
        "    private bool loggedLowWood = false;",
        "",
        "    private void Update()",
        "    {",
        "        bool isLow = camp.CountOf(\"wood\") < 5;",
        "        if (isLow && !loggedLowWood)",
        "        {",
        "            Debug.Log(\"Low on wood.\");",
        "            loggedLowWood = true;",
        "        }",
        "        else if (!isLow)",
        "        {",
        "            loggedLowWood = false;",
        "        }",
        "    }",
        "}",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A game targets 60 frames per second. Roughly how much",
            "time does that give every frame to finish absolutely",
            "everything — physics, scripts, and rendering?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "About 16.6 milliseconds",
              correct: true,
              feedback: [
                "Right. 1,000 milliseconds in a second, divided by 60",
                "frames, is 16.6ms per frame. That's the whole budget —",
                "every script's Update, every physics step, and drawing",
                "the screen all have to fit inside that same window,",
                "every single frame.",
              ].join("\n"),
            },
            {
              text: "About 60 milliseconds",
              correct: false,
              feedback: [
                "This flips the math — 60 is the frame *count* per",
                "second, not the millisecond budget. Dividing 1,000",
                "milliseconds by 60 frames gives the actual per-frame",
                "budget: 16.6ms, a much tighter window.",
              ].join("\n"),
            },
            {
              text: "About 1 full second",
              correct: false,
              feedback: [
                "A full second holds 60 whole frames at this rate, not",
                "one. A single frame's slice of that second is 1,000ms",
                "÷ 60, which comes out to roughly 16.6ms — far smaller",
                "than a second.",
              ].join("\n"),
            },
            {
              text: "There's no fixed limit — frames just take as long "
                + "as they take",
              correct: false,
              feedback: [
                "There's a very real target: 16.6ms per frame at 60fps.",
                "Code can certainly run longer than that, but the result",
                "isn't a shrug — it's a late frame, which is exactly what",
                "a player feels as a stutter.",
              ].join("\n"),
            },
          ],
          explanation: [
            "1,000 milliseconds per second, divided by 60 frames per",
            "second, is 16.6 milliseconds per frame — the frame budget",
            "this whole lesson is built around. Every millisecond a",
            "script spends is a millisecond of that shared window gone.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which of these, sitting inside `Update`, is the",
            "allocation sin specifically — as opposed to the "
              + "lookup sin or the log-flood sin?",
          ].join("\n"),
          code: [
            "private void Update()",
            "{",
            "    List<Transform> nearby = new List<Transform>();",
            "    CampHealth camp = FindFirstObjectByType<CampHealth>();",
            "    Debug.Log(\"tick\");",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "`new List<Transform>()`",
              correct: true,
              feedback: [
                "Correct. `new List<Transform>()` asks C# for a fresh",
                "chunk of memory this frame, thrown away the next.",
                "Repeated every frame, that's the exact pattern the",
                "garbage collector eventually has to clean up all at",
                "once — a GC spike.",
              ].join("\n"),
            },
            {
              text: "`FindFirstObjectByType<CampHealth>()`",
              correct: false,
              feedback: [
                "That's the lookup sin — a whole-scene search repeated",
                "every frame for a reference that doesn't change (2-4's",
                "callback). It costs CPU time searching, but it isn't",
                "the line handing out fresh memory the way `new` does.",
              ].join("\n"),
            },
            {
              text: "`Debug.Log(\"tick\")`",
              correct: false,
              feedback: [
                "That's the log-flood sin — a message printed every",
                "single frame regardless of whether anything changed.",
                "It's real cost, just a different kind: writing text out",
                "constantly, not asking for memory.",
              ].join("\n"),
            },
            {
              text: "None of these lines cost anything measurable",
              correct: false,
              feedback: [
                "All three cost something, and that's exactly this",
                "lesson's point — each is one of the three named sins.",
                "The question is which ONE is specifically the",
                "allocation sin, and that's the `new List<Transform>()`",
                "line.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`new` is the tell for allocation, full stop — whenever you",
            "see it inside `Update`, ask whether that thing genuinely",
            "needs to be built fresh this frame, or whether it could be",
            "created once and reused. `FindFirstObjectByType` and",
            "`Debug.Log` are real costs too, but they're the other two",
            "sins, not this one.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate says their game runs buttery smooth almost all",
            "the time, but every few seconds there's a sudden, sharp",
            "stutter — not a steady slowdown, just an occasional jolt.",
            "Based on this lesson, what's the most likely cause?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A garbage collection spike, from something "
                + "allocating fresh memory every frame",
              correct: true,
              feedback: [
                "Exactly the fingerprint. Smooth, smooth, smooth, then a",
                "sharp jolt is what the garbage collector cleaning up a",
                "pile of throwaway allocations looks like from the",
                "player's side — not a steady cost, an occasional lump-",
                "sum one.",
              ].join("\n"),
            },
            {
              text: "The frame budget must be set too low for this "
                + "game",
              correct: false,
              feedback: [
                "16.6ms at 60fps isn't a setting you tune per-game — "
                + "it's fixed by the frame rate target. \"Smooth almost "
                + "all the time, then a sudden jolt\" points at an",
                "occasional expensive event, not a budget that's "
                + "wrong across the board.",
              ].join("\n"),
            },
            {
              text: "Every script in the project is too slow",
              correct: false,
              feedback: [
                "If everything were uniformly slow, the game would feel",
                "consistently sluggish, not smooth-with-occasional-",
                "jolts. That specific rhythm — fine, fine, fine, spike —",
                "is the signature of periodic garbage collection, not",
                "constant overhead everywhere.",
              ].join("\n"),
            },
            {
              text: "The Profiler window itself is slowing the game "
                + "down",
              correct: false,
              feedback: [
                "The Profiler does add a little overhead while it's",
                "open, but that would show up as a steady cost, not an",
                "occasional sharp jolt — and the teammate's description",
                "doesn't mention the Profiler being open at all. The",
                "jolt pattern matches GC, not measurement overhead.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Mostly smooth, then a sudden spike\" is the classic GC",
            "signature: allocations pile up quietly, cost nothing frame",
            "to frame, until the collector decides it's time to clean",
            "them all up at once. The fix is almost always the",
            "allocation sin — find what's calling `new` inside `Update`",
            "and stop it from doing that every frame.",
          ].join("\n"),
        },
        {
          prompt: [
            "You open the Profiler, hit Play, and see one script's",
            "`Update` consistently taking a small, steady amount of",
            "CPU time every frame — no spikes, nothing alarming, well",
            "under budget. What should you do?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Nothing — a steady, small, under-budget cost isn't "
                + "something to chase",
              correct: true,
              feedback: [
                "Right instinct. Measure-then-care: the Profiler is",
                "telling you this cost is real but small and steady, not",
                "a problem. Optimizing code the Profiler hasn't flagged",
                "as actually over budget is the overengineering smell",
                "(3-3) wearing a performance costume.",
              ].join("\n"),
            },
            {
              text: "Rewrite it to allocate nothing at all, just in "
                + "case",
              correct: false,
              feedback: [
                "\"Just in case\" is exactly the instinct this lesson",
                "warns against. If the Profiler already shows this cost",
                "is small and steady, spending time hardening it further",
                "is attention better spent on something an actual spike",
                "points at.",
              ].join("\n"),
            },
            {
              text: "Remove the script from Update entirely, since any "
                + "cost there is unacceptable",
              correct: false,
              feedback: [
                "Not every cost inside Update is unacceptable — some",
                "work genuinely needs to run every frame, like reading",
                "input. The frame budget is a real number to stay under,",
                "not a rule that Update must cost literally nothing.",
              ].join("\n"),
            },
            {
              text: "Assume the Profiler is wrong, since nothing feels "
                + "slow when you play",
              correct: false,
              feedback: [
                "The Profiler and \"it feels fine\" agreeing here is the",
                "expected, good outcome — no contradiction to explain",
                "away. A small steady cost under budget and a game that",
                "feels smooth are the same fact seen two ways.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The whole point of measuring first is knowing when to",
            "stop. A small, steady, under-budget cost is what correct,",
            "unremarkable code looks like in the Profiler — the signal",
            "to act on is a spike or a consistently-over-budget number,",
            "not the mere existence of any cost at all.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why does lesson 6-2 call multiplayer bandwidth \"a second",
            "budget on top\" of the frame budget this lesson covers,",
            "rather than the same budget?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "They're measured in different units and can be "
                + "spent independently — milliseconds of CPU time "
                + "versus bytes sent per second",
              correct: true,
              feedback: [
                "Exactly. A script could be perfectly cheap on CPU (well",
                "under 16.6ms) while still syncing far more state over",
                "the network than it needs to, costing bandwidth instead",
                "of frame time. They're related — both are \"budgets\" —",
                "but spending from one doesn't spend from the other.",
              ].join("\n"),
            },
            {
              text: "Bandwidth doesn't actually matter if the CPU cost "
                + "is low",
              correct: false,
              feedback: [
                "A cheap CPU cost says nothing about network cost — a",
                "NetworkVariable that's genuinely unnecessary (6-2's",
                "\"syncing per-frame cosmetics\" smell) can still cause",
                "stutter and rubber-banding over the network even while",
                "the local CPU work is trivial.",
              ].join("\n"),
            },
            {
              text: "They're the same budget, just described with "
                + "different words",
              correct: false,
              feedback: [
                "If they were the same budget, a script with zero CPU",
                "cost could never cause network-related stutter — but it",
                "can, if it's replicating state it didn't need to. Two",
                "separate resources, each with its own limit.",
              ].join("\n"),
            },
            {
              text: "Bandwidth only matters for the host, never for "
                + "clients",
              correct: false,
              feedback: [
                "Bandwidth cost is shared across the whole session —",
                "every connected machine is sending and receiving within",
                "its own limit. It's not a host-only concern; it's a",
                "second, separate resource every machine has to respect.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Frame time and bandwidth are both budgets in the same",
            "sense — a limited resource every frame draws from — but",
            "they're independent. Code can be cheap in one and",
            "expensive in the other, which is exactly why 6-2's",
            "replicate/derive/local-only sorting and this lesson's three",
            "sins are two different checklists, not one.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Ask about anything your AI puts inside `Update`: **does this",
        "allocate, does this search the scene or grab a component, and",
        "does this log — every single frame?** Those three questions",
        "catch the three sins before they ever reach the Profiler.",
        "- When something feels randomly stuttery, describe the exact",
        "rhythm to your AI: steady, then a sharp jolt, repeating. That",
        "specific pattern is worth naming out loud — it's the GC-spike",
        "fingerprint, and naming it points the investigation straight",
        "at per-frame allocation.",
        "- Open the Profiler before you ask your AI to \"optimize\"",
        "anything. Measure-then-care means you point your AI at the",
        "actual spike the Profiler shows you, instead of asking it to",
        "guess which code might be slow.",
        "- If an AI suggests a performance fix for code nothing has",
        "flagged as slow, ask it directly: \"has this actually been",
        "shown to be a cost, or are we optimizing on a hunch?\" That",
        "question keeps premature optimization from sneaking in",
        "wearing performance's good name.",
      ].join("\n"),
    },
  ],
};
