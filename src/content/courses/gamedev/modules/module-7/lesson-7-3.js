// Lesson 7-3 — Steam + NGO: The Transport Story
// Module 7: Steam: Shipping on the Platform
// Assumes 0-1..0-3, all of module 1-4, all of module 5 (5-1
// roles/authority, 5-2 NetworkManager/NetworkObject/
// NetworkBehaviour/guards/OnNetworkSpawn, 5-3 NetworkVariable,
// 5-4 RPCs, 5-5 ownership, 5-6 Spawn()), all of module 6
// (6-1 StartHost/StartClient/connection flow, 6-2 sync
// buckets, 6-3 server authority end to end, 6-4 late joiners,
// 6-5 host+client testing), and 7-1/7-2 (SteamAPI.Init/App ID,
// the Steamworks.NET dialect, the lobby-as-meeting-room idea,
// SteamMatchmaking lobby calls, the Foxfire LobbyPanel).
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every named
// symbol is a real, whitelisted API — SteamMatchmaking.
// CreateLobby/SetLobbyData/GetLobbyData/JoinLobby (explicitly
// whitelisted "SteamMatchmaking lobby calls"), NetworkManager.
// Singleton, NetworkConfig.NetworkTransport, StartHost(),
// StartClient(). The ONE thing deliberately left unnamed is the
// concrete Steam-flavored NetworkTransport class itself — the
// lesson states plainly, more than once, that the exact package
// and class name vary and that confirming it against the
// learner's installed package is the correct move, per rule 1.
// No legacy netcode spellings appear; this lesson has nothing
// to contrast them against, so none are introduced.
//
// Canon check: Foxfire Valley, foxes, LobbyPanel (7-2), 8-player
// cap (7-2, 6-1). No contradiction with 5-x/6-x: StartHost/
// StartClient (6-1) are unchanged, only what sits underneath
// them (the transport) is new information.

