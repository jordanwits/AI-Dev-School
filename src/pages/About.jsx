/*
  About: what this school is, how lessons work, the block types in one line
  each, how progress/stamps work, and how to reset/export.
*/
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCrumbs } from "../components/Layout.jsx";

const BLOCK_LINES = [
  ["Reading", "Plain prose on paper — the human explanation of what the code does."],
  ["Callout", "A tip, a trap to watch for, the why behind something, or a term defined."],
  ["Code", "A dark “screen” panel showing real code, with numbered notes on key lines."],
  ["Walkthrough", "The same code, read line-by-line: each step lights up the lines it's about."],
  ["Checkpoint", "A short quiz. Pick an answer, get told why it's right or wrong, keep a score."],
  ["Predict", "You call the output before running — then see whether you were right."],
  ["Spot the bug", "A listing that's subtly broken; click the line you think is at fault."],
  ["Sandbox", "Editable, runnable code — press RUN and watch the console or a live preview."],
  ["Compare", "Two panels side by side: the vague way versus the good way."],
  ["Table", "A compact reference — failure modes, smells, questions to ask."],
  ["Field order", "A mission you run in your own AI tool, with a checklist to self-verify."],
];

export default function About() {
  const setCrumbs = useCrumbs();
  useEffect(() => setCrumbs([{ label: "About" }]), [setCrumbs]);

  return (
    <div className="page about-page prose">
      <header className="about-header">
        <span className="eyebrow">How this works</span>
        <h1>Paper teaches. Screens run.</h1>
      </header>

      <p>
        AI Dev School is a driver's manual and a logbook. It takes people who accept whatever
        an AI writes and turns them into people who can read that code, judge it, and steer it.
        You don't memorize syntax here — you learn to <em>recognize</em> what code is doing and
        to ask the right questions when it's wrong.
      </p>

      <p>
        The school is a <strong>library of two courses</strong>, each its own shelf.{" "}
        <strong>Web &amp; AI Foundations</strong> teaches you to read the code your AI writes for
        the web — JavaScript, the browser, APIs, a real React project.{" "}
        <strong>Unity Game Development</strong> carries the same reading discipline into C#,
        scenes, and the netcode behind an AI-built game. Pick a shelf from the library home;
        your progress is tracked per course.
      </p>

      <h2>How lessons work</h2>
      <p>
        Every lesson mixes explanation with practice. Prose lives on warm paper; every piece of
        code sits on a small dark screen embedded in the page — because reading code and reading
        about code are two different acts. Most lessons end with a <strong>mission</strong> you
        carry out in your own AI tool, so the skill lands in the place you actually work.
      </p>

      <h2>The building blocks</h2>
      <ul className="about-blocks">
        {BLOCK_LINES.map(([name, line]) => (
          <li key={name}>
            <strong>{name}.</strong> {line}
          </li>
        ))}
      </ul>

      <h2>Stamps and progress</h2>
      <p>
        When you finish a lesson, you <strong>stamp</strong> it — a rubber-stamp “LOGGED” mark
        hits the page and the lesson fills in across your logbook. Each course keeps its own
        odometer and module completion; the library home shows a combined count across both.
        Quiz best-scores are kept too.
      </p>
      <p>
        Everything is stored in this browser only — nothing is uploaded, and the whole school
        runs offline. From the library home or any course dashboard you can{" "}
        <strong>export</strong> your progress to a JSON file, <strong>import</strong> it on
        another machine, or <strong>reset</strong> to start fresh.
      </p>

      <p className="about-cta">
        <Link to="/" className="btn btn-primary">
          Open the library
        </Link>
      </p>
    </div>
  );
}
