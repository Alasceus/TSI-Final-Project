# 5. Bug Management Analysis

**Due:** Session 11, **Graded under:** Criterion 4 (20%), **Status:** Not started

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

## Bug report form: Field Guide

Version 1 of the form (decision D-003, bug report form). GitHub fills in the **bug ID** (Issue number), **tester**
(author), **date**, **assignee**, and **history** (timeline) by itself. Fields marked * are required.

**Title:** `AREA: what goes wrong`, e.g. `RECIPE EDIT: Saving with 2+ tags shows "Recipe already exists"`.
The title is often the only part people read, so make it specific (Session 11).

| Field | What to write | Why it's there |
|---|---|---|
| Bug type * | SUT bug, test bug, or not sure | A failure can come from the system *or* from our test (Session 11) |
| Test object * | Frontend, Backend, or API | Which part the bug is in (SOAL Section 7; not counted separately) |
| Test level * | Unit, Integration, or System | Where in the process it was found (Session 9) |
| Found by | Test case ID or exploratory charter | Traceability back to the test (Session 9) |
| Summary * | One or two sentences: what goes wrong, impact on the user | Tells readers why they should care (Usersnap, Session 11) |
| Steps to reproduce * | Step 0 = preconditions, then numbered steps. UI: page URL and clicks. API: method, endpoint, body. Unit: test file and name, or the command | So anyone can repeat it (Usersnap, Session 11; IEEE 829) |
| Expected result * | What should happen, and where that comes from (docs, API docs, UI text, test case) | Settles "bug or feature?" (Sessions 9, 11) |
| Actual result * | What happens; copy error messages and status codes exactly | The observed failure (Session 9) |
| Reproducibility * | 3/3, 2/3, 1/3, or once | Report the rate for intermittent bugs (Session 11) |
| Evidence * | From a real run. UI: screenshot or video. API: request and response. Unit: failing test output | Proof (Usersnap, SOAL) |
| Environment * | Pre-filled with Mealie `v3.32.0`; add your OS and browser or tool with version | Ties the bug to a version; rules out "works on my machine" (Sessions 3, 9, 11) |
| Isolation and workaround | What you varied and what changed; another way to get the same result | Shows what affects the bug; the workaround decides severity 2 vs 3 (Session 11) |
| Severity * | S1 Critical to S5 Trivial | Impact on the system (Session 11; scale decision D-004) |
| Priority | P1 Urgent to P5 Very low; may be left for triage | Importance to users and the business (Session 11; scale decision D-004) |
| Before submitting * | One box: duplicates searched, 3 tries, neutral wording | Quality reports build trust (Session 11) |

**After triage** (Issue labels and comments, not the form): priority if it was left empty, state, root-cause
category, upstream reference, conclusion. The RPN (severity x priority) goes in [`bug-log.md`](bug-log.md).

## Contents

- [`bug-log.md`](bug-log.md): all bug Issues in one table
- _Analysis: nothing yet._
