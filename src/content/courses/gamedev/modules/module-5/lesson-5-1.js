// Lesson 5-1 — Multiplayer Changes Everything
// Module 5: Netcode for GameObjects: Foundations
// Assumes 0-1..0-3, all of module 1, module 2 (2-1..2-6),
// module 3 (3-1..3-5), and module 4 (4-1..4-5) per their
// curriculum briefs: the two-halves split (0-2), MonoBehaviour
// lifecycle (2-2), scenes/hierarchy (3-1), what an AI can/can't
// see in Unity (4-1), the Unity failure catalog (4-2), the
// two-gate verification (4-3), diff review (4-4), and the
// Course-1-bridge driving playbook (4-5).
//
// This is the FIRST netcode lesson: deliberately NO NGO APIs.
// Per the brief and the API-fidelity rules (docs/GAMEDEV-
// ADDENDUM.md), no NetworkVariable, NetworkBehaviour,
// NetworkObject, RPC, IsServer, etc. appear anywhere — those
// start in 5-2. The interactive block is a lang "text"
// walkthrough (a cross-machine trace, like 4-1's transcript
// walkthrough), NOT csharp, since there is no code yet to walk
// through. All code/text blocks here describe architecture and
// roles only.
//
// Canon check: Foxfire Valley co-op (2-8 players), foxes,
// CampHealth as the shared value under discussion (introduced
// conceptually here; becomes an actual NetworkVariable in 5-3 —
// this lesson never claims it's already a NetworkVariable, only
// "a number the game agrees on"). Night creatures dealing damage
// previewed here at pure-scenario level; WaveSpawner/
// NightCreature are named at recognition only, matching how 4-1
// already used NightCreature without teaching its internals.

