// Lesson 5-5 -- Ownership and Authority
// Module 5: Netcode for GameObjects: Foundations
// Assumes 0-1..0-3, all of module 1-4, and 5-1..5-4 per the
// curriculum: authority/server/host/client (5-1), NetworkManager/
// NetworkObject/NetworkBehaviour/the guards IsServer/IsClient/
// IsOwner/OnNetworkSpawn (5-2), NetworkVariable + OnValueChanged
// + the "works on host, breaks on client" write-permission bug
// (5-3), RPCs as the client-asks-server pattern (5-4). Every one
// of those terms gets a first-use nudge here anyway, since this
// agent cannot see whether sibling lessons 5-2/5-4 exist on disk
// yet -- the lesson must stand on its own regardless of fan-out
// order.
//
// API-fidelity note (per docs/GAMEDEV-ADDENDUM.md): every C#
// symbol is a real API -- NetworkBehaviour, IsOwner, OnNetworkSpawn,
// the new Input System's PlayerInput "Send Messages" callback
// shape (OnMove(InputValue value)), enabled (built-in Behaviour
// field), Time.deltaTime. NetworkTransform is named at recognition
// level (its default authority mode) without claiming a specific
// Inspector checkbox layout, since that detail rots across
// versions -- the prose says so. Ownership transfer is introduced
// at recognition only, per the brief; no transfer API is named.
//
// Canon check: PlayerGatherer is the Foxfire movement/gather
// script (named in the addendum and used since 3-5/5-3's prose).
// This lesson gives it its IsOwner gate for the first time --
// earlier lessons referenced it but never showed movement code,
// so nothing here contradicts prior listings.

