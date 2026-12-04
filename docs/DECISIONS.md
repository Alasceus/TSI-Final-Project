# Decisions

Significant, project-level decisions. **They bind everyone** — members and AI agents alike.

- **What goes here:** choices that change how the project is done or graded — the SUT, tools, test approach, bug
  process, templates, collaboration. Small or setup-only choices don't.
- **Changing a decision:** add a new entry that supersedes it, and set the old entry's status to
  "Superseded by D-00X". Old entries are never rewritten.
- **Conflicts:** if work goes against a decision, stop, name its ID, and agree whether to change the decision or
  clarify its scope.
- Agents follow the skill `decision-log`.

| ID | Title | Status |
|---|---|---|
| D-001 | Bug tracking in our GitHub Issues + bug log | Accepted |
| D-002 | Collaboration: branch, pull request, review | Accepted |
| D-003 | Bug report template v0 | Accepted |
| D-004 | Severity and priority scale (1–5 with names, RPN) | Accepted |

---

### D-001 — Bug tracking in our GitHub Issues + bug log

- **Date:** 2026-12-04
- **Status:** Accepted
- **Decided by:** Alasceus
- **Decision:** Bugs are reported as Issues in **our team repository** (not in the SUT's repository), using the bug
  report form. `docs/DELIVERABLE/5-bug-management/bug-log.md` lists every bug Issue, so the deliverable folder shows
  them all.
- **Why:** A real tracker records timestamps, assignees, comments, and state history — the "real cases" Criterion 4
  asks for — and it matches how teams work.
- **Alternatives considered:** Markdown files only, one per bug (history typed by hand, no assignment or
  notifications). Issues only (the deliverable folder wouldn't show the bugs).
- **Scope:** Every bug we find: **SUT bugs** (in the system we test) and **test bugs** (in our own test scripts).
  Reporting SUT bugs to the SUT's own repository is a separate open question (`docs/BACKLOG.md`).

### D-002 — Collaboration: branch, pull request, review

- **Date:** 2026-12-04
- **Status:** Accepted
- **Decided by:** Alasceus
- **Decision:** Each task is done on its own short-lived branch and merged into `main` through a pull request after
  one teammate reviews it.
- **Why:** `main` stays working; reviews catch mistakes and count as static testing (Session 4); the history shows
  who did what.
- **Alternatives considered:** Everyone commits to `main` (frequent conflicts, no review). One long-lived branch per
  member (branches drift apart; painful merges).
- **Scope:** All changes once the GitHub repository exists. The first setup commits went straight to `main` before
  the remote existed. Steps and branch names: `docs/guide/GUIDE.md`.

### D-003 — Bug report template v0

- **Date:** 2026-12-04
- **Status:** Accepted
- **Decided by:** Alasceus
- **Decision:** Bug reports use the GitHub form `.github/ISSUE_TEMPLATE/bug_report.yml`. It combines the Usersnap
  template discussed in class with the lecture's bug report (summary, steps, isolation — Session 11; ISTQB report
  fields — Session 9), IEEE 829 / ISO/IEC/IEEE 29119-3 incident reports, and common industry fields (Jira, Bugzilla).
  Version 0: it can change after the professor's feedback.
- **Why:** The professor gave no template. This keeps the familiar Usersnap layout and adds the fields the lectures
  and Criterion 4 rely on: isolation, SUT version, test-case link, reproducibility, severity / priority / RPN.
- **Alternatives considered:** Usersnap as-is (no isolation, RPN, test-case link, version, or state). Strict
  ISO/IEC/IEEE 29119-3 (too heavy for a student team).
- **Scope:** All bug reports. Field-by-field guide: `docs/DELIVERABLE/5-bug-management/README.md`.

### D-004 — Severity and priority scale (1–5 with names, RPN)

- **Date:** 2026-12-04
- **Status:** Accepted
- **Decided by:** Alasceus
- **Decision:** Severity and priority are each rated 1–5, with a name. **RPN = severity × priority**
  (1 = most dangerous, 25 = trivial).

  | Level | Severity — impact on the system | Priority — importance to users and the business |
  |---|---|---|
  | 1 | **Critical** — loss of data, hardware damage, or a safety issue (we include security issues) | **Urgent** — complete loss of system value |
  | 2 | **Major** — loss of functionality, no workaround | **High** — unacceptable loss of system value |
  | 3 | **Moderate** — loss of functionality, with a workaround | **Medium** — possibly acceptable reduction in value |
  | 4 | **Minor** — partial loss of functionality | **Low** — acceptable reduction in value |
  | 5 | **Trivial** — cosmetic | **Very low** — negligible reduction in value |

  RPN bands (our convention): **1–4 High risk** · **5–12 Medium** · **13–25 Low**.
- **Why:** The professor has used both numbered (RPN) and named (Critical, Major…) scales. This combines them and
  keeps the lecture's definitions (Session 11).
- **Alternatives considered:** Names only (no RPN). Numbers only (harder to read at a glance).
- **Scope:** All bug reports and the bug log.
