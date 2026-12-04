# 5 — Bug management analysis

**Due:** Session 11 · **Graded under:** Criterion 4 (20%) · **Status:** Not started

## What this deliverable asks

An analysis of **our own bug tracking / bug management process** against the four bug-tracking issues discussed in
class, each explained with a **real case** from our tracker ([`docs/SOAL.md`](../../SOAL.md), Sections 3 and 5.4).
Which four issues is still to be confirmed with the professor (backlog item B-002 in
[`docs/BACKLOG.md`](../../BACKLOG.md)).

## How we track bugs

- Bugs are GitHub Issues in our team repository, filed with the bug report form (decisions D-001 "bug tracking"
  and D-003 "bug report template" in [`docs/DECISIONS.md`](../../DECISIONS.md)):
  **Issues → New issue → Bug report**. The form lives in
  [`.github/ISSUE_TEMPLATE/bug_report.yml`](../../../.github/ISSUE_TEMPLATE/bug_report.yml).
- Every bug Issue is listed in [`bug-log.md`](bug-log.md).
- Severity, priority, and RPN follow decision D-004 (severity and priority scale).

## Bug report form — field guide

GitHub fills in the **bug ID** (Issue number), **tester** (author), **date**, **assignee**, and **history**
(timeline) automatically. Fields marked * are required.

**Title** — `AREA – what goes wrong`, e.g. `RECIPE EDIT – Saving with 2+ tags shows "Recipe already exists"`.
The summary is often the only part people read, so make it specific (Session 11).

| Field | What to write | Why it's there |
|---|---|---|
| **Classification** | | |
| Bug type * | SUT bug, test bug, or not sure | A failure can come from the system *or* from our test (Session 11) |
| Test object * | Frontend, Backend, or API | Our three test objects (SOAL Section 7) |
| Test level * | Unit, Integration, System, or Acceptance | Where in the process it was found (Session 9) |
| Feature / area * | e.g. Recipes › Edit | Groups bugs by area; defects cluster (Session 1) |
| Found by | Test case ID or exploratory charter | Traceability back to the test (Session 9) |
| **Bug description** | | |
| Summary * | One or two sentences: what goes wrong, impact on the user | Tells readers why they should care (Usersnap, Session 11) |
| URL / endpoint | Page URL or API endpoint | Where it happens (Usersnap) |
| SUT version * | Exact version or commit, and how it was run | Bugs must be tied to a version (Sessions 3, 9) |
| Environment * | OS, browser + version, tool + version, database | Rules out "works on my machine" (Usersnap, Session 11) |
| Preconditions / test data | Account and role, existing data, settings | Lets others start from the same state (IEEE 829) |
| **Additional notes** | | |
| Steps to reproduce * | Numbered, precise, only what matters | So anyone can repeat it (Usersnap, Session 11) |
| Reproducibility * | 3/3, 2/3, 1/3, or once | Report the rate for intermittent bugs (Session 11) |
| Result – Should * | Expected result + where that expectation comes from | Settles "bug or feature?" (Usersnap, Sessions 9, 11) |
| Result – Is * | Actual result; copy error messages exactly | The observed failure (Usersnap, Session 9) |
| Isolation | What you varied and what changed | Shows the bug is real and what affects it (Session 11) |
| Regression? | Worked in an earlier version? | Narrows down when it broke (Bugzilla, Session 11) |
| Workaround | Another way to get the same result | Decides severity 2 vs 3 (Session 11) |
| Other areas possibly affected | Other places the problem might appear | "Generalize" step (Sessions 9, 11) |
| Evidence * | Screenshots, video, logs, report links — from a real run | Proof (Usersnap, SOAL) |
| **Administrative** | | |
| Severity * | S1 Critical … S5 Trivial | Impact on the system (Session 11; scale decision D-004) |
| Priority * | P1 Urgent … P5 Very low | Importance to users and the business (Session 11; scale decision D-004) |
| RPN | Severity × Priority, e.g. 2 × 2 = 4 | One number to sort by risk (Session 11) |
| Before submitting * | Duplicates searched · reproduced · neutral wording · teammate read it | Quality reports build trust (Session 11) |

**After triage** (Issue labels and comments, not the form): state, root-cause category, upstream reference,
conclusion.

## Contents

- [`bug-log.md`](bug-log.md) — all bug Issues in one table
- _Analysis: nothing yet._