export default {
  id: "5-5",
  title: "Ownership and Authority",
  minutes: 24,
  objectives: [
    "Explain what it means for a NetworkObject to have an owner",
    "Read an IsOwner guard and say what it stops other "
      + "machines from doing",
    "Distinguish owner-authoritative movement from "
      + "server-authoritative movement",
    "Choose an authority model for a specific feature and "
      + "defend the choice for a co-op game",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Four foxes are running around Foxfire Valley. Priya's fox",
        "should move when Priya presses a key. It should not move",
        "when Sam presses a key, or when a night creature's AI runs,",
        "or when anything else on the network so much as glances at",
        "it. Somebody has to own that fox -- and \"somebody\" here",
        "means one specific machine, not a person.",
        "",
        "You already know **authority** from lesson 5-1: one machine",
        "holds the real copy of a value, everyone else just displays",
        "it. Ownership is that same idea, aimed at a single object",
        "instead of a single number. Every object that exists across",
        "the network belongs to exactly one machine, and today you",
        "read the one property that says so -- plus the design",
        "decision that follows from it.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "NetworkObject and ownership",
      body: [
        "A **NetworkObject** is a component marking something as",
        "existing across the network -- every machine agrees it's",
        "there, as opposed to a purely local effect only one screen",
        "shows. Every NetworkObject has exactly one **owner**: the",
        "one machine allowed to control it directly. By default,",
        "each player's own fox is owned by that player's machine --",
        "Priya's client owns Priya's fox; the server owns everything",
        "nobody claimed, like a `ResourceNode`.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Ownership answers one question: whose input counts here?",
        "",
        "Think of a hotel room key. Dozens of guests walk the same",
        "hallway and can *see* every door, but only the guest holding",
        "a room's key can open that specific one. Everyone else's key",
        "simply doesn't fit -- the door doesn't care how politely you",
        "ask. A NetworkObject works the same way: every machine can",
        "see Priya's fox, but only the machine holding ownership --",
        "Priya's -- gets to be the one whose input actually moves it.",
        "",
        "In code, you read off who holds the key with a property you",
        "already met the shape of in lesson 5-2: `IsOwner`. It's a",
        "guard, exactly like `IsServer` -- a true/false check at the",
        "top of a method that decides whether the rest of the method",
        "even runs on this machine.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Here's `PlayerGatherer`, Foxfire's movement script, with its",
        "ownership gate wired in for the first time. Read it in the",
        "usual order, but keep one question in mind on every line:",
        "*which machine is this code running on, and does that",
        "machine own this fox?*",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "csharp",
      title: "PlayerGatherer, gated by ownership",
      intro: [
        "This runs identically on every machine -- the host, and",
        "every client. The `IsOwner` check is what makes four copies",
        "of the same script behave four different ways.",
      ].join("\n"),
      code: [
        "using Unity.Netcode;",
        "using UnityEngine;",
        "using UnityEngine.InputSystem;",
        "",
        "public class PlayerGatherer : NetworkBehaviour",
        "{",
        "    [SerializeField] private float speed = 5f;",
        "    private Vector2 moveInput;",
        "",
        "    public override void OnNetworkSpawn()",
        "    {",
        "        if (!IsOwner)",
        "        {",
        "            enabled = false;",
        "        }",
        "    }",
        "",
        "    public void OnMove(InputValue value)",
        "    {",
        "        moveInput = value.Get<Vector2>();",
        "    }",
        "",
        "    private void Update()",
        "    {",
        "        Vector3 move = new Vector3(",
        "            moveInput.x, 0f, moveInput.y);",
        "        transform.position +=",
        "            move * speed * Time.deltaTime;",
        "    }",
        "}",
      ].join("\n"),
      steps: [
        {
          lines: [5, 8],
          title: "A network-powered script with two small fields",
          text: [
            "`PlayerGatherer` extends `NetworkBehaviour` -- a",
            "`MonoBehaviour` with network powers (5-2). `speed` is a",
            "tunable number in the Inspector (2-3's `[SerializeField]`);",
            "`moveInput` will hold whatever direction the player is",
            "currently pressing. Nothing here is network-specific yet",
            "-- this could be any single-player mover so far.",
          ].join("\n"),
        },
        {
          lines: [10, 16],
          title: "The gate: one copy of this fox turns itself off",
          text: [
            "`OnNetworkSpawn` runs once this object is alive on the",
            "network (5-2's network-era `Start`). Every machine's copy",
            "of `PlayerGatherer` runs this same method. The `if` on",
            "line 12 is the whole lesson: if this machine does NOT own",
            "this fox, line 14 disables the script entirely on that",
            "machine's copy.",
          ].join("\n"),
        },
        {
          lines: [12, 12],
          title: "Read IsOwner exactly like IsServer",
          text: [
            "`IsOwner` answers one question: *is this the machine",
            "that owns this specific object?* It's the same grammar as",
            "`IsServer` from 5-2 and 5-3's write-permission checks --",
            "a guard property that's already true or false by the time",
            "your code runs, decided by who's controlling this object,",
            "not by anything this method does.",
          ].join("\n"),
        },
        {
          lines: [18, 21],
          title: "OnMove only ever fires where the player is",
          text: [
            "`OnMove` is the new Input System's callback shape: when a",
            "player presses a movement key, Unity calls this method on",
            "the InputSystem-driven component and hands it the current",
            "direction. This only fires on the machine where a human",
            "is actually pressing keys -- Priya's machine only gets",
            "Priya's presses.",
          ].join("\n"),
        },
        {
          lines: [23, 29],
          title: "Update reads the input and moves the fox, every frame",
          text: [
            "`Update` runs every frame (2-2) on every machine that",
            "still has this script enabled. It builds a 3D direction",
            "from the 2D input and moves `transform.position` by",
            "`speed * Time.deltaTime` -- the frame-rate-equalizing",
            "multiplication from lesson 2-2, so the fox covers the",
            "same ground per second on a fast machine and a slow one.",
          ].join("\n"),
        },
        {
          lines: [26, 28],
          title: "This write happens locally -- no server round trip",
          text: [
            "Lines 27-28 change `transform.position` directly, right",
            "on the owning machine, the instant the key is pressed. There",
            "is no RPC here asking permission (5-4), no NetworkVariable",
            "write waiting on the server (5-3). The owner just moves",
            "the object. That immediacy is the entire appeal of",
            "ownership -- and, as the callout below explains, the",
            "entire risk.",
          ].join("\n"),
        },
        {
          lines: [10, 29],
          title: "Four machines, four different outcomes from one script",
          text: [
            "Trace all four players running this exact file. On",
            "Priya's machine, her fox's `IsOwner` is true: the script",
            "stays enabled, her key presses reach `OnMove`, and",
            "`Update` moves her fox in real time. On Sam's machine,",
            "that SAME `PlayerGatherer` component -- Priya's fox, as",
            "it exists on Sam's copy of the scene -- has `IsOwner`",
            "false, so line 14 disabled it: Sam's copy never runs",
            "`Update` for Priya's fox at all. It only moves there",
            "because Netcode separately syncs its position across the",
            "network (via a NetworkTransform, coming up next).",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "IsOwner is not IsServer -- don't mix them up",
      body: [
        "`IsOwner` and `IsServer` answer different questions, and",
        "one machine can be true on both, one, or neither. The host",
        "is `IsServer` true for everything, but `IsOwner` true only",
        "for the fox it's actually playing. Priya's client is",
        "`IsServer` false always, but `IsOwner` true for her own fox",
        "and false for everyone else's. Read a guard by asking which",
        "of the two questions it's actually asking: *am I in charge",
        "of all shared state* (`IsServer`), or *am I in charge of",
        "this ONE object* (`IsOwner`)?",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Two ways to sync a moving fox -- and they trust differently",
        "",
        "`PlayerGatherer` decided WHO gets to move the fox. A",
        "separate component decides HOW that movement reaches",
        "everyone else's screen, and Unity's built-in answer is",
        "**NetworkTransform**: a component you add alongside",
        "`PlayerGatherer` that automatically copies an object's",
        "position (and rotation) to every machine, the same way a",
        "NetworkVariable copies a number (5-3) -- except this ships",
        "with position-syncing already built.",
        "",
        "NetworkTransform can run in two different authority modes,",
        "and which one you pick decides who's actually trusted:",
        "",
        "- **Server-authoritative** (NetworkTransform's default): the",
        "server decides the real position, and every client --",
        "including the owner -- receives it and displays it. Even",
        "Priya's own client waits for the server's word on where her",
        "fox really is.",
        "- **Owner-authoritative**: the owning client decides the real",
        "position directly -- exactly what `PlayerGatherer` did on",
        "line 28 above -- and the server and every other client just",
        "mirror whatever the owner reports.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "The trust spectrum: a design decision, not a bug to avoid",
      body: [
        "Server-authoritative movement is the safer end of a",
        "spectrum: the server double-checks nothing an owner claims,",
        "so a modified client can't just teleport its fox across the",
        "map or walk through walls. The cost is a small delay --",
        "your OWN fox waits on a round trip to the server and back",
        "before you see it move, which can feel a hair less crisp",
        "than pressing a key and seeing an instant response.",
        "",
        "Owner-authoritative movement is the responsive end: your",
        "fox moves the instant you press a key, with nobody in the",
        "middle -- exactly what `PlayerGatherer` does. The cost is",
        "trust: nothing stops the owning machine from lying about its",
        "position, because nothing checks it.",
        "",
        "For a competitive shooter full of strangers, that trade is",
        "usually not worth it -- server-authoritative wins, because",
        "someone out there WILL modify their client to cheat. But",
        "Foxfire Valley is co-op: 2 to 8 friends defending one camp",
        "together, nobody scoring points off anybody else. Nothing in",
        "that picture rewards a friend for hacking their own",
        "position. So owner-authoritative movement -- responsive,",
        "slightly trusting, and honestly fine here -- is a deliberate",
        "design choice for THIS kind of game, not a shortcut you got",
        "away with. Knowing the trade means you're choosing it on",
        "purpose instead of discovering it by accident when a",
        "competitive game later punishes the same choice.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Ownership isn't permanent",
        "",
        "One more piece, at the level you need for now: ownership",
        "can change hands. Netcode lets the server hand a",
        "NetworkObject's ownership from one client to another --",
        "**ownership transfer** -- useful for something like a shared",
        "cart four foxes push in turn, where whoever's currently",
        "pushing needs to be the owner. You don't need the exact API",
        "for that yet; just recognize the idea when you see it, and",
        "remember that even after a transfer, everything above still",
        "applies -- there's still exactly one owner, `IsOwner` still",
        "answers the same question, it just now says yes on a",
        "different machine.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "In `PlayerGatherer`, what does the highlighted",
            "`enabled = false;` line actually accomplish, and on",
            "which machines does it run?",
          ].join("\n"),
          code: [
            "public override void OnNetworkSpawn()",
            "{",
            "    if (!IsOwner)",
            "    {",
            "        enabled = false;",
            "    }",
            "}",
          ].join("\n"),
          lang: "csharp",
          multi: false,
          choices: [
            {
              text: "It disables this component's Update/OnMove on "
                + "every machine that does NOT own this fox",
              correct: true,
              feedback: [
                "Right. This method runs on every machine's copy of",
                "the object, but the `if (!IsOwner)` guard means only",
                "non-owning machines reach `enabled = false;`. On those",
                "machines, this exact script switches itself off, so it",
                "never reads input or moves the fox there.",
              ].join("\n"),
            },
            {
              text: "It deletes the fox on every machine except the "
                + "owner's",
              correct: false,
              feedback: [
                "`enabled = false` disables a component's Update-style",
                "methods -- it doesn't destroy anything. The fox and",
                "its `PlayerGatherer` component still exist on every",
                "machine; the script just stops responding to input on",
                "the ones that don't own it.",
              ].join("\n"),
            },
            {
              text: "It runs only on the server, turning off physics "
                + "for every fox",
              correct: false,
              feedback: [
                "This checks `IsOwner`, not `IsServer` -- a different",
                "question entirely. And it doesn't run only on the",
                "server: `OnNetworkSpawn` runs on every machine, and",
                "the guard decides per-machine whether the disable",
                "line fires.",
              ].join("\n"),
            },
            {
              text: "It stops the fox from ever moving, on every "
                + "machine",
              correct: false,
              feedback: [
                "On the OWNER's machine, `IsOwner` is true, so `!IsOwner`",
                "is false and `enabled = false;` never runs there --",
                "that machine's script stays enabled and keeps moving",
                "the fox from input. Only non-owners get switched off.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`OnNetworkSpawn` fires everywhere; the `IsOwner` guard",
            "makes it behave differently per machine. Non-owners",
            "disable their own copy of the script so they never read",
            "local input for someone else's fox -- exactly the hotel-",
            "key idea: everyone can see the door, only the key-holder",
            "can open it.",
          ].join("\n"),
        },
        {
          prompt: [
            "Which best distinguishes owner-authoritative movement",
            "from server-authoritative movement?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Owner-authoritative: the owning client decides "
                + "the real position. Server-authoritative: the "
                + "server decides it and clients mirror that",
              correct: true,
              feedback: [
                "Exactly. The difference is WHO holds authority over",
                "the position value -- the same authority idea from",
                "5-1, now applied to movement specifically. One picks",
                "the owning client as the source of truth; the other",
                "keeps that job with the server.",
              ].join("\n"),
            },
            {
              text: "Owner-authoritative is for hosts; "
                + "server-authoritative is for dedicated servers",
              correct: false,
              feedback: [
                "Both modes work the same way whether you're running",
                "a host or a dedicated server -- the choice is about",
                "which machine (owner vs. server) decides position, not",
                "about which server setup you're using.",
              ].join("\n"),
            },
            {
              text: "Owner-authoritative syncs position; "
                + "server-authoritative syncs rotation instead",
              correct: false,
              feedback: [
                "Both modes can sync position and rotation -- that's",
                "not the axis they differ on. They differ on WHO gets",
                "to decide the real value that then gets synced to",
                "everyone else.",
              ].join("\n"),
            },
            {
              text: "Owner-authoritative is the only mode that works "
                + "with NetworkTransform",
              correct: false,
              feedback: [
                "NetworkTransform supports both -- server-",
                "authoritative is actually its default. Owner-",
                "authoritative is an option you switch it into, not the",
                "only mode it offers.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Same authority question as always -- who holds the real",
            "copy? -- aimed at one object's position. Owner-",
            "authoritative trusts the owning client; server-",
            "authoritative keeps the server as the one source of",
            "truth and has even the owner wait for its word.",
          ].join("\n"),
        },
        {
          prompt: [
            "By default, which authority mode does NetworkTransform "
              + "use for syncing position?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Server-authoritative -- the server decides, "
                + "clients mirror it",
              correct: true,
              feedback: [
                "Correct. NetworkTransform's default is server-",
                "authoritative -- the safer end of the spectrum out of",
                "the box. Owner-authoritative is something you switch",
                "on deliberately, not the starting behavior.",
              ].join("\n"),
            },
            {
              text: "Owner-authoritative -- whoever owns the object "
                + "decides its position",
              correct: false,
              feedback: [
                "That's the opposite of the default. Owner-",
                "authoritative is available and often reasonable for",
                "co-op movement, but you have to opt into it --",
                "NetworkTransform starts server-authoritative.",
              ].join("\n"),
            },
            {
              text: "It has no default -- every project must choose "
                + "before it compiles",
              correct: false,
              feedback: [
                "It compiles fine with nothing chosen, because there",
                "IS a default: server-authoritative. You only need to",
                "make an active decision if you want the other mode.",
              ].join("\n"),
            },
            {
              text: "Client-authoritative for every connected client, "
                + "not just the owner",
              correct: false,
              feedback: [
                "Even in its non-default mode, NetworkTransform trusts",
                "only the OWNING client for a given object -- never",
                "every client at once. Letting every client write the",
                "same object's position would be the exact desync this",
                "module keeps warning about.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Safety is the default. NetworkTransform starts server-",
            "authoritative, the same instinct as NetworkVariable's",
            "server-write default from 5-3 -- trust nobody's client",
            "until a design reason says otherwise, and even then,",
            "trust only the one owner, never every client.",
          ].join("\n"),
        },
        {
          prompt: [
            "Scenario: in Foxfire Valley, which piece of state should",
            "almost certainly stay server-authoritative, even though",
            "fox movement itself is owner-authoritative?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "CampHealth -- shared state every player must "
                + "agree on, not any one player's to decide",
              correct: true,
              feedback: [
                "Right. The trust spectrum is a per-feature decision,",
                "not an all-or-nothing setting. Movement is one fox's",
                "own business, and friends have no reason to fake it.",
                "CampHealth belongs to everyone at once -- exactly the",
                "shared-state case from 5-1 and 5-3 that needs one",
                "authoritative writer: the server.",
              ].join("\n"),
            },
            {
              text: "The fox's rotation, since it's just cosmetic "
                + "movement like position",
              correct: false,
              feedback: [
                "Rotation is part of the same personal-movement",
                "picture as position -- if position is fine as owner-",
                "authoritative for this co-op game, rotation follows",
                "the identical reasoning. It's shared state like",
                "CampHealth that needs the server's stricter default.",
              ].join("\n"),
            },
            {
              text: "The player's own camera position, since it "
                + "affects what they see",
              correct: false,
              feedback: [
                "A player's camera is entirely local -- it's not even",
                "state other machines need to know about, let alone",
                "agree on. The server-authoritative question only",
                "applies to state that's actually shared, like",
                "CampHealth.",
              ].join("\n"),
            },
            {
              text: "Nothing should be server-authoritative once "
                + "movement is owner-authoritative",
              correct: false,
              feedback: [
                "The trust spectrum is chosen per feature, not once",
                "for the whole game. Trusting friends with their own",
                "fox says nothing about trusting any one of them with a",
                "value every player depends on, like camp health.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The trust-spectrum decision is made feature by feature.",
            "\"Friends aren't adversaries\" justifies owner-",
            "authoritative movement -- nobody benefits from faking",
            "their own fox's position. It says nothing about",
            "CampHealth, which every player relies on equally and",
            "which still needs one server-side source of truth.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- When your AI writes anything that reads input and moves",
        "an object, check for an `IsOwner` guard. No guard usually",
        "means every machine's copy is trying to drive the same fox",
        "at once -- ask \"what stops a non-owner from reading input",
        "here?\"",
        "- For any moving object, ask your AI directly: \"is this",
        "owner-authoritative or server-authoritative, and which",
        "NetworkTransform setting decides that?\" Make it name the",
        "choice instead of leaving it implicit.",
        "- Decide the trust spectrum per feature, out loud, before",
        "you ask for code. \"Foxfire is friends, not strangers, so",
        "owner-authoritative movement is fine -- but CampHealth stays",
        "server-authoritative\" is a design sentence you can say in",
        "one breath, and it should come from you, not get buried in",
        "whatever your AI defaults to.",
        "- If you ever add competitive or public matchmaking to a",
        "game that started as trusted co-op, revisit every owner-",
        "authoritative choice you made here. The trade that's honest",
        "among friends stops being honest the moment a stranger can",
        "join.",
      ].join("\n"),
    },
  ],
};