export default {
  id: "7-3",
  title: "Steam + NGO: The Transport Story",
  minutes: 24,
  objectives: [
    "Explain why NGO's default transport can't connect two "
      + "friends' machines without help",
    "Trace the full handoff: lobby data carries the host's "
      + "SteamID, the client reads it, then starts over a "
      + "Steam-socket transport",
    "Read StartHost()/StartClient() as unchanged, and the "
      + "transport underneath them as the part that's new",
    "Diagnose a connection failure as a lobby-half problem "
      + "or a transport-half problem",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Lesson 7-2 got a friend into your Foxfire lobby. They can",
        "see the player list, they can see \"host is ready,\" and",
        "then... nothing. No fox spawns. No NGO connection ever",
        "starts. That's not a bug — it's a gap nobody's closed yet.",
        "",
        "Back in module 6, you learned `NetworkManager.StartHost()`",
        "and `StartClient()` (6-1) as the moment a machine picks its",
        "role. What that lesson didn't dwell on: `StartClient()`",
        "needs to know *where* to connect. By default, NGO's",
        "transport wants an IP address and a port — the kind of",
        "thing you'd type into a router, not something a friend",
        "across the country can hand you over text. This lesson",
        "closes that gap: how a Steam lobby hands the connection",
        "off to NGO without either of you ever touching a router.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "The question this lesson answers",
      body: [
        "Your friend doesn't have a stable IP address, and asking",
        "them to forward a port on their router is how you lose a",
        "co-op night forever to tech support. So: if `StartClient()`",
        "needs an address, and addresses are the one thing neither",
        "of you can reliably hand each other, **what actually goes",
        "into that slot?** The answer is the whole lesson.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## What NGO sends and how it gets there are two separate jobs",
        "",
        "Everything you learned in module 5 — guards,",
        "NetworkVariables, RPCs — is about *what* gets sent, to whom,",
        "and when. None of that cares how the bytes physically",
        "travel between machines. That's a separate job, called a",
        "**transport**: the piece that actually opens a connection",
        "and moves data across it.",
        "",
        "NGO ships with a default transport built for the easy case:",
        "both machines know each other's IP address, and nothing's",
        "blocking the connection in between. That's fine on a LAN.",
        "It falls apart the moment your friend is on their own home",
        "network, behind a router that (correctly) refuses",
        "unsolicited incoming connections. Swap in a **Steam-flavored",
        "transport** instead, and only that one piece changes —",
        "everything you already know from module 5 keeps working",
        "exactly as written on top of it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Transport",
      body: [
        "A **transport** is the piece of NGO that opens the actual",
        "connection between machines and moves bytes across it —",
        "separate from *what* gets sent (that's NetworkVariables and",
        "RPCs, module 5). You set which transport to use on",
        "`NetworkManager.Singleton.NetworkConfig.NetworkTransport`",
        "before calling `StartHost()` or `StartClient()`. Everything",
        "built on top — your scripts, your NetworkBehaviours — has",
        "no idea which transport is underneath it, and doesn't need",
        "to.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Relay: Steam carries the packets so nobody forwards a port",
        "",
        "A Steam-flavored transport routes your game's traffic",
        "through Steam's own relay network (Valve calls it SDR —",
        "Steam Datagram Relay). Picture it like a video call app:",
        "neither side dials the other's home phone number. Both",
        "sides just call the *same service*, and that service",
        "carries the conversation between them. Neither of you",
        "opens anything on your router — the relay is already",
        "reachable, from anywhere, all the time.",
        "",
        "The identity that matters on a relay isn't an IP address —",
        "it's a **SteamID**, the same identity Steam already uses for",
        "friends and lobbies (7-1, 7-2). So the whole transport swap",
        "comes down to one substitution: instead of \"connect to this",
        "IP,\" it's \"connect to this SteamID,\" and Steam's relay",
        "handles getting the bytes there. That substitution is why a",
        "Steam lobby is exactly the right place to hand a SteamID",
        "from host to friend — which is the flow you're about to",
        "read in full.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "Names vary — read the config, don't memorize the class",
      body: [
        "There are a few community-maintained NGO transports that",
        "ride on Steam's relay, and which one your AI reaches for —",
        "and what it's called — genuinely varies by project and by",
        "which Steam wrapper you're using (Steamworks.NET vs",
        "Facepunch.Steamworks, 7-1). Don't memorize a class name from",
        "this lesson and expect it to match your installed package.",
        "The pattern below is stable across all of them: a SteamID",
        "goes in, a transport that speaks Steam's relay comes out.",
        "When your AI names a specific class, ask it to confirm that",
        "class actually exists in the package version you have",
        "installed — the exact honest move this course keeps",
        "teaching.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The whole handoff, assembled",
        "",
        "Here's every piece from 7-1, 7-2, and module 5-6 lined up",
        "into one sequence — the first time you've seen the full",
        "path from a lobby to a spawned fox. Read it as a sequence of",
        "events across two machines, not as compilable code; the",
        "method names are real Steamworks.NET/NGO calls, written the",
        "way you'd narrate them out loud.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "text",
      title: "From lobby to connected session",
      intro: [
        "Two machines, one sequence. The full listing stays on",
        "screen; each step moves the spotlight to the next event.",
      ].join("\n"),
      code: [
        "HOST clicks \"Host a Game\" in the LobbyPanel.",
        "-> SteamMatchmaking.CreateLobby(...) runs.",
        "-> Steam's servers create the lobby and hand back",
        "   a lobby ID. Nothing about NGO has happened yet --",
        "   this is still just a meeting room.",
        "",
        "HOST writes its own identity into that meeting room:",
        "-> SteamMatchmaking.SetLobbyData(lobbyId,",
        "     \"hostSteamID\", mySteamID.ToString());",
        "-> Now anyone who reads this lobby's data can find",
        "   out who the host is.",
        "",
        "HOST sets up the network session and starts it:",
        "-> NetworkManager.Singleton.NetworkConfig",
        "     .NetworkTransport is set to a Steam-flavored",
        "     transport component (exact class name varies",
        "     by package -- see the callout above).",
        "-> NetworkManager.Singleton.StartHost() runs.",
        "-> The host now listens for connections -- but over",
        "   Steam's relay, not a raw IP address.",
        "",
        "FRIEND sees the invite in the Steam overlay and",
        "clicks it.",
        "-> SteamMatchmaking.JoinLobby(lobbyId) runs.",
        "-> The friend is now inside the meeting room and can",
        "   read its whiteboard -- but still hasn't touched NGO.",
        "",
        "FRIEND reads the host's identity off the lobby:",
        "-> string hostId = SteamMatchmaking.GetLobbyData(",
        "     lobbyId, \"hostSteamID\");",
        "-> This is the ONE piece of data the whole handoff",
        "   depends on: the lobby's only job was carrying it.",
        "",
        "FRIEND points a matching transport at that identity",
        "and starts the client:",
        "-> NetworkManager.Singleton.NetworkConfig",
        "     .NetworkTransport is set the same way, configured",
        "     with the host identity read just above.",
        "-> NetworkManager.Singleton.StartClient() runs.",
        "",
        "NGO's own connection handshake (5-2) now runs over",
        "Steam's relay -- no IP typed in, no port forwarded,",
        "because Steam carried the packets the whole way.",
      ].join("\n"),
      steps: [
        {
          lines: [1, 5],
          title: "First: a meeting room, nothing more",
          text: [
            "`CreateLobby` is pure Steam, no NGO involved (7-2). It's",
            "worth saying again because it's the easiest wrong",
            "assumption to make: creating a lobby does NOT start a",
            "multiplayer session. It's a whiteboard on Steam's",
            "servers that both machines can read — that's all, so far.",
          ].join("\n"),
        },
        {
          lines: [7, 11],
          title: "The one write that matters: the host's identity",
          text: [
            "`SetLobbyData` is the same lobby-data call from 7-2, now",
            "doing the one job this whole lesson turns on: it stores",
            "the host's SteamID under a key, `\"hostSteamID\"`, so",
            "anyone in the lobby can look it up later. Nothing has",
            "connected yet — this is still just writing on the",
            "whiteboard.",
          ].join("\n"),
        },
        {
          lines: [13, 20],
          title: "The transport swap happens here",
          text: [
            "This is the one line that's different from 6-1's",
            "connection flow: before `StartHost()` runs, the",
            "`NetworkTransport` field gets pointed at a Steam-flavored",
            "transport instead of the default. `StartHost()` itself",
            "is the exact same call you read in 6-1 — it has no idea",
            "its truck just changed. The host is now reachable by",
            "SteamID, over Steam's relay, from anywhere.",
          ].join("\n"),
        },
        {
          lines: [22, 26],
          title: "Joining the lobby is still not joining the game",
          text: [
            "`JoinLobby` puts the friend inside the meeting room —",
            "same as the host creating it, this is Steam bookkeeping,",
            "not a network session. If you stopped reading here,",
            "you'd expect a fox to appear. It won't. Two more steps",
            "to go before NGO enters the picture at all.",
          ].join("\n"),
        },
        {
          lines: [28, 32],
          title: "The client reads the ONE fact it needs",
          text: [
            "`GetLobbyData` pulls the host's SteamID back out — the",
            "exact string the host wrote a few steps ago. This is the",
            "hinge of the entire lesson: a Steam lobby's entire job in",
            "this story is carrying one piece of data, an identity,",
            "from one machine to another. Everything before this was",
            "setup; everything after this uses what got carried.",
          ].join("\n"),
        },
        {
          lines: [34, 39],
          title: "Same transport swap, mirrored on the client",
          text: [
            "The friend's machine sets its own `NetworkTransport` to",
            "the matching Steam-flavored component, this time",
            "configured with the host's identity instead of an IP.",
            "Then `StartClient()` runs — again, the identical call",
            "from 6-1. Both machines have now done the same two",
            "moves: swap the transport, then call the Start method",
            "you already knew.",
          ].join("\n"),
        },
        {
          lines: [41, 43],
          title: "Where module 5 picks back up",
          text: [
            "From here, it's 5-2's connection handshake, running as",
            "written — approval checks, spawn, all of it. The only",
            "thing that changed in this whole lesson is what carries",
            "the bytes underneath. No IP was ever typed by a human,",
            "and no router was ever touched, because the relay was",
            "reachable the entire time.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "\"Lobby joined but the game never starts\" is genuinely hard",
        "to debug from one console, because the failure could be on",
        "either machine and either half of this story. Claude Code",
        "with the Unity MCP can enter play mode and read the console",
        "on a running instance for you — and with a second instance",
        "open for the client, you can ask it to check both: did the",
        "friend's console log a lobby join with no transport error,",
        "or does it show the transport itself failing to connect?",
        "That single question is exactly the lobby-half-or-",
        "transport-half split this lesson teaches.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where the video-call picture stops holding",
        "",
        "The relay analogy earns its keep for the big idea — nobody",
        "dials anybody's home address — but a video call app usually",
        "also falls back to a direct connection when it can, and",
        "hides that choice from you entirely. A Steam transport can",
        "do something similar under the hood (trying a more direct",
        "path before falling back to the full relay), but that",
        "decision lives inside the transport package, not in any",
        "code you write or read. For everything this lesson covers,",
        "you can treat \"goes through Steam's relay\" as the whole",
        "story — the seam only matters if you're ever debugging",
        "connection *quality*, which is a much later problem than",
        "the one this lesson solves: connecting at all.",
      ].join("\n"),
    },
    {
      type: "table",
      headers: ["Symptom", "Half", "First check"],
      rows: [
        [
          "Friend never sees the lobby, or the invite "
            + "button does nothing",
          "Lobby",
          "Confirm `CreateLobby` succeeded and the friend "
            + "is actually a Steam friend (7-1/7-2 territory).",
        ],
        [
          "Friend is in the lobby, sees the player list, "
            + "but no fox ever spawns",
          "Transport",
          "Is `NetworkTransport` actually set before "
            + "`StartHost()`/`StartClient()` runs, on BOTH "
            + "machines?",
        ],
        [
          "Client's console logs a transport or "
            + "connection error, not a lobby error",
          "Transport",
          "Was the SteamID read from lobby data actually "
            + "passed into the client's transport config?",
        ],
        [
          "`GetLobbyData(\"hostSteamID\")` returns an "
            + "empty string on the client",
          "Lobby",
          "Did the host's `SetLobbyData` call run — and "
            + "run BEFORE the friend could have read it?",
        ],
        [
          "Works for you and a friend on the same "
            + "Wi-Fi, fails for a friend elsewhere",
          "Transport",
          "You may still be on the default IP transport, "
            + "which only survives on a shared local network.",
        ],
      ],
      caption: "Every symptom here traces to one of two halves "
        + "— the lobby (Steam bookkeeping) or the transport "
        + "(the actual network connection).",
    },
    {
      type: "predict-output",
      lang: "text",
      code: [
        "// Console listing, client machine, after clicking",
        "// the invite in the Steam overlay:",
        "",
        "[Info] Joined Steam lobby 109775...42",
        "[Info] Read hostSteamID from lobby data: 765...19",
        "[Error] NetworkTransport is not set on the",
        "        NetworkManager. Cannot start client.",
      ].join("\n"),
      prompt: [
        "Reading this console output, which half of the story",
        "failed — the lobby half or the transport half?",
      ].join("\n"),
      choices: [
        {
          text: "The transport half — the lobby steps all "
            + "clearly succeeded",
          correct: true,
          feedback: [
            "Right. The two `[Info]` lines show the lobby half",
            "working perfectly: joined, and the SteamID was read",
            "successfully. The error is specifically about",
            "`NetworkTransport` not being set — that's the piece",
            "this lesson added on top of the lobby, and it's the",
            "one that's missing here.",
          ].join("\n"),
        },
        {
          text: "The lobby half — the SteamID never got read "
            + "correctly",
          correct: false,
          feedback: [
            "Look again at the second `[Info]` line: it logged the",
            "hostSteamID successfully. The lobby did its whole job —",
            "carrying that identity to the client. The failure comes",
            "one step later, in a completely different piece of code:",
            "the transport setup.",
          ].join("\n"),
        },
        {
          text: "Both halves — the lobby ID looks truncated too",
          correct: false,
          feedback: [
            "The `109775...42` and `765...19` are just this lesson",
            "shortening long SteamID/lobby-ID numbers for the page —",
            "not evidence of corruption. Nothing in the lobby lines",
            "signals a problem; the one explicit `[Error]` names",
            "`NetworkTransport`, a transport-half concern.",
          ].join("\n"),
        },
        {
          text: "Can't tell without seeing the host's console too",
          correct: false,
          feedback: [
            "The host's console would help confirm the fuller",
            "picture, but this client's own log already answers the",
            "question asked: it names the failure explicitly —",
            "`NetworkTransport is not set` — which is a transport-",
            "half symptom on its own.",
          ].join("\n"),
        },
      ],
      explanation: [
        "The two `[Info]` lines are the lobby half doing its full",
        "job: joined, and read the host's identity. The `[Error]`",
        "names the exact next piece — `NetworkTransport` — which is",
        "set on the `NetworkManager` before calling `StartClient()`,",
        "the step this lesson added. A lobby success followed by a",
        "transport error is the cleanest version of the split this",
        "lesson trains you to make on sight.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "Why can't two friends usually connect over NGO's",
            "default transport without extra setup?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The default transport expects an IP address, "
                + "and home routers block unsolicited incoming "
                + "connections",
              correct: true,
              feedback: [
                "Exactly. `StartClient()` needs somewhere to connect",
                "to, and the default transport's answer is an IP",
                "address and port. Home routers correctly refuse",
                "random incoming connections by default, which is",
                "why \"just forward a port\" is the classic — and",
                "painful — workaround this lesson replaces.",
              ].join("\n"),
            },
            {
              text: "NetworkVariables can't replicate over the "
                + "public internet",
              correct: false,
              feedback: [
                "NetworkVariables (5-3) replicate exactly the same",
                "way regardless of what carries the connection — a",
                "transport is the part underneath them. The problem",
                "this lesson solves is establishing the connection at",
                "all, not what happens once one exists.",
              ].join("\n"),
            },
            {
              text: "StartHost() and StartClient() only work on the "
                + "same machine",
              correct: false,
              feedback: [
                "Those calls (6-1) work across machines by design —",
                "that's the entire point of multiplayer. The",
                "obstacle is what they connect *through* by default:",
                "an IP-based transport that assumes an open, "
                + "reachable address.",
              ].join("\n"),
            },
            {
              text: "Steam lobbies replace StartHost()/StartClient() "
                + "entirely",
              correct: false,
              feedback: [
                "They don't replace them — the walkthrough calls",
                "both `StartHost()` and `StartClient()` exactly as",
                "written in 6-1. A lobby only carries the SteamID;",
                "NGO's own start-up calls are still what begin the",
                "session.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The default transport is built for the easy case:",
            "known IP addresses, no router in the way. Friends",
            "rarely have either, which is exactly the gap a",
            "Steam-flavored transport and its relay close.",
          ].join("\n"),
        },
        {
          prompt: [
            "In the assembled flow, what is the lobby's actual job",
            "in getting a friend connected?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Carrying the host's SteamID from the host's "
                + "machine to the friend's",
              correct: true,
              feedback: [
                "Right. Strip away everything else and that's the",
                "lobby's one load-bearing job in this story: the host",
                "writes an identity into the lobby's data, and the",
                "friend reads it back out. Every other lobby feature",
                "(player list, invites) is real, but this is the",
                "piece the transport handoff depends on.",
              ].join("\n"),
            },
            {
              text: "Opening the actual network connection between "
                + "the two machines",
              correct: false,
              feedback: [
                "That's the transport's job, not the lobby's.",
                "Joining a lobby (`JoinLobby`) puts a friend in a",
                "Steam meeting room — no network session exists yet.",
                "The connection only opens later, when the transport",
                "is set and `StartClient()` runs.",
              ].join("\n"),
            },
            {
              text: "Running the connection approval checks from 6-1",
              correct: false,
              feedback: [
                "Connection approval is NGO's own job, running as",
                "part of the handshake in 5-2/6-1, after the",
                "transport has connected. The lobby's job finishes",
                "earlier — handing over an identity — before NGO",
                "ever gets involved.",
              ].join("\n"),
            },
            {
              text: "Replicating NetworkVariables like CampHealth to "
                + "the new client",
              correct: false,
              feedback: [
                "NetworkVariable replication (5-3) is NGO's job once",
                "a session exists — nothing to do with Steam lobbies.",
                "The lobby's role is finished well before any",
                "NetworkVariable could replicate to anyone.",
              ].join("\n"),
            },
          ],
          explanation: [
            "It's tempting to think of the lobby as \"the connection,",
            "but lighter.\" It isn't — it's Steam bookkeeping whose",
            "only job in this flow is carrying one fact, the host's",
            "identity, to the machine that will need it to start the",
            "real NGO session.",
          ].join("\n"),
        },
        {
          prompt: [
            "What changes about `StartHost()` and `StartClient()` "
              + "when you switch to a Steam-flavored transport?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Nothing about the calls themselves — only what "
                + "NetworkTransport points to beforehand",
              correct: true,
              feedback: [
                "Correct. Both calls run exactly as written in 6-1.",
                "The transport swap is a separate step — setting",
                "`NetworkConfig.NetworkTransport` — that happens",
                "before either call. Neither method has any idea",
                "which transport is underneath it.",
              ].join("\n"),
            },
            {
              text: "They take a SteamID parameter instead of no "
                + "parameters",
              correct: false,
              feedback: [
                "Their signatures don't change. The SteamID is",
                "configured on the transport component beforehand —",
                "`StartHost()`/`StartClient()` themselves are called",
                "exactly the way 6-1 already showed you, no new",
                "arguments involved.",
              ].join("\n"),
            },
            {
              text: "You call StartHost() on both machines instead "
                + "of StartClient() on one",
              correct: false,
              feedback: [
                "The roles from 6-1 are unchanged: one machine calls",
                "`StartHost()`, the other calls `StartClient()`. The",
                "Steam layer only changes what each of those calls",
                "connects through, not who calls which one.",
              ].join("\n"),
            },
            {
              text: "They stop needing a NetworkManager",
              correct: false,
              feedback: [
                "The NetworkManager (5-2) is still exactly where",
                "both calls live, and still the one place",
                "`NetworkTransport` gets set. Nothing in this lesson",
                "removes it — it's the same conductor, just handed a",
                "different transport to conduct through.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the reassuring part of the whole lesson:",
            "everything you learned about StartHost/StartClient in",
            "6-1 still applies word for word. The only new step is",
            "upstream of both calls — pointing `NetworkTransport` at",
            "a Steam-flavored component instead of the default.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI writes the Steam transport swap using a class "
              + "called `SteamP2PTransport`. What's the right move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Ask it to confirm that class exists in the "
                + "package you actually installed",
              correct: true,
              feedback: [
                "Exactly the move this course keeps teaching. Names",
                "for Steam-flavored NGO transports genuinely vary",
                "across packages and wrappers, and an AI can state a",
                "plausible one with total confidence whether or not",
                "it matches what's in your project. Confirming",
                "against your installed package is the honest,",
                "fast check.",
              ].join("\n"),
            },
            {
              text: "Trust it — Steam transport class names are "
                + "standardized across NGO",
              correct: false,
              feedback: [
                "They're not. This lesson said so directly: which",
                "community transport your project uses, and what",
                "it's called, varies by package and by which Steam",
                "wrapper (7-1) you're on. A confident-sounding class",
                "name is not the same as a verified one.",
              ].join("\n"),
            },
            {
              text: "Rewrite it to use NGO's default IP transport "
                + "instead, since that name is guaranteed correct",
              correct: false,
              feedback: [
                "That sidesteps the actual problem this lesson",
                "solves: the default transport is exactly what fails",
                "for two friends without static IPs or forwarded",
                "ports. Swapping back to it isn't a fix, it's",
                "un-solving the lesson.",
              ].join("\n"),
            },
            {
              text: "Assume it's wrong and write the transport code "
                + "from scratch yourself",
              correct: false,
              feedback: [
                "Writing a transport from scratch is a much bigger",
                "undertaking than this problem calls for, and skips",
                "the far cheaper step: asking your AI to check the",
                "name against your installed package first. Verify",
                "before you reach for something this heavy.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This is the API-fidelity habit in miniature: an AI can",
            "say a class name with complete confidence and still be",
            "citing the wrong package's naming. The fix costs one",
            "question — \"does this class exist in the package I",
            "have installed?\" — not a rewrite.",
          ].join("\n"),
        },
        {
          prompt: [
            "A teammate says: \"my friend joined the lobby fine, "
              + "chatted in the player list, but clicking Ready "
              + "never spawns anyone — no errors on my side.\" "
              + "Where do you look first?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "The friend's own console, for a transport or "
                + "connection error your side wouldn't show",
              correct: true,
              feedback: [
                "Right instinct. \"Lobby worked, session never "
                + "started\" is this lesson's signature transport-"
                + "half symptom, and a transport failure on the "
                + "CLIENT'S machine often produces no error at all "
                + "on the host — because from the host's view, "
                + "nobody ever tried to connect. Check the console "
                + "that's actually missing the connection attempt.",
              ].join("\n"),
            },
            {
              text: "The NetworkVariable write permissions on "
                + "CampHealth",
              correct: false,
              feedback: [
                "NetworkVariable permissions (5-3) matter after a",
                "session exists and objects have spawned. Nothing",
                "spawned here at all — the symptom is upstream of",
                "any NetworkVariable ever getting the chance to",
                "matter.",
              ].join("\n"),
            },
            {
              text: "Whether the NetworkPrefabs list includes the "
                + "player prefab",
              correct: false,
              feedback: [
                "That's a real 5-6 failure mode, but it produces a",
                "connected session where spawning specifically fails",
                "— usually with a warning. Here there's no evidence a",
                "session ever connected in the first place, which",
                "points earlier, at the transport.",
              ].join("\n"),
            },
            {
              text: "The lobby's max-player setting from 7-2",
              correct: false,
              feedback: [
                "The friend already joined the lobby and appeared in",
                "the player list — the lobby half plainly worked. A",
                "max-player limit would have blocked the join itself,",
                "not shown up only after Ready is clicked.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The lobby succeeded (player list, chat) but the NGO",
            "session never started — that's squarely a transport-",
            "half symptom, and it can be nearly invisible from the",
            "host's side if the client's transport is what's failing",
            "to connect. Read the machine closest to the missing",
            "step.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When an AI writes Steam multiplayer code, ask it to name",
        "which half each piece belongs to: **lobby** (Steam",
        "bookkeeping — create, data, join) or **transport**",
        "(the actual network connection). That split is the fastest",
        "diagnostic you have.",
        "- Don't accept a specific transport class name on faith.",
        "Ask: \"does this class exist in the exact Steam-netcode",
        "package I have installed?\" — the names genuinely vary, and",
        "an AI will state a wrong one as confidently as a right one.",
        "- If a friend joins the lobby but never connects to the",
        "actual game, check whether `NetworkTransport` is really set",
        "— and set the *same* way — on both machines before",
        "`StartHost()`/`StartClient()` runs.",
        "- Remember `StartHost()`/`StartClient()` themselves never",
        "change. If your AI's \"fix\" for a Steam connection issue",
        "touches those calls instead of the transport setup above",
        "them, that's a sign it's solving the wrong half.",
      ].join("\n"),
    },
  ],
};
