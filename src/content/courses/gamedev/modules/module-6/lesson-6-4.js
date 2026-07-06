// Lesson 6-4 — Late Joiners, Disconnects, and the
// Passage of Time
// Module 6: Multiplayer Patterns for a Co-op Game
// Assumes 0-1..0-3, all of module 1, module 2 (2-1..2-6),
// module 3 (3-1..3-5), module 4 (4-1..4-5), all of module 5
// (5-1 roles/authority, 5-2 NetworkManager/NetworkObject/
// NetworkBehaviour/guards/OnNetworkSpawn, 5-3
// NetworkVariable/.Value/.OnValueChanged, 5-4 RPCs and the
// state-vs-moments split, 5-5 ownership/IsOwner, 5-6
// Spawn()/NetworkPrefabs/despawn), and 6-1 (StartHost/
// StartClient, NetworkManager.Singleton,
// OnClientConnectedCallback, the connection flow) plus 6-2
// (the replicate/derive/local-only buckets, deriving UI
// from replicated state instead of syncing everything).
// 6-3's wave fight is NOT assumed by name (parallel-authored
// integration lesson) but nothing here depends on it — this
// lesson only reuses CampHealth/WaveSpawner/NightCreature as
// already-established Foxfire nouns from 5-3/5-6, which IS
// safe. Nothing from 6-5 (testing) or module 7/8 is used.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every
// C# symbol is a real, current NGO 2.x API —
// NetworkBehaviour, NetworkVariable<T>, .Value,
// .OnValueChanged, OnNetworkSpawn, NetworkObject, IsServer,
// NetworkManager.Singleton, OnClientConnectedCallback
// (established in 6-1) and its documented disconnect
// counterpart OnClientDisconnectCallback, and
// DestroyWithScene-style ownership-despawn behavior
// described in plain English rather than a specific method
// name (host migration and reconnect UX are both covered at
// recognition level only, per rule 1 — no specific
// migration API is named because NGO does not provide one
// to name). Debug.Log output in the predict-output and
// walkthrough is exact because it comes from the sample's
// own Debug.Log calls, which we control completely.

