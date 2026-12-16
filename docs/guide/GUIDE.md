# Guide: how we work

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
| `docs/DELIVERABLE/` | One folder per deliverable: this is what the professor reviews |
| `src/` | Test scripts, one folder per tester. `README.md` says how to run them and what each one tests |
| `tools/` | Test tools: installation and settings |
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
   ```

4. Set up the SUT (Mealie) on your computer: follow [`SETUP-GUIDE.md`](SETUP-GUIDE.md) from the top.
5. Using an AI agent? Nothing to configure: its settings are already in the repo.

## 3. Daily workflow: branch → pull request → review → merge

Every task gets its own branch and a pull request, and a teammate reviews it before it merges (decision D-002, the
collaboration flow, in `docs/DECISIONS.md`).

> **Right now we're in the setup phase:** direct pushes to `main` are still allowed. When JCE announces that the
> **ruleset** is on, GitHub itself blocks merging into `main` until someone other than the author approves. That
> holds for everyone, admins included. Before then, do the practice round in section 4.

1. Start from the latest `main`:

   ```bash
   git switch main
   git pull
   ```

2. Make a branch named `<type>/<initials>-<topic>` (types: `test`, `docs`, `fix`, `chore`; initials in lowercase):

   ```bash
   git switch -c test/jpk-login-bva
   ```

3. Work, and commit in small steps. Message format: `type: short summary`.

   ```bash
   git add <files>
   git commit -m "test: add boundary cases for recipe servings"
   ```

4. Push your branch (first time with `-u`, after that just `git push`):

   ```bash
   git push -u origin test/jpk-login-bva
   ```

5. Open the pull request, get it reviewed, and merge it: section 4 shows every click.
6. Back on your computer: `git switch main` and `git pull`.

**For JCE: switching the ruleset on** (repo admins only). On GitHub: **Settings > Rules > Rulesets > New ruleset >
New branch ruleset**, then:

| Setting | Value |
|---|---|
| Ruleset name | `Protect main` |
| Enforcement status | **Active** |
| Bypass list | Leave **empty** |
| Target branches | **Add target > Include default branch** |
| Restrict deletions | Ticked |
| Block force pushes | Ticked |
| Require a pull request before merging | Ticked, **Required approvals: 1** |

Click **Create**, then announce it to the team. Leave every other rule unticked unless the team decides otherwise.

## 4. Reviewing a pull request

A review is **static testing** (Session 4): it counts as real testing work. Nothing needs installing: everything
happens on the GitHub website.

### The author: open the pull request

1. After pushing to your branch, open the repo on GitHub. A yellow banner shows your branch: click **Compare & pull
   request**. (No banner? **Pull requests** tab > **New pull request**, base `main`, compare: your branch.)
2. Write a short title and fill in the template (what changed, why, how you checked it).
3. On the right, click **Reviewers** and pick a teammate.
4. Click **Create pull request**. GitHub notifies the reviewer by email and with the bell icon.

### The reviewer: review it

1. Open the pull request (from the notification, or the **Pull requests** tab).
2. Read the description: what changed, why, which deliverable.
3. Open the **Files changed** tab. Check:
   - Is everything part of the task? Clear? In line with `docs/DECISIONS.md`?
   - For test cases and bug reports: correct, clear, and traceable? (`docs/TESTING-PRINCIPLES.md` helps.)
   - Results and screenshots must come from real runs.
4. To comment on a line, hover over it, click the blue **+**, write your comment, and click **Start a review**.
5. When you're done, click **Review changes** (top right of Files changed), pick one, and click **Submit review**:
   - **Approve**: it's ready to merge.
   - **Request changes**: something must be fixed first.
   - **Comment**: questions only, no verdict yet.
6. Be kind and specific: comment on the work, not the person.

### Merging

- **Approved:** the author clicks **Merge pull request > Confirm merge**, then **Delete branch**.
- **Changes requested:** the author fixes them on the same branch, commits, and pushes. The pull request updates by
  itself; the reviewer looks again and approves.

### Keeping reviews from blocking anyone

- **Any member may review** any pull request. You don't have to wait for one particular person.
- **Aim to respond within 24 hours.** No answer by then? Ask in the group chat, or pick another reviewer.
- **Keep pull requests small**, one task each. Small ones get reviewed fast.

### Practice round (before the ruleset goes on)

Each member opens **one small pull request** (a real small change, such as a typo fix or a note in your own work)
and **reviews one** from a teammate, following the steps above. Once all four have done both, JCE can switch the
ruleset on.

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

3. Keep yours, theirs, or both, then delete the marker lines.
   For logs and tables (`DECISIONS.md`, `BACKLOG.md`, `bug-log.md`, session index) you usually **keep both**.
   If two entries got the same ID (say, two `D-005`), renumber the later one.
4. Finish:

   ```bash
   git add <file>
   git commit
   git push
   ```

Stuck? Ask your agent to help: it won't push without asking you.

## 6. Reporting a bug

1. First rule out a **test bug**: is the script, the test data, or the expected result wrong?
2. Reproduce it 3 times and note the rate (e.g. 3/3).
3. On GitHub: **Issues → New issue → Bug report**, and fill in the form. Field guide:
   [`docs/DELIVERABLE/5-bug-management/README.md`](../DELIVERABLE/5-bug-management/README.md).
4. Ask a teammate to read it before or right after you submit.
5. Add a row to [`bug-log.md`](../DELIVERABLE/5-bug-management/bug-log.md) (or ask your agent to).

Your agent can help you draft it (skill `bug-report`), but you submit it.

## 7. Working with an AI agent

Claude Code reads `CLAUDE.md`; OpenCode reads `AGENTS.md`. Both follow the same workflow:

1. **Initialization, Explore, Alignment**: the agent reads the project and restates what it knows. Correct anything
   that's wrong.
2. **Discuss, Plan, Design**: it asks questions and shows options; you decide. Then it writes a plan.
3. **Build, Verify, Commit**: after you approve, it makes the changes, commits in stages, and reports back.
4. **Ending**: it asks whether to write the session report.

Tips:

- **Start in plan mode.** OpenCode starts in **Plan** by itself; press **Tab** to switch to **Build** after you approve
  the plan. In Claude Code, press **Shift+Tab** to reach plan mode.
- Approve a plan in clear words, e.g. "approved, go ahead".
- Agents never push unless you ask. `git push`, merging a pull request with `gh pr merge`, and creating an issue
  with `gh issue create` always ask for your approval first.
- **You own the work:** you decide what to test and why, list the points, and review what the agent writes
  (`docs/SOAL.md` Section 4).
- Skills: Claude Code has `/session-report`, `/decision-log`, `/bug-report`. OpenCode loads them when the task matches,
  or when you say e.g. "use the bug-report skill".
- `docs/DELIVERABLE/DECLARATION.md` is our AI use log. Agents add to it only when you ask. The official AI Use Declaration
  Form is filled in by members only.

## 8. Other docs

- [`docs/SOAL.md`](../SOAL.md): the brief
- [`docs/DECISIONS.md`](../DECISIONS.md): what we decided
- [`docs/BACKLOG.md`](../BACKLOG.md): open questions and to-dos
- [`docs/TESTING-PRINCIPLES.md`](../TESTING-PRINCIPLES.md): testing concepts
- [`docs/DELIVERABLE/README.md`](../DELIVERABLE/README.md): deliverables map
