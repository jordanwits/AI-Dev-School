// The course registry — the library's table of contents. Data only: which
// courses exist, in shelf order, with the copy the library home shows. Each
// course's structure lives in its own courses/<id>/curriculum.js; this file
// just names them and points at them.

export default [
  {
    id: "web",
    title: "Web & AI Foundations",
    tagline: "Read the code your AI writes for the web — and steer it.",
  },
  {
    id: "gamedev",
    title: "Unity Game Development",
    tagline: "Read the C#, the scenes, and the netcode behind your AI-built game.",
  },
];
