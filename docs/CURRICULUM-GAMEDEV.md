# AI Dev School — Game Dev Library (course id: `gamedev`)

**Audience:** "Vibe game devs" — people building real games in Unity by prompting AI tools,
who cannot yet read the C# the AI produces or reason about what it wired (or failed to
wire) in the editor. No JS knowledge assumed; Course 1 (`web`) is NOT a prerequisite —
but its AI-driving playbook (modules 5–6) is referenced, not duplicated (lesson 4-5 here
is the bridge).

**Promise:** You won't learn to hand-write C#. You'll learn to *read* Unity scripts,
understand the *engine's rules* (lifecycle, scenes, prefabs, the editor/code split),
reason about *multiplayer state* (Netcode for GameObjects), read *Steam integration*
code, and use all of it to drive an AI that builds your game.

**The running example — "Foxfire Valley":** a small 3D co-op game (2–8 players): gather
resources by day, defend the camp at night. Every module's examples come from it:
player movement, gathering, shared camp health, wave spawning, lobbies and invites,
achievements. Writers must keep example names consistent (PlayerGatherer, CampHealth,
WaveSpawner, ResourceNode, LobbyPanel).

**Version ground truth (binding for all writers):** Unity 6 LTS, Netcode for GameObjects
2.x, the *new* Input System, Steamworks.NET as the primary Steam wrapper (Facepunch
acknowledged at recognition level). Older spellings AI tools emit (legacy `[ServerRpc]`/
`[ClientRpc]`, old Input Manager, `FindObjectOfType`) are teaching material — flagged as
"what stale training data looks like", never presented as current best practice.

**Interactivity constraint:** C# cannot run in the browser, so `sandbox` blocks are NOT
used in this course. The workhorses are walkthrough, predict-output (mental execution —
state the exact console/log output), spot-the-bug, compare, and missions done in the
learner's own Unity project. Editor-half concepts are shown as annotated `text`-lang
listings (hierarchy trees, Inspector layouts drawn as text) — see docs/GAMEDEV-ADDENDUM.md.

Lesson ids are `module-lesson` within this course; files live at
`src/content/courses/gamedev/modules/module-<m>/lesson-<id>.js`.

---

## Module 0 — Orientation: From Player to Director (3 lessons)

### 0-1 · From Player to Director
- **Objective:** Learner can articulate why reading Unity code and understanding editor
  state matters even when AI writes everything, and what "directing" means for a game dev.
- **Cover:** The vibe game dev's dilemma (the AI wrote a controller, you pasted it, the
  character falls through the floor, and nobody knows why); games fail differently from
  web apps — feel, frames, and state across machines; the director metaphor (you don't
  operate the camera, you know what every department does); what this course covers and
  what it hands off to Course 1 (universal AI-driving skills — say so plainly).
- **Blocks:** text-heavy, callout(why), quiz (3–4 mindset/expectation questions, no code
  required — orientation lesson). No mission.

### 0-2 · The Two Halves of Unity
- **Objective:** Learner can explain that a Unity game = C# scripts + editor state
  (scenes, prefabs, Inspector values), and diagnose "which half is my problem in?"
- **Cover:** The split: code half (.cs files — AI reads/writes these well) vs editor half
  (hierarchies, components, serialized values — AI mostly can't see these); why half of
  all "AI fixed it but nothing changed" failures are editor-half problems; a feature
  traced across both halves (a door that opens: script + collider + reference wiring);
  the golden diagnostic question introduced early: "does this bug live in code or in the
  scene?"
- **Blocks:** text, table (symptom → likely half), code (a tiny script) + a `text`-lang
  annotated hierarchy listing showing its scene wiring, quiz.

### 0-3 · How to Learn Here (and Your AI as Unity Tutor)
- **Objective:** Learner knows the lesson anatomy (and that drills here are read-and-
  predict, not run-in-browser), how missions work in their own Unity project, and the
  tutor prompts that make any AI explain Unity code well.
- **Cover:** Drill tour (walkthrough/predict/spot-the-bug/quiz/mission); why there's no
  in-browser sandbox for C# (honesty rule: say it straight) and why prediction drills
  are actually the better training for a reviewer's eye; the tutor prompt bank ("explain
  this script line by line", "what must exist in the scene for this to work?" — the
  Unity-specific twist); missions expect A unity project — theirs or a throwaway; the
  Claude Code + Unity MCP sidebar convention explained (what MCP adds: your AI can see
  and operate the editor half).
- **Blocks:** text, callout(tip — tutor prompts), callout(tip — "The Claude Code way"
  sidebar explaining MCP), small mission (ask your AI to explain a 10-line provided C#
  snippet, compare to the provided plain-English answer), quiz (3 q).

---

## Module 1 — Reading C# (7 lessons)

