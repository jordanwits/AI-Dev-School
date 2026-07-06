// Lesson 7-2 — Lobbies and Invites: Friends Find Each Other
// Module 7: Steam: Shipping on the Platform
// Assumes modules 0-6 and 7-1 only: MonoBehaviour lifecycle incl.
// Start (2-2), events/publisher-subscriber/+=/-= (2-6),
// NetworkBehaviour/OnValueChanged as a "replication doorbell"
// (5-2/5-3), the NGO connection flow — StartHost/StartClient/
// OnClientConnectedCallback (6-1), and 7-1's SteamManager/
// SteamAPI.Init()/SteamAPI.RunCallbacks()/the App ID/the two C#
// wrappers named (Steamworks.NET is this course's dialect).
// Module 5/6 NGO material is NOT reused as networking here — this
// lesson is explicitly BEFORE any NGO session exists; 7-3 is what
// connects a lobby to an actual NGO session. No RPC syntax, no
// NetworkVariable syntax appears in this lesson's code.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every
// Steamworks.NET symbol used is real: SteamMatchmaking.CreateLobby/
// SetLobbyData/GetLobbyData/JoinLobby, SteamFriends.
// ActivateGameOverlayInviteDialog, Callback<T>.Create,
// CallResult<T>.Create/.Set, LobbyCreated_t (.m_eResult/
// .m_ulSteamIDLobby), LobbyEnter_t (.m_ulSteamIDLobby),
// GameLobbyJoinRequested_t, ELobbyType.k_ELobbyTypeFriendsOnly,
// EResult.k_EResultOK, CSteamID, SteamAPICall_t. The one thing kept
// at pattern-level rather than typed exactly is which single field
// on GameLobbyJoinRequested_t a given Steamworks.NET version
// exposes the lobby's CSteamID as — the prose flags this openly and
// tells the reader to confirm the field name against their
// installed package, per API-fidelity rule 1. Every Debug.Log
// output shown is exact because it comes from Debug.Log calls we
// wrote ourselves, not from any live Steam response text.
//
// Canon check: Foxfire Valley, foxes, 2-8 co-op, 1-5's 8-slot
// LobbyPanel array, 6-1's "Foxfire caps at 8." LobbyPanel is used
// here as the canonical name
// for the lobby-screen MonoBehaviour, consistent with 1-5's
// reference to "the 8 lobby slots in LobbyPanel." No CampInventory/
// CampHealth/WaveSpawner content is relevant to this lesson.

