# Backlog

Open questions and deferred work. Add new items with the next free `B-###`. When an item is resolved, set its status
to **Done** and say where the answer went (for example, a decision ID).

## To confirm with the professor

| ID | Question | Why it matters | Status |
|---|---|---|---|
| B-001 | Deliverable 6: is it a real-world **pilot-rollout case study** (as `docs/SOAL.md` says) or a **test summary report**? The folder `docs/DELIVERABLE/6-test-summary-report/` keeps its name until confirmed. | Decides what folder 6 holds and what it's called | Open |
| B-002 | Are the "four bug-tracking issues" the four topics in Session 11 "Managing Bug Tracking": politics and misuse of bug data, building trust, not being a backseat driver, not making individuals look bad? | Structure of the bug management analysis (Criterion 4) | Open |
| B-003 | "Each member at least 5 test cases for each test object across test levels": 5 per test object in total (15 per member), or 5 per test object **per level**? Test cases or scenarios? | Workload and Deliverable 1 scope | Open |

## Pending team decisions

| ID | Item | Why it matters | Status |
|---|---|---|---|
| B-004 | Choose the SUT: **Docist** or **Mealie**. Research note: Docist's license is proprietary (running or modifying it needs the author's written permission) and it doesn't run on native Windows; Mealie is AGPL-3.0 open source. | Everything else depends on it | Open |
| B-005 | How the SUT's source code is brought in for unit and integration tests (separate clone, git submodule, or fork), and which version everyone pins. | Same version for all 4 members; reproducible bugs | Open (after B-004) |
| B-006 | Testing tools for each test object (frontend, backend, API). | Deliverables 3 and 4 | Open |
| B-007 | GitHub remote: create the repo, choose public or private, invite members and the professor, create labels (severity, priority, state), decide whether bug state lives in labels or a Project board. | Needed before bugs and pull requests | Open |
| B-008 | Whether to also report genuinely new SUT bugs to the SUT's own repository (public). | Real-world cases for Criterion 4 | Open |

## Deferred work

| ID | Item | Status |
|---|---|---|
| B-009 | Test case and test scenario templates — when Deliverable 1 work starts. | Open |
| B-010 | `src/` folder layout — after the SUT and tools are chosen. | Open |
| B-011 | Root `README.md` — after the SUT is chosen. | Open |
| B-012 | Fill in `docs/MEMBERS.md`. | Open |
| B-013 | Refine the bug lifecycle for our context (SUT bugs vs test bugs) during bug management work. | Open |
| B-014 | Add tool folders (`node_modules/`, `.venv/`, test reports) to `.gitignore` when the tools are set up. | Open |