export default {
  id: "5-1",
  title: "Multiplayer Changes Everything",
  minutes: 22,
  objectives: [
    "Explain why multiplayer is an architecture problem, not "
      + "a single feature to bolt on",
    "Define server, host, client, and dedicated server, and "
      + "say who runs what in each",
    "Explain why one machine must hold authority over shared "
      + "state",
    "Decide which machine should make a specific gameplay "
      + "decision, given a scenario",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Picture Foxfire Valley with three friends online: Jordan,",
        "Priya, and Sam. A night creature bites the camp. On",
        "Jordan's screen, camp health drops to 80. On Priya's",
        "screen, it's still 100. On Sam's screen, it somehow reads",
        "60. Everyone is looking at the same camp. Nobody is",
        "looking at the same *number*.",
        "",
        "That's not a bug you patch with a bit of extra code. It's",
        "what happens the instant a game stops running on one",
        "computer and starts running on several at once — the",
        "entire premise of multiplayer. Before a single line of",
        "networking code shows up, this lesson earns the idea every",
        "later one builds on: **when many machines share a game,",
        "something has to decide whose number is real.**",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Single-player has exactly one truth, for free",
        "",
        "In every lesson before this one, Foxfire Valley ran on one",
        "machine. Camp health was one `int` sitting in one process's",
        "memory. There was never a question of *whose* copy was",
        "correct, because there was only ever one copy.",
        "",
        "Multiplayer deletes that free gift. Now camp health has to",
        "exist on Jordan's machine, Priya's machine, and Sam's",
        "machine simultaneously — three separate processes, three",
        "separate chunks of memory, each perfectly capable of holding",
        "a different number. Nothing in a computer automatically",
        "keeps three independent memories in sync. Somebody has to",
        "build that agreement on purpose. That's what the rest of",
        "this module is: the deliberate machinery for keeping many",
        "machines honest about one game.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why someone has to be in charge",
      body: [
        "Imagine three friends splitting a restaurant bill by each",
        "keeping their own private tally on a napkin, with no shared",
        "receipt. Everyone's math is \"correct\" by their own",
        "arithmetic, and the three napkins still disagree — and",
        "nothing stops one friend from quietly writing down a smaller",
        "number for themselves. A shared value needs one agreed",
        "record, not three independent guesses that happen to hope",
        "they match.",
        "",
        "Game state is the same problem with higher stakes. If every",
        "player's machine were allowed to decide camp health for",
        "itself, three things go wrong at once: the numbers drift",
        "apart from ordinary network delay, they drift *further*",
        "apart from tiny bugs, and any player willing to cheat can",
        "just edit their own copy to say the camp is at full health",
        "forever. One machine has to hold the real napkin. Everyone",
        "else gets to read it, not rewrite it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Authority",
      body: [
        "**Authority** means one machine's copy of a piece of state",
        "is the *real* one — the one everyone else's screen has to",
        "match, not argue with. The machine holding authority over",
        "camp health is the only one allowed to change that number;",
        "every other machine just displays whatever it says. Almost",
        "every design question in this module comes back to one",
        "sentence: *which machine has authority over this piece of",
        "state?*",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Four words, four jobs",
        "",
        "Multiplayer conversations lean hard on four terms, and",
        "they get mixed up constantly because one machine can wear",
        "two hats at once.",
        "",
        "A **server** is the machine that holds authority — the one",
        "running the real napkin. A **client** connects to a server",
        "and displays what the server says, sending the server its",
        "inputs (\"I pressed the gather key\") rather than deciding",
        "outcomes for itself. So far that's two separate machines.",
        "But co-op games like Foxfire Valley usually skip hiring a",
        "separate computer just to referee, and that's where the",
        "third term comes in.",
        "",
        "A **host** is one machine playing both parts at once: it",
        "runs the server *and* a client, in the same process. When",
        "Jordan hosts a Foxfire session, Jordan's PC is deciding",
        "authority (the server half) and also rendering foxes and",
        "pressing buttons (the client half) — simultaneously. That's",
        "the shape almost every friend-group co-op session takes,",
        "because it needs no extra hardware — whoever clicks \"Host\"",
        "volunteers their PC for both jobs.",
        "",
        "The fourth term describes the other common shape. A",
        "**dedicated server** runs *only* the server half — no",
        "player, no rendered camp, often sitting in a data center.",
        "Big competitive games favor this: no player's frame rate",
        "slows it down, and no player gets an unfair peek at server-",
        "only information. For an 8-player Foxfire session between",
        "friends, host mode is the simpler, cheaper choice — but",
        "dedicated servers are the other option bigger projects",
        "reach for.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Role", "Holds authority?", "Renders the game?", "Typical use"],
      rows: [
        [
          "Server",
          "Yes — the only source of truth",
          "Not necessarily",
          "The general concept behind the other three rows",
        ],
        [
          "Host",
          "Yes (its server half)",
          "Yes (its client half)",
          "Friend-group co-op — no extra machine needed",
        ],
        [
          "Client",
          "No — displays and requests only",
          "Yes",
          "Every player who isn't the host or a dedicated server",
        ],
        [
          "Dedicated server",
          "Yes — the only source of truth",
          "No — no player attached",
          "Larger or competitive sessions; costs separate hardware",
        ],
      ],
      caption: [
        "\"Renders the game\" means it has a player looking at a",
        "camera and pressing buttons — not just running logic.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Read that table as one rule, not four rows",
        "",
        "The whole table collapses into a single question worth",
        "memorizing: **does this machine decide, or does it only",
        "display?** Server and dedicated server decide and nothing",
        "else. Client displays and nothing else. Host is the one row",
        "that does both, because it's actually two roles sharing one",
        "machine — which is why host is the confusing one. When you",
        "read multiplayer code later in this module and it checks",
        "\"am I the server\" or \"am I the client,\" it's really asking",
        "this table's question: decide, or display?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Latency is physics, not a bug",
        "",
        "There's a second constraint layered on top of authority,",
        "and no amount of good code design removes it: information",
        "takes time to travel between machines. Light itself has a",
        "top speed, and a network message never beats it — a round",
        "trip between Jordan's PC and Priya's takes real",
        "milliseconds, not zero. That gap is called **latency**, and",
        "every design decision in this module quietly accommodates",
        "it.",
        "",
        "This is why authority matters even more than it might first",
        "seem. If Priya's screen showed camp health the instant she",
        "pressed a key, that number would reach her screen *before*",
        "the server ever heard about the press — pure local fiction,",
        "not agreement. The honest version always has a small delay:",
        "Priya's input travels to the server, the server decides,",
        "the result travels back out to everyone. That round trip is",
        "the price of one shared truth, paid by every multiplayer",
        "game, not a flaw specific to Foxfire.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "One bite, three screens: tracing authority across machines",
      intro: [
        "No code yet — this traces the same night-creature bite",
        "across three real machines, frame by frame. Read it as a",
        "timeline, not a script: the point is watching WHERE the",
        "decision happens versus where it just gets displayed.",
      ].join("\n"),
      code: [
        "Three players are online right now:",
        "",
        "  Jordan's PC -- HOST   (runs server AND client)",
        "  Priya's PC  -- CLIENT (connects to Jordan's game)",
        "  Sam's PC    -- CLIENT (connects to Jordan's game)",
        "",
        "Camp health reads 100 on all three screens.",
        "",
        "[1] A night creature bites the camp. This event",
        "    happens on Jordan's machine -- the host.",
        "",
        "[2] Jordan's SERVER half (not his client half)",
        "    decides the bite counts. Subtract 20. New",
        "    value: 80. This is the ONLY place the real",
        "    camp health number changes.",
        "",
        "[3] The server half sends \"camp health is now 80\"",
        "    to every connected client -- Priya and Sam.",
        "",
        "[4] Priya's screen receives 80 and repaints her",
        "    bar. Sam's receives 80 a few ms later and",
        "    repaints his. Jordan sees 80 right away --",
        "    his client half never needed the network,",
        "    since his server half already had the answer.",
        "",
        "All three screens now read 80 -- but they didn't",
        "arrive there at the same instant, and none of them",
        "decided it locally. One decision. Three mirrors.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 7],
          title: "Same starting number, three separate machines",
          text: [
            "Before the bite, all three screens agree — but that's",
            "three copies of `100` sitting in three separate",
            "memories, not one shared value. Nothing is stopping any",
            "of them from drifting apart yet; they just haven't had",
            "a reason to.",
          ].join("\n"),
        },
        {
          lines: [9, 10],
          title: "The event happens on one specific machine",
          text: [
            "The bite is physically detected on Jordan's PC, because",
            "Jordan happens to be hosting. That's an accident of who",
            "clicked \"Host\" tonight — it says nothing yet about who",
            "gets to decide the outcome.",
          ].join("\n"),
        },
        {
          lines: [12, 15],
          title: "Only the server half is allowed to decide",
          text: [
            "This is the whole lesson in one line: Jordan's machine",
            "is doing two jobs, and only the SERVER half of it",
            "changes the real number. If Jordan's client half had",
            "decided this instead — the half that's just rendering",
            "his view — that would be exactly the \"three private",
            "napkins\" problem the callout above warned about.",
          ].join("\n"),
        },
        {
          lines: [17, 18],
          title: "The decision travels outward, not the raw event",
          text: [
            "Notice what gets sent: the *result* (\"it's 80 now\"),",
            "not the bite itself. Priya and Sam never need to know a",
            "creature bit anything — they only need the number the",
            "server has already settled on. That's a smaller,",
            "simpler message than replaying the whole event.",
          ].join("\n"),
        },
        {
          lines: [20, 24],
          title: "Three arrivals, three different moments",
          text: [
            "Priya's and Sam's updates arrive a few milliseconds",
            "apart — that's the latency from the section above,",
            "showing up as fact instead of theory. Jordan's own",
            "screen updates instantly, but only because his client",
            "half is sitting right next to his own server half — not",
            "because he's special, just because there's no network",
            "hop between two halves of the same machine.",
          ].join("\n"),
        },
        {
          lines: [26, 28],
          title: "The punchline: one truth, several mirrors",
          text: [
            "End state: three screens, one number, and exactly one",
            "place that number was ever decided. That's the shape",
            "every piece of shared state in Foxfire Valley will",
            "follow from here on — a single decision, broadcast out",
            "to however many mirrors are watching.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## What NGO actually is",
        "",
        "Building all of this by hand — deciding who's the server,",
        "opening connections, sending the right messages at the",
        "right moments — is a genuinely large amount of plumbing.",
        "**Netcode for GameObjects (NGO)** is Unity's own package for",
        "exactly this job: it gives you the wiring for authority,",
        "syncing shared values, and sending messages between",
        "machines, so you're not inventing a networking protocol",
        "from scratch just to make a camp's health bar agree.",
        "",
        "NGO doesn't make the ideas in this lesson go away — it gives",
        "you concrete tools for them. \"Which machine has authority",
        "over this variable?\" turns into actual code you read",
        "starting next lesson, and you'll already know exactly what",
        "problem it's solving, because you just solved it in plain",
        "English with a bitten camp and three friends' screens.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "One honest simplification",
      body: [
        "This lesson talks about \"the server\" as if it's always one",
        "clean, separate thing. In host mode it's really one machine",
        "wearing two hats, which is simpler to build but means a",
        "laggy or crashed host takes the whole session down with it",
        "— there's no separate server left standing. That trade-off",
        "is real and it's why bigger games sometimes pay for",
        "dedicated servers instead. For a friend group playing",
        "Foxfire Valley together, host mode is the right call, and",
        "the rest of this module teaches it first.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Jordan clicks \"Host\" to start a Foxfire Valley session.",
            "Which best describes what Jordan's machine is now doing?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Running both the server (authority) and a client "
                + "(Jordan's own view), in one process",
              correct: true,
              feedback: [
                "Right. Hosting means one machine plays two roles at",
                "once: the server half holds authority over shared",
                "state, and the client half renders Jordan's own game",
                "and sends his inputs — same machine, two jobs.",
              ].join("\n"),
            },
            {
              text: "Running only a client, connected to Unity's servers",
              correct: false,
              feedback: [
                "Hosting doesn't hand authority off to some outside",
                "service — Jordan's own machine becomes the server.",
                "Unity isn't running a game server for Foxfire behind",
                "the scenes here; Jordan's PC is doing that job itself.",
              ].join("\n"),
            },
            {
              text: "Running only the server half, with no rendered "
                + "view of his own",
              correct: false,
              feedback: [
                "That description fits a dedicated server, not a host.",
                "A host explicitly keeps its own client half too —",
                "Jordan still sees and plays the game on his screen,",
                "same as Priya and Sam do on theirs.",
              ].join("\n"),
            },
            {
              text: "Splitting authority evenly between his machine "
                + "and every connecting client",
              correct: false,
              feedback: [
                "Authority isn't shared or split — it stays with one",
                "machine. Hosting puts the whole server role on",
                "Jordan's PC alone; clients only display and request,",
                "they never get a vote on the real value.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Host = server + client, on the same machine, at the same",
            "time. It's not a new fifth role — it's two of the four",
            "roles from the table stacked on one PC, which is exactly",
            "why \"host\" trips people up until you separate its two",
            "halves explicitly.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which machine in a session is allowed to change a piece",
            "of state that every player needs to agree on, like camp",
            "health?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Whichever machine holds authority over that "
                + "value — the server (or the server half of a host)",
              correct: true,
              feedback: [
                "Exactly. Authority means one machine's copy is the",
                "real one. For shared state, that's always the server",
                "— in host mode, specifically the server half of the",
                "host, not any client.",
              ].join("\n"),
            },
            {
              text: "Whichever client's player caused the change",
              correct: false,
              feedback: [
                "That's the \"three private napkins\" problem from the",
                "callout: if the client whose action triggered a",
                "change got to decide the result, every player could",
                "make their own version of reality true.",
              ].join("\n"),
            },
            {
              text: "All machines equally, since they should all agree "
                + "anyway",
              correct: false,
              feedback: [
                "\"They should all agree\" is the goal, but letting",
                "every machine write independently is exactly how they",
                "stop agreeing — through ordinary lag, tiny bugs, or a",
                "player editing their own copy. One writer keeps it",
                "consistent.",
              ].join("\n"),
            },
            {
              text: "Whichever machine has the fastest connection at "
                + "that moment",
              correct: false,
              feedback: [
                "Authority doesn't shift based on connection speed —",
                "it's assigned once, by role (server vs. client), not",
                "renegotiated frame to frame based on who currently has",
                "the least lag.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the authority idea stated as a rule: exactly one",
            "machine may write shared state, and it's whichever one",
            "holds authority — the server, or the server half of a",
            "host. Every client, no matter how good its connection,",
            "only reads and requests.",
          ].join("\n"),
        },
        {
          prompt: [
            "A player says: \"multiplayer is just single-player, plus",
            "a bit of code that copies values to other players.\"",
            "What's missing from that description?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It skips *authority* — deciding which machine's "
                + "copy is real in the first place",
              correct: true,
              feedback: [
                "Right. \"Copying values around\" assumes you've",
                "already solved the harder problem: which machine",
                "gets to decide the value being copied. Skip that",
                "question and you get the exact bug this lesson opened",
                "with — three screens, three different numbers.",
              ].join("\n"),
            },
            {
              text: "It skips needing better graphics for multiple "
                + "players",
              correct: false,
              feedback: [
                "Graphics quality has nothing to do with why",
                "multiplayer is architecturally different — a single-",
                "player game and its multiplayer version can look",
                "identical. The real gap is deciding whose state is",
                "authoritative.",
              ].join("\n"),
            },
            {
              text: "It skips needing a bigger hard drive for extra "
                + "player data",
              correct: false,
              feedback: [
                "Storage size isn't the issue this lesson raised at",
                "all — a camp health value is one small number no",
                "matter how many players are connected. The missing",
                "piece is who decides that number, not how much space",
                "it takes.",
              ].join("\n"),
            },
            {
              text: "It skips needing separate camp objects for each "
                + "player",
              correct: false,
              feedback: [
                "The camp itself stays one shared thing — that's the",
                "whole point of camp health being state everyone",
                "agrees on. The missing piece is who's allowed to",
                "change that one shared thing, not duplicating it per",
                "player.",
              ].join("\n"),
            },
          ],
          explanation: [
            "\"Just copy the values around\" quietly assumes someone",
            "already decided which value is correct. That's the whole",
            "gap this lesson names: multiplayer isn't extra plumbing",
            "bolted onto single-player, it's a different architecture",
            "built around one machine holding authority.",
          ].join("\n"),
        },
        {
          prompt: [
            "Scenario: in Foxfire Valley, a fox swings at a night",
            "creature. Where should the decision \"did that swing "
              + "actually deal damage?\" happen?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "On the server (or the host's server half) — the "
                + "machine with authority",
              correct: true,
              feedback: [
                "Right. Damage changes shared state — the creature's",
                "health, which every player needs to agree on. That",
                "makes it exactly the kind of decision that belongs on",
                "the machine holding authority, same as camp health in",
                "the walkthrough. The attacking player's client can",
                "request the hit; only the server decides it landed.",
              ].join("\n"),
            },
            {
              text: "On the attacking player's own client, since they "
                + "swung the weapon",
              correct: false,
              feedback: [
                "This is the \"private napkin\" mistake with a weapon",
                "attached: if your own machine decided whether your own",
                "swing landed, nothing would stop it from always saying",
                "yes. Damage is shared state, so it needs the one",
                "authoritative decision-maker — the server.",
              ].join("\n"),
            },
            {
              text: "On every connected client independently, then "
                + "average their answers",
              correct: false,
              feedback: [
                "Averaging several independent guesses doesn't produce",
                "one truth — it produces a fourth number nobody",
                "actually agreed to, arrived at from clients that",
                "shouldn't have been deciding in the first place. One",
                "authoritative decision beats averaging many unofficial",
                "ones.",
              ].join("\n"),
            },
            {
              text: "On whichever client currently has the lowest "
                + "latency to the others",
              correct: false,
              feedback: [
                "Authority isn't a prize handed to the fastest",
                "connection — it's fixed by role. The server (or the",
                "host's server half) decides damage regardless of",
                "whose ping happens to be best that night.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Any decision that changes state everyone must agree on —",
            "health, damage, resource counts — belongs on the machine",
            "with authority: the server, or the server half of a host.",
            "Clients are the ones asking \"did I hit it?\"; the server",
            "is the one answering. Lesson 5-4 shows exactly how a",
            "client sends that request across the wire.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before asking your AI for any multiplayer feature, ask",
        "yourself first: **which machine should have authority over",
        "this piece of state?** If you can't answer that, neither can",
        "the code your AI writes.",
        "- When you read or request multiplayer code, translate any",
        "\"am I the server / am I the client\" check back into this",
        "lesson's plain question: is this machine deciding, or just",
        "displaying?",
        "- Don't let \"it worked when I hosted\" satisfy you. Host mode",
        "quietly hides bugs, because the host is secretly both server",
        "and client — always ask your AI \"would this still be true",
        "for a machine that's *only* a client?\"",
        "- If a design lets any client decide something everyone must",
        "agree on — health, damage, resource counts — flag it. That's",
        "the \"private napkin\" smell, and it's the first thing worth",
        "asking your AI to fix.",
      ].join("\n"),
    },
  ],
};