export default {
  id: "7-2",
  title: "Lobbies and Invites",
  minutes: 26,
  objectives: [
    "Explain what a Steam lobby is and why it is not the same "
      + "thing as a connected multiplayer session",
    "Read Steamworks.NET's Callback<T> and CallResult<T> and "
      + "state which kind of event each one is built for",
    "Trace the full lobby lifecycle on the Foxfire LobbyPanel: "
      + "create, set data, invite, join, read data",
    "Predict the order Steam's callbacks fire in across two "
      + "players' machines during an invite",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "You wire up the SteamManager from lesson 7-1.",
        "`SteamAPI.Init()` returns `true`. Your console prints",
        "\"Steam init: True\" every time you press Play. You message",
        "a friend: \"got Steam working, come join!\" They open Foxfire",
        "Valley, and... there's no one to join. No lobby exists for",
        "them to find, no invite ever reached them, and nothing",
        "you've read so far explains how two separate copies of the",
        "game are even supposed to find each other in the first",
        "place.",
        "",
        "That's today's gap. Proving your identity to Steam (7-1) and",
        "actually finding a friend's game are two different problems,",
        "and Steam's answer to the second one is the **lobby**.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Lobby",
      body: [
        "A **lobby** is a small, temporary space on Steam's servers",
        "where players gather and exchange information *before* a",
        "match starts. It has a size limit, a visibility setting",
        "(public, friends-only, invite-only), and a handful of",
        "key-value pairs called **lobby data** that any member can",
        "read. Crucially, a lobby is not a network connection between",
        "game clients — it's closer to a shared whiteboard players",
        "gather around while they decide whether to actually start",
        "playing together.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A meeting room with a whiteboard, not the game itself",
        "",
        "Picture a meeting room booked before an actual meeting",
        "starts. People trickle in, someone writes the agenda on a",
        "whiteboard — *what are we here for, how many seats are",
        "left* — and everyone in the room can read that whiteboard.",
        "But nobody's actually working together yet. That only",
        "starts once the meeting itself begins, somewhere else",
        "entirely.",
        "",
        "A Steam lobby is that room, and its **lobby data** is the",
        "whiteboard: a map name, a game mode, whatever your game",
        "wants other members to see. Foxfire Valley's lobby writes",
        "which map is loaded so a browsing friend knows before they",
        "commit to joining. What the lobby does *not* do is put",
        "players' foxes in the same game world — that's a separate",
        "step, and it's the whole subject of lesson 7-3.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "Why this gets its own lesson before any actual connecting",
      body: [
        "It would be tempting to skip straight to \"how do two",
        "players end up in the same game,\" but that question hides",
        "two separate problems: *finding* each other, and then",
        "*connecting*. Lesson 6-1 already covered connecting — once",
        "a host calls `StartHost()` and a client calls",
        "`StartClient()`, you know that whole story. What 6-1 never",
        "explained is how a client learns *which address to connect",
        "to* in the first place. A lobby is the answer to exactly",
        "that missing piece — and it runs entirely through Steam,",
        "with no NGO session involved yet.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Steam talks back with a different kind of subscription",
        "",
        "In lesson 2-6 you read C# events: a script subscribes with",
        "`+=`, and its method runs whenever the publisher fires the",
        "event. Steamworks.NET's callback style is built on the same",
        "underlying idea — *tell me when something happens instead of",
        "me having to ask* — but it's written with two different",
        "tools, and telling them apart is the reading skill for this",
        "whole lesson.",
        "",
        "- **`Callback<T>`** is for something Steam can announce at",
        "any moment, on its own schedule, with no call of yours",
        "triggering it. You `Callback<T>.Create(handler)` once and it",
        "keeps firing for as long as your game runs.",
        "- **`CallResult<T>`** is for the *one* answer to a *specific*",
        "call you just made. An async Steamworks method hands you",
        "back a `SteamAPICall_t` — a claim ticket, not the answer",
        "itself — and you `CallResult<T>.Set(ticket, handler)` to be",
        "told once, exactly once, when that particular call resolves.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Callback<T> vs. CallResult<T>",
      body: [
        "Both wrap a Steam message type `T` and both require",
        "`SteamAPI.RunCallbacks()` to be pumped every frame (7-1's",
        "SteamManager already does this) before either one can ever",
        "fire. The difference is what triggers them: a `Callback<T>`",
        "fires for *any* matching event Steam sends, unprompted —",
        "think of it like a standing subscription. A `CallResult<T>`",
        "is tied to one `SteamAPICall_t` ticket from one call you",
        "made, and fires exactly once for *that* call's result — more",
        "like a receipt you're waiting to get stamped, not an open",
        "subscription.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's the Foxfire `LobbyPanel` — the MonoBehaviour behind",
        "the lobby screen — reading both flavors side by side. It",
        "walks the whole lifecycle your brief calls for: create a",
        "lobby, write lobby data onto it, invite a friend through the",
        "Steam overlay, and read the data back once someone joins.",
        "Notice the shape before the detail: two `CallResult` fields,",
        "one `Callback` field, all three wired up once in `Start`.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "LobbyPanel: create, invite, join, read",
      intro: [
        "One script, four stages of the lobby lifecycle, and two",
        "different Steam callback shapes doing the notifying. Read",
        "it once for shape, then follow the steps — several jump",
        "between two different players' machines on purpose.",
      ].join("\n"),
      code: [
        "using Steamworks;",
        "using UnityEngine;",
        "",
        "public class LobbyPanel : MonoBehaviour",
        "{",
        "    private CallResult<LobbyCreated_t> "
          + "lobbyCreatedResult;",
        "    private CallResult<LobbyEnter_t> lobbyEnterResult;",
        "    private Callback<GameLobbyJoinRequested_t> "
          + "joinCallback;",
        "",
        "    private void Start()",
        "    {",
        "        lobbyCreatedResult = "
          + "CallResult<LobbyCreated_t>.Create(",
        "            OnLobbyCreated);",
        "        lobbyEnterResult = "
          + "CallResult<LobbyEnter_t>.Create(",
        "            OnLobbyEntered);",
        "        joinCallback = "
          + "Callback<GameLobbyJoinRequested_t>.Create(",
        "            OnJoinRequested);",
        "    }",
        "",
        "    public void OnCreateLobbyButtonPressed()",
        "    {",
        "        SteamAPICall_t handle = "
          + "SteamMatchmaking.CreateLobby(",
        "            ELobbyType.k_ELobbyTypeFriendsOnly, 8);",
        "        lobbyCreatedResult.Set(handle);",
        "    }",
        "",
        "    private void OnLobbyCreated(",
        "        LobbyCreated_t result, bool ioFailure)",
        "    {",
        "        if (ioFailure ||",
        "            result.m_eResult != EResult.k_EResultOK)",
        "        {",
        "            Debug.Log(\"Lobby creation failed.\");",
        "            return;",
        "        }",
        "        CSteamID lobbyId =",
        "            new CSteamID(result.m_ulSteamIDLobby);",
        "        SteamMatchmaking.SetLobbyData(",
        "            lobbyId, \"map\", \"FoxfireValley\");",
        "        Debug.Log(\"Lobby created: \" + lobbyId);",
        "    }",
        "",
        "    public void OnInviteButtonPressed(CSteamID lobbyId)",
        "    {",
        "        SteamFriends.ActivateGameOverlayInviteDialog(",
        "            lobbyId);",
        "    }",
        "",
        "    private void OnJoinRequested(",
        "        GameLobbyJoinRequested_t data)",
        "    {",
        "        SteamAPICall_t handle = SteamMatchmaking",
        "            .JoinLobby(data.m_steamIDLobby);",
        "        lobbyEnterResult.Set(handle);",
        "    }",
        "",
        "    private void OnLobbyEntered(",
        "        LobbyEnter_t result, bool ioFailure)",
        "    {",
        "        CSteamID lobbyId =",
        "            new CSteamID(result.m_ulSteamIDLobby);",
        "        string map = SteamMatchmaking.GetLobbyData(",
        "            lobbyId, \"map\");",
        "        Debug.Log(\"Joined lobby, map is \" + map);",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [6, 8],
          title: "Three slots, waiting for three different Steam replies",
          text: [
            "Two `CallResult` fields and one `Callback` field, all",
            "declared before any method touches them. `T` here is",
            "always a specific Steam message struct —",
            "`LobbyCreated_t`, `LobbyEnter_t`,",
            "`GameLobbyJoinRequested_t` — the same \"labeled",
            "container\" reading habit from `List<T>` back in module",
            "1, just holding a handler instead of a value.",
          ].join("\n"),
        },
        {
          lines: [10, 18],
          title: "Wiring up before anything can happen",
          text: [
            "`Start()` creates all three at once — this has to",
            "happen before any button gets clicked, the same",
            "discipline as subscribing early in 6-1's `OnEnable`.",
            "`CallResult<LobbyCreated_t>.Create(OnLobbyCreated)`",
            "doesn't fire anything by itself; it just readies a slot",
            "that a later `.Set(...)` call will attach to a specific",
            "ticket.",
          ].join("\n"),
        },
        {
          lines: [20, 25],
          title: "Stage 1: create the room, and hold the claim ticket",
          text: [
            "`SteamMatchmaking.CreateLobby(...)` asks Steam for a",
            "friends-only lobby capped at 8, matching 1-5's 8-slot",
            "cap on `LobbyPanel`. It returns a",
            "`SteamAPICall_t` — a ticket, not a lobby — immediately,",
            "with no lobby actually created yet. Line 24 hands that",
            "ticket to `lobbyCreatedResult.Set(...)`, which is what",
            "actually connects it to `OnLobbyCreated` down below.",
          ].join("\n"),
        },
        {
          lines: [27, 41],
          title: "The CallResult fires — check it before trusting it",
          text: [
            "This runs once, whenever Steam resolves that one",
            "ticket. The guard on lines 30-31 is the honest habit",
            "worth copying: a `CallResult<T>` handler always takes a",
            "second `bool` (`ioFailure`) alongside the result struct,",
            "and the struct itself usually carries an `EResult` field",
            "— check both before trusting the data. Only past that",
            "guard does line 39 write `\"map\"` onto the lobby as",
            "lobby data anyone in it can read.",
          ].join("\n"),
        },
        {
          lines: [43, 47],
          title: "Stage 3: invite, with no callback at all",
          text: [
            "`ActivateGameOverlayInviteDialog(lobbyId)` just opens",
            "Steam's own overlay UI, letting the player pick a friend",
            "to invite. Notice what's missing: no `Callback`, no",
            "`CallResult`, nothing. This line doesn't tell you whether",
            "an invite was ever sent or accepted — it only opens the",
            "picker. Whatever happens next happens on somebody else's",
            "machine entirely.",
          ].join("\n"),
        },
        {
          lines: [49, 51],
          title: "A different machine, a different kind of callback",
          text: [
            "This is where a `Callback<T>` earns its keep over a",
            "`CallResult<T>`. `OnJoinRequested` fires on the",
            "*invited friend's* machine, whenever Steam tells them",
            "\"you've been asked to join a game\" — from accepting the",
            "overlay invite, or clicking a friend's \"Join Game\" link.",
            "Nobody on this machine called a method to trigger it;",
            "Steam announced it on its own, which is exactly why a",
            "recurring `Callback<T>` fits here and a one-shot",
            "`CallResult<T>` wouldn't.",
          ].join("\n"),
        },
        {
          lines: [52, 55],
          title: "The friend's own request kicks off a fresh ticket",
          text: [
            "Reacting to that announcement, the friend's own code",
            "calls `SteamMatchmaking.JoinLobby(...)`, which returns",
            "its own fresh `SteamAPICall_t` — a new ticket, separate",
            "from the host's `OnLobbyCreated` one entirely. Line 54",
            "hands it to `lobbyEnterResult`, exactly the same pattern",
            "as stage 1, just for a different Steam message type.",
          ].join("\n"),
        },
        {
          lines: [57, 65],
          title: "Stage 4, on the friend's machine: read the whiteboard",
          text: [
            "`OnLobbyEntered` fires once, on the friend's machine,",
            "once their `JoinLobby` ticket resolves. Line 62's",
            "`GetLobbyData(lobbyId, \"map\")` reads the exact key the",
            "host wrote back in `OnLobbyCreated` — a plain,",
            "synchronous read of data already sitting on the lobby,",
            "no callback needed for that part. The friend now knows",
            "the map before a single NGO session has been touched.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "tip",
      title: "The Claude Code way",
      body: [
        "An invite bug is a two-*player* problem before it's a",
        "two-console one — you need a real second Steam account to",
        "even trigger `OnJoinRequested`. Claude Code with the Unity",
        "MCP can run two separate Editor instances side by side and",
        "read both consoles at once, so \"did the host's",
        "`OnLobbyCreated` fire before the friend's",
        "`OnJoinRequested`, or did the invite silently do nothing?\"",
        "becomes something you can watch on both logs simultaneously",
        "instead of relaying screenshots back and forth with a",
        "friend over chat.",
      ].join("\n"),
    },
    {
      type: "predict-output",
      lang: "csharp",
      code: [
        "// On the HOST's machine:",
        "SteamMatchmaking.CreateLobby(",
        "    ELobbyType.k_ELobbyTypeFriendsOnly, 8);",
        "// ...a moment later, Steam resolves the ticket:",
        "private void OnLobbyCreated(",
        "    LobbyCreated_t result, bool ioFailure)",
        "{",
        "    Debug.Log(\"A: lobby created\");",
        "}",
        "",
        "// The host clicks Invite; a friend accepts it from",
        "// their own Steam overlay. On the FRIEND's machine:",
        "private void OnJoinRequested(",
        "    GameLobbyJoinRequested_t data)",
        "{",
        "    Debug.Log(\"B: friend's overlay says join\");",
        "    SteamMatchmaking.JoinLobby(data.m_steamIDLobby);",
        "}",
        "// ...a moment later, still on the FRIEND's machine:",
        "private void OnLobbyEntered(",
        "    LobbyEnter_t result, bool ioFailure)",
        "{",
        "    Debug.Log(\"C: friend is in the lobby\");",
        "}",
      ].join("\n"),
      prompt: [
        "The host creates a lobby, then invites a friend, who",
        "accepts from their Steam overlay. Across both machines,",
        "in what order do `A`, `B`, and `C` actually print?",
      ].join("\n"),
      choices: [
        {
          text: "`A` (host), then `B` (friend), then `C` (friend)",
          correct: true,
          feedback: [
            "Right. `A` has to come first — there's no lobby to",
            "invite anyone to until `OnLobbyCreated` fires on the",
            "host. `B` only fires on the friend's machine once they",
            "accept the invite from their overlay, and `C` can only",
            "follow `B`, since it's the result of the very",
            "`JoinLobby(...)` call `B`'s own handler makes.",
          ].join("\n"),
        },
        {
          text: "`A`, `C`, `B` — joining happens before the request "
            + "that triggers it",
          correct: false,
          feedback: [
            "`OnLobbyEntered` (`C`) is the result of the",
            "`JoinLobby(...)` call made *inside* `OnJoinRequested`",
            "(`B`) — it can't fire before the call that creates its",
            "own ticket. `B` has to run first, or there's no join in",
            "flight for `C` to ever report on.",
          ].join("\n"),
        },
        {
          text: "`B`, `A`, `C` — the friend's invite request happens "
            + "before the host even finishes creating the lobby",
          correct: false,
          feedback: [
            "There's nothing to invite anyone to until a lobby",
            "exists. `OnJoinRequested` only fires after the friend",
            "accepts an invite to an *already-created* lobby, so",
            "`A` — the host's own creation callback — is",
            "structurally first.",
          ].join("\n"),
        },
        {
          text: "All three print on the host's machine, since the "
            + "host started the whole process",
          correct: false,
          feedback: [
            "`OnJoinRequested` and `OnLobbyEntered` fire on whichever",
            "machine actually calls `JoinLobby` — the friend's,",
            "triggered by their own overlay accepting an invite. The",
            "host's console only ever sees `A`; `B` and `C` are the",
            "friend's own callbacks firing locally on their machine.",
          ].join("\n"),
        },
      ],
      explanation: [
        "Each event is a precondition for the next, across two",
        "separate machines. `A` fires on the host because creating",
        "a lobby is the very first thing that has to succeed. `B`",
        "fires later, and only on the friend's machine, because",
        "Steam announces the join request there the instant they",
        "accept the invite — nobody had to ask for that one, which",
        "is exactly the `Callback<T>` shape. `C` follows `B`",
        "because it's the one-shot `CallResult<T>` answer to the",
        "`JoinLobby(...)` ticket `B`'s own code just requested.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Where \"in the lobby\" stops meaning \"in the game\"",
        "",
        "Trace what actually exists once `OnLobbyEntered` logs `C`.",
        "The friend knows the map name. Steam knows both players are",
        "in the same lobby. And yet: no `NetworkManager` has run,",
        "nobody has called `StartHost()` or `StartClient()`, and",
        "there isn't a single fox standing anywhere. Everything",
        "lesson 6-1 taught about the connection flow — start,",
        "approval, spawn, callback — hasn't even begun.",
        "",
        "That gap is exactly why this lesson keeps saying \"lobby,",
        "not connection.\" A lobby is Steam's shared whiteboard for",
        "finding each other and agreeing on basics; it runs entirely",
        "through Steam's servers and has nothing to do with NGO. The",
        "moment where a lobby actually *becomes* a live multiplayer",
        "session — where the host's address gets handed to the",
        "friend and 6-1's connection flow finally kicks off — is",
        "lesson 7-3's whole subject. Hold onto today's four stages;",
        "7-3 picks up from exactly where `OnLobbyEntered` leaves off.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "warning",
      title: "The exact field name on GameLobbyJoinRequested_t can drift",
      body: [
        "Every API in this lesson is real Steamworks.NET, checked",
        "against the ground truth in docs/GAMEDEV-ADDENDUM.md — with",
        "one honest exception. `GameLobbyJoinRequested_t` carries the",
        "lobby's `CSteamID` on a field, shown here as",
        "`data.m_steamIDLobby`, but exact field naming on this",
        "particular struct has shifted across Steamworks.NET",
        "releases. Read the *pattern* — a `Callback<T>` handing you",
        "the lobby to join — and have your AI confirm the live field",
        "name against whatever version is actually installed in your",
        "project before you type it from memory.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What is a Steam lobby, most precisely?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A small shared space on Steam's servers where "
                + "players gather and exchange data before a match "
                + "starts",
              correct: true,
              feedback: [
                "Right. A lobby is Steam's own service for players to",
                "find each other and agree on basics — size, map,",
                "visibility — entirely separate from any actual",
                "network connection between game clients.",
              ].join("\n"),
            },
            {
              text: "The live multiplayer session where players' "
                + "characters exist together",
              correct: false,
              feedback: [
                "That's the NGO session from modules 5-6 — started",
                "with `StartHost()`/`StartClient()` (6-1) — and it's",
                "a separate thing a lobby merely leads into. A lobby",
                "can be full of members with zero foxes spawned",
                "anywhere.",
              ].join("\n"),
            },
            {
              text: "A synonym for the NetworkManager",
              correct: false,
              feedback: [
                "`NetworkManager` (5-2, 6-1) runs the NGO connection",
                "flow and has nothing to do with Steam directly. A",
                "lobby is a Steam concept that exists and can be full",
                "before any `NetworkManager` call has even run.",
              ].join("\n"),
            },
            {
              text: "The UI screen where players customize their fox",
              correct: false,
              feedback: [
                "A lobby is the underlying Steam concept — a shared",
                "space with data and members — not a specific UI",
                "screen. `LobbyPanel` is the *script* in this lesson",
                "that reads and writes a lobby, but the lobby itself",
                "lives on Steam's servers.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The core distinction this lesson exists to draw: a",
            "lobby is where players find each other and agree on",
            "basics through Steam. Nothing about spawning a fox or",
            "starting an NGO session is part of that job — that's",
            "the very next lesson.",
          ].join("\n"),
        },
        {
          prompt: [
            "Reading `LobbyPanel`, why is `OnJoinRequested` a "
              + "`Callback<T>` instead of a `CallResult<T>`?",
          ].join("\n"),
          code: [
            "private Callback<GameLobbyJoinRequested_t>",
            "    joinCallback;",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "It reacts to something Steam announces on its own "
                + "schedule, not the result of one call this script made",
              correct: true,
              feedback: [
                "Exactly. Nothing in `LobbyPanel` calls a method to",
                "request that a friend accept an invite — Steam",
                "announces it the moment they do, unprompted. That",
                "\"could happen any time, not tied to my own call\"",
                "shape is what `Callback<T>` is for.",
              ].join("\n"),
            },
            {
              text: "Because it only fires once, ever, for the whole "
                + "game",
              correct: false,
              feedback: [
                "It's the opposite — a `Callback<T>` can fire",
                "repeatedly, every time a matching Steam message",
                "arrives, for as long as the game runs. A `CallResult<T>`",
                "is the one that fires exactly once, tied to a single",
                "call's ticket.",
              ].join("\n"),
            },
            {
              text: "Because GameLobbyJoinRequested_t doesn't carry any "
                + "useful data",
              correct: false,
              feedback: [
                "It does — the walkthrough's `OnJoinRequested` reads",
                "`data.m_steamIDLobby` right off it to know which lobby",
                "to join. Which callback shape to use is about what",
                "triggers the event, not whether the struct carries",
                "data.",
              ].join("\n"),
            },
            {
              text: "Because it runs on the same machine that created "
                + "the lobby",
              correct: false,
              feedback: [
                "It actually runs on a *different* machine — the",
                "invited friend's, not the host's. Which machine it",
                "runs on isn't what decides `Callback<T>` vs.",
                "`CallResult<T>`; whether the event is unprompted",
                "versus tied to one specific call is.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The dividing question is always \"did my own code just",
            "make a specific call I'm waiting on, or could this",
            "arrive at any moment regardless of what I called?\"",
            "`OnJoinRequested` is squarely the second case — Steam",
            "delivers it whenever a friend acts on an invite,",
            "independent of anything `LobbyPanel` itself just ran.",
          ].join("\n"),
        },
        {
          prompt: [
            "In `OnLobbyCreated`, what do the `ioFailure` and "
              + "`m_eResult` checks on lines 4-5 guard against?",
          ].join("\n"),
          code: [
            "private void OnLobbyCreated(",
            "    LobbyCreated_t result, bool ioFailure)",
            "{",
            "    if (ioFailure ||",
            "        result.m_eResult != EResult.k_EResultOK)",
            "    {",
            "        Debug.Log(\"Lobby creation failed.\");",
            "        return;",
            "    }",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "Trusting a lobby result that actually failed, "
                + "before writing lobby data or logging success",
              correct: true,
              feedback: [
                "Right. A `CallResult<T>` handler always hands back a",
                "second `bool` alongside the struct, and the struct",
                "itself usually carries a result code — checking both",
                "before acting is what stops a failed create from",
                "silently being treated as a working lobby.",
              ].join("\n"),
            },
            {
              text: "Making sure the friend actually accepted the "
                + "invite",
              correct: false,
              feedback: [
                "Invite acceptance is a completely separate event —",
                "`GameLobbyJoinRequested_t`, on the friend's machine.",
                "`OnLobbyCreated` only reports whether the *creation*",
                "of the lobby itself succeeded, before any invite has",
                "even been sent.",
              ].join("\n"),
            },
            {
              text: "Preventing SteamAPI.RunCallbacks() from being "
                + "called twice",
              correct: false,
              feedback: [
                "`RunCallbacks()` runs once per frame regardless, from",
                "the SteamManager in 7-1 — this method has no control",
                "over that. The guard here is purely about trusting or",
                "rejecting the result of one specific `CreateLobby` call.",
              ].join("\n"),
            },
            {
              text: "Checking whether the lobby is full",
              correct: false,
              feedback: [
                "Lobby capacity was already set as `8` in the",
                "`CreateLobby(...)` call itself — this check runs",
                "immediately after creation, before anyone but the host",
                "is even in it, so there's no fullness to check yet.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A `CallResult<T>` handler's job includes verifying its",
            "own success before doing anything with the data — the",
            "`bool` and the result code are there precisely so a",
            "failed async call doesn't get treated as if it worked.",
            "Skipping this check is a corner AI-written Steam code",
            "cuts constantly.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your teammate says: \"I created a lobby and invited my "
              + "friend through the overlay — they accepted, and my "
              + "own console shows `OnLobbyCreated` fired fine. But "
              + "there's still no fox in the game for either of us.\" "
              + "What's the most accurate read of what's happened so "
              + "far?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Nothing is wrong yet — the lobby lifecycle "
                + "finished exactly as designed, and starting the "
                + "actual NGO session is a separate step this lesson "
                + "doesn't cover",
              correct: true,
              feedback: [
                "Exactly right, and it's the honesty this whole "
                  + "lesson is building toward. A completed lobby "
                  + "lifecycle was never supposed to spawn a fox by "
                  + "itself — that requires an NGO session (6-1), and "
                  + "connecting a lobby to one is lesson 7-3's job, "
                  + "not a bug in anything covered here.",
              ].join("\n"),
            },
            {
              text: "The player prefab must not be assigned in the "
                + "NetworkManager's settings",
              correct: false,
              feedback: [
                "That's a real failure mode — but it's 6-1's spawn",
                "stage, which only matters once an NGO session exists.",
                "Nothing in this scenario mentions `StartHost()` or",
                "`StartClient()` ever running, so there's no session",
                "yet for a player prefab to spawn into.",
              ].join("\n"),
            },
            {
              text: "OnLobbyEntered must have failed silently on the "
                + "friend's machine",
              correct: false,
              feedback: [
                "Nothing in the report suggests that — the friend",
                "accepted and everything described completed. The gap",
                "isn't a failure inside the lobby lifecycle at all;",
                "it's that the lobby lifecycle was never meant to",
                "start an NGO session by itself.",
              ].join("\n"),
            },
            {
              text: "SteamMatchmaking.CreateLobby needs a larger "
                + "player count than 8",
              correct: false,
              feedback: [
                "Foxfire's 8-player cap (1-5, 6-1) isn't the issue —",
                "only two players are involved here, well under any",
                "limit. The missing piece is an entire connection",
                "step, not a capacity number.",
              ].join("\n"),
            },
          ],
          explanation: [
            "This scenario is this lesson's central honesty check",
            "made concrete: a perfectly working lobby produces no",
            "gameplay by itself, on purpose. \"In the lobby\" and \"in",
            "the game\" are genuinely different states, and the bridge",
            "between them — handing off to an actual NGO session — is",
            "explicitly next, in lesson 7-3.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When your AI writes Steam networking code, ask which",
        "shape each callback is and why: \"is this a `Callback<T>`",
        "because Steam can send it any time, or a `CallResult<T>`",
        "tied to one call I just made?\" If the answer doesn't match",
        "the code, something's likely wired wrong.",
        "- Push back the moment \"lobby\" and \"connected\" get used",
        "interchangeably. Ask directly: \"does this lobby code ever",
        "call `StartHost()` or `StartClient()`?\" If not, you're",
        "still in the meeting room, not the game.",
        "- For any `CallResult<T>` handler, check that it actually",
        "reads its `ioFailure` bool and result code before trusting",
        "the data — ask your AI to point at where it checks, or add",
        "the guard if it's missing.",
        "- When an invite seems to silently do nothing, remember",
        "the split machines: `ActivateGameOverlayInviteDialog` runs",
        "on the host with no callback at all, while",
        "`GameLobbyJoinRequested_t` only ever fires on the invited",
        "friend's machine — you'll need to see both consoles to",
        "know which half actually broke.",
      ].join("\n"),
    },
  ],
};
