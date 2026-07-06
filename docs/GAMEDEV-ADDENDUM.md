# Game Dev Course Addendum — binding on top of STYLE-GUIDE.md and CONTENT-SCHEMA.md

Applies to every lesson in course `gamedev`. Where this file and the style guide
conflict, this file wins (it exists because games differ).

## Version ground truth

Unity 6 LTS · Netcode for GameObjects 2.x · the new Input System · Steamworks.NET as the
Steam dialect (Facepunch.Steamworks at recognition only). State these assumptions when
version matters; the learner's AI will constantly emit older patterns, and several
lessons teach exactly that.

## API-fidelity rules (the #1 review criterion for this course)

C# samples can't be executed in the browser, so plausible-but-fake APIs are this course's
biggest risk. Therefore:
1. **Never invent API names.** Use only APIs you are certain exist in the ground-truth
   versions. When unsure of an exact modern name, teach the PATTERN and say plainly
   "the exact call varies by version — ask your AI to confirm against your installed
   package" (this models the behavior we teach).
2. Core teaching APIs are safe and encouraged: MonoBehaviour lifecycle methods,
   GetComponent/AddComponent, Instantiate/Destroy, Time.deltaTime, Debug.Log, Rigidbody/
   Collider callbacks, StartCoroutine/yield, NetworkBehaviour, NetworkVariable<T>,
   NetworkObject.Spawn, NetworkManager.StartHost/StartClient, IsServer/IsClient/IsOwner,
   OnNetworkSpawn, SteamAPI.Init, SteamMatchmaking lobby calls, SteamUserStats
   SetAchievement/StoreStats.
3. Legacy spellings (`[ServerRpc]`/`[ClientRpc]`, `Input.GetKey`, `FindObjectOfType`)
   appear ONLY when flagged as "what stale training data looks like" — never as current
   practice.
4. Editor menus/settings are named at recognition level ("the NetworkPrefabs list on
   your NetworkManager") without click-path precision that rots.

## Language tags

- C# code: lang `csharp`.
- Scene/prefab excerpts and YAML: lang `yaml` (keep excerpts under 15 lines, annotated).
- Hierarchy trees, Inspector listings, console output, AI-chat transcripts: lang `text`.
- Diffs (including .prefab/.unity diffs): lang `diff`.

## Editor-half conventions (how to "show" the editor in a text medium)

- **Hierarchy listing** (lang text): indented tree, annotations point at lines.
  Example shape: `Camp` / `  CampHealthBar (Canvas)` / `  ResourceNode_Oak`.
- **Inspector listing** (lang text): component names flush left, fields indented as
  `field: value`, unassigned references written `target: None ⚠`.
- **Console listing** (lang text): one entry per line, prefix `[Error]`/`[Warning]`.
- Never pretend these are screenshots; the prose says "in your Inspector you'd see…".

## No sandboxes; prediction is the drill

`sandbox` blocks are forbidden in this course (C# doesn't run in the browser — lesson
0-3 tells the learner why). Predict-output drills state EXACT `Debug.Log` output and
lean on the misconception-in-the-wrong-choices rule harder than ever. Missions carry the
hands-on load: they run in the learner's own Unity project.

## Foxfire Valley canon (keep names identical across lessons)

The running example: a 3D co-op game (2–8 players) — gather by day, defend the camp at
night. Canonical names: scripts `PlayerGatherer`, `CampInventory`, `CampHealth`,
`ResourceNode`, `WaveSpawner`, `NightCreature`, `LobbyPanel`; resources `wood`, `berries`,
`emberShards`; the achievement "First Night Survived". Players are foxes. Don't invent
parallel systems that contradict earlier lessons' Foxfire code — check the module's
earlier lessons and the case studies (3-5, 6-3).

## Claude Code sidebars (exception to tool-neutrality)

Missions and prose stay tool-agnostic ("your AI tool"), BUT each lesson MAY include at
most one callout of variant `tip` titled exactly `The Claude Code way` — 2–4 sentences
on what Claude Code + Unity MCP adds for that lesson's topic (reading the hierarchy,
entering play mode, running editor operations, reading the console). Only include it
where MCP genuinely changes the workflow; never make a mission depend on it.

## Cross-referencing

- Within this course: "lesson 2-3" (plain text, as usual).
- To Course 1: "the web library's lesson 6-3" — used mainly by module 4's bridge
  lessons. Never assume the learner has read Course 1; bridge references are always
  "the full drill lives there if you want it", not dependencies.

## Timing note

`minutes` on a lesson = reading/drill time (validator caps at 45). Big missions carry
their own `estMinutes` (capstone: 120) — don't fold mission time into lesson minutes.
