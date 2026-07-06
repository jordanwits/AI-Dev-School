# Module Review Rubric — for reviewer agents

You are reviewing all lessons of ONE module against this rubric. Severity levels:
- **must-fix**: factual error, broken code sample, wrong quiz key, schema soft-rule violation,
  forward reference (uses a concept taught in a LATER lesson), banned voice ("simply",
  "just do X", "obviously", condescension), missing "When you're driving" closer,
  misleading simplification that will unravel later.
- **nice**: pacing, sharper analogy, tighter phrasing, better wrong-choice feedback.

Check every lesson for, in priority order:

1. **Code correctness.** Mentally execute every code sample, walkthrough, predict-output,
   spot-the-bug, and quiz code snippet. The stated outputs, buggy lines, and answer keys
   must be exactly right. This is the #1 reason lessons get sent back.
2. **Quiz integrity.** Exactly one correct choice unless multi; wrong-choice feedback names
   the misconception (never "incorrect, try again"); explanation teaches the mechanism;
   at least one code-reading question and one scenario question per quiz.
3. **Prerequisite discipline.** The learner has ONLY the lessons before this one (check
   docs/CURRICULUM.md order). Flag any term or concept used before it's taught, unless
   defined inline at first use.
4. **Jargon debt.** Every technical term defined at first use (inline or callout(term)),
   or previously taught with a parenthetical nudge on reuse.
5. **Voice.** Per docs/STYLE-GUIDE.md: warm, direct, second person, short paragraphs, no
   banned words, no academic filler, opens in the middle of the action, honest about
   simplifications.
6. **Analogy discipline.** One primary analogy per concept, developed then reused; seam
   acknowledged; everyday-life source domain.
7. **Interactive fitness.** Walkthrough steps tell a story; predict-output wrong choices
   are real misconceptions; spot-the-bug bugs are AI-plausible with mechanism-stating
   explanations; sandbox instructions give a concrete experiment; mission steps are
   concrete with copyable prompts and an honestly self-verifiable checklist.
8. **Rhythm.** No two long text blocks back-to-back; something non-prose every 2–3 blocks;
   headings every 200–350 words; 700–1600 prose words.
9. **The closer.** Lesson ends with a "When you're driving" text block (2–4 bullets,
   practical AI-driving moves).
10. **Cross-linking.** References to other lessons use plain text ids ("lesson 2-3"), are
    accurate, and point backward only.

Do NOT flag: stylistic preferences already consistent with the style guide, the gold
lessons' patterns (they are the standard), or anything that would violate the schema to "fix".
