// The master curriculum map. Single source of truth for module/lesson structure.
// Lesson content lives in ./modules/module-<m>/lesson-<id>.js — one file per lesson.
// This file is plain data: the app, the validator, and the docs all read it.

const curriculum = {
  title: "AI Dev School",
  tagline: "From passenger to driver: read the code your AI writes, and steer it.",
  modules: [
    {
      id: "0",
      title: "Orientation: From Passenger to Driver",
      tagline: "Why reading beats writing, what a program actually is, and how to learn here.",
      lessons: [
        { id: "0-1", title: "From Passenger to Driver" },
        { id: "0-2", title: "What a Program Actually Is" },
        { id: "0-3", title: "How to Use This School (and Your AI Tutor)" },
      ],
    },
    {
      id: "1",
      title: "The Anatomy of Code",
      tagline: "Line-level JavaScript literacy: name what every line is doing.",
      lessons: [
        { id: "1-1", title: "What You're Looking At: Files and Project Structure" },
        { id: "1-2", title: "Variables: Names for Things" },
        { id: "1-3", title: "Data Types: Kinds of Stuff" },
        { id: "1-4", title: "Arrays and Objects: Lists and Records" },
        { id: "1-5", title: "Functions: Named Recipes" },
        { id: "1-6", title: "Control Flow: Decisions and Repetition" },
        { id: "1-7", title: "Reading a Whole File, Top to Bottom" },
      ],
    },
    {
      id: "2",
      title: "Following the Data",
      tagline: "Where values live, how they move, and the three concepts behind most bugs.",
      lessons: [
        { id: "2-1", title: "The Life of a Value" },
        { id: "2-2", title: "Scope: Who Can See What" },
        { id: "2-3", title: "State: Data That Remembers" },
        { id: "2-4", title: "Events: Code That Waits" },
        { id: "2-5", title: "Async: Code That Isn't Done Yet" },
        { id: "2-6", title: "Errors: When Things Go Wrong (On Purpose)" },
      ],
    },
    {
      id: "3",
      title: "The Web Stack: Where Your App Lives",
      tagline: "Browser, server, database — the map of the territory.",
      lessons: [
        { id: "3-1", title: "HTML: The Skeleton" },
        { id: "3-2", title: "CSS: The Skin" },
        { id: "3-3", title: "The Browser: Your App's Home" },
        { id: "3-4", title: "Frontend vs Backend: The Two Halves" },
        { id: "3-5", title: "APIs and HTTP: How the Halves Talk" },
        { id: "3-6", title: "Databases: Where Data Sleeps" },
      ],
    },
    {
      id: "4",
      title: "Reading a Real Project",
      tagline: "Frameworks, dependencies, and config — a whole codebase without fear.",
      lessons: [
        { id: "4-1", title: "Why Frameworks Exist" },
        { id: "4-2", title: "Reading React: Components, Props, State" },
        { id: "4-3", title: "Packages and Dependencies: Code You Didn't Write" },
        { id: "4-4", title: "Config Files, Decoded" },
        { id: "4-5", title: "Case Study: Reading This School's Own Code" },
      ],
    },
    {
      id: "5",
      title: "How AI Writes Code",
      tagline: "Know your co-developer: what it does, what it can't see, how it fails.",
      lessons: [
        { id: "5-1", title: "What an LLM Actually Does" },
        { id: "5-2", title: "Context: What the AI Can and Can't See" },
        { id: "5-3", title: "The Failure Catalog" },
        { id: "5-4", title: "Plausible vs Correct" },
        { id: "5-5", title: "The Tool Landscape" },
      ],
    },
    {
      id: "6",
      title: "Driving the AI",
      tagline: "The payoff: specify, review, interrogate, iterate, verify.",
      lessons: [
        { id: "6-1", title: "Specify What, Not How" },
        { id: "6-2", title: "Scope Small: One Bite at a Time" },
        { id: "6-3", title: "Reading the Diff" },
        { id: "6-4", title: "Interrogating the AI" },
        { id: "6-5", title: "Iterating Without Spiraling" },
        { id: "6-6", title: "Debugging With AI" },
        { id: "6-7", title: "Guardrails: Making the AI Prove Its Work" },
      ],
    },
    {
      id: "7",
      title: "Quality and Safety",
      tagline: "Judging good, bad, and dangerous — without writing the fix yourself.",
      lessons: [
        { id: "7-1", title: "A Field Guide to Bugs" },
        { id: "7-2", title: "Testing: Proof It Works" },
        { id: "7-3", title: "Security Basics for AI-Built Apps" },
        { id: "7-4", title: "Performance: When to Care" },
        { id: "7-5", title: "Code Smell: Recognizing Bad AI Output" },
      ],
    },
    {
      id: "8",
      title: "Shipping and Beyond",
      tagline: "Git as your safety net, deploys demystified, and the capstone drive.",
      lessons: [
        { id: "8-1", title: "Git: The Save System" },
        { id: "8-2", title: "Environments and Deploys" },
        { id: "8-3", title: "Reading the Wild: Logs and Production Errors" },
        { id: "8-4", title: "Capstone: Drive a Real Feature End to End" },
      ],
    },
  ],
};

// Derived helpers (pure data walks — no framework imports here).
export function lessonPath(lessonId) {
  const moduleId = lessonId.split("-")[0];
  return `modules/module-${moduleId}/lesson-${lessonId}.js`;
}

export function allLessons() {
  return curriculum.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title }))
  );
}

export function findLesson(lessonId) {
  return allLessons().find((l) => l.id === lessonId) || null;
}

export function adjacentLessons(lessonId) {
  const flat = allLessons();
  const i = flat.findIndex((l) => l.id === lessonId);
  return {
    prev: i > 0 ? flat[i - 1] : null,
    next: i >= 0 && i < flat.length - 1 ? flat[i + 1] : null,
  };
}

export default curriculum;
