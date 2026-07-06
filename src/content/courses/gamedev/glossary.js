// Glossary — every jargon term this course introduces, in one place.
// Alphabetical (case-insensitive) by term. Each entry: term, one plain-
// English sentence (school voice, self-contained), and seeLesson where
// the term is properly taught. Written after all 46 gamedev lessons
// exist — see docs/CURRICULUM-GAMEDEV.md's Glossary section and
// docs/CONTENT-SCHEMA.md for the contract this file honors.

export default [
  {
    term: ".meta file",
    def: "A small text file Unity creates for every single asset under `Assets/`, carrying the GUID every reference in the project actually points at — never let an AI delete, orphan, or regenerate one, since a lost GUID silently breaks every reference to that asset.",
    seeLesson: "1-1",
  },
  {
    term: "Achievement",
    def: "A one-time trophy Steam displays for a player, defined by name and icon on the partner dashboard and unlocked from code with `SetAchievement` — a call that only takes effect once you also call `StoreStats`.",
    seeLesson: "7-4",
  },
  {
    term: "Active scene",
    def: "The one scene your code acts on by default when a game is running — almost always the only scene loaded, even though Unity can technically load more than one at once.",
    seeLesson: "3-1",
  },
  {
    term: "App ID",
    def: "The number Valve assigns your game once you're registered as a Steam developer, and the identity every Steamworks call runs under — never ship with the permanent test ID 480 still in place.",
    seeLesson: "7-1",
  },
  {
    term: "Argument",
    def: "The actual value placed inside a method call's parentheses, filling in one of that method's parameters in order, not by name.",
    seeLesson: "1-3",
  },
  {
    term: "Authority",
    def: "The fact that one machine's copy of a shared value is the real one that every other machine's screen has to match, never argue with — almost every multiplayer design question comes back to \"which machine has authority here?\"",
    seeLesson: "5-1",
  },
  {
    term: "Awake",
    def: "The lifecycle method Unity calls once on every object, early and before any object's `Start` — the right place to set up things this object owns by itself, like grabbing its own components.",
    seeLesson: "2-2",
  },
  {
    term: "Branch",
    def: "Which Steam \"loading dock\" an uploaded build ships to — `default` reaches every customer, `beta` reaches only people you invite — decided separately from uploading the build itself.",
    seeLesson: "7-5",
  },
  {
    term: "Build (SteamPipe)",
    def: "One dated, numbered shipment of your game made from one or more depots — a frozen snapshot, like version 47, that you then decide which branch to set live.",
    seeLesson: "7-5",
  },
  {
    term: "Build (Unity)",
    def: "A standalone, compiled copy of your game — an `.exe` and its data folder on Windows — that runs on its own with no Unity Editor installed, produced from the Build Settings window.",
    seeLesson: "8-3",
  },
  {
    term: "Callback<T>",
    def: "Steamworks.NET's tool for an event Steam can announce at any moment on its own schedule, unprompted by any call of yours — you create it once and it keeps firing for as long as the game runs.",
    seeLesson: "7-2",
  },
  {
    term: "CallResult<T>",
    def: "Steamworks.NET's tool for the one answer to one specific async call you just made — you attach it to a claim-ticket `SteamAPICall_t` and it fires exactly once when that call resolves.",
    seeLesson: "7-2",
  },
  {
    term: "Class",
    def: "The written-once blueprint describing a set of fields and methods — a class never sits in the game world by itself, only the objects built from it with `new` do.",
    seeLesson: "1-4",
  },
  {
    term: "Client",
    def: "A machine that connects to a server, displays what the server says, and sends its own inputs rather than deciding outcomes for itself.",
    seeLesson: "5-1",
  },
  {
    term: "Collider",
    def: "The component that gives a GameObject a physical shape for physics to check against — Box, Sphere, Capsule, and Mesh are the common shapes, and a Collider with no Rigidbody still acts as a solid, unmoving obstacle.",
    seeLesson: "2-5",
  },
  {
    term: "Collision",
    def: "A solid physical hit between two Colliders with `Is Trigger` unchecked on the relevant one, reported through `OnCollisionEnter`, as opposed to a trigger's ghost-sensor behavior.",
    seeLesson: "2-5",
  },
  {
    term: "Compile error",
    def: "A mistake C# catches before your game ever plays a single frame — the earliest, cheapest quality gate a script passes through, well before any play-mode bug could show up.",
    seeLesson: "1-2",
  },
  {
    term: "Component",
    def: "A piece of functionality attached to a GameObject — `Transform` comes free, everything else (`Rigidbody`, your own scripts) is furniture someone chose to install.",
    seeLesson: "2-1",
  },
  {
    term: "Connection approval",
    def: "The host's NetworkManager deciding whether to let a connecting client into the session at all — checking things like password, matching game version, and the player cap — before any player object exists for them.",
    seeLesson: "6-1",
  },
  {
    term: "Constructor",
    def: "A special method that runs once, the instant an object gets built, to set up its starting field values — spotted by sharing its class's exact name and having no return type at all.",
    seeLesson: "1-4",
  },
  {
    term: "Coroutine",
    def: "A method written with `IEnumerator` as its return type that can pause itself at a `yield return` line and resume later without blocking anything else in the game — real code on the same one thread, never a second thread.",
    seeLesson: "2-6",
  },
  {
    term: "Dedicated server",
    def: "A machine that runs only the server half of a session — no player, no rendered view — often sitting in a data center instead of on any player's own PC.",
    seeLesson: "5-1",
  },
  {
    term: "Depot",
    def: "A labeled pallet of files in Valve's SteamPipe system — say, your Windows build's folder kept separate from a Mac depot — so a player only downloads what they actually need.",
    seeLesson: "7-5",
  },
  {
    term: "Derive",
    def: "Computing a value locally on each machine from state that already replicated, instead of sending the value itself over the network — a health bar's color worked out from the already-synced health number costs nothing extra to send.",
    seeLesson: "6-2",
  },
  {
    term: "DontDestroyOnLoad",
    def: "The real API call, `Object.DontDestroyOnLoad(gameObject)`, that pulls one specific GameObject out of the normal reload-and-rebuild cycle so it survives a scene change — the spot AI-written manager objects reach for constantly.",
    seeLesson: "3-1",
  },
  {
    term: "Field",
    def: "A typed variable declared directly inside a class body — what an object remembers between method calls, as opposed to a method, which is something the object does.",
    seeLesson: "1-4",
  },
  {
    term: "FixedUpdate",
    def: "The lifecycle method that runs on a steady physics clock separate from the display's frame rate — the right home for Rigidbody forces and other physics-driven movement.",
    seeLesson: "2-2",
  },
  {
    term: "Frame budget",
    def: "The total time available to finish one full frame — 16.6 milliseconds at 60fps — shared by every script's `Update`, every physics step, and rendering itself, with no partial credit for going over.",
    seeLesson: "8-2",
  },
  {
    term: "GameObject",
    def: "Unity's container for anything that exists in a scene — a fox, a tree, an empty organizing folder — that holds nothing on its own except a Transform until components give it real abilities.",
    seeLesson: "2-1",
  },
  {
    term: "Garbage collection (GC)",
    def: "C#'s automatic process of reclaiming memory nothing is using anymore — a real, mostly-invisible convenience whose cleanup work shows up as a sudden stutter when it has a big pile of short-lived allocations to clear all at once.",
    seeLesson: "8-2",
  },
  {
    term: "GetComponent<T>()",
    def: "A call that reaches for a component of type `T` on the exact same GameObject the calling script is attached to — never a scene-wide search, and it returns `null` instead of erroring when nothing matches.",
    seeLesson: "2-1",
  },
  {
    term: "Guard",
    def: "A check at the very top of a method that stops execution early when some condition isn't met — `if (!IsServer) return;` is a guard, deciding who's even allowed past that line.",
    seeLesson: "5-2",
  },
  {
    term: "Hallucination",
    def: "AI output that reads fluent and confident but names something that never existed — a method or class invented because it *looks* like the pattern the AI has seen thousands of times before.",
    seeLesson: "4-2",
  },
  {
    term: "Hierarchy",
    def: "Unity's panel listing every GameObject currently in the scene, where indentation always means one specific thing — this object is parented to the one above it, and moves, rotates, and scales along with it.",
    seeLesson: "3-1",
  },
  {
    term: "Host",
    def: "One machine playing both the server and a client at once — the shape almost every friend-group co-op session takes, since whoever clicks \"Host\" volunteers their own PC for both jobs.",
    seeLesson: "5-1",
  },
  {
    term: "Inspector",
    def: "The panel that shows a selected GameObject's live component list, one section per component — reading a script and picturing its GameObject's Inspector are two views of the same object.",
    seeLesson: "2-1",
  },
  {
    term: "Instance",
    def: "One real, built thing sitting in memory, made from a class with `new` or from a prefab dragged into a scene — two instances of the same blueprint always keep their own separate field values.",
    seeLesson: "1-4",
  },
  {
    term: "Instantiate",
    def: "The call that builds a new copy of a template GameObject right now, at runtime — but only ever in the memory of the one machine that calls it, which is exactly why a networked object also needs `NetworkObject.Spawn()`.",
    seeLesson: "3-1",
  },
  {
    term: "Interpolation",
    def: "A NetworkTransform display trick that smooths a remote object's visual position between the network updates that actually arrive, so a remote fox glides instead of snapping — it never changes how often the real value updates.",
    seeLesson: "6-2",
  },
  {
    term: "IsHost",
    def: "A guard property that's true only when this one machine is running as server and client at the same time — the narrowest of the four identity guards, since a dedicated server is `IsServer` true but `IsHost` false.",
    seeLesson: "5-2",
  },
  {
    term: "IsOwner",
    def: "A guard property that's true only on the one machine that controls a specific NetworkObject — a different question from `IsServer`, since a client can own its own fox without being the server at all.",
    seeLesson: "5-2",
  },
  {
    term: "IsServer",
    def: "A guard property that's true only on the machine holding session-wide authority — the check nearly every serious netcode method opens with, before it touches anything that changes shared truth.",
    seeLesson: "5-2",
  },
  {
    term: "Late joiner",
    def: "A client that connects to a session already in progress — automatically caught up on every NetworkVariable's current value and every still-existing NetworkObject, but never on a past RPC that already fired and finished.",
    seeLesson: "6-4",
  },
  {
    term: "Lifecycle method",
    def: "A specially named method on a MonoBehaviour — `Awake`, `Start`, `Update`, and others — that Unity calls automatically, on its own schedule, without any line in your own code ever calling it directly.",
    seeLesson: "2-2",
  },
  {
    term: "Lobby",
    def: "A small, temporary space on Steam's servers where players gather and exchange key-value lobby data before a match starts — a shared whiteboard, not a network connection between game clients.",
    seeLesson: "7-2",
  },
  {
    term: "Method",
    def: "A named, reusable chunk of C# with a signature — a return type, a name, and typed parameters — that runs never on its own and only executes the moment something calls it.",
    seeLesson: "1-3",
  },
  {
    term: "Netcode for GameObjects (NGO)",
    def: "Unity's own package for multiplayer plumbing — authority, syncing shared values, and sending messages between machines — so you're not inventing a networking protocol from scratch to make a health bar agree.",
    seeLesson: "5-1",
  },
  {
    term: "NetworkBehaviour",
    def: "A MonoBehaviour with network powers added — it keeps every ordinary lifecycle method (`Awake`, `Update`) and gains a live answer, on every line, to \"who am I, on this particular machine, right now?\"",
    seeLesson: "5-2",
  },
  {
    term: "NetworkManager",
    def: "The one component per game that runs the whole multiplayer session — starting the connection as host, server, or client, tracking who's connected, and holding editor-half settings like the NetworkPrefabs list.",
    seeLesson: "5-2",
  },
  {
    term: "NetworkObject",
    def: "A component added to a GameObject to mark it as something Netcode tracks across every machine by the same shared identity, instead of separate local copies that merely happen to look alike.",
    seeLesson: "5-2",
  },
  {
    term: "NetworkObject.Spawn()",
    def: "The call that takes a GameObject already built with `Instantiate` on one machine and tells Netcode to create a matching, identity-linked copy of it on every other connected machine.",
    seeLesson: "5-6",
  },
  {
    term: "NetworkPrefabs list",
    def: "A registry on the NetworkManager listing every prefab `Spawn()` is allowed to broadcast — an editor-half requirement no amount of correct C# can substitute for, and the classic reason a spawned object shows up only on the host.",
    seeLesson: "5-6",
  },
  {
    term: "NetworkTransform",
    def: "A component that replicates a GameObject's position (and optionally rotation and scale) across the network automatically, tuned through Inspector settings rather than code — server-authoritative by default.",
    seeLesson: "5-5",
  },
  {
    term: "NetworkVariable",
    def: "A single value Netcode keeps synchronized across every machine in a session — server-write by default, firing `OnValueChanged` on every machine the instant it changes, so a client's screen updates without the client ever writing it.",
    seeLesson: "5-3",
  },
  {
    term: "null",
    def: "The special value meaning a reference points at nothing — C# compiles code that assigns or checks null without complaint, and the trouble only starts the moment code reaches through it, throwing a NullReferenceException.",
    seeLesson: "1-6",
  },
  {
    term: "NullReferenceException",
    def: "Unity's most common runtime crash, thrown the moment code reaches through a reference that was never assigned — read the stack trace as an instruction: go to that file and line, find the reference, and ask who was supposed to fill it in.",
    seeLesson: "1-6",
  },
  {
    term: "Object (instance)",
    def: "One real thing built from a class's blueprint, sitting in memory while the game runs — \"object\" and \"instance\" mean the same thing and are used interchangeably.",
    seeLesson: "1-4",
  },
  {
    term: "OnNetworkSpawn",
    def: "The networked cousin of `Start`, running once per machine the instant an object becomes real on the network — the standard place to subscribe to a NetworkVariable's `OnValueChanged` and paint the current value once.",
    seeLesson: "5-2",
  },
  {
    term: "OnValueChanged",
    def: "The event a NetworkVariable fires on every machine the moment its value changes, handing each machine the previous and current values so it can repaint itself without any machine having made the write locally.",
    seeLesson: "5-3",
  },
  {
    term: "Override (Inspector value)",
    def: "A saved field value that, once serialized for a specific GameObject or prefab, always wins over the script's own code default from then on — the single most common reason \"I changed the code but nothing happened.\"",
    seeLesson: "2-3",
  },
  {
    term: "Override (prefab)",
    def: "A value changed directly on one prefab instance, permanently exempting that field on that instance from following the prefab asset — undone with Revert, or pushed up into the shared prefab itself with Apply.",
    seeLesson: "3-2",
  },
  {
    term: "Ownership",
    def: "The single machine allowed to control a specific NetworkObject directly — by default each player's client owns their own fox, and the server owns anything nobody claimed.",
    seeLesson: "5-5",
  },
  {
    term: "Ownership transfer",
    def: "Netcode handing a NetworkObject's ownership from one client to another mid-session — useful for something like a shared cart, where whoever's currently pushing needs to be the owner.",
    seeLesson: "5-5",
  },
  {
    term: "Parameter",
    def: "A named, typed blank in a method's signature that only means something once a call fills it in — read a signature's parameters to know what a method needs before it runs a single step.",
    seeLesson: "1-3",
  },
  {
    term: "Partner dashboard",
    def: "The website where a Steam developer configures everything about their game that isn't code — store page, achievement names and art, App ID settings — a web config half no coding AI can click through for you.",
    seeLesson: "7-1",
  },
  {
    term: "Play mode",
    def: "Unity's simulation of the saved scene — any change you make while it's running is temporary and snaps back to whatever was saved the instant you stop, so a fix has to be made stopped, then re-verified once you press Play again.",
    seeLesson: "4-3",
  },
  {
    term: "Player log",
    def: "The plain text file a development build writes its console output to, since a standalone build has no Console panel — read it the same way you'd read a live Editor console, for the file and line naming exactly where a crash happened.",
    seeLesson: "8-3",
  },
  {
    term: "Player prefab",
    def: "The prefab registered on the NetworkManager that gets instantiated and spawned automatically the instant a client clears connection approval — the one spawn in this course your own code never has to trigger by hand.",
    seeLesson: "6-1",
  },
  {
    term: "Prefab",
    def: "A reusable GameObject saved as its own asset in the project — edit the prefab and every already-placed instance updates immediately, unless one of its fields has its own override.",
    seeLesson: "3-2",
  },
  {
    term: "Prefab variant",
    def: "A second prefab that inherits from a base one, sharing everything except the one or two fields it deliberately overrides at the prefab level — the same override idea from an ordinary prefab, one level up.",
    seeLesson: "3-2",
  },
  {
    term: "Reference",
    def: "A value that points at a specific object or component instead of holding data itself — every technique for getting one (Inspector wiring, GetComponent, a scene-wide search) is a different way of filling in that same field.",
    seeLesson: "2-4",
  },
  {
    term: "Rigidbody",
    def: "The component that hands a GameObject's movement over to Unity's physics engine — gravity, forces, and momentum start acting on it, and it becomes something collisions can happen to.",
    seeLesson: "2-5",
  },
  {
    term: "RPC (Remote Procedure Call)",
    def: "A method call whose body runs on a different machine than the one that made it — carrying a moment (\"the fox pressed attack\") rather than a lasting value, and always required to have its method name end in `Rpc`.",
    seeLesson: "5-4",
  },
  {
    term: "Scene",
    def: "A single saved `.unity` file recording every GameObject placed in one level, plus each one's components and values — only what's saved in the scene file survives a reload, no matter how real anything else looked while the game ran.",
    seeLesson: "3-1",
  },
  {
    term: "Scoped serialize field ([SerializeField])",
    def: "An attribute that gives an otherwise-private field an editable row in the Inspector without opening it up to other scripts — the tidier alternative to a plain public field when the value's only job is being tuned by hand.",
    seeLesson: "2-3",
  },
  {
    term: "ScriptableObject",
    def: "A Unity class whose objects save to disk as standalone asset files instead of living inside a scene or GameObject — the right tool when more than one object genuinely needs to share the same data.",
    seeLesson: "3-3",
  },
  {
    term: "Self-award",
    def: "Every player's own client calling `SetAchievement` for its own Steam account — the only way multiplayer achievements can unlock, since there's no API that grants one on someone else's profile remotely.",
    seeLesson: "7-4",
  },
  {
    term: "Serialization",
    def: "Unity saving a field's actual current value into the scene or a prefab so it survives between editor sessions and Play sessions — once a value is serialized for a specific GameObject, that saved value is what loads from then on.",
    seeLesson: "2-3",
  },
  {
    term: "Server",
    def: "The machine that holds authority over shared game state — the one whose word every client's screen has to match, whether that machine is a host, a dedicated server, or just the server half of a host wearing two hats.",
    seeLesson: "5-1",
  },
  {
    term: "Signature",
    def: "A method's first line — return type, name, then typed parameters — read as its whole contract before you've read a single word of what it actually does.",
    seeLesson: "1-3",
  },
  {
    term: "Singleton",
    def: "A script written so exactly one instance is expected to exist, with a well-known way for any other script to reach it — a smell the moment two \"singletons\" of the same type end up fighting each other.",
    seeLesson: "2-4",
  },
  {
    term: "Start",
    def: "The lifecycle method Unity calls once, after every object's `Awake` has already run but before the first `Update` — the safe place to read a value set up by another object's own `Awake`.",
    seeLesson: "2-2",
  },
  {
    term: "Stat",
    def: "A cumulative number Steam keeps for a player across every session forever — total resources gathered, total waves survived — often the counter an achievement is checked against after every increment.",
    seeLesson: "7-4",
  },
  {
    term: "static",
    def: "A modifier meaning a value or method belongs to the class itself, not to any one object — there's exactly one copy shared everywhere, not a separate one per instance.",
    seeLesson: "7-1",
  },
  {
    term: "SteamAPI.Init()",
    def: "The one call every Steam-integrated project must make before anything else works — the handshake proving your App ID to Steam, returning `true` on success and `false` if Steam isn't even running.",
    seeLesson: "7-1",
  },
  {
    term: "SteamCmd",
    def: "Valve's command-line tool for uploading a build, driven by a small text script naming which depot to build, where its files live on disk, and which branch to set live.",
    seeLesson: "7-5",
  },
  {
    term: "SteamID",
    def: "The identity Steam already assigns every user — your game asks Steam who's playing instead of building its own login, and it's the same identity a Steam-flavored network transport connects to instead of an IP address.",
    seeLesson: "7-1",
  },
  {
    term: "SteamManager",
    def: "The common MonoBehaviour pattern that runs `SteamAPI.Init()` once in `Awake`, marks itself `DontDestroyOnLoad`, and guards against a second copy existing — the standard shape AI tools converge on for a first Steam integration.",
    seeLesson: "7-1",
  },
  {
    term: "Steamworks",
    def: "Valve's platform services for a Steam game — identity, friends, lobbies, achievements, cloud saves, workshop — things your game asks Steam for in C# rather than building itself.",
    seeLesson: "7-1",
  },
  {
    term: "Steamworks.NET",
    def: "The thin C# wrapper around Steam's SDK that this course teaches, mirroring the underlying C++ calls almost one-to-one — Facepunch.Steamworks is the friendlier-named alternative wrapper for the same features.",
    seeLesson: "7-1",
  },
  {
    term: "Tick rate",
    def: "The fixed number of network updates per second Netcode sends on, a project-wide setting every replicated NetworkVariable and NetworkTransform update rides on.",
    seeLesson: "6-2",
  },
  {
    term: "Time.deltaTime",
    def: "How many seconds the most recent frame took — multiplying a per-frame amount by it converts \"units per frame\" into \"units per second,\" which is why it appears in nearly every AI-written movement script.",
    seeLesson: "2-2",
  },
  {
    term: "Transport",
    def: "The piece of Netcode that actually opens a connection between machines and moves bytes across it, entirely separate from what gets sent — swapping in a Steam-flavored transport lets friends connect without anyone forwarding a router port.",
    seeLesson: "7-3",
  },
  {
    term: "Trigger",
    def: "A Collider with `Is Trigger` checked, so it stops being solid and instead notices anything that passes through it, firing `OnTriggerEnter` — a sensor, not a wall.",
    seeLesson: "2-5",
  },
  {
    term: "Type",
    def: "The category of value a variable is allowed to hold — a whole number, decimal, text, or yes/no — decided once at declaration and enforced by the compiler for that variable's whole life.",
    seeLesson: "1-2",
  },
  {
    term: "UnityEvent",
    def: "A publisher/subscriber pair wired up by dragging in the Inspector instead of writing `+=` in code — a button's OnClick list is the one most learners meet first, and its subscribers live in the scene, not the script.",
    seeLesson: "2-6",
  },
  {
    term: "Update",
    def: "The lifecycle method Unity calls every rendered frame — commonly around 60 times a second — the right place for input checks and per-frame movement, and the wrong place for anything that only needs to run once.",
    seeLesson: "2-2",
  },
];