Native C# literacy with game-flavored examples. No JS assumed; where Course 1 grads get
a shortcut, a one-line aside says so ("if you read Course 1: `let` became typed
declarations").

### 1-1 · Scripts and Projects: What You're Looking At
- **Objective:** Learner can open a Unity project folder and identify what each file/dir
  is: Assets/, Packages/, ProjectSettings/, .cs files, .meta files, generated solution files.
- **Cover:** The project tree annotated; Assets is yours, Library/Temp/obj are generated
  (never edit, never fear deleting), .meta files carry identity (deleting them breaks
  references — first AI-safety rule: AI must never delete .meta files); .csproj/.sln are
  generated views for the code editor; where scripts live vs where they take effect
  (attached to things — G2 hook, one sentence).
- **Blocks:** text, code (lang "text" annotated project tree), quiz (which file would you
  edit / which dir is generated).
- **Mission:** open your own project (or have AI scaffold an empty one), walk the tree
  with your AI, verify against the lesson's table.

### 1-2 · Variables and Types: C# Is Strict
- **Objective:** Learner can read typed declarations (`int wood = 3;`, `float speed = 5f;`)
  and explain why the compiler catching type mistakes is a gift.
- **Cover:** Declaration anatomy: type first, then name; int vs float (and the `f` suffix
  — the classic AI-omitted char that breaks compiles), string, bool; `var` = "compiler,
  you figure it out" (still strict!); assignment vs comparison; compile errors as the
  first quality gate — red squiggles happen BEFORE play mode; reading error CS0029 as a
  type-mismatch sentence.
- **Blocks:** text, walkthrough (tracking typed values through a resource-count snippet),
  predict-output, spot-the-bug (int/float mismatch or missing f), quiz.

### 1-3 · Methods: Functions With Contracts
- **Objective:** Learner can dissect a C# method signature — return type, name, typed
  parameters — and follow a call from arguments to returned value.
- **Cover:** `int AddWood(int amount)` read as a contract: gives back an int, takes an
  int; `void` = does something, hands nothing back; definition vs call (the recipe-card
  idea, restated natively); parameters vs arguments; return; public/private in ONE
  callout(term) — "public = other scripts may call this" (full story later).
- **Blocks:** text, walkthrough (one call traced end to end, Foxfire gathering math),
  predict-output, spot-the-bug (missing return / wrong return type), quiz.

### 1-4 · Classes: The Blueprint and the Built
- **Objective:** Learner can read a class declaration, tell fields from methods, and
  explain blueprint (class) vs built object (instance) — `new` as the construction moment.
- **Cover:** `public class ResourceNode` anatomy: fields (the object's memory), methods
  (its verbs), constructor at recognition; `new ResourceNode(...)`; two instances don't
  share field values; `this.` as "my own"; one-class-per-file convention and why the
  filename matters in Unity (class name must match file name for MonoBehaviours — plant
  the seed, full rule in G2).
- **Blocks:** text, code (annotated class), walkthrough (two instances diverging),
  predict-output, quiz.

### 1-5 · Collections and Loops
- **Objective:** Learner can read `List<T>`, arrays, and `Dictionary<K,V>` declarations
  ("a list OF what?"), and trace foreach/for/if/switch flow.
- **Cover:** Generics as labeled containers: `List<ResourceNode>` reads "list of resource
  nodes"; Add/Count/indexing; arrays as fixed lists; Dictionary at recognition ("lookup
  by key"); foreach as "for each item, do this"; if/else chains; switch at recognition;
  trace "how many times does this body run".
- **Blocks:** text, walkthrough (inventory tally loop), predict-output (loop count/output),
  spot-the-bug (off-by-one or mutating a list while foreach-ing — flag as the classic),
  quiz.

### 1-6 · Properties, null, and the Billion-Dollar Bug
- **Objective:** Learner can read auto-properties, recognize null as "points at nothing",
  and read a NullReferenceException as "something was never assigned — find out what."
- **Cover:** `public int Wood { get; private set; }` read as "anyone reads, only I write";
  null: reference types can point at nothing; NullReferenceException = THE Unity error
  (statistically the one they'll see most — say so); `?.` and `??` at recognition level;
  the discipline: when AI code assumes something exists, ask "and if it's null?"
- **Blocks:** text, callout(term — NullReferenceException), code (annotated NRE stack
  trace, lang "text"), predict-output or spot-the-bug (unguarded null), quiz.

### 1-7 · Reading a Whole C# Script, Top to Bottom ★ GOLD STANDARD
- **Objective:** Capstone read: take a ~40-line plain C# gameplay class and produce a
  plain-English summary — using the ritual: usings → class declaration → fields →
  methods → who calls what.
- **Cover:** The reading ritual adapted to C#: `using` = what it borrows; class line =
  what it is; fields block = what it remembers; methods = its vocabulary; find the
  entry points (who calls this? — in plain C#, other code; in Unity, the engine — G2
  cliffhanger). Use a plain (non-MonoBehaviour) CampInventory class so the engine isn't
  in play yet.
- **Blocks:** text (short), one big walkthrough (~40 lines, 8–10 steps), quiz ("what does
  this script do / where would you change X"), mission (paste one of your own scripts,
  AI explains section by section, you summarize, AI critiques).

---

## Module 2 — How Unity Actually Runs Your Code (6 lessons)

### 2-1 · GameObjects and Components: Everything Is a Thing With Parts
- **Objective:** Learner can explain GameObject = empty shell, components = the parts
  that do things, and read `GetComponent<Rigidbody>()` as "grab my physics part."
- **Cover:** Composition (a Player = Transform + CharacterController + PlayerGatherer
  script + ...); every GameObject has a Transform; your scripts are components too;
  the Inspector = the component list made visible; GetComponent/AddComponent reading;
  "which GameObject is this script ON?" as a reading question code alone can't answer
  (two-halves callback).
- **Blocks:** text, code + `text`-lang Inspector listing of the Foxfire player, walkthrough
  (a script reaching for sibling components), quiz.

### 2-2 · MonoBehaviour and the Lifecycle: The Engine Calls You
- **Objective:** Learner can order Awake/OnEnable/Start/Update/FixedUpdate/OnDestroy,
  explain "you don't call Update — Unity does", and spot per-frame cost.
- **Cover:** Inheriting MonoBehaviour = signing the engine's contract; lifecycle as a
  stage-crew schedule (primary analogy); Awake vs Start (and the initialization-order
  bug class — plant for 8-1); Update = every frame (60×/sec), FixedUpdate = physics
  clock; Time.deltaTime as the frame-rate equalizer ("per second, not per frame");
  why `speed * Time.deltaTime` appears in every AI movement script.
- **Blocks:** text, table (lifecycle method → when → typical use), walkthrough (a mover
  script through two frames), predict-output (Awake/Start/Update print order), quiz.

### 2-3 · The Inspector Is Also Code
- **Objective:** Learner can explain [SerializeField] and public-field exposure, and
  diagnose the #1 confusion: Inspector values OVERRIDE script defaults.
- **Cover:** Serialization = the editor saving field values into the scene/prefab;
  `[SerializeField] private float speed = 5f;` — the 5f is only the default; once saved,
  the Inspector value wins, so "I changed the code but nothing changed" usually means
  "the value lives in the editor half now"; public fields vs [SerializeField] private
  (AI writes both; the latter is tidier); which types serialize; None (unassigned)
  references = the NRE factory (1-6 callback).
- **Blocks:** text, callout(warning — the override trap, THE takeaway), code + `text`-lang
  Inspector listing showing a changed value, spot-the-bug (default changed in code while
  Inspector override rules), quiz.

### 2-4 · Finding Things: References Done Right
- **Objective:** Learner can inventory the ways scripts get references (Inspector drag,
  GetComponent, Find-by-name/type, singletons) and rank their smell level in AI code.
- **Cover:** The reference problem ("my script needs the CampHealth — how does it get
  it?"); Inspector wiring as the honest default; GetComponent for siblings;
  `FindFirstObjectByType` (and the deprecated `FindObjectOfType` AI still emits — stale-
  data teaching moment) as a scattered smell when everywhere; string-based Find as the
  worst (renames break silently); "who assigns this field?" as a review question.
- **Blocks:** text, table (technique → when fine → smell sign), spot-the-bug (Find by
  name after a rename — returns null), quiz.

### 2-5 · Physics, Collisions, and Triggers
- **Objective:** Learner can read Rigidbody/collider setups and collision callbacks, and
  answer "why doesn't my collision fire?" with the checklist.
- **Cover:** Rigidbody = physics takes the wheel; colliders = shape; trigger vs collision
  (ghost sensor vs solid hit); OnCollisionEnter/OnTriggerEnter signatures read; the
  requirements checklist (at least one Rigidbody, matching layers, isTrigger flags) —
  editor-half again; FixedUpdate for physics (2-2 callback); reading the Foxfire
  ResourceNode's pickup trigger end to end.
- **Blocks:** text, walkthrough (pickup trigger flow), table (the why-no-collision
  checklist), spot-the-bug, quiz.

### 2-6 · Coroutines and Events: Code Across Time
- **Objective:** Learner can read `IEnumerator` coroutines ("pause here, resume next
  frame/later") and event subscriptions ("when X happens, run these").
- **Cover:** Coroutines: StartCoroutine, `yield return null` (next frame),
  `yield return new WaitForSeconds(2f)`; the night-wave countdown example; NOT threads
  (honesty); C# events/UnityEvents at reading level: publisher/subscriber, += subscribe,
  -= unsubscribe (and the leak when AI forgets — plant for 8-1); Inspector-wired
  UnityEvents as editor-half event wiring.
- **Blocks:** text, walkthrough (countdown coroutine across time), predict-output
  (coroutine print order), quiz.

---

## Module 3 — The Unity Project: Scenes, Prefabs, Assets (5 lessons)

### 3-1 · Scenes and the Hierarchy
- **Objective:** Learner can read a hierarchy tree, explain scene = the stage with a
  saved arrangement, and distinguish scene objects from runtime-spawned ones.
- **Cover:** Scene as saved stage; hierarchy nesting = Transform parenting (moves with
  parent); active scene, multi-scene at recognition; what Instantiate adds at runtime
  (won't be there on reload); DontDestroyOnLoad at recognition ("survives scene
  changes — where AI puts managers"); reading the Foxfire main scene tree.
- **Blocks:** text, code (`text`-lang annotated hierarchy), walkthrough (Instantiate at
  runtime vs scene-authored), quiz.

### 3-2 · Prefabs: The Blueprint Economy
- **Objective:** Learner can explain prefab → instance → override → apply, and why an AI
  change to a prefab appears "everywhere at once."
- **Cover:** Prefab = asset blueprint, instances in scenes; blue names in hierarchy;
  overrides (bold values) and apply/revert; editing the prefab vs editing one instance —
  the "why did ALL enemies change" moment; prefab variants at recognition; class↔prefab
  is the C# class↔instance idea made visible (1-4 callback — satisfying rhyme).
- **Blocks:** text, callout(why — the rhyme with classes), `text`-lang listing (prefab vs
  instance with an override), quiz, mission (in your project: change a prefab, watch
  instances; override one instance, apply/revert with your AI narrating what happened).

### 3-3 · ScriptableObjects: Data as Assets
- **Objective:** Learner can recognize a ScriptableObject definition and asset, explain
  "data that lives outside scenes", and judge when AI reaching for one is right vs
  overengineering.
- **Cover:** The pattern: ItemDefinition SO (name, icon, gatherTime) shared by many
  scenes/prefabs; CreateAssetMenu attribute read; SO vs plain fields (shared vs
  per-instance — the classic confusion: changing SO data changes it for everyone,
  including at runtime in-editor); when one enum would have done (overengineering smell).
- **Blocks:** text, code (annotated SO class + how a MonoBehaviour references it),
  predict-output or spot-the-bug (runtime SO mutation surprise), quiz.

### 3-4 · Input and UI: The Player-Facing Layer
- **Objective:** Learner can read new-Input-System action references and a button→handler
  chain, and locate "which half" input/UI problems live in.
- **Cover:** New Input System at reading level: actions/bindings as an editor-half asset,
  `OnMove(InputValue value)` / action callbacks in code; the legacy `Input.GetKey` AI
  still writes (stale-data flag — works only if the old system is enabled: a
  PROJECT-SETTING, editor half!); UI: Canvas, a button's OnClick wired in Inspector vs
  in code; one full chain read: press E → gather action → PlayerGatherer.OnGather →
  CampInventory updates → UI label refreshes.
- **Blocks:** text, compare (legacy input vs new input reading the same intent),
  walkthrough (the full E-to-UI chain), quiz.

### 3-5 · Case Study: Reading a Whole Feature — "Gather a Resource"
- **Objective:** Integration read: the learner follows one Foxfire feature across BOTH
  halves — scene wiring, prefabs, three scripts, an event, and UI — and summarizes it.
- **Cover:** The vertical slice as the unit of understanding (plants G4-5's slicing
  advice); presented as: hierarchy listing → ResourceNode.cs → PlayerGatherer.cs →
  CampInventory.cs (1-7's class, now wired to the engine) → UI hookup; every
  cross-script reference explained via 2-4's techniques; ends with the one-paragraph
  summary the learner should now be able to write.
- **Blocks:** text (short), 2–3 walkthroughs (one per script, ~25 lines each), `text`-lang
  hierarchy listing, quiz (integration questions: "where would you change gather speed?
  which half? which file?").
- **Model note:** written by Opus (integration-heavy).

---

## Module 4 — How AI Writes Unity Code (5 lessons)

### 4-1 · What the AI Can and Can't See in Unity
- **Objective:** Learner can predict what a coding AI knew when it wrote a script — and
  what editor-half state it was blind to — and hand it the missing context deliberately.
- **Cover:** AI sees: .cs files (well), scene/prefab YAML (poorly — huge, GUID-riddled);
  AI doesn't see: your hierarchy, Inspector values, project settings, play-mode behavior;
  consequences: scripts that assume wiring you don't have, duplicate managers, wrong
  input system; the fix: describe the scene in words, paste component lists, state Unity/
  package versions in your brief; Claude Code + Unity MCP sidebar: with MCP the AI CAN
  read the hierarchy/run the editor — what that changes and what it still can't judge
  (game feel).
- **Blocks:** text, walkthrough (`text`-lang transcript: AI writes a controller assuming a
  Rigidbody that isn't there; annotated), callout(tip — the context checklist),
  callout(tip — "The Claude Code way"), quiz.

### 4-2 · The Unity Failure Catalog
- **Objective:** Learner can name the six Unity-flavored AI failure modes and match
  symptoms to them.
- **Cover:** (1) Hallucinated/deprecated APIs (methods that never existed; `FindObjectOfType`
  era code); (2) stale-version patterns (2019 forum answers: old Input, legacy netcode
  spellings); (3) editor-blind fixes (compiles, but the scene was never wired — "did you
  also…?" instructions buried in chat); (4) Update-loop abuse (polling, Find-per-frame);
  (5) manager sprawl (five singletons where one component would do); (6) package-brain
  (asset-store suggestion for a 10-line problem). Each: vivid mini-example + smell +
  question to ask.
- **Blocks:** text, table (failure → smell → question), spot-the-bug (plausible script
  with a hallucinated API call), quiz (symptom → failure matching).

### 4-3 · Compiles ≠ Works: The Play-Mode Gap
- **Objective:** Learner adopts the two-gate verification: gate 1 = compiles (console
  clean), gate 2 = behaves in play mode — and can read the Unity console like evidence.
- **Cover:** Why Unity widens the plausible-but-wrong gap (runtime depends on scene
  state the AI never saw); console literacy: red vs yellow, double-click-to-line, stack
  traces pointing into YOUR script vs engine internals; play-mode testing as the floor
  (and the play-mode-edits-don't-save trap — editor-half classic); "it ran once" ≠
  works (host vs client foreshadowing G5).
- **Blocks:** text, code (`text`-lang annotated console output with an NRE), table (the
  two gates + what each catches), quiz, mission (plant-a-bug: have your AI intentionally
  mis-wire something, practice reading the console cold, then fix WITH the AI).

### 4-4 · Reading Unity Diffs: Code, Scenes, and the Sacred .meta
- **Objective:** Learner can review an AI change touching .cs AND .unity/.prefab files:
  apply the diff ritual to code, sanity-check YAML changes, and protect .meta files.
- **Cover:** .cs diffs — Course 1's 5-question ritual restated in one callout (and
  pointed to for the full drill); scene/prefab diffs: YAML you skim for INTENT (added
  component? changed value? GUID reference swapped?) not line-by-line mastery; the
  rules: small commits before AI sessions, never let AI delete/regenerate .meta files,
  beware giant scene diffs from a "tiny" ask (scope creep made visible); Unity's
  "Force Text" serialization as the setting that makes any of this reviewable.
- **Blocks:** text, code (lang "diff" — a .cs diff), code (lang "diff" — a small .prefab
  diff, annotated for intent-reading), callout(warning — .meta rules), quiz.

### 4-5 · The Bridge: Driving Skills, Unity Edition
- **Objective:** Learner can apply Course 1's driving playbook (brief → slice → review →
  interrogate → verify) to Unity work, with the Unity-specific twists.
- **Cover:** Explicitly a bridge: name what lives in Course 1 (web library, modules 5–6:
  briefs, scoping, diff ritual, interrogation, doom loops, guardrails) and DON'T re-teach;
  the Unity twists on each: briefs carry scene context + versions (4-1); slices are
  vertical features (3-5); review covers two halves (4-4); interrogation adds "what must
  exist in the scene for this to work?" and "which lifecycle method does this depend
  on?"; verification = the two gates (4-3) + play-mode evidence; doom-loop exit includes
  reverting scene files (git, pointed at Course 1's 8-1); the Unity prompt bank.
- **Blocks:** text, callout(tip — Unity prompt bank), compare (a vague Unity ask vs a
  context-rich brief), quiz, mission (write a context-rich brief for a real feature in
  your game; run it; grade the result against your own done-when list).

---

## Module 5 — Netcode for GameObjects: Foundations (6 lessons)

### 5-1 · Multiplayer Changes Everything
- **Objective:** Learner can explain why multiplayer is an architecture (many machines,
  one truth), not a feature, and name the roles: server, host, client.
- **Cover:** The core shift: 8 Foxfire players = 8 machines each running the game, all
  needing to agree; authority — someone must own the truth (the server), or cheaters and
  desyncs own you; host = server+client in one (the common co-op shape); latency as
  physics (light is only so fast) — every design accommodates it; what NGO is (Unity's
  official netcode package) and what it does for you.
- **Blocks:** text, callout(why), table (server/host/client/dedicated — who runs what),
  quiz (scenario: "where should the damage decision happen?").

### 5-2 · NGO's Building Blocks
- **Objective:** Learner can read a netcode script's skeleton: NetworkManager,
  NetworkObject, NetworkBehaviour, and the guard properties (IsServer/IsClient/IsOwner/
  IsHost) as the grammar of "who am I in this scene?"
- **Cover:** NetworkManager = the conductor (one per game, editor-half config);
  NetworkObject component = "this thing exists across the network"; NetworkBehaviour =
  MonoBehaviour + network powers (extends 2-2's contract); the guards: every serious
  netcode method starts with them — read `if (!IsServer) return;` as a bouncer;
  OnNetworkSpawn vs Start (lifecycle, extended).
- **Blocks:** text, walkthrough (a NetworkBehaviour skeleton, guard-by-guard), table
  (guard → true when), predict-output (which log prints on host vs client), quiz.

### 5-3 · NetworkVariables: State That Replicates ★ GOLD STANDARD
- **Objective:** Learner can read a NetworkVariable declaration and answer the two
  reading questions: who may write it, and what happens on every machine when it changes.
- **Cover:** `NetworkVariable<int> CampHealth` — declared once, exists everywhere;
  write permission (server-write by default — and why that default is safety);
  .Value reads/writes; OnValueChanged as the replication doorbell (2-6 events callback);
  the Foxfire camp-health bar: server changes value → every client's UI updates;
  spot the classic bug: client code writing a server-permission variable (silently
  rejected/error — the "works on host, breaks on client" fingerprint).
- **Blocks:** text, walkthrough (camp health end to end across two machines), predict-
  output ("host runs this, what does the CLIENT see?"), spot-the-bug (client write),
  quiz.

### 5-4 · RPCs: Messages Across the Wire
- **Objective:** Learner can read RPC declarations and follow a request→validate→apply
  round trip; can recognize both NGO 2.x `[Rpc(SendTo.Server)]` and legacy
  `[ServerRpc]`/`[ClientRpc]` spellings.
- **Cover:** NetworkVariables carry state; RPCs carry MOMENTS ("I pressed gather!");
  the canonical pattern: client calls a server RPC (request) → server validates (is the
  node in range? not depleted?) → server updates NetworkVariables or fires client RPCs
  (result); naming conventions (…Rpc suffix required); NGO 2.x unified attribute vs the
  legacy pair — both shown because AI emits both (stale-data flag, 4-2 callback);
  why "client tells server what happened" (instead of asking) is the cheat smell.
- **Blocks:** text, walkthrough (gather request round trip), compare (2.x spelling vs
  legacy spelling of the same RPC), spot-the-bug (server skips validation), quiz.

### 5-5 · Ownership and Authority
- **Objective:** Learner can explain NetworkObject ownership, distinguish owner-
  authoritative from server-authoritative movement, and articulate the trade.
- **Cover:** Every NetworkObject has an owner (usually: your player object is yours);
  IsOwner gating input code (only I steer my fox); movement sync flavors:
  NetworkTransform (server-auth by default) vs owner-auth (client-auth) — responsive
  but trusting; the trade stated honestly for a co-op game (friends ≠ adversaries, so
  owner-auth is usually fine — a DESIGN decision the learner now gets to make
  deliberately); ownership transfer at recognition.
- **Blocks:** text, callout(why — the trust spectrum), walkthrough (an owner-gated
  movement script), quiz (scenario: which authority for X?).

### 5-6 · Spawning: Objects That Exist Everywhere
- **Objective:** Learner can read spawn code (`Instantiate` + `NetworkObject.Spawn`),
  explain the network prefabs list (editor half!), and diagnose the "only the host sees
  it" bug.
- **Cover:** Local Instantiate vs networked existence — Spawn() is the broadcast moment;
  server-only spawning (guards, 5-2); the NetworkPrefabs registration list — the
  editor-half requirement AI forgets to mention (4-2's editor-blind failure, now with
  teeth); despawn and ownership on spawn; scene-placed NetworkObjects vs runtime-spawned.
- **Blocks:** text, walkthrough (WaveSpawner spawning a night creature), spot-the-bug
  (Instantiate without Spawn — "only the host sees it"), quiz.

---

## Module 6 — Multiplayer Patterns for a Co-op Game (5 lessons)

### 6-1 · The Connection Flow: From Menu to Spawned Player
- **Objective:** Learner can narrate what happens between "Join" click and a fox standing
  in the valley: StartHost/StartClient, approval, player-prefab spawn, and where each
  step can fail.
- **Cover:** NetworkManager.StartHost()/StartClient(); the player prefab (auto-spawned
  per connection — editor-half config); connection approval at recognition (password,
  version match, max players — Foxfire's 8); spawn points; OnClientConnected callbacks;
  the failure map (wrong address, version mismatch, approval denial) for debugging
  "we can't connect".
- **Blocks:** text, walkthrough (the join sequence as a timeline), table (failure →
  symptom → first check), quiz.

### 6-2 · Syncing the World (Without Syncing Everything)
- **Objective:** Learner can decide, for any piece of game state, whether it should
  replicate, be derived locally, or stay local-only — the bandwidth mindset.
- **Cover:** The three buckets with Foxfire examples: replicate (camp health, node
  depletion), derive (health-bar color — compute from replicated value), local-only
  (your camera, your UI selection); NetworkTransform sync settings (position only? at
  what threshold?) as editor-half tuning; interpolation = smoothing between updates
  (why remote players don't teleport); tick rate at recognition; the smell: AI syncing
  per-frame cosmetics.
- **Blocks:** text, table (state → bucket → why), walkthrough (health bar: one replicated
  int, everything else derived), quiz.

### 6-3 · Server-Authoritative Gameplay: The Night Wave
- **Objective:** Integration read: learner follows the wave fight end to end — server
  spawns, clients render, damage requests validate server-side, shared state updates.
- **Cover:** The WaveSpawner (5-6) + creature attacks camp (server-side collision →
  CampHealth NetworkVariable, 5-3) + player attacks creature (client input → server RPC
  → validate range/cooldown → apply damage, 5-4) + death broadcast; the whole module-5
  toolkit in one story; "why can't the client just set the creature's health?" answered
  by architecture.
- **Blocks:** text (short), 2 walkthroughs (server side, client side), quiz (integration:
  "creature takes no damage on clients but dies on host — which piece is miswired?").
- **Model note:** written by Opus (integration-heavy).

### 6-4 · Late Joiners, Disconnects, and the Passage of Time
- **Objective:** Learner can explain what NGO synchronizes automatically for a late
  joiner (current NetworkVariable values, spawned objects) vs what it never replays
  (past RPCs, local side effects) — and read catch-up code.
- **Cover:** The friend who joins at night: they get current state (health, spawned
  creatures) but missed every RPC (the "wave started!" banner never showed); the rule:
  STATE catches up, MOMENTS don't — design accordingly (derive UI from state, 6-2);
  disconnect handling: what despawns with an owner, OnClientDisconnected; host quits =
  session over (host migration honesty: NGO doesn't give it to you — plan around it);
  reconnect UX at recognition.
- **Blocks:** text, callout(warning — state vs moments, THE takeaway), walkthrough
  (late-join catch-up in OnNetworkSpawn), quiz.

### 6-5 · Testing Multiplayer Without Going Mad
- **Objective:** Learner can run their game as host + client on one machine, knows the
  tooling (Multiplayer Play Mode / builds), and adopts the two-instance verification bar
  for ALL netcode changes.
- **Cover:** The new verification floor: every netcode change is tested as host AND
  client (extends 4-3's two gates to three); Unity 6 Multiplayer Play Mode (virtual
  players in-editor); the build+editor combo; what to look for (does the CLIENT see it?
  — the recurring question); simulating latency at recognition; the discipline: never
  accept an AI netcode change verified only as host.
- **Blocks:** text, table (testing option → setup → catches what), quiz, mission (run
  your game two-instance, break something on purpose on the client side, watch the
  asymmetry — with your AI narrating; Claude Code/Unity MCP sidebar: MCP can enter play
  mode and read console for you).

---

## Module 7 — Steam: Shipping on the Platform (5 lessons)

### 7-1 · Steamworks 101: What Steam Gives You
- **Objective:** Learner can list what Steamworks provides (identity, friends, lobbies,
  achievements, cloud, workshop), explain App IDs and init, and identify which wrapper
  their AI-generated code is using.
- **Cover:** Steam as the living room your game plays in; App ID (and 480/Spacewar, the
  test ID everyone ships with by accident — warning); the two C# wrappers: Steamworks.NET
  (thin, most tutorials and AI output — this course's dialect) vs Facepunch.Steamworks
  (idiomatic C#) at recognition; reading SteamAPI.Init() and the SteamManager pattern;
  "Steam must be running" as the dev-loop reality; the partner dashboard exists (web
  config half — like the editor half, AI can't click it for you).
- **Blocks:** text, code (annotated init/SteamManager), table (feature → what Steam
  handles → what you write), quiz.

### 7-2 · Lobbies and Invites: Friends Find Each Other
- **Objective:** Learner can read a lobby lifecycle — create, data, friend invite, join —
  written in Steam's callback style, and explain why lobbies aren't the game connection.
- **Cover:** Lobby = a meeting room with a whiteboard (metadata), NOT the game session
  itself (7-3 completes the story); Steamworks.NET's callback pattern: `Callback<LobbyCreated_t>`
  / CallResults — old-school C# worth reading slowly (2-6 events callback);
  create → set lobby data → friend gets invite via overlay → join → read lobby data;
  the Foxfire LobbyPanel read end to end; lobby limits (8 players) and visibility
  (friends-only vs public).
- **Blocks:** text, walkthrough (lobby callback chain), predict-output (callback order),
  quiz.

### 7-3 · Steam + NGO: The Transport Story
- **Objective:** Learner can explain how the Steam lobby hands off to the NGO session —
  the transport swap (Steam sockets/relay instead of raw IP) — and why that means no
  port forwarding.
- **Cover:** The missing piece from 5-x: NGO's default Unity Transport wants addresses;
  friends don't have static IPs; Steam relay (SDR) = Valve carries the packets, identity
  = SteamID; community transports (e.g. a Steamworks/Facepunch transport for NGO) at
  recognition — read the config, don't memorize APIs (names vary; API-fidelity rule);
  the full Foxfire flow finally assembled: create lobby → write host's SteamID to lobby
  data → friend joins lobby → reads SteamID → StartClient over Steam transport; what
  breaks where (lobby joined but session fails = transport half).
- **Blocks:** text, walkthrough (the assembled flow, `text`-lang sequence), table
  (symptom → lobby half or transport half), quiz.

### 7-4 · Achievements, Stats, and Cloud Saves
- **Objective:** Learner can read achievement/stat trigger code, explain the
  dashboard-defined half, and review AI integration for the classic sins.
- **Cover:** Achievements: defined on the partner dashboard (names/art/IDs), TRIGGERED
  in code (SetAchievement/StoreStats — read the pair, and the forgot-StoreStats bug);
  "First Night Survived" wired into 6-3's wave end; stats (cumulative counters) at
  recognition; cloud saves: mostly config (auto-cloud) — what the code half looks like
  when present; review checklist: no achievement spam per-frame (8-2 hook), triggers
  server-validated in multiplayer (else self-award cheating — 5-4 callback), test-mode
  reset.
- **Blocks:** text, code (annotated achievement trigger), spot-the-bug (SetAchievement
  in Update / missing StoreStats), quiz.

### 7-5 · The Steam Ship Checklist
- **Objective:** Learner can narrate the path from build folder to a friend's Steam
  library — depots, builds, branches — and run the pre-ship review of all AI-written
  Steam code.
- **Cover:** SteamPipe mental model: depot (the files) → build (a version) → branch
  (default/beta) — at recognition, dashboard-half; uploading via SteamCmd exists (AI can
  write the script; the dashboard clicks are yours); playtest via beta branch with
  friends; the pre-ship review checklist assembled from 7-1..7-4 (real App ID not 480,
  init guarded, offline degrades gracefully, achievements validated, no API secrets in
  client code — Course 1 security rhyme); store page basics in one honest paragraph.
- **Blocks:** text, table (the ship checklist), quiz, mission (dry run: build your game,
  and with your AI, write your own depot/branch plan + pre-ship review of any Steam code
  you have).

---

## Module 8 — Quality, Performance, Shipping (4 lessons)

### 8-1 · The Unity Bug Field Guide
- **Objective:** Learner can classify a Unity bug — scene-wiring NRE, lifecycle-order,
  frame-dependence, physics-config, event-leak, netcode-desync — and aim the
  investigation with the family's first question.
- **Cover:** Six families with vivid specimens: NRE/wiring ("worked yesterday" = a
  reference got unassigned); lifecycle races (Awake reads what Start sets — 2-2);
  frame-dependence (fast machine = fast fox: missing deltaTime); physics config (trigger
  never fires: no Rigidbody — 2-5 checklist); event leaks (subscribed, never
  unsubscribed — the ghost handler, 2-6); desync ("host sees it, client doesn't" —
  module 5's guards/spawn/permission trio); table: family → specimen → signature
  symptom → first question.
- **Blocks:** text, table, spot-the-bug, quiz (symptom → family matching).

### 8-2 · Performance: Frames Are a Budget
- **Objective:** Learner can explain the frame budget (16.6ms at 60fps), recognize the
  three AI performance sins, and use the profiler at look-don't-touch level.
- **Cover:** Games die by milliseconds, not seconds (different from web!); the budget
  metaphor; the three sins in AI Unity code: allocation in Update (GC spikes = hitches),
  Find/GetComponent per frame (2-4 callback — cache it), logging floods in hot paths;
  Profiler at recognition (the spike tells you WHERE); netcode adds bandwidth budget
  (6-2 callback); measure-then-care honesty (premature optimization is still
  overengineering).
- **Blocks:** text, code (annotated Update with all three sins), spot-the-bug (same
  idea, learner finds them), quiz.

### 8-3 · Builds: Your Game on Someone Else's Machine
- **Objective:** Learner can explain editor vs build differences, produce/read a
  development build's log, and diagnose the "works in editor, breaks in build" family.
- **Cover:** The editor is a padded room (references auto-heal-ish, exceptions visible);
  builds are the street: Build Settings scene list (scene not added = the classic),
  platform differences, file paths (Application.persistentDataPath vs editor paths),
  development builds + player logs (where they live, how to read them — 4-3's console
  literacy, shipped edition); IL2CPP/stripping at one-sentence recognition; the ritual:
  test a real build before any Steam upload (7-5 hook).
- **Blocks:** text, table (editor vs build differences → symptom), code (`text`-lang
  annotated player log excerpt), quiz.

### 8-4 · Capstone: Ship a Co-op Feature ★ Opus
- **Objective:** Graduation mission: drive the AI to build one real networked feature in
  the learner's own game, producing evidence at every gate.
- **Cover:** Short ceremonial prose; the mission: spec a small co-op feature (suggested:
  a shared campfire that heals nearby players at night — touches spawn, NetworkVariable,
  RPC or trigger, UI) using the Unity brief (4-5) → slice it (vertical, 3-5) → commit
  first (Course 1 8-1 pointer) → build slice by slice reading every diff, both halves
  (4-4) → interrogate anything unclear (4-5 prompt bank) → verify at all three gates:
  compiles, plays, plays as CLIENT (6-5) → wire one achievement to it (7-4) → run the
  pre-ship review (7-5) → write the one-paragraph "how it works" explanation. Checklist
  = the gates + evidence; reflection = "what would you now catch that month-ago-you
  shipped?"; final 8-question integration quiz across all modules (scenario-heavy:
  console outputs, desync symptoms, diff excerpts).
- **Blocks:** text (short), mission (estMinutes 120, the full arc), quiz (8 integration
  questions).

---

## Glossary (course-scoped)
`src/content/courses/gamedev/glossary.js` — ~90 terms: every jargon term introduced in
this course (GameObject, component, prefab, MonoBehaviour, lifecycle, serialization,
coroutine, NetworkVariable, RPC, authority, ownership, transport, lobby, App ID, depot,
frame budget, NRE, …), one plain-English sentence each, seeLesson ids. Written by a
dedicated agent after all lessons exist.
