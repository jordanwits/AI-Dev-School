// Lesson 8-1 — Git: The Save System
// Module 8: Shipping and Beyond
// Assumes modules 0-7. Knows: diff literacy, +/-/context lines,
// and the 5-question review ritual (6-3); slicing work into
// small reviewable steps (6-2); the doom loop and why reverting
// to a known-good point beats fixing forward (6-5, which
// explicitly defers git mechanics to this lesson); the failure
// catalog's named failure modes (5-3), referenced only by name.
// Does NOT assume anything from 8-2 (deploys, environments),
// 8-3 (logs, production errors), or 8-4 (the capstone).

export default {
  id: "8-1",
  title: "Git: The Save System",
  minutes: 24,
  objectives: [
    "Explain what a commit is and why it works like a save point",
    "Read git status and a git log without help",
    "Run the commit-before, let-it-loose, diff, revert workflow",
    "State why committing first is what makes AI experiments safe",
  ],
  blocks: [
    {
      type: "text",
      body: [
        "Your AI just rewrote half your checkout page to add one",
        "small feature. It looks fine. It also touched nine lines",
        "you didn't ask about, and you have no memory of what those",
        "nine lines used to say. There's no undo button for \"the",
        "last twenty minutes of changes.\" Panic is a reasonable",
        "response.",
        "",
        "Except there is an undo button. It's called **git**, and",
        "if you'd used it thirty seconds before turning the AI",
        "loose, this whole situation is a two-word command instead",
        "of a crisis. This lesson is about building that habit —",
        "not becoming a git expert, just never coding without a",
        "save point again.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "why",
      title: "This is what makes the rest of the playbook safe",
      body: [
        "Lesson 6-2 told you to work in small slices. Lesson 6-5",
        "told you that when an AI conversation spirals, the exit is",
        "often to go back to the last point that worked — and",
        "promised the mechanics were coming here. This is here.",
        "Git is the thing that makes \"just let the AI try\" a safe",
        "sentence instead of a reckless one.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## A commit is a save point in a video game",
        "",
        "**Git** is a tool that keeps a history of your project —",
        "every version you've ever told it to remember. A **commit**",
        "is one of those remembered versions: a snapshot of every",
        "file, frozen at a moment you chose, with a short note",
        "attached describing what changed.",
        "",
        "Think of it exactly like saving a video game before a boss",
        "fight. You're not saving because you expect to lose — you're",
        "saving because *if* you lose, you want to load the save",
        "instead of replaying the whole level from scratch. A commit",
        "is that save file for your code. Nothing forces you to make",
        "one, and nothing happens automatically. You choose the",
        "moment, same as pressing Save.",
        "",
        "The seam in that analogy: a video game only keeps one save",
        "slot (or a few). Git keeps *every* commit you've ever made,",
        "forever, in order. You're never choosing between \"this",
        "save or the last one\" — you have the entire history to",
        "return to.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "term",
      title: "Commit",
      body: [
        "A named snapshot of your entire project at one moment.",
        "Once made, a commit doesn't change — it sits in the",
        "project's history forever, ready to compare against or",
        "return to. \"Commit\" is also the verb for making one:",
        "you *commit* your changes.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "Two commands do almost all the work. `git add` tells git",
        "*which* changed files you want in the next snapshot — you",
        "pick, nothing is automatic. `git commit -m \"a short note\"`",
        "actually takes the snapshot and labels it with that note.",
        "You'll usually see your AI tool run both for you, one right",
        "after the other, whenever you ask it to \"commit this.\"",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "You don't need to type these yourself",
      body: [
        "Every AI coding tool worth using can run git commands for",
        "you — you can just say \"commit this with a message about",
        "what changed\" in plain English. Reading git's output is",
        "the skill this lesson teaches. Typing the commands by hand",
        "is optional.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading git status: what's changed since the last save",
        "",
        "`git status` answers one question: *what's different right",
        "now, compared to my last commit?* You'll run it (or have",
        "your AI run it) constantly — before committing, before",
        "trusting a \"done,\" any time you're not sure what state",
        "things are in.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "bash",
      title: "git status, annotated",
      code: [
        "$ git status",
        "On branch main",
        "Changes not staged for commit:",
        "  (use \"git add <file>...\" to update what will be committed)",
        "",
        "        modified:   src/checkout.js",
        "",
        "Untracked files:",
        "  (use \"git add <file>...\" to include in what will be committed)",
        "",
        "        src/receipt.js",
        "",
        "no changes added to commit (use \"git add\" and/or \"git commit -a\")",
      ].join("\n"),
      annotations: [
        {
          line: 2,
          text: [
            "The **branch** — think of it as the name of the",
            "timeline you're currently on. One sentence for now:",
            "most of your work happens on a single branch, usually",
            "called `main`.",
          ].join("\n"),
        },
        {
          line: 6,
          text: [
            "`checkout.js` already existed in the last commit, and",
            "it's been edited since — git calls this **modified**.",
            "Nothing is saved into history until you `add` and",
            "`commit` it.",
          ].join("\n"),
        },
        {
          line: 11,
          text: [
            "`receipt.js` is a brand-new file git has never seen",
            "before — an **untracked file**. Git won't include it",
            "in a snapshot until you explicitly `add` it once.",
          ].join("\n"),
        },
        {
          line: 13,
          text: [
            "The summary line. Read it plainly: work has happened,",
            "but none of it is committed yet. This exact sentence",
            "is what tells you an AI's edits are still sitting",
            "loose, waiting for your decision.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "Every file status boils down to three states: **unchanged**",
        "since the last commit (status shows nothing about it at",
        "all), **modified** (existed before, edited since), or",
        "**untracked** (git has never been told to watch it). Once",
        "you can read those three words, `git status` stops being",
        "cryptic and starts being the first thing you check, the way",
        "you'd check the console first for an error (lesson 2-6).",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## The golden workflow: commit before you let go of the wheel",
        "",
        "Here's the one habit this whole lesson is building toward,",
        "in three moves:",
        "",
        "1. **Commit before** you hand the AI anything risky. This",
        "is your save point — the state you can always get back to.",
        "2. **Let the AI work.** Ask for the change, slice by slice,",
        "the way lesson 6-2 taught. Don't commit yet.",
        "3. **Review, then either commit or revert.** Read the diff",
        "(lesson 6-3's ritual). If it's good, commit it — that's",
        "your new save point. If it's bad, throw it away and you're",
        "instantly back where you started, like the change never",
        "happened.",
        "",
        "That third move — throwing away a bad change — is the part",
        "that turns \"let the AI try something\" from a gamble into a",
        "controlled experiment. You can only afford to be bold with",
        "an AI when going back costs nothing. Committing first is",
        "what makes it cost nothing.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "Commit after every working slice, too",
      body: [
        "Don't save the workflow for scary changes only. Lesson 6-2",
        "had you slice big asks into small working steps — commit",
        "after each one lands and works. Small, frequent commits",
        "mean any revert only costs you one slice, not a whole",
        "afternoon.",
      ].join("\n"),
    },
    {
      type: "walkthrough",
      lang: "bash",
      title: "Commit, let it loose, diff, revert",
      intro: [
        "One terminal session, start to finish. Notice the shape",
        "before reading line by line: a clean start, a commit, an",
        "AI edit that shows up uncommitted, a look at exactly what",
        "changed, and a decision.",
      ].join("\n"),
      code: [
        "$ git status",
        "On branch main",
        "nothing to commit, working tree clean",
        "",
        "$ git add .",
        "$ git commit -m \"Checkout works for a normal cart\"",
        "[main 9c1a05e] Checkout works for a normal cart",
        " 1 file changed, 12 insertions(+)",
        "",
        "$ git status",
        "On branch main",
        "Changes not staged for commit:",
        "        modified:   src/checkout.js",
        "",
        "$ git diff",
        "-  if (cart.length === 0) {",
        "-    throw new Error(\"Cart is empty\");",
        "-  }",
        "   let total = 0;",
        "   for (const item of cart) {",
        "     total += item.price * item.quantity;",
        "   }",
        "-  return total;",
        "+  const isGold = user.tier === \"gold\";",
        "+  const cut = isGold ? total * 0.1 : 0;",
        "+  return total - cut;",
        "",
        "$ git checkout -- .",
        "$ git status",
        "On branch main",
        "nothing to commit, working tree clean",
      ].join("\n"),
      steps: [
        {
          lines: [1, 3],
          title: "Start clean — nothing loose, nothing at risk",
          text: [
            "`working tree clean` means every file matches the last",
            "commit exactly. There's nothing uncommitted to lose",
            "yet. This is the moment to check before you ask an AI",
            "for anything you haven't reviewed before.",
          ].join("\n"),
        },
        {
          lines: [5, 8],
          title: "The save point gets made",
          text: [
            "`git add .` stages every changed file — \"include all",
            "of this in the next snapshot.\" `git commit -m \"...\"`",
            "takes the snapshot. The confirmation line shows a short",
            "id (`9c1a05e`) and the note. This exact state — working",
            "checkout, nothing fancy yet — is now saved forever.",
          ].join("\n"),
        },
        {
          lines: [10, 13],
          title: "The AI works, and status catches it",
          text: [
            "Between these lines, the AI edited `src/checkout.js` to",
            "add a discount for gold members. Nothing was committed.",
            "`git status` shows exactly one file as **modified** —",
            "the AI's change is sitting loose, visible, and not yet",
            "part of history.",
          ].join("\n"),
        },
        {
          lines: [15, 18],
          title: "Read the removed lines first",
          text: [
            "`git diff` shows the before-and-after. `-` lines were",
            "removed, `+` lines were added — the same marks from",
            "lesson 6-3. Read the removals first, on purpose: three",
            "lines that guarded against an empty cart just vanished,",
            "and nobody asked for that.",
          ].join("\n"),
        },
        {
          lines: [19, 26],
          title: "The rest of the diff is the actual ask",
          text: [
            "The remaining lines add the gold-member discount —",
            "which is exactly what was requested. So this diff is",
            "two things tangled together: a real feature, and an",
            "uninvited removal riding along with it. Committing it",
            "as-is would bake the missing guard into history.",
          ].join("\n"),
        },
        {
          lines: [28, 31],
          title: "One command undoes all of it",
          text: [
            "`git checkout -- .` throws away every uncommitted",
            "change and restores every file to the last commit —",
            "as if the AI never touched anything. `git status`",
            "confirms it: clean again. The discount attempt is",
            "gone, but so is the risk. Ask the AI to try again,",
            "this time without touching the guard clause.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "callout",
      variant: "warning",
      title: "That revert only works before you commit",
      body: [
        "`git checkout -- .` erases *uncommitted* changes only. If",
        "you'd committed the bad diff first, undoing it is a real",
        "move too, but a different and slightly deeper one — this",
        "lesson deliberately stops at the workflow you'll use 95%",
        "of the time: catch it before it's saved. That's why",
        "committing the *last good state* before you start is the",
        "whole trick.",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Reading a log: the trail of every save point",
        "",
        "`git log` lists every commit you've made, most recent",
        "first. Add `--oneline` and each one shrinks to a short id",
        "and its note — the fastest way to see the shape of a",
        "project's history at a glance.",
      ].join("\n"),
    },
    {
      type: "code",
      lang: "bash",
      title: "git log --oneline, annotated",
      code: [
        "$ git log --oneline",
        "a3f9c21 Add 10% discount for gold members",
        "d8e2b47 Fix empty cart showing a total of NaN",
        "9c1a05e Checkout works for a normal cart",
        "1f6e8b3 Initial commit",
      ].join("\n"),
      annotations: [
        {
          line: 1,
          text: [
            "Most recent commit first. Reading top to bottom is",
            "reading the project's history backward in time.",
          ].join("\n"),
        },
        {
          line: 2,
          text: [
            "The short id (`a3f9c21`) names this exact snapshot.",
            "You'll rarely type these by hand, but you'll see your",
            "AI tool reference them when it talks about \"the last",
            "commit\" or offers to go back to one.",
          ].join("\n"),
        },
        {
          line: 4,
          text: [
            "This is the save point from the walkthrough above —",
            "the one the failed discount attempt got reverted back",
            "to. A good commit message says *what changed*, in",
            "plain words, so this list stays readable months later.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "Notice what a healthy log reads like: short, honest",
        "sentences about what each snapshot added or fixed. \"Fix",
        "empty cart showing a total of NaN\" tells a future reader",
        "(you, or your AI, in six months) exactly what problem that",
        "commit solved. \"Stuff\" or \"updates\" tells them nothing —",
        "ask your AI for a message that describes the change, the",
        "same way you'd want a save-file name that isn't just",
        "\"save3.\"",
      ].join("\n"),
    },
    {
      type: "text",
      body: [
        "## Branches and remotes, in brief",
        "",
        "Two more words you'll see constantly, at recognition level",
        "only — full mastery isn't required to get the safety net",
        "this lesson is about.",
        "",
        "A **branch** is a parallel timeline: a separate line of",
        "commits that starts from some point and can hold",
        "experimental work without touching the main line until",
        "you're ready. Most of what you do day to day happens",
        "directly on one branch (usually `main`), and that's enough",
        "for everything in this lesson.",
        "",
        "A **remote** is a copy of your project's history stored",
        "somewhere else — almost always **GitHub**, a website that",
        "hosts git projects. `git push` sends your commits there;",
        "`git pull` brings down commits made elsewhere (by a",
        "teammate, or by you on another machine). Think of the",
        "remote as a backup of your entire save history that",
        "survives even if your laptop doesn't.",
      ].join("\n"),
    },
    {
      type: "callout",
      variant: "tip",
      title: "The one habit worth keeping",
      body: [
        "You don't need git mastery. You need one reflex: before",
        "anything risky, ask your AI \"commit the current state",
        "first.\" After anything that works, ask it to commit again.",
        "Everything else in this lesson exists to help you read",
        "what happens in between.",
      ].join("\n"),
    },
    {
      type: "quiz",
      title: "Check yourself",
      questions: [
        {
          prompt: [
            "What is a commit, in plain terms?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "A saved snapshot of the whole project at one chosen moment",
              correct: true,
              feedback: [
                "Right. A commit freezes every file exactly as it",
                "was, labeled with a short note, and sits in history",
                "forever after that.",
              ].join("\n"),
            },
            {
              text: "A backup that git creates automatically every few minutes",
              correct: false,
              feedback: [
                "Git never commits on its own. You (or your AI, when",
                "you ask it to) choose the exact moment — nothing is",
                "saved until `git commit` actually runs.",
              ].join("\n"),
            },
            {
              text: "The message you type describing a change",
              correct: false,
              feedback: [
                "The message is part of a commit — a short note",
                "attached to it — but the commit itself is the",
                "snapshot of every file. The note just describes it.",
              ].join("\n"),
            },
            {
              text: "A copy of your project stored on GitHub",
              correct: false,
              feedback: [
                "That's closer to what a *remote* is — a copy of your",
                "history stored elsewhere. A commit is a single saved",
                "snapshot, and it exists locally the moment you make",
                "it, before it's ever pushed anywhere.",
              ].join("\n"),
            },
          ],
          explanation: [
            "A commit is a snapshot: every file, frozen at a moment",
            "you chose, with a note describing what changed. Nothing",
            "about it is automatic — you (or your AI tool, on your",
            "instruction) decide when to take one.",
          ].join("\n"),
        },
        {
          prompt: [
            "You run `git status` and see this. What does it tell",
            "you?",
          ].join("\n"),
          code: [
            "On branch main",
            "Changes not staged for commit:",
            "        modified:   src/profile.js",
          ].join("\n"),
          lang: "text",
          multi: false,
          choices: [
            {
              text: "profile.js has been edited since the last commit, and that edit isn't saved into history yet",
              correct: true,
              feedback: [
                "Exactly. \"Modified\" means git already knew this",
                "file, and it's changed since the last snapshot —",
                "but nothing has been committed, so the edit is",
                "still just sitting there, reversible.",
              ].join("\n"),
            },
            {
              text: "profile.js is a brand-new file git has never seen",
              correct: false,
              feedback: [
                "A new file would show up as \"Untracked,\" not",
                "\"modified.\" \"Modified\" specifically means git",
                "already had this file in an earlier commit and it's",
                "since been edited.",
              ].join("\n"),
            },
            {
              text: "profile.js was just committed successfully",
              correct: false,
              feedback: [
                "The opposite. \"Changes not staged for commit\" means",
                "this edit has *not* been committed. A file that",
                "matches the last commit wouldn't appear in the",
                "status output at all.",
              ].join("\n"),
            },
            {
              text: "There's an error in profile.js that needs fixing",
              correct: false,
              feedback: [
                "`git status` never judges whether code works — only",
                "whether it changed. \"Modified\" is neutral: this file",
                "differs from the last commit, good or bad.",
              ].join("\n"),
            },
          ],
          explanation: [
            "Git status sorts files into unchanged (not shown),",
            "modified (existed before, edited since), or untracked",
            "(new to git). \"Modified\" with nothing staged means an",
            "edit exists but isn't part of history yet — which is",
            "exactly the state an AI's fresh, unreviewed change sits",
            "in.",
          ].join("\n"),
        },
        {
          prompt: [
            "Why commit right before letting an AI make a risky",
            "change, instead of only afterward?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "So there's a known-good point to return to if the change turns out bad",
              correct: true,
              feedback: [
                "Right. Committing first creates the save point. If",
                "the AI's change is bad, you throw away the",
                "uncommitted edit and you're instantly back at that",
                "point — no repair work, no memory required.",
              ].join("\n"),
            },
            {
              text: "Committing before makes the AI write better code",
              correct: false,
              feedback: [
                "Git has no effect on what the AI produces — it only",
                "affects what you can do *after*. The benefit is",
                "entirely about your ability to undo, not about the",
                "quality of the change itself.",
              ].join("\n"),
            },
            {
              text: "It's required — git won't let you make changes without a prior commit",
              correct: false,
              feedback: [
                "Git places no such requirement; you can edit files",
                "freely with zero commits ever made. Committing first",
                "is a habit you choose, precisely because nothing",
                "forces it.",
              ].join("\n"),
            },
            {
              text: "It speeds up how fast the AI can edit files",
              correct: false,
              feedback: [
                "Committing doesn't touch the AI's speed at all. Its",
                "entire value is giving *you* a safe point to revert",
                "to — nothing about execution speed.",
              ].join("\n"),
            },
          ],
          explanation: [
            "The point of committing first isn't about the AI at",
            "all — it's about you having a risk-free way back. With",
            "a clean commit behind you, a bad AI change costs nothing",
            "to undo: discard it and the project is exactly as it",
            "was.",
          ].join("\n"),
        },
        {
          prompt: [
            "Your AI just finished a change. `git diff` shows three",
            "removed lines you didn't expect, mixed in with the",
            "feature you asked for. What's the right move?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Read the removed lines closely before deciding whether to commit or revert",
              correct: true,
              feedback: [
                "Yes. This is the diff-reading discipline from",
                "lesson 6-3 applied at the git level: removed lines",
                "are where uninvited changes hide. Decide only after",
                "you've actually read them.",
              ].join("\n"),
            },
            {
              text: "Commit it immediately, since the feature you asked for is there",
              correct: false,
              feedback: [
                "The feature being present doesn't clear the",
                "unexplained removals. Committing bakes them into",
                "history right alongside the part you wanted — read",
                "the `-` lines first.",
              ].join("\n"),
            },
            {
              text: "Ignore the removed lines — git diff only matters for additions",
              correct: false,
              feedback: [
                "Removed lines are exactly as real as added ones —",
                "a deleted safety check is invisible unless you read",
                "the `-` lines on purpose. That's often where the",
                "damage is.",
              ].join("\n"),
            },
            {
              text: "Delete the project and start over",
              correct: false,
              feedback: [
                "Nothing here calls for that. This is precisely the",
                "situation git solves cheaply: review the diff, and",
                "if it's bad, revert the uncommitted change — one",
                "command, project untouched otherwise.",
              ].join("\n"),
            },
          ],
          explanation: [
            "An uncommitted diff is a decision point, not a",
            "foregone conclusion. Read the removed lines the way",
            "lesson 6-3 taught, and only commit once you're sure",
            "every change — additions and removals both — actually",
            "belongs.",
          ].join("\n"),
        },
        {
          prompt: [
            "What does `git log --oneline` show you?",
          ].join("\n"),
          multi: false,
          choices: [
            {
              text: "Every commit, most recent first, each shown as a short id and its message",
              correct: true,
              feedback: [
                "Correct. It's the trail of save points, newest at",
                "the top, each one compressed to an id and the note",
                "that was attached when it was made.",
              ].join("\n"),
            },
            {
              text: "Every line of code currently in the project",
              correct: false,
              feedback: [
                "That's not what a log shows — it lists commits (save",
                "points), not the contents of your files line by",
                "line.",
              ].join("\n"),
            },
            {
              text: "Every uncommitted change waiting to be saved",
              correct: false,
              feedback: [
                "That's `git status`'s job. `git log` shows the",
                "opposite: the history of changes that are *already*",
                "committed.",
              ].join("\n"),
            },
            {
              text: "Errors the AI ran into while writing code",
              correct: false,
              feedback: [
                "Git has no concept of the AI's errors — a stack",
                "trace (lesson 2-6) is a different kind of record",
                "entirely. `git log` only ever lists commits.",
              ].join("\n"),
            },
          ],
          explanation: [
            "`git log` lists commits in order, most recent first;",
            "`--oneline` shrinks each to a short id plus its message",
            "— the fastest way to see the shape of a project's",
            "history without reading full commit details.",
          ].join("\n"),
        },
      ],
    },
    {
      type: "text",
      body: [
        "## When you're driving",
        "",
        "- Before any AI change you haven't reviewed yet, say",
        "\"**commit the current state first**.\" That's the save",
        "point everything else depends on.",
        "- After every change that works, commit again. Small,",
        "frequent commits mean a bad revert only costs you one",
        "slice (lesson 6-2), never a whole session.",
        "- Run `git status` before you trust a \"done.\" **Modified**",
        "or **untracked** files sitting there uncommitted mean the",
        "work hasn't been reviewed yet — don't skip straight to",
        "trusting it.",
        "- When a change goes wrong and nothing's committed yet,",
        "ask your AI to **revert to the last commit** instead of",
        "trying to patch your way out. Undoing is instant; patching",
        "a doom loop (lesson 6-5) is not.",
      ].join("\n"),
    },
    {
      type: "mission",
      title: "Commit, experiment, revert — for real",
      estMinutes: 15,
      scenario: [
        "Do the full cycle once, in one of your own projects, so",
        "the safety becomes something you've felt and not just",
        "read about. Your AI tool can run every git command here —",
        "you're driving the workflow, not typing commands by hand.",
      ].join("\n"),
      steps: [
        "Open a project of yours with your AI tool. Ask it to " +
          "run `git status`. If it says the tree isn't clean, " +
          "have it commit whatever's pending first, with a " +
          "message describing what that work was.",
        "Ask your AI: \"commit the current state with a short " +
          "message.\" Confirm you see a commit id in its reply " +
          "— that's your save point.",
        "Ask the AI to make one small, real change — anything " +
          "you'd genuinely want, sliced small the way lesson " +
          "6-2 describes.",
        "Before accepting anything, ask it to run `git diff` and " +
          "show you the output. Read the removed lines first, " +
          "then the added ones, the way lesson 6-3 taught.",
        "Now revert on purpose, even if the change looked fine: " +
          "ask your AI to \"throw away the uncommitted changes and " +
          "go back to the last commit.\" Confirm with `git status` " +
          "that the tree is clean again and the edit is gone.",
        "Ask the AI to make the same change again. This time, " +
          "once the diff looks right, have it commit. Run " +
          "`git log --oneline` and find both this commit and the " +
          "one from step 2.",
      ],
      checklist: [
        {
          id: "made-commit",
          text: "I made a real commit and saw its id and message",
        },
        {
          id: "read-diff",
          text: "I read a real diff before deciding what to do with it",
        },
        {
          id: "reverted-once",
          text: "I reverted an uncommitted change on purpose and watched it disappear",
        },
        {
          id: "confirmed-clean",
          text: "I confirmed the working tree was clean with git status",
        },
        {
          id: "saw-log",
          text: "I looked at git log and recognized my own commits in it",
        },
      ],
      reflection: [
        "When you reverted, what did you feel — relief, surprise",
        "at how easy it was, or something else? Now that reverting",
        "costs one sentence to your AI, does that change how bold",
        "you're willing to be with what you ask it to try next?",
      ].join("\n"),
    },
  ],
};
