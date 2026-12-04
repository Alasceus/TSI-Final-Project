# Guide — how we work

Plain guides for the team. (AI agents have their own rules in `AGENTS.md` and `CLAUDE.md`.)

1. [What's where](#1-whats-where)
2. [First-time setup](#2-first-time-setup)
3. [Daily workflow: branch → pull request → review → merge](#3-daily-workflow-branch--pull-request--review--merge)
4. [Reviewing a pull request](#4-reviewing-a-pull-request)
5. [Fixing a merge conflict](#5-fixing-a-merge-conflict)
6. [Reporting a bug](#6-reporting-a-bug)
7. [Working with an AI agent](#7-working-with-an-ai-agent)
8. [Other docs](#8-other-docs)

## 1. What's where

| Path | What it's for |
|---|---|
| `docs/SOAL.md` | The project brief: deliverables, deadlines, rubric, AI rules |
| `docs/DECISIONS.md` | What the team has decided. Everyone follows it |
| `docs/BACKLOG.md` | Open questions (some for the professor) and to-dos |
| `docs/TESTING-PRINCIPLES.md` | Testing concepts from the lectures, in plain words |
| `docs/MEMBERS.md` | Team members |
| `docs/DELIVERABLE/` | One folder per deliverable — this is what the professor reviews |
| `src/` | Test code |
| `.github/` | Bug report form and pull request template (used by the GitHub website) |
| `AGENTS.md`, `CLAUDE.md` | Rules for AI agents (OpenCode reads `AGENTS.md`, Claude Code reads `CLAUDE.md`) |

## 2. First-time setup

1. Install **Git**: <https://git-scm.com>. Optional: **VS Code** or **GitHub Desktop**.
2. Tell Git who you are (once per computer), using the email of your GitHub account:

   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```

3. Clone the repository (the link comes once the GitHub repo exists):

   ```bash
   git clone <repo-url>
   cd TSI-FinalProject
   ```

4. SUT setup comes after the SUT is chosen (still open in `docs/BACKLOG.md`: choosing the SUT, and how its code is
   brought in).
5. Using an AI agent? Nothing to configure — its settings are already in the repo.

## 3. Daily workflow: branch → pull request → review → merge

Every task gets its own branch, a pull request, and one teammate's review before it merges (decision D-002, the
collaboration flow, in `docs/DECISIONS.md`).
**Never work directly on `main`.**

1. Start from the latest `main`:

   ```bash
   git switch main
   git pull
   ```

2. Make a branch named `<type>/<initials>-<topic>` (types: `test`, `docs`, `fix`, `chore`):

   ```bash
   git switch -c test/jc-login-bva
   ```

3. Work, and commit in small steps. Message format: `type: short summary`.

   ```bash
   git add <files>
   git commit -m "test: add boundary cases for recipe servings"
   ```

4. Push your branch (first time with `-u`, after that just `git push`):

   ```bash
   git push -u origin test/jc-login-bva
   ```

5. On GitHub, click **Compare & pull request**, fill in the template, and pick a reviewer.
6. The reviewer approves, or asks for changes. For changes: commit fixes on the same branch and push again.
7. Click **Merge pull request**, then **Delete branch**.
8. Back on your computer: `git switch main` and `git pull`.

> On a free **private** repo, GitHub can't block pushes to `main` — it's a team agreement. (GitHub Pro, free with the
> GitHub Student Developer Pack, can enforce it.)

## 4. Reviewing a pull request

This review is **static testing** (Session 4) — it counts as real testing work.

- Read the description: what changed, why, which deliverable.
- Open **Files changed**: is everything part of the task? Clear? In line with `docs/DECISIONS.md`?
- For test cases and bug reports: correct, clear, and traceable? (`docs/TESTING-PRINCIPLES.md` helps.)
- Results and screenshots must come from real runs.
- Comment on specific lines, then **Review changes** → **Approve** or **Request changes**.
- Be kind and specific: comment on the work, not the person.

## 5. Fixing a merge conflict

A **conflict** happens when two branches changed the same lines. Git asks you to choose.

1. Bring the latest `main` into your branch:

   ```bash
   git switch <your-branch>
   git pull origin main
   ```

2. Open each conflicted file (VS Code highlights them). You'll see:

   ```text
   <<<<<<< HEAD
   your version
   =======
   their version
   >>>>>>> main
   ```

3. Keep yours, theirs, or both — then delete the marker lines.
   For logs and tables (`DECISIONS.md`, `BACKLOG.md`, `bug-log.md`, session index) you usually **keep both**.
   If two entries got the same ID (say, two `D-005`), renumber the later one.
4. Finish:

   ```bash
   git add <file>
   git commit
   git push
   ```

Stuck? Ask your agent to help — it won't push without asking you.

## 6. Reporting a bug

1. First rule out a **test bug**: is the script, the test data, or the expected result wrong?
2. Reproduce it 3 times and note the rate (e.g. 3/3).
3. On GitHub: **Issues → New issue → Bug report**, and fill in the form. Field guide:
   [`docs/DELIVERABLE/5-bug-management/README.md`](docs/DELIVERABLE/5-bug-management/README.md).
4. Ask a teammate to read it before or right after you submit.
5. Add a row to [`bug-log.md`](docs/DELIVERABLE/5-bug-management/bug-log.md) (or ask your agent to).

Your agent can help you draft it (skill `bug-report`), but you submit it.

## 7. Working with an AI agent

Claude Code reads `CLAUDE.md`; OpenCode reads `AGENTS.md`. Both follow the same workflow:

1. **Initialization, Explore, Alignment** — the agent reads the project and restates what it knows. Correct anything
   that's wrong.
2. **Discuss, Plan, Design** — it asks questions and shows options; you decide. Then it writes a plan.
3. **Build, Verify, Commit** — after you approve, it makes the changes, commits in stages, and reports back.
4. **Ending** — it asks whether to write the session report.

Tips:

- **Start in plan mode.** OpenCode starts in **Plan** by itself; press **Tab** to switch to **Build** after you approve
  the plan. In Claude Code, press **Shift+Tab** to reach plan mode.
- Approve a plan in clear words, e.g. "approved, go ahead".
- Agents never push unless you ask, and `git push` always asks for your approval.
- **You own the work:** you decide what to test and why, list the points, and review what the agent writes
  (`docs/SOAL.md` Section 4).
- Skills: Claude Code has `/session-report`, `/decision-log`, `/bug-report`. OpenCode loads them when the task matches,
  or when you say e.g. "use the bug-report skill".
- The AI Use Declaration is prepared by the team; agents don't touch it.

## 8. Other docs

- [`docs/SOAL.md`](docs/SOAL.md) — the brief
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — what we decided
- [`docs/BACKLOG.md`](docs/BACKLOG.md) — open questions and to-dos
- [`docs/TESTING-PRINCIPLES.md`](docs/TESTING-PRINCIPLES.md) — testing concepts
- [`docs/DELIVERABLE/README.md`](docs/DELIVERABLE/README.md) — deliverables map