export default {
  id: "6-4",
  title: "Late Joiners, Disconnects, and the Passage of Time",
  minutes: 26,
  objectives: [
    "Explain what NGO automatically catches a late joiner "
      + "up on, and what it never replays",
    "Read OnNetworkSpawn catch-up code and say which lines "
      + "run for every machine and which run only for the "
      + "one that just connected",
    "Predict what despawns automatically when a player "
      + "disconnects, and what OnClientDisconnectCallback "
      + "is for",
    "State plainly that NGO does not hand you host "
      + "migration, and name the practical way Foxfire plans "
      + "around that gap",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Three foxes have been holding the camp against night",
        "creatures for ten minutes. A fourth friend finally gets",
        "their invite working, clicks Join, and lands in the",
        "valley mid-fight. Their screen shows the camp at half",
        "health, two creatures already prowling nearby, and their",
        "own fox standing at the spawn point. All of that just",
        "*appears*, correctly, with no code you wrote to make it",
        "happen.",
        "",
        "But watch the chat log. Nobody's screen shows the message",
        "that fired when the wave started, five minutes ago,",
        "warning everyone to get to the camp. The new player never",
        "saw it, and asking your AI to \"just replay the missed",
        "messages\" is asking for something Netcode was never built",
        "to do. This lesson is about that split — what a late",
        "joiner gets for free, and what's gone forever the moment",
        "it happens.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Late joiner",
      body: [
        "A **late joiner** is a client that connects to a",
        "session that's already been running for a while — the",
        "camp already has a history, other players are already",
        "mid-game, and the new client has to be brought up to",
        "speed the instant it connects, with no chance to watch",
        "everything that already happened.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Walking into a party, not into a rerun",
        "",
        "Picture walking into a party two hours after it started.",
        "You can see everything true *right now*: who's in the",
        "room, what's left on the snack table, whose coat is on",
        "the chair. One glance and you're caught up on the current",
        "state of the room — nobody has to explain it to you.",
        "",
        "What you don't get is a replay of the toast someone gave",
        "an hour ago, or the joke that had everyone laughing at",
        "7pm. Those were *moments* — they happened once, to the",
        "people who were there, and they're over. A late",
        "guest can still grab a friend and ask \"what did I miss?\"",
        "— but that's a PERSON choosing to summarize it, after the",
        "fact. Nothing about the room itself replays a moment",
        "automatically.",
        "",
        "A late-joining client is exactly that guest. Everything",
        "living in a **NetworkVariable** (5-3) — camp health, node",
        "depletion, whether a creature has spawned — is the state",
        "of the room, and NGO hands the new client the current",
        "value of every one automatically, the instant it",
        "connects. Everything that was ever an **RPC** (5-4) — a",
        "wave-start banner, a one-time sound cue, a chat message",
        "— was a moment. It fired once, to whoever was connected",
        "at that instant, and it is gone. No replay button exists.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why NGO can catch up the room but not the toast",
      body: [
        "This isn't a missing feature — it follows from what each",
        "thing actually is. A NetworkVariable is a value Netcode",
        "is *already holding* on the server, so handing a new",
        "client the current number costs nothing extra: it's the",
        "same value every other machine already has. An RPC,",
        "once it fires and returns, leaves nothing behind — the",
        "call happened, finished, and there's no stored copy",
        "sitting anywhere waiting to be replayed. And here's the",
        "seam in the party analogy that matters most: a real late",
        "guest still has a friend who CAN choose to fill them in.",
        "Nothing in NGO plays that friend's role for you — if a",
        "late joiner genuinely needs to know a moment happened,",
        "a person has to have already decided to store that fact",
        "as state, ahead of time. The engine won't do it on its own.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "What a late joiner catches up on, line by line",
      intro: [
        "Here's `CampHealth` again — the same NetworkBehaviour",
        "from 5-3 — with one new piece: a `NightBanner` RPC that",
        "fires once when a wave starts. One script, two kinds of",
        "information. Watch which lines run automatically for a",
        "brand-new client and which already fired and finished",
        "before that client existed.",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "using UnityEngine.UI;",
        "",
        "public class CampHealth : NetworkBehaviour",
        "{",
        "    public NetworkVariable<int> Health =",
        "        new NetworkVariable<int>(100);",
        "",
        "    [SerializeField] private Image healthBar;",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        Health.OnValueChanged += HandleHealthChanged;",
        "        RefreshBar(Health.Value);",
        "        Debug.Log(",
        "            \"Caught up. Health is \" + Health.Value);",
        "    }",
        "",
        "    private void HandleHealthChanged(",
        "        int previous, int current)",
        "    {",
        "        RefreshBar(current);",
        "    }",
        "",
        "    private void RefreshBar(int current)",
        "    {",
        "        healthBar.fillAmount = current / 100f;",
        "    }",
        "",
        "    [Rpc(SendTo.ClientsAndHost)]",
        "    public void NightBannerRpc()",
        "    {",
        "        Debug.Log(\"A wave is starting!\");",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [7, 8],
          title: "The state a late joiner will inherit",
          text: [
            "`Health` is the same server-write NetworkVariable",
            "from 5-3. Whatever number it holds right now — say the",
            "camp took damage and it's sitting at 60 — is the exact",
            "value Netcode already has on the server. There's",
            "nothing to compute for a new client; the number",
            "already exists.",
          ].join("\n"),
        },
        {
          lines: [12, 18],
          title: "OnNetworkSpawn runs fresh for the NEW client too",
          text: [
            "This is 5-3's method, but hold onto the detail that",
            "matters here: `OnNetworkSpawn` runs once per machine,",
            "the moment this object becomes real *on that machine*.",
            "For a client connecting mid-game, that moment is right",
            "now, minutes after everyone else's copy already ran",
            "this same method.",
          ].join("\n"),
        },
        {
          lines: [14, 14],
          title: "The subscription — catching future changes only",
          text: [
            "Line 14 subscribes to `OnValueChanged`, exactly as",
            "5-3 taught. This line only arms the doorbell for",
            "changes that happen from now on — it does nothing",
            "about everything that already changed before this",
            "client existed.",
          ].join("\n"),
        },
        {
          lines: [15, 15],
          title: "The catch-up line: reading the CURRENT value",
          text: [
            "Here's the actual catch-up moment. `Health.Value` on",
            "a freshly connected client already reads whatever the",
            "server's number is — 60, or whatever it happens to",
            "be — because NGO synced it before this method even",
            "started running. `RefreshBar(Health.Value)` paints the",
            "bar at the CURRENT truth on the very first frame this",
            "client exists. No history was replayed to produce",
            "that 60; it was already the truth.",
          ].join("\n"),
        },
        {
          lines: [16, 17],
          title: "Prove it with a log line",
          text: [
            "This `Debug.Log` will print the real, already-caught-",
            "up number the instant this runs — whatever `Health`",
            "actually is at that moment, for every machine, old or",
            "new. A late joiner's console shows the same honest",
            "value as everyone else's, immediately.",
          ].join("\n"),
        },
        {
          lines: [31, 35],
          title: "The moment this late joiner will NEVER see",
          text: [
            "`NightBannerRpc` is a moment (5-4): it runs once, on",
            "every machine connected AT THE TIME it's called, and",
            "then it's finished. If this fired five minutes before",
            "our late joiner connected, their machine simply wasn't",
            "part of \"every machine connected at the time\" — there",
            "is no queued copy of this call waiting for them.",
          ].join("\n"),
        },
        {
          lines: [15, 34],
          title: "Same script, two different guarantees",
          text: [
            "Line 15 and line 34 are both single lines of code, and",
            "both are perfectly correct. But only one of them means",
            "anything to a client that didn't exist yet when it",
            "first ran. State (`Health.Value`) is a fact you can",
            "still ask about anytime later. A moment",
            "(`NightBannerRpc`) is an event you had to be present",
            "for.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "STATE catches up. MOMENTS don't.",
      body: [
        "This is the one rule of the whole lesson, and it's worth",
        "saying as plainly as possible: a late-joining client",
        "automatically receives every NetworkVariable's current",
        "value and every NetworkObject that still exists. It",
        "never receives a single RPC that already fired before it",
        "connected — not the wave-start banner, not a one-time",
        "sound cue, not a chat message. Design around this instead",
        "of fighting it: if a late joiner needs to know something,",
        "that something has to live in state they can read on",
        "arrival, not in a moment they had to be there for.",
        "",
        "In practice, that means leaning on 6-2's derive-from-",
        "state habit even harder than usual. Don't fire an RPC to",
        "tell every screen \"the wave started\" — instead, keep a",
        "`WaveInProgress` NetworkVariable a late joiner can read",
        "the instant they connect, and derive the banner UI from",
        "*that*, the same way 6-2 derived a health bar's color",
        "from a replicated number instead of syncing the color",
        "itself.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// Inside CampHealth (see the walkthrough above).",
        "// Three players have been in session for ten",
        "// minutes. The server has run TakeDamage twice,",
        "// and Health.Value now sits at 55.",
        "// NightBannerRpc fired once, three minutes ago,",
        "// while only the original three clients were",
        "// connected.",
        "",
        "// A FOURTH client connects right now.",
      ].join("\n"),
      prompt: [
        "The instant the fourth client's `OnNetworkSpawn` "
          + "runs, what does THEIR OWN console show?",
      ].join("\n"),
      choices: [
        {
          text: "`Caught up. Health is 55` — and nothing about "
            + "the wave banner",
          correct: true,
          feedback: [
            "Right. `Health` is state; the new client's",
            "`OnNetworkSpawn` reads `Health.Value`, which NGO",
            "already synced to `55` before this method ran, and",
            "logs it. `NightBannerRpc` was a moment that already",
            "finished three minutes ago, before this client",
            "existed — there's nothing left to log about it.",
          ].join("\n"),
        },
        {
          text: "`Caught up. Health is 100` — the client starts "
            + "fresh at the constructor's default",
          correct: false,
          feedback: [
            "This treats the new client as if it has its own",
            "independent copy that never synced. It doesn't:",
            "`Health` is one replicated value, and NGO brings a",
            "connecting client up to the server's actual current",
            "number — `55` — before `OnNetworkSpawn` even starts",
            "running there.",
          ].join("\n"),
        },
        {
          text: "`Caught up. Health is 55` AND `A wave is "
            + "starting!`, replayed together",
          correct: false,
          feedback: [
            "This is the exact misconception this lesson exists",
            "to correct. State catches up; the RPC doesn't. There",
            "is no stored copy of `NightBannerRpc`'s call waiting",
            "to replay for a client that missed it — that log line",
            "printed once, three minutes ago, to the three clients",
            "connected at that moment, and it's gone.",
          ].join("\n"),
        },
        {
          text: "Nothing at all — OnNetworkSpawn only runs for "
            + "clients that were connected from the start",
          correct: false,
          feedback: [
            "`OnNetworkSpawn` runs on every machine that has this",
            "object, the moment it becomes real on THAT machine —",
            "including a client connecting ten minutes into the",
            "session. It's not reserved for original connections;",
            "it's simply per-machine, and this machine just joined.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Trace the two kinds of information separately.",
        "`Health` is a NetworkVariable — state — and NGO already",
        "synced the new client to the server's real value, `55`,",
        "before `OnNetworkSpawn` runs there, so that's what prints.",
        "`NightBannerRpc` is a moment: it ran once, to whoever was",
        "connected three minutes ago, and finished. The fourth",
        "client's console never mentions it, not because of a bug,",
        "but because that's exactly what an RPC is — a message,",
        "not a fact sitting around to be handed to latecomers.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## When a player leaves instead of joining",
        "",
        "Disconnects are the same coin flipped over: instead of a",
        "client arriving mid-history, one vanishes mid-session,",
        "and the rest of the camp has to keep making sense",
        "without them. Two things happen automatically. First,",
        "every NetworkObject that client owned — chiefly their",
        "own fox — despawns on every remaining machine; nobody",
        "writes \"if this player leaves, delete their fox\" by",
        "hand. Second, the server's NetworkManager fires",
        "`OnClientDisconnectCallback` — the exact counterpart",
        "to 6-1's `OnClientConnectedCallback`, subscribed the same",
        "way with `+=` — so your own code can react: update a",
        "roster, log a message, whatever the game needs.",
        "",
        "One disconnect is not like the others, though. If the",
        "player who disconnects is the **host**, there's no camp",
        "left at all — that machine was the server, holding every",
        "NetworkVariable's authoritative value. When it goes, the",
        "session goes with it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "NGO does not hand you host migration — plan "
        + "around it",
      body: [
        "Some multiplayer games can lose their host and hand",
        "authority to someone else without the session ending —",
        "that's called host migration, and it's genuinely hard to",
        "build correctly. Be honest with yourself here: **Netcode",
        "for GameObjects does not give you this out of the box.**",
        "If your AI's first draft assumes the game just keeps",
        "running with a new host after the original one quits,",
        "that assumption is wrong for plain NGO — it isn't a",
        "corner it forgot to handle, it's a feature NGO simply",
        "doesn't ship.",
        "",
        "For a co-op game like Foxfire, the practical plan isn't",
        "to build migration yourself — it's to design so losing",
        "the host is a small, honest event instead of a silent",
        "crash. When the host disconnects, treat the session as",
        "over: show every remaining client a clear \"host left,",
        "session ended\" message and return them to the menu,",
        "rather than leaving them staring at a camp that's",
        "quietly stopped syncing.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reconnecting is its own small design problem",
        "",
        "One more piece worth knowing exists, without going deep",
        "on it: if a client's connection drops for a moment — a",
        "flaky router, not a real quit — and they try to",
        "reconnect, that's **reconnect UX**, a genuine design",
        "decision NGO doesn't solve for you silently. Does the",
        "returning player get their old fox back, or a fresh one?",
        "There's no single right answer — Foxfire might reasonably",
        "just let them rejoin as a fresh connection, catching up on",
        "current state like any other late joiner. Deciding this on",
        "purpose beats discovering it by accident when a friend's",
        "Wi-Fi hiccups mid-session.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "\"Does my late-joiner code actually catch up correctly?\"",
        "is hard to verify by reading alone — you need to watch a",
        "fresh connection happen after the session has already",
        "been running a while. Claude Code with the Unity MCP can",
        "start a host, let it run for a bit, then bring a second",
        "instance in as a client afterward and read that new",
        "client's console the instant it spawns — telling you",
        "whether the health bar painted the real current value, or",
        "started wrong. That's the exact moment this lesson is",
        "about, made watchable instead of theoretical.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "A client joins Foxfire Valley twenty minutes into",
            "a session. Which of these does NGO automatically",
            "bring that client up to date on?",
          ].join("\n"),
          multi: true,
          choices: [
            {
              text: "The current value of every NetworkVariable, "
                + "like CampHealth",
              correct: true,
              feedback: [
                "Correct — this is state, and NGO syncs a",
                "connecting client to the server's actual current",
                "value automatically, no matter how long the",
                "session has been running.",
              ].join("\n"),
            },
            {
              text: "Every NetworkObject that still exists in the "
                + "session, like a night creature that hasn't "
                + "despawned yet",
              correct: true,
              feedback: [
                "Correct. Anything still spawned and networked",
                "when the client connects exists on their machine",
                "too — a late joiner sees the creatures that are",
                "currently alive, not a blank valley.",
              ].join("\n"),
            },
            {
              text: "Every RPC that has ever fired during the "
                + "session, replayed in order",
              correct: false,
              feedback: [
                "This is the misconception the whole lesson",
                "targets. RPCs are moments — they ran once, to",
                "whoever was connected then, and finished. Nothing",
                "stores a replayable history of them for a late",
                "joiner.",
              ].join("\n"),
            },
            {
              text: "Any chat messages or one-time banners that "
                + "already displayed on other players' screens",
              correct: false,
              feedback: [
                "A chat message or banner is almost always sent as",
                "an RPC — a moment. It displayed once, to whoever",
                "was connected at that instant, and a late joiner",
                "never receives a replay of it.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The dividing line is exactly state versus moments.",
            "NetworkVariables and currently-existing NetworkObjects",
            "are facts true right now, so NGO syncs them to anyone",
            "who connects. RPCs are one-time messages with nothing",
            "left over to hand a client who wasn't there to receive",
            "them originally.",
          ].join("\n"),
        },
        {
          prompt: [
            "In `OnNetworkSpawn`, which line is doing the actual",
            "catch-up work for a client connecting mid-session?",
          ].join("\n"),
          code: [
            "public override void OnNetworkSpawn()",
            "{",
            "    Health.OnValueChanged +=",
            "        HandleHealthChanged;",
            "    RefreshBar(Health.Value);",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "`RefreshBar(Health.Value)` — it reads the "
                + "CURRENT synced value and paints it immediately",
              correct: true,
              feedback: [
                "Exactly right. `Health.Value` already holds the",
                "server's real, current number by the time this",
                "line runs on a new client — NGO synced it before",
                "this method started. Painting the bar from that",
                "value is the catch-up, done in one line.",
              ].join("\n"),
            },
            {
              text: "The `+=` subscription — it retroactively fires "
                + "for every past change",
              correct: false,
              feedback: [
                "A `+=` subscription only arms a doorbell for",
                "changes from this moment forward (2-6, 5-3). It",
                "does nothing about changes that already happened",
                "before this client subscribed — that's exactly why",
                "the explicit `RefreshBar(Health.Value)` call on the",
                "next line is needed at all.",
              ].join("\n"),
            },
            {
              text: "`OnNetworkSpawn` itself, just by being a "
                + "network-era Start",
              correct: false,
              feedback: [
                "The method firing is what gives this code a chance",
                "to run — but the method itself does nothing about",
                "catching up on its own. It's specifically the line",
                "reading `Health.Value` and using it that produces",
                "the correct starting display.",
              ].join("\n"),
            },
            {
              text: "There isn't one — a client that joins "
                + "mid-session always starts the bar at zero",
              correct: false,
              feedback: [
                "That would mean a late joiner sees an incorrect",
                "health bar every single time, which defeats the",
                "whole point of a NetworkVariable. `RefreshBar",
                "(Health.Value)` exists precisely so the bar starts",
                "correct, not empty.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The subscription only covers future changes; it's the",
            "explicit read-and-paint of `Health.Value` that supplies",
            "the correct starting picture for a client who missed",
            "every earlier change. Whenever you read catch-up code,",
            "look for exactly this shape: subscribe for later,",
            "then manually apply the current value once, up front.",
          ].join("\n"),
        },
        {
          prompt: [
            "A player disconnects from a Foxfire session — not",
            "the host, just an ordinary client. What happens to",
            "their fox's NetworkObject?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "It despawns automatically on every remaining "
                + "machine, since it was owned by a connection "
                + "that no longer exists",
              correct: true,
              feedback: [
                "Right. A NetworkObject tied to a disconnected "
                + "client's ownership despawns on its own — nobody",
                "has to write cleanup code for the ordinary case of",
                "a player leaving.",
              ].join("\n"),
            },
            {
              text: "It stays in the scene forever, standing still, "
                + "until a script manually destroys it",
              correct: false,
              feedback: [
                "That would leave an abandoned fox cluttering every",
                "remaining player's camp after every disconnect —",
                "which isn't NGO's default behavior. The despawn on",
                "disconnect happens automatically, with no manual",
                "destroy call required.",
              ].join("\n"),
            },
            {
              text: "It transfers ownership to the host, who now "
                + "controls that fox",
              correct: false,
              feedback: [
                "This describes ownership TRANSFER (5-5's topic) for",
                "an object that keeps existing — not what happens on",
                "an ordinary disconnect, where the object tied to",
                "that connection despawns instead of changing hands.",
              ].join("\n"),
            },
            {
              text: "Nothing happens until the entire session "
                + "restarts",
              correct: false,
              feedback: [
                "The despawn happens right away, at the moment of",
                "disconnect — not deferred until some later restart",
                "event. Waiting that long would mean every remaining",
                "player stares at a frozen, ownerless fox for the",
                "rest of the session.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Ownership-tied despawn on disconnect is automatic:",
            "NGO removes the NetworkObjects that belonged to a",
            "connection once that connection is gone, so the",
            "remaining players' camp doesn't fill up with abandoned",
            "foxes. Pair that with",
            "`OnClientDisconnectCallback` for anything your OWN",
            "code needs to react to, like updating a roster.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes a feature where, if the host's "
              + "connection drops, the game picks one of the "
              + "remaining clients to become the new host and the "
              + "session just keeps running. What's the honest "
              + "assessment of this plan, using plain NGO?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "NGO doesn't provide host migration out of the "
                + "box — that behavior isn't something the AI "
                + "can just wire up with a guard or a callback",
              correct: true,
              feedback: [
                "Exactly the honesty this lesson insists on. Host",
                "migration is a real, hard problem, and Netcode for",
                "GameObjects doesn't ship a built-in way to hand",
                "authority to a new machine mid-session. Plan for",
                "the host disconnecting to mean the session ends,",
                "not silently self-heals.",
              ].join("\n"),
            },
            {
              text: "This is exactly what "
                + "`OnClientDisconnectCallback` is designed to "
                + "do automatically",
              correct: false,
              feedback: [
                "`OnClientDisconnectCallback` only notifies your",
                "code that someone left — it doesn't hand",
                "authoritative-server duties to anyone. Using it to",
                "log a disconnect is normal; expecting it to migrate",
                "the whole server role is asking it for something",
                "it was never built to provide.",
              ].join("\n"),
            },
            {
              text: "It's a simple guard to add — just check "
                + "IsHost before the disconnect and reassign it",
              correct: false,
              feedback: [
                "Guards like `IsServer`/`IsHost` answer \"who am I",
                "right now\" — they don't create a new authoritative",
                "server out of a client that never held any of the",
                "session's state. This is a genuinely hard",
                "architecture problem, not a missing `if` check.",
              ].join("\n"),
            },
            {
              text: "It already works this way by default in NGO 2.x",
              correct: false,
              feedback: [
                "It doesn't — this is precisely the assumption to",
                "catch and correct. If an AI's draft treats host",
                "loss as survivable by default, that's stale or",
                "over-optimistic thinking, not a description of",
                "what plain NGO actually does.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the lesson's second honesty rule. Host",
            "migration is a feature some multiplayer stacks build",
            "deliberately and carefully — NGO isn't one of them out",
            "of the box. The practical move is designing for the",
            "host disconnecting to be a clean, visible \"session",
            "ended\" moment, not chasing a migration feature plain",
            "NGO doesn't hand you.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate wants late joiners to see a short recap "
              + "of \"what happened before you got here\" — like "
              + "which waves already spawned. Given this lesson, "
              + "what's the right way to build that?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Keep the relevant facts in NetworkVariables "
                + "(like a wave counter) a late joiner can read on "
                + "connection, instead of trying to replay past RPCs",
              correct: true,
              feedback: [
                "Right. If \"three waves have already happened\" "
                + "needs to reach a late joiner, it has to live as",
                "state — a NetworkVariable they read the instant",
                "they connect — not as a backlog of RPCs waiting to",
                "be replayed, which NGO has no mechanism for at all.",
              ].join("\n"),
            },
            {
              text: "Store every RPC call in a list and replay them "
                + "in order the moment a new client's OnNetworkSpawn "
                + "runs",
              correct: false,
              feedback: [
                "NGO gives you no built-in list of past RPC calls to",
                "replay, and building one yourself is exactly the",
                "kind of manufactured complexity this lesson warns",
                "against. The information almost always fits more",
                "naturally as state anyway — a counter or a flag —",
                "which NGO already syncs for free.",
              ].join("\n"),
            },
            {
              text: "It can't be done — late joiners can never learn "
                + "anything about what happened before they connected",
              correct: false,
              feedback: [
                "It absolutely can be done — just not via replaying",
                "moments. Whatever fact matters (\"three waves have",
                "spawned\") can be tracked as state a late joiner",
                "reads immediately, which is the whole point of the",
                "state-vs-moments split, not a dead end.",
              ].join("\n"),
            },
            {
              text: "Have the host manually retype the recap in "
                + "chat every time someone new joins",
              correct: false,
              feedback: [
                "That works as a stopgap for a human, but it isn't",
                "a design — nothing about it scales or holds up when",
                "the host is busy fighting off a wave. The actual",
                "fix is making the recap data itself a",
                "NetworkVariable a late joiner reads automatically.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the takeaway put into practice: don't fight",
            "for a way to replay moments to a late joiner — convert",
            "whatever they need to know into state they can read",
            "the instant they connect. A wave counter, a",
            "`WaveInProgress` flag, a depleted-nodes list — any of",
            "these is a NetworkVariable NGO already knows how to",
            "hand a new client for free.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before asking your AI to \"catch a late joiner up on",
        "X,\" ask yourself whether X is state (a value that still",
        "exists right now) or a moment (something that happened",
        "once and passed). If it's a moment, the honest answer is",
        "\"convert it to state instead,\" not \"find a way to",
        "replay it.\"",
        "- When you read `OnNetworkSpawn` catch-up code, look for",
        "the same shape every time: subscribe for future changes,",
        "then separately read-and-apply the CURRENT value by",
        "hand. If only the subscription exists, a late joiner will",
        "start out wrong until the next change happens to fire.",
        "- Don't let an AI's draft quietly assume host migration",
        "works. Ask directly: \"what happens in this design if the",
        "host disconnects?\" If the answer isn't \"the session ends",
        "cleanly for everyone else,\" that's a gap to close before",
        "you ship, not after.",
        "- Treat reconnect behavior as a real design question, not",
        "an edge case to skip. Decide on purpose whether a dropped",
        "player comes back as their old fox or a fresh late",
        "joiner — and say so in your brief, instead of leaving your",
        "AI to guess.",
      ].join("\n"),
    },
  ],
};
