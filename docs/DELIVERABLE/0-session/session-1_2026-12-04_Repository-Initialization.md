# Session 1: Repository Initialization

- **Date:** 2026-12-04
- **Contributors:** Jason Cornelio Effendi / @Alasceus
- **Tools used:** Claude Code (Claude Opus 5.5)
- **Session summary:** Set up the team's GitHub repository, folder structure, shared working rules for AI agents using harness like Claude Code, OpenCode or other similar tools, testing principles from lecture, decisios and backlog logs, and a bug report form, so the group can start the testing work.

## 1. Goal

Turn the empty project folder into a shared GitHub workspace where all four members, and the AI tools they use,
work the same way, and where the professor can follow our progress deliverable by deliverable, before any testing
work starts.

## 2. What was done

- **Repo settings:** folder structure, base configuration so the repository and the team's AI tools behave the same for every member, or at least had some degree of consistency inbetween sessions
- **Made `CLAUDE.md` and `AGENTS.md`** as shared working rules for AI agents. Every agent follows the same three
  phases: 1) *Initialization, Explore, Alignment* → 2) *Discuss, Plan, Design* → 3) *Build, Verify, Commit*, and the same
  Operating Principles: **members decide and own the work, the agent proposes, explains, and carries out approved plans.**
- **Made skills** (step-by-step procedures the agents load when needed): 1) drafting the session report,
  2) the decision log, 3) the bug report.
- **Made the testing principles** (`docs/TESTING-PRINCIPLES.md`): the lecture takeaways in our own words, with notes
  where the lectures are outdated, as a guide for everyone.
- **Made the decisions log and the backlog** (`docs/DECISIONS.md`, `docs/BACKLOG.md`).
- **Made the bug report form** as a GitHub Issues template, with a field guide and a bug log in
  `docs/DELIVERABLE/5-bug-management/`.
- **Made the deliverable folders** (one `README.md` each, so progress is easy to follow), `GUIDE.md` for members, and
  a pull request template.
- **Pushed** the repository to GitHub. Remote: `https://github.com/Alasceus/TSI-Final-Project.git` 

## 3. Decisions made

**Recorded in the decisions log (`docs/DECISIONS.md`):**

- **D-001 - Bug tracking:** bugs are filed as GitHub Issues in our own repository (not the SUT's), and every bug is
  listed in a bug log inside the bug management folder.
- **D-002 - Collaboration:** every task gets its own branch and is merged through a pull request after one teammate
  reviews it.
- **D-003 - Bug report template (version 0):** our bug form combines the "Usersnap" template discussed in class with the
  lecture's bug report (summary, steps to reproduce, isolation), international standards (ISO, ISTQB, etc.), and common industry fields.
- **D-004 - Severity and priority scale:** both rated 1–5 with names (e.g. *S1 Critical*, *P2 High*), and
  RPN = severity × priority.

**What Jason/@Alasceus decided and contributed:**

- **Designed the folder structure**: one folder per graded deliverable, a folder for session reports, `src/` for test
  code, the decisions log, and the members file. Kept the course materials private.
- **Defined our way of working and its method of standardization**: The three phases and the Operating Principles every AI agent follows, and the rule that members decide and own the work while AI only assists with writing it up.
- **Chose** separate rule files for Claude Code and OpenCode that share the same core rules.
- **Chose** GitHub Issues in our own repository for bug tracking, and the branch + pull request flow.
- **Provided** the Usersnap bug report template as the reference for our bug form, and chose the mixed severity/priority
  scale.
- **Set the rules for our logs**: the decisions log holds only significant project decisions; session reports follow a
  fixed outline and naming; every code or ID is explained in plain words.
- **Deferred** the choice of SUT to the next session.

**What we worked out together:**

- **Compares** what the lectures give us with current industry standards, and filled the gaps (for example: the lectures
  have no test case or test plan template).
- **Researched** the two SUT candidates (see below).
- **Built** the bug report form field by field from the Usersnap template, the lectures, and the standards.
- **Reviewed and corrected** the first drafts: keeping the team's own wording for the workflow and dropping files that
  weren't needed yet.

## 4. External sources used

- **SUT comparison:**
  1. **Mealie** (`github.com/mealie-recipes/mealie`): open source (AGPL-3.0), actively maintained, runs from an
     official Docker image, documented REST API (OpenAPI), many open bug reports.
  2. **Docist** (`github.com/CodeManEthan/docist`): proprietary license (running or modifying it needs the author's
     written permission), single maintainer, does not run on native Windows.

  No decision yet, deferred to the next session.
- **Course gaps:** the lecture materials have no test case or test plan template, and some content is dated (for
  example, the "test summary report" is now called the "test completion report"). We used:
  - **ISTQB** Certified Tester Foundation Level syllabus v4.0
  - **ISO/IEC/IEEE** 29119-3 (test documentation) and **IEEE** 829 (incident reports)
  - The **Usersnap bug report template** (discussed in class), plus **common Jira / Bugzilla bug fields**
  - Official GitHub, Claude Code, and OpenCode documentation for the workspace setup

## 5. Open items

- **Folder 6 scope** (backlog item `B-001`): "is Deliverable 6 a real-world pilot-rollout case study, as the brief says,
  or a test summary report?" To ask the professor.
- **The "four bug-tracking issues"** (backlog item `B-002`): "what the brief's Deliverable 5 refers to?". To ask the
  professor.

## 6. Next steps

- [x] Decide the SUT (Mealie, Docist, or another system) based on several considerations.
- [x] Agree on the format of `docs/MEMBERS.md`.
- [] Ask the professor the backlog questions.
- [] Start Deliverable 1 (test levels, test cases, scenarios), including the test case template.

## 7. AI tools used

**Claude (Claude Code, Claude Opus 5.5).** Claude acted as an assistant. It explored the empty project and the lecture
materials, researched the two SUT candidates and the official documentation for GitHub, Claude Code, and OpenCode, and
laid out the options and trade-offs for each setup choice. From Jason's decisions it drafted the files: rules, skills,
the testing principles summary, templates, and guides, then checked them (configuration validation, link checks) and
committed them in stages. It made no decisions on its own; every choice was confirmed by Jason.

**Jason Cornelio Effendi / @Alasceus.** Jason led the session. He set the goal, the folder structure, and the way of working;
answered each set of options and made every decision; supplied the bug report reference; reviewed and corrected the
drafts (the workflow wording, what belongs in the decisions log, file naming); and decided what was
pushed. He edited this report before it was committed.
