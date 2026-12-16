# Backlog

Open questions and deferred work. Add new items with the next free `B-###` (numbers are never reused). When an item
is resolved, set its status to **Done** and say where the answer went, in plain words (for example, "decided in
D-005, SUT choice"). When you mention an item elsewhere, say what it is next to its number.

## To confirm with the professor

| ID | Question | Why it matters | Status |
|---|---|---|---|
| B-001 | Deliverable 6: is it a real-world **pilot-rollout case study** (as `docs/SOAL.md` says) or a **test summary report**? The folder `docs/DELIVERABLE/6-test-summary-report/` keeps its name until confirmed. | Decides what folder 6 holds and what it's called | Open |
| B-002 | Are the "four bug-tracking issues" the four topics in Session 11 "Managing Bug Tracking": politics and misuse of bug data, building trust, not being a backseat driver, not making individuals look bad? | Structure of the bug management analysis (Criterion 4) | Open |

## Pending team decisions

| ID | Item | Why it matters | Status |
|---|---|---|---|
| B-004 | Choose the SUT: **Docist** or **Mealie**. Research note: Docist's license is proprietary (running or modifying it needs the author's written permission) and it doesn't run on native Windows; Mealie is AGPL-3.0 open source. | Everything else depends on it | Done: decided in D-005 (SUT is Mealie v3.32.0) |
| B-005 | How the SUT's source code is brought in for unit and integration tests (separate clone, git submodule, or fork), and which version everyone pins. | Same version for all 4 members; reproducible bugs | Done: decided in D-005 (separate gitignored clone, pinned to `v3.32.0`) |
| B-006 | Testing tools for each test object (frontend, backend, API). | Deliverables 3 and 4 | Done: decided in D-007 (Vitest, Pytest, Postman, Playwright) |
| B-007 | GitHub remote: create the repo, choose public or private, invite members and the professor, create labels (severity, priority, state), decide whether bug state lives in labels or a Project board. | Needed before bugs and pull requests | Partly done (2026-12-05): the repo is public and all 4 members have joined. Inviting the professor, labels, and where bug state lives are still open |
| B-008 | Whether to also report genuinely new SUT bugs to the SUT's own repository (public). | Real-world cases for Criterion 4 | Open |

## Deferred work

| ID | Item | Status |
|---|---|---|
| B-009 | Test case and test scenario templates: when Deliverable 1 work starts. | Done: decided in D-007 (test structure); the format is in `docs/DELIVERABLE/1-test-scenarios/` |
| B-010 | `src/` folder layout, after the SUT and tools are chosen. Revisit CODEOWNERS then (decision D-002). | Done: decided in D-007 (one folder per tester, see `src/README.md`). CODEOWNERS was not revisited |
| B-011 | Root `README.md`: after the SUT is chosen. | Open |
| B-012 | Fill in `docs/MEMBERS.md`. | Done (2026-12-05) |
| B-013 | Refine the bug lifecycle for our context (SUT bugs vs test bugs) during bug management work. | Open |
| B-014 | Add tool folders (`node_modules/`, `.venv/`, test reports) to `.gitignore` when the tools are set up. | Done (2026-12-16) |
