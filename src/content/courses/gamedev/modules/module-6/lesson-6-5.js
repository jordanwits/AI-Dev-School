// Lesson 6-5 — Testing Multiplayer Without Going Mad
// Module 6: Multiplayer Patterns for a Co-op Game
// Assumes modules 0-4 plus all of module 5 and 6-1..6-4: the
// two gates from 4-3 (compiles, plays), NetworkVariable /
// OnValueChanged / server-write default (5-3), RPCs and the
// client-asks-server pattern (5-4), IsServer/IsOwner guards
// (5-2), the connection flow (6-1), replicate/derive/local-only
// (6-2), server-authoritative damage via RPC (6-3), and the
// state-vs-moments split for late joiners (6-4). Does NOT teach
// new netcode mechanisms — this lesson is entirely about how you
// PROVE any of the above actually works.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): Unity 6
// Multiplayer Play Mode is described at capability/recognition
// level only ("a window that runs virtual player instances
// inside your Editor") with no click-path menu names, since
// those rot across versions. The RPC attribute shown uses NGO
// 2.x's unified spelling, [Rpc(SendTo.Server)], consistent with
// 5-4. No new API names are invented anywhere in this lesson.

export default {
  id: "6-5",
  title: "Testing Multiplayer Without Going Mad",
  minutes: 24,
  objectives: [
    "State the three-gate verification bar: compiles, plays, "
      + "plays as a CLIENT",
    "Match a testing option (two Editor instances, Multiplayer "
      + "Play Mode, a build, simulated latency) to what it can "
      + "and can't catch",
    "Recognize a netcode bug that only shows up on a real client, "
      + "never on the host",
    "Refuse to accept an AI's netcode change on host-only evidence",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI wired up the fox's attack: press the button, the",
        "night creature's health bar drops, it dies on schedule. You",
        "hit Play, swing at a creature, watch the bar empty, and it",
        "works. You tell your AI to move on to the next feature.",
        "",
        "Then your friend joins as a client to actually playtest, swings",
        "at a creature, and nothing happens. The bar doesn't move. The",
        "creature just stands there getting punched forever.",
        "",
        "Nothing changed between those two moments except *who* was",
        "testing. That gap is what this lesson closes. You already have",
        "two gates from lesson 4-3: does it compile, does it play. For",
        "netcode, there's a third gate hiding behind the first two, and",
        "skipping it is the single most expensive habit you can carry",
        "out of this course.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why \"it worked when I tried it\" isn't evidence here",
      body: [
        "Lesson 5-1 opened with the hard truth: multiplayer means",
        "several machines, each running its own copy, all needing to",
        "agree. When you test alone, there's only one machine — and if",
        "you're hosting, that one machine is secretly *both* the server",
        "and a client at once. Every server-only guard, every write-",
        "permission check, every RPC round trip passes without even",
        "being exercised, because the host never has to ask anyone else",
        "for anything. A real client does. That's the entire gap.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Testing alone is reading only your own copy of a group text",
        "",
        "Picture a group text with four friends. You send \"see you at",
        "7,\" and your own phone shows the message sitting right there",
        "in the thread. Does that prove everyone got it? Not even",
        "close — your phone shows your own outgoing message the instant",
        "you hit send, whether or not it actually reached anyone else's",
        "screen. The only way to know the message *arrived* is to check",
        "a phone that isn't yours.",
        "",
        "Testing as host-only is checking your own phone. The host's",
        "screen updates whether or not the network layer actually did",
        "its job, because the host is standing right next to the",
        "source of truth. A second, independent machine — a real",
        "client — is the only honest check for whether something",
        "*arrived*. The seam in the analogy: a phone either delivers a",
        "text or it doesn't, no in-between. Netcode has partial",
        "failures a text message can't — a value that replicates but",
        "an event that never fires, or a write that's silently",
        "rejected. So \"check someone else's screen\" is necessary but,",
        "as you'll see in a minute, not automatically sufficient either.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "The recurring question this whole lesson turns on",
      body: [
        "Every netcode verification, no matter the tool, comes down to",
        "one question: **does the CLIENT see it?** Not \"did it run\" —",
        "the host can make almost anything *run*. Whether an",
        "independent client's screen shows the right result is the",
        "only thing that tells you the network actually did its job.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The tools for asking that question",
        "",
        "You need at least two separate game instances talking to each",
        "other to ever answer \"does the client see it?\" Unity gives you",
        "a few ways to get two instances running, and they trade setup",
        "effort against how real the test is. None of them replaces",
        "the others completely — you'll reach for different ones at",
        "different points in a session.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Option", "Setup", "What it actually catches"],
      rows: [
        [
          "Two Editor windows (one project, "
            + "opened twice)",
          "Open the project in a second Editor "
            + "instance, start a host in one and a "
            + "client in the other",
          "Server-write violations, missing "
            + "RPC round trips, anything where "
            + "host and client should disagree "
            + "and don't",
        ],
        [
          "Unity 6 Multiplayer Play Mode",
          "An Editor window that runs "
            + "extra virtual player instances "
            + "alongside your main one, without "
            + "opening a second full Editor",
          "The same host-vs-client gaps, "
            + "faster to start and stop — good "
            + "for quick iteration during a "
            + "session",
        ],
        [
          "A real build plus the Editor",
          "Export a standalone build — a "
            + "compiled, run-outside-the-Editor "
            + "copy of your game — and run it as "
            + "a client while the Editor hosts",
          "Build-only differences on top of "
            + "netcode ones — the closest you "
            + "get to \"a friend's machine\" "
            + "before actually shipping",
        ],
        [
          "Simulated latency and packet "
            + "loss",
          "A network-condition setting your "
            + "AI can help you enable — exact "
            + "name and location vary by NGO "
            + "and transport version",
          "Bugs that only appear with real "
            + "delay: a UI that assumed instant "
            + "replication, a stale value read "
            + "before it updates",
        ],
      ],
      caption: [
        "Recognition level is enough for all four — you don't need to",
        "memorize menu paths, just know which tool answers which",
        "question and ask your AI to help you reach for it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "Claude Code with the Unity MCP can enter play mode for you and",
        "read the Editor console back — and it can do that for a second",
        "instance too, so you're not manually alt-tabbing between a",
        "host window and a client window to compare what each one",
        "logged. Asking it \"start both, then tell me what the client's",
        "console shows after I attack\" turns the two-instance check",
        "from a chore into one prompt.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The third gate",
        "",
        "Lesson 4-3 gave you two gates for any AI-written script: does",
        "it compile (no red in the console), does it behave in play",
        "mode. For netcode, add a third, and don't let it slide to the",
        "bottom of the list: **does it behave when a separate, real",
        "client runs it — not the host.**",
        "",
        "That third gate is stricter than it sounds, because a single",
        "host-only Play session can *look* like it passed gate two while",
        "silently skipping gate three. Nothing warns you. The console",
        "stays clean. The feature visibly works. The only way to catch",
        "the gap is to deliberately go check a second machine — which",
        "is exactly the discipline this lesson is asking you to adopt:",
        "**never accept an AI's netcode change on evidence gathered",
        "only as host.** If you haven't watched a second instance react,",
        "you haven't tested the network part at all — you've tested a",
        "single-player game that happens to import Netcode.",
      ].join("\n"),
    },
    {
      type: "spot-the-bug",
      lang: "csharp",
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "using UnityEngine.UI;",
        "",
        "public class NightCreatureHealth : NetworkBehaviour",
        "{",
        "    public NetworkVariable<int> Health =",
        "        new NetworkVariable<int>(30);",
        "",
        "    [SerializeField] private Image healthBar;",
        "    private int lastAppliedDamage;",
        "",
        "    [Rpc(SendTo.Server)]",
        "    public void RequestAttackRpc(int damage)",
        "    {",
        "        lastAppliedDamage = damage;",
        "        Health.Value = Health.Value - damage;",
        "        RefreshBar();",
        "    }",
        "",
        "    private void RefreshBar()",
        "    {",
        "        int shown = Health.Value - lastAppliedDamage",
        "            + lastAppliedDamage;",
        "        healthBar.fillAmount = shown / 30f;",
        "    }",
        "}",
      ].join("\n"),
      prompt: [
        "A player's attack drops the creature's health bar to the",
        "right amount every time — when the tester is hosting. A",
        "friend joins as a client, attacks the same creature, and the",
        "client's own health bar never moves, even though the creature",
        "eventually dies on the host's screen. Click the line that",
        "explains why this only breaks for a real client.",
      ].join("\n"),
      buggyLines: [18],
      hint: [
        "Ask where `RefreshBar` gets called from. Which machine runs",
        "the method it's called inside of — and does that method ever",
        "run anywhere else?",
      ].join("\n"),
      explanation: [
        "Line 18 calls `RefreshBar` from inside",
        "`RequestAttackRpc` — and that whole method is marked",
        "`[Rpc(SendTo.Server)]`, so it runs on the server alone (5-4).",
        "When you test as host, the host machine IS the server, so",
        "`RefreshBar` runs right there and repaints its own bar",
        "correctly. It looks fixed. But a real client's copy of this",
        "script never runs `RequestAttackRpc` at all — that code only",
        "executes on the server — so the client's `RefreshBar` is",
        "never called, and its bar sits frozen no matter what",
        "`Health.Value` becomes underneath it. This is the exact",
        "shape of bug 5-3 warned about, one level up: instead of",
        "subscribing to `Health.OnValueChanged` so every machine",
        "repaints itself when the *value* changes, this script",
        "repaints only where the RPC happens to run. One machine — the",
        "server/host — gets lucky. Every other machine never hears",
        "about it. (The `lastAppliedDamage` arithmetic inside",
        "`RefreshBar` is a red herring: subtracting it then adding it",
        "straight back cancels out and always just re-reads",
        "`Health.Value` — the real defect is *where* `RefreshBar` gets",
        "called from at all, not the arithmetic inside it.)",
      ].join("\n"),
      fixedCode: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "using UnityEngine.UI;",
        "",
        "public class NightCreatureHealth : NetworkBehaviour",
        "{",
        "    public NetworkVariable<int> Health =",
        "        new NetworkVariable<int>(30);",
        "",
        "    [SerializeField] private Image healthBar;",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        Health.OnValueChanged += HandleHealthChanged;",
        "        RefreshBar(Health.Value);",
        "    }",
        "",
        "    public override void OnNetworkDespawn()",
        "    {",
        "        Health.OnValueChanged -= HandleHealthChanged;",
        "    }",
        "",
        "    [Rpc(SendTo.Server)]",
        "    public void RequestAttackRpc(int damage)",
        "    {",
        "        Health.Value = Health.Value - damage;",
        "    }",
        "",
        "    private void HandleHealthChanged(int prev, int cur)",
        "    {",
        "        RefreshBar(cur);",
        "    }",
        "",
        "    private void RefreshBar(int current)",
        "    {",
        "        healthBar.fillAmount = current / 30f;",
        "    }",
        "}",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading the transcript, not just the code",
        "",
        "That bug is worth catching in code review, but plenty of AI",
        "netcode mistakes only announce themselves in the console — one",
        "message on the host's machine, a different (or missing) one on",
        "the client's. Here's what that split actually looks like once",
        "you've got both windows open side by side.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "text",
      title: "Two consoles, one attack",
      code: [
        "--- HOST console ---",
        "[Info] RequestAttackRpc received. damage=10",
        "[Info] Health.Value changed: 30 -> 20",
        "[Info] Health bar refreshed: 0.67",
        "",
        "--- CLIENT console ---",
        "[Info] Attack button pressed, sending RPC",
        "(nothing else logged)",
      ].join("\n"),
      annotations: [
        {
          line: 2,
          text: "The RPC runs on the server. In a "
            + "host-only test, this line and every line "
            + "below it live in the SAME window you're "
            + "watching — so you never notice they're "
            + "really happening on a separate role.",
        },
        {
          line: 7,
          text: "The client did its half correctly — it "
            + "asked. Silence after this line, on a "
            + "script that's supposed to react to a "
            + "changed NetworkVariable, is the "
            + "fingerprint of a missing "
            + "`OnValueChanged` subscription, not a "
            + "missing RPC.",
        },
      ],
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Lesson 4-3 named two verification gates for AI-written",
            "Unity code: compiles, and plays. What's the third gate",
            "this lesson adds specifically for netcode?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It behaves correctly for a real, separate CLIENT — "
                + "not just for whoever is hosting",
              correct: true,
              feedback: [
                "Right. A host is quietly both server and client at",
                "once, so host-only testing can pass gates one and two",
                "while never exercising the network path a real client",
                "depends on. The third gate is specifically: does an",
                "independent client's screen show the right thing.",
              ].join("\n"),
            },
            {
              text: "It runs at 60 frames per second without dropping",
              correct: false,
              feedback: [
                "Frame rate is a performance concern (module 8's",
                "territory), not the gap this lesson is about. A script",
                "can run at a smooth 60fps on the host and still never",
                "reach a real client correctly — the two are unrelated.",
              ].join("\n"),
            },
            {
              text: "It has no compiler warnings, only errors",
              correct: false,
              feedback: [
                "Warnings versus errors is still gate one (compiling) —",
                "already covered in 4-3. The gap this lesson closes",
                "shows up after a clean compile and a working host",
                "session, when a second machine joins.",
              ].join("\n"),
            },
            {
              text: "It works the same in the Editor and in a shipped "
                + "build",
              correct: false,
              feedback: [
                "That's a real distinction (module 8 covers editor-vs-",
                "build gaps), but it's a different axis from host-vs-",
                "client. You can have an editor-only bug with zero",
                "players involved, and a host-vs-client bug that shows",
                "up in the Editor alone with two instances running.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The third gate is host-independence: does a genuinely",
            "separate client see the correct result. It's easy to skip",
            "because nothing in the console tells you that you skipped",
            "it — the only way to know is to deliberately watch a",
            "second machine.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why does a bug like the one in the earlier",
            "`NightCreatureHealth` script pass completely unnoticed",
            "when you test alone as host?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The host machine is also the server, so "
                + "server-only code runs right there and repaints "
                + "the host's own screen",
              correct: true,
              feedback: [
                "Exactly. `RefreshBar` only runs inside the",
                "server-only RPC handler. When you host, your machine",
                "IS the server, so that code executes locally and your",
                "bar updates — by coincidence of role, not because the",
                "script correctly notifies every machine.",
              ].join("\n"),
            },
            {
              text: "The bug only exists in the client's build, not "
                + "the Editor's version of the script",
              correct: false,
              feedback: [
                "Every machine runs the identical script — there's no",
                "separate \"client version\" of this file. The",
                "difference isn't which code each machine has; it's",
                "which ROLE each machine plays and which methods that",
                "role actually executes.",
              ].join("\n"),
            },
            {
              text: "`NetworkVariable<int>` doesn't replicate `int` "
                + "values correctly",
              correct: false,
              feedback: [
                "`Health.Value` replicates fine — the prompt even",
                "says the creature eventually dies on the host's",
                "screen from the correct underlying value. The break",
                "is in the health BAR display code, which never reruns",
                "on the client, not in the replicated value itself.",
              ].join("\n"),
            },
            {
              text: "`[Rpc(SendTo.Server)]` is legacy syntax that "
                + "silently fails",
              correct: false,
              feedback: [
                "That attribute is the current NGO 2.x spelling (5-4)",
                "and works as intended — the RPC reaches the server",
                "fine. The problem is what the server-side handler",
                "does once it's there: it repaints only its own",
                "machine's bar instead of notifying every machine.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Host-only testing collapses two separate roles — server",
            "and client — onto one machine, so any code that's",
            "accidentally tied to \"the server's own screen\" instead of",
            "\"every machine\" still appears to work. Only a genuinely",
            "separate client exposes the gap.",
          ].join("\n"),
        },
        {
          prompt: [
            "You want to check whether a UI element assumed instant",
            "replication and will glitch once real network delay is",
            "involved. Which testing option targets that specifically?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Simulated latency and packet loss",
              correct: true,
              feedback: [
                "Right tool for the job. Two clean local instances",
                "replicate almost instantly, so a UI bug that only",
                "shows up under real delay can hide from every other",
                "option in the table. Simulated latency is built for",
                "exactly this case.",
              ].join("\n"),
            },
            {
              text: "A second Editor window running as a client",
              correct: false,
              feedback: [
                "This catches host-vs-client logic gaps well, but two",
                "instances on the same machine talk to each other",
                "almost instantly — there's no meaningful delay to",
                "expose a timing-sensitive UI bug. You need simulated",
                "latency for that specifically.",
              ].join("\n"),
            },
            {
              text: "Unity 6 Multiplayer Play Mode",
              correct: false,
              feedback: [
                "Multiplayer Play Mode is a faster way to get multiple",
                "instances running for the same kind of host-vs-client",
                "checks — it doesn't by itself introduce the network",
                "delay a real connection would have.",
              ].join("\n"),
            },
            {
              text: "A standalone build run alongside the Editor",
              correct: false,
              feedback: [
                "A build catches editor-vs-build differences (module",
                "8) and is a more realistic client, but run on the",
                "same local network it still won't have meaningful",
                "delay unless you separately simulate it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Each tool in the table earns its place by catching",
            "something the others don't. Local instances — however many",
            "— share near-zero delay; only simulated latency stresses",
            "the assumption that a replicated value or an RPC result",
            "arrives immediately.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI just finished an RPC-driven feature and says",
            "\"tested it, works great.\" What's the one follow-up",
            "question this lesson says to always ask?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "\"Did you test that as a real client, not just as "
                + "host — what did the client's screen show?\"",
              correct: true,
              feedback: [
                "That's the discipline. \"Works great\" said about",
                "netcode with no mention of a second machine is",
                "host-only evidence dressed up as proof. Ask the",
                "specific question and don't move on until you have an",
                "answer about the CLIENT's screen.",
              ].join("\n"),
            },
            {
              text: "\"Did it compile without warnings?\"",
              correct: false,
              feedback: [
                "Worth knowing, but it's gate one from 4-3, already",
                "implied by \"tested it, works great.\" It doesn't touch",
                "the specifically netcode gap this lesson is about —",
                "compiling cleanly says nothing about client behavior.",
              ].join("\n"),
            },
            {
              text: "\"Did you add comments explaining the RPC?\"",
              correct: false,
              feedback: [
                "Comments are a readability nicety, not verification.",
                "A well-commented script can still have never been run",
                "on a second machine — the question that matters is",
                "about evidence, not documentation.",
              ].join("\n"),
            },
            {
              text: "\"Did you use the new Input System for the "
                + "attack button?\"",
              correct: false,
              feedback: [
                "Input system choice (module 3) is unrelated to whether",
                "the RPC round trip actually reached and updated a",
                "separate client. That question doesn't test the",
                "netcode gap this lesson covers at all.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Works great\" is meaningless for netcode until you know",
            "which machine gathered that evidence. The one question",
            "that closes the gap is always about the client's own",
            "screen, because that's the only proof the network layer",
            "did anything at all.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "mission",
      title: "Run two instances, break the client on purpose, "
        + "and watch the asymmetry",
      estMinutes: 20,
      scenario: [
        "You're going to manufacture the exact gap this lesson",
        "describes, on purpose, so you recognize its shape instantly",
        "the next time an AI hands you \"working\" netcode. Using any",
        "networked feature in your own project (or the",
        "`NightCreatureHealth` idea from this lesson if you don't have",
        "one yet), you'll run two instances, ask your AI to introduce",
        "a client-only bug, and narrate what each console shows.",
      ].join("\n"),
      steps: [
        "Get two instances of your project talking to each other —"
          + " two Editor windows, Unity 6 Multiplayer Play Mode, or an"
          + " Editor-plus-build pair. Start one as host, one as"
          + " client.",
        "Pick one small networked behavior (a NetworkVariable-backed"
          + " value with a UI reaction, or an RPC-driven action) and"
          + " confirm it works when YOU test it purely as host —"
          + " exactly the trap this lesson opened with.",
        "Now hand your AI this prompt:\n\n```\nHere is"
          + " [paste your script]. Introduce one bug that makes this"
          + " look correct when tested only as host, but fail"
          + " silently for a real client — the same class of bug as"
          + " the NightCreatureHealth example in lesson 6-5. Don't"
          + " tell me which line yet.\n```",
        "Test it yourself as host first. Confirm it still looks"
          + " fine — that's the point. Then switch to your client"
          + " instance, perform the same action, and read BOTH"
          + " consoles side by side.",
        "Before asking the AI to reveal the bug, write down your own"
          + " guess: which line, and why does host hide it? Then ask:"
          + " \"Where's the bug, and why did it only show up on the"
          + " client?\" Compare its answer to your guess.",
        "Fix it together, re-test on both instances, and confirm the"
          + " client's screen now matches the host's.",
      ],
      checklist: [
        {
          id: "two-instances",
          text: "I had two independent instances running — a host "
            + "and a real client, not just one Play session",
        },
        {
          id: "host-looked-fine",
          text: "I confirmed the bugged version looked completely "
            + "correct when I only tested it as host",
        },
        {
          id: "client-exposed-it",
          text: "The client instance showed the asymmetry clearly — "
            + "something the host's screen never revealed",
        },
        {
          id: "own-guess",
          text: "I guessed which line was buggy, and why host hid "
            + "it, before the AI told me",
        },
        {
          id: "reverified",
          text: "After the fix, I re-tested on BOTH instances, not "
            + "just the one I fixed on",
        },
      ],
      reflection: [
        "How obvious was the bug reading the code cold, versus how",
        "obvious it became once you saw the client's console sitting",
        "next to the host's? That gap between reading and watching is",
        "exactly why this course keeps insisting on a second machine —",
        "and why \"it worked when I tried it\" can never again be the",
        "end of a netcode conversation with your AI.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Add the third gate to every netcode request: **does a real",
        "client see it, not just the host?** \"Compiles and plays\" from",
        "4-3 is necessary but not sufficient once a network is involved.",
        "- Keep a second instance within reach all session — a second",
        "Editor window, Multiplayer Play Mode, or a build — so",
        "checking the client side costs you a minute, not a context",
        "switch you skip under deadline pressure.",
        "- When your AI reports a netcode feature \"works,\" ask the",
        "one question this lesson turns on: \"what did the CLIENT's",
        "console show?\" If the answer only describes the host, you",
        "don't have evidence yet.",
        "- Reach for simulated latency specifically when a UI or timing",
        "assumption is what you're worried about — two local instances",
        "alone are usually too fast to expose a delay-dependent bug.",
      ].join("\n"),
    },
  ],
};
