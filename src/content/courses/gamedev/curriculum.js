// Master curriculum map for the Unity Game Development library (course "gamedev").
// Single source of truth for module/lesson structure. Lesson content lives in
// ./modules/module-<m>/lesson-<id>.js — one file per lesson. Plain data only.

const curriculum = {
  id: "gamedev",
  title: "Unity Game Development",
  tagline: "Read the C#, the scenes, and the netcode behind your AI-built game.",
  modules: [
    {
      id: "0",
      title: "Orientation: From Player to Director",
      tagline: "Why reading beats writing in game dev, and Unity's two halves.",
      lessons: [
        { id: "0-1", title: "From Player to Director" },
        { id: "0-2", title: "The Two Halves of Unity" },
        { id: "0-3", title: "How to Learn Here (and Your AI as Unity Tutor)" },
      ],
    },
    {
      id: "1",
      title: "Reading C#",
      tagline: "Native C# literacy: types, methods, classes, collections, null.",
      lessons: [
        { id: "1-1", title: "Scripts and Projects: What You're Looking At" },
        { id: "1-2", title: "Variables and Types: C# Is Strict" },
        { id: "1-3", title: "Methods: Functions With Contracts" },
        { id: "1-4", title: "Classes: The Blueprint and the Built" },
        { id: "1-5", title: "Collections and Loops" },
        { id: "1-6", title: "Properties, null, and the Billion-Dollar Bug" },
        { id: "1-7", title: "Reading a Whole C# Script, Top to Bottom" },
      ],
    },
    {
      id: "2",
      title: "How Unity Actually Runs Your Code",
      tagline: "GameObjects, the lifecycle, the Inspector, physics, and time.",
      lessons: [
        { id: "2-1", title: "GameObjects and Components" },
        { id: "2-2", title: "MonoBehaviour and the Lifecycle" },
        { id: "2-3", title: "The Inspector Is Also Code" },
        { id: "2-4", title: "Finding Things: References Done Right" },
        { id: "2-5", title: "Physics, Collisions, and Triggers" },
        { id: "2-6", title: "Coroutines and Events: Code Across Time" },
      ],
    },
    {
      id: "3",
      title: "The Unity Project: Scenes, Prefabs, Assets",
      tagline: "The editor half: scenes, the blueprint economy, data, input, UI.",
      lessons: [
        { id: "3-1", title: "Scenes and the Hierarchy" },
        { id: "3-2", title: "Prefabs: The Blueprint Economy" },
        { id: "3-3", title: "ScriptableObjects: Data as Assets" },
        { id: "3-4", title: "Input and UI: The Player-Facing Layer" },
        { id: "3-5", title: "Case Study: Reading a Whole Feature" },
      ],
    },
    {
      id: "4",
      title: "How AI Writes Unity Code",
      tagline: "What your AI can't see, how it fails in Unity, and the bridge to driving it.",
      lessons: [
        { id: "4-1", title: "What the AI Can and Can't See in Unity" },
        { id: "4-2", title: "The Unity Failure Catalog" },
        { id: "4-3", title: "Compiles ≠ Works: The Play-Mode Gap" },
        { id: "4-4", title: "Reading Unity Diffs" },
        { id: "4-5", title: "The Bridge: Driving Skills, Unity Edition" },
      ],
    },
    {
      id: "5",
      title: "Netcode for GameObjects: Foundations",
      tagline: "Many machines, one truth: NGO's building blocks read fluently.",
      lessons: [
        { id: "5-1", title: "Multiplayer Changes Everything" },
        { id: "5-2", title: "NGO's Building Blocks" },
        { id: "5-3", title: "NetworkVariables: State That Replicates" },
        { id: "5-4", title: "RPCs: Messages Across the Wire" },
        { id: "5-5", title: "Ownership and Authority" },
        { id: "5-6", title: "Spawning: Objects That Exist Everywhere" },
      ],
    },
    {
      id: "6",
      title: "Multiplayer Patterns for a Co-op Game",
      tagline: "Connection flow, world sync, server authority, late joiners, testing.",
      lessons: [
        { id: "6-1", title: "The Connection Flow" },
        { id: "6-2", title: "Syncing the World" },
        { id: "6-3", title: "Server-Authoritative Gameplay: The Night Wave" },
        { id: "6-4", title: "Late Joiners, Disconnects, and the Passage of Time" },
        { id: "6-5", title: "Testing Multiplayer Without Going Mad" },
      ],
    },
    {
      id: "7",
      title: "Steam: Shipping on the Platform",
      tagline: "Steamworks, lobbies and invites, the NGO transport story, and shipping.",
      lessons: [
        { id: "7-1", title: "Steamworks 101" },
        { id: "7-2", title: "Lobbies and Invites" },
        { id: "7-3", title: "Steam + NGO: The Transport Story" },
        { id: "7-4", title: "Achievements, Stats, and Cloud Saves" },
        { id: "7-5", title: "The Steam Ship Checklist" },
      ],
    },
    {
      id: "8",
      title: "Quality, Performance, Shipping",
      tagline: "The Unity bug field guide, frame budgets, builds, and the capstone drive.",
      lessons: [
        { id: "8-1", title: "The Unity Bug Field Guide" },
        { id: "8-2", title: "Performance: Frames Are a Budget" },
        { id: "8-3", title: "Builds: Your Game on Someone Else's Machine" },
        { id: "8-4", title: "Capstone: Ship a Co-op Feature" },
      ],
    },
  ],
};

export default curriculum;
