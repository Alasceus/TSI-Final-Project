# Decisions

Significant, project-level decisions. **Decisions bind everyone**, both members and AI Agents

- **What goes here:** choices that change how the project is done or graded: the SUT, tools, test approach, bug
  process, templates, collaboration. Small or setup-only choices don't.
- **Changing a decision:**
  - **Adjusting it** (same topic, details change): edit the entry in place and add a `Revised:` line with the date,
    who revised it, and what it was before. Git keeps the full old wording.
  - **Replacing it** with a different decision: add a new entry that supersedes it, and set the old entry's status
    to "Superseded by D-00X".
- **Conflicts:** if work goes against a decision, stop, name its ID, and agree whether to change the decision or
  clarify its scope.
- Agents follow the skill `decision-log`.

| ID | Title | Status |
|---|---|---|
| D-001 | Bug tracking in our GitHub Issues + bug log | Accepted |
| D-002 | Collaboration: branch, pull request, enforced review | Accepted (revised 2026-12-14) |
| D-003 | Bug report form v1 | Accepted (revised 2026-12-05) |
| D-004 | Severity and priority scale (1–5 with names, RPN) | Accepted |
| D-005 | SUT is Mealie v3.32.0 | Accepted |
| D-006 | Full setup for all | Accepted |
| D-007 | Test structure, modular automation and four test tools | Accepted |

---

### D-001: Bug tracking in our GitHub Issues + bug log

- **Date:** 2026-12-04
- **Status:** Accepted
- **Decided by:** Alasceus
- **Decision:** Bugs are reported as Issues in **our team repository** (not in the SUT's repository), using the bug
  report form. `docs/DELIVERABLE/5-bug-management/bug-log.md` lists every bug Issue, so the deliverable folder shows
  them all.
- **Why:** A real tracker records timestamps, assignees, comments, and state history, the "real cases" Criterion 4
  asks for, and it matches how teams work.
- **Alternatives considered:** Markdown files only, one per bug (history typed by hand, no assignment or
  notifications). Issues only (the deliverable folder wouldn't show the bugs).
- **Scope:** Every bug we find: **SUT bugs** (in the system we test) and **test bugs** (in our own test scripts).
  Reporting SUT bugs to the SUT's own repository is a separate open question (`docs/BACKLOG.md`).

### D-002: Collaboration: branch, pull request, enforced review

- **Date:** 2026-12-04
- **Status:** Accepted
- **Decided by:** Jason Cornelio Effendi / @Alasceus, Jessen Prawira Kwee / @jessp69, Bryan Alexander Widjaja /
  @bryasnew, William Reynold Pramudya / @wilrey7
- **Revised:** 2026-12-14 by Jason Cornelio Effendi / @Alasceus. Was: "Decided by" named only @Alasceus. Now: all four
  members, because the review workflow was a group decision. The rules themselves are unchanged.
- **Revised:** 2026-12-05 by Jason Cornelio Effendi / @Alasceus. Was: a team agreement only, with nothing enforced
  and no setup phase. Now: a setup phase first, then review enforced by GitHub.
- **Decision:** Each task is done on its own short-lived branch and merged into `main` through a pull request.
  - **Setup phase (now):** until JCE switches on the ruleset and announces it, direct pushes to `main` are allowed.
  - **After that:** a GitHub ruleset on `main` enforces it for everyone: a pull request is required, **1 approval from
    a member other than the author**, force pushes and deleting `main` are blocked, and the bypass list is empty.
  - If the ruleset ever has to be switched off, JCE announces it and the next session report records it.
- **Why:** `main` stays working; reviews catch mistakes and count as static testing (Session 4); the history shows
  who did what. The repo is public, so GitHub enforces rulesets for free. With no bypass, the rule holds for
  everyone, including an admin's AI agent acting through the admin's GitHub login.
- **Alternatives considered:** Everyone commits to `main` (frequent conflicts, no review). One long-lived branch per
  member (branches drift apart; painful merges). A team agreement only (nothing stops a mistaken push). CODEOWNERS
  with required owner review (no per-member folders yet, and an owner can't approve their own pull request;
  revisit with backlog item B-010, the `src/` layout). An admin bypass (makes unreviewed merges one click, for the
  admin and the admin's agent).
- **Scope:** All changes to `main`. Steps, branch names, the ruleset settings, and how to review:
  `docs/guide/GUIDE.md` sections 3 and 4.

### D-003: Bug report form v1

- **Date:** 2026-12-04
- **Status:** Accepted
- **Decided by:** Alasceus
- **Revised:** 2026-12-05 by Jason Cornelio Effendi / @Alasceus. Was: version 0, with 24 fields (13 required), which
  was long and didn't fit every kind of bug. Now: version 1, with 14 fields (11 required).
- **Decision:** Bug reports use the GitHub form `.github/ISSUE_TEMPLATE/bug_report.yml`, version 1:
  - **Required:** bug type, test object, test level, summary, steps to reproduce (step 0 = preconditions), expected
    result (with its source), actual result, reproducibility, evidence, environment (pre-filled with the pinned
    Mealie version), severity.
  - **Optional:** found by (test case ID or charter), isolation and workaround, priority.
  - **Hints** in the steps and evidence fields say what to paste for UI, API, and unit-test bugs, so one form fits
    every kind.
  - **Priority** can be left empty when filing and is set at triage at the latest. **RPN** is calculated in the bug
    log, not typed in the form.
  - The title format is `AREA: what goes wrong`.
- **Why:** The professor gave no template. Version 0 combined the Usersnap template from class, the lecture's bug
  report (summary, steps, isolation from Session 11; ISTQB report fields from Session 9), IEEE 829 / ISO/IEC/IEEE
  29119-3 incident reports, and common industry fields (Jira, Bugzilla). Version 1 keeps that core and drops what was
  always the same for us (the SUT version, pinned by D-005), rarely known (regression), repeated elsewhere (feature
  area, URL, preconditions), or derived (RPN). Priority moves to triage because deciding how soon a bug is fixed isn't
  only the tester's call ("don't be a backseat driver", `docs/TESTING-PRINCIPLES.md` §11).
- **Alternatives considered:** Version 0 with fewer required fields (still long to read). Two forms, one for SUT bugs
  and one for test bugs (fits each better, but two files and two guides). Usersnap as-is (no isolation, test-case
  link, version, or state). Strict ISO/IEC/IEEE 29119-3 (too heavy for a student team).
- **Scope:** All bug reports. It can change again after the professor's feedback. Field-by-field guide:
  `docs/DELIVERABLE/5-bug-management/README.md`.

### D-004: Severity and priority scale (1–5 with names, RPN)

- **Date:** 2026-12-04
- **Status:** Accepted
- **Decided by:** Alasceus
- **Decision:** Severity and priority are each rated 1–5, with a name. **RPN = severity × priority**
  (1 = most dangerous, 25 = trivial).

  | Level | Severity: impact on the system | Priority: importance to users and the business |
  |---|---|---|
  | 1 | **Critical**: loss of data, hardware damage, or a safety issue (we include security issues) | **Urgent**: complete loss of system value |
  | 2 | **Major**: loss of functionality, no workaround | **High**: unacceptable loss of system value |
  | 3 | **Moderate**: loss of functionality, with a workaround | **Medium**: possibly acceptable reduction in value |
  | 4 | **Minor**: partial loss of functionality | **Low**: acceptable reduction in value |
  | 5 | **Trivial**: cosmetic | **Very low**: negligible reduction in value |

  RPN bands (our convention): **1–4 High risk**, **5–12 Medium**, **13–25 Low**.
- **Why:** The professor has used both numbered (RPN) and named (Critical, Major…) scales. This combines them and
  keeps the lecture's definitions (Session 11).
- **Alternatives considered:** Names only (no RPN). Numbers only (harder to read at a glance).
- **Scope:** All bug reports and the bug log.

### D-005: SUT is Mealie v3.32.0

- **Date:** 2026-12-05
- **Status:** Accepted
- **Decided by:** Jason Cornelio Effendi / @Alasceus, Jessen Prawira Kwee / @jessp69, Bryan Alexander Widjaja /
  @bryasnew, William Reynold Pramudya / @wilrey7
- **Decision:** Our system under test is **Mealie**, pinned to version **`v3.32.0`** for the whole team (in
  `sut/compose.yaml` and in the clone command of `docs/guide/SETUP-GUIDE.md`). Each member clones Mealie's source
  separately into `sut/mealie/`, which is gitignored and never copied into our repo. The clone leaves out Mealie's
  own AI-agent files (sparse checkout).
- **Why:** Mealie is open source (AGPL-3.0), so we may run, read and test it. It has all three test objects we need:
  a frontend (Vue/Nuxt), a backend (Python/FastAPI) and a REST API with its own docs page. The smoke test on
  2026-12-04 passed end to end (session 2 report). A separate gitignored clone keeps Mealie's AGPL-3.0 code out of
  our Apache-2.0 repo while it stays readable in the IDE.
- **Alternatives considered:** Docist (its license only allows reading the code; running or modifying it needs the
  author's written permission). For bringing in the source: a git submodule (harder for git beginners, and it still
  ties Mealie's code to our repo) or a fork (an extra repo to keep in sync, with nothing we need to change).
- **Scope:** Every test, bug report and deliverable uses this version. Upgrading Mealie is a team decision.
  Resolves backlog items B-004 (choose the SUT) and B-005 (how the SUT code is brought in, which version).

### D-006: Full setup for all

- **Date:** 2026-12-05
- **Status:** Accepted
- **Decided by:** Jason Cornelio Effendi / @Alasceus, Jessen Prawira Kwee / @jessp69, Bryan Alexander Widjaja /
  @bryasnew, William Reynold Pramudya / @wilrey7
- **Decision:** Every member runs Mealie (in Docker) and all test tools on their own computer: on Windows with WSL2
  and Docker Desktop, or on Linux (natively or in a VM) with Docker Engine. Steps: `docs/guide/SETUP-GUIDE.md`.
- **Why:** Each member must write and run their own test cases for every test object (`docs/SOAL.md` Section 7), and
  every result must come from a real run. A setup per member means nobody waits for anyone, and everyone tests the
  same pinned version.
- **Alternatives considered:** A few hosts that others share (people depend on the host being free). One shared
  server (shared data mixes up results; single point of failure). GitHub Codespaces (monthly free quota; untested
  with Mealie). Tests run only in CI (slow feedback while writing tests). These stay possible as a fallback if one
  member's setup breaks.
- **Scope:** Running Mealie, API tests and browser tests. Backend unit tests are expected to need Linux or WSL2; this
  is still unverified and is checked in the next smoke test.

### D-007: Test structure, modular automation and four test tools

- **Date:** 2026-12-16
- **Status:** Accepted
- **Decided by:** Jason Cornelio Effendi / @Alasceus, Jessen Prawira Kwee / @jessp69, Bryan Alexander Widjaja /
  @bryasnew, William Reynold Pramudya / @wilrey7
- **Decision:** Five big scenarios (S1 to S5), each one test suite, run in the order S1 to S5.
  - **Split:** each member has 5 unit scenarios, 1 API scenario, at least 1 Playwright scenario and at least 1 big scenario
    to test by hand. S5 (AI Features) is tested by hand only above unit level.
  - **Technique:** modular automation, one script per scenario.
  - **Tools:** Vitest, Pytest, Postman and Playwright.
  - **Expected results** say what a user expects, even if Mealie does something else.
- **Why:** It follows a user's journey, and each scenario has one tester. The tools are named in the project brief, work with
  Mealie, and install with about 240 MB (measured on Windows, without Postman).
- **Alternatives considered:** Selenium, and Pytest with HTTPX for the API. Both worked in our check on 2026-12-05.
- **Scope:** Deliverables 1 to 4. Scripts: `src/README.md`. Installation: `tools/README.md`. Resolves backlog items B-006
  (testing tools), B-009 (test case and scenario templates) and B-010 (`src/` layout).
