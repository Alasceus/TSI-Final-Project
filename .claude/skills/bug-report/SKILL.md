---
name: bug-report
description: Help a member write, review, or triage a bug report for our GitHub Issues bug form, and keep the bug log in sync. Use when a test fails or something unexpected happens that may be a bug, when drafting or reviewing a bug report, or when a bug's state changes.
---

# Bug report

**Sources of truth**
- Fields: `.github/ISSUE_TEMPLATE/bug_report.yml` — read it every time; it may have changed.
- Plain field guide: `docs/DELIVERABLE/5-bug-management/README.md`.
- Severity / priority / RPN scale: decision D-004 (severity and priority scale) in `docs/DECISIONS.md`.
- Bug list: `docs/DELIVERABLE/5-bug-management/bug-log.md`.

## 1. Is it really a bug? (Session 11)

- An unexpected result is an **anomaly**. It may be a **SUT bug** (in the system we test) or a **test bug** (wrong
  script, test data, expected result, or environment). Check our side first.
- If the expected behavior isn't written down anywhere ("bug or feature?"), say so and ask the member before
  reporting.

## 2. Ten steps for a better report (Session 11, condensed)

1. **Structure** — test carefully.
2. **Reproduce** — try 3 times; give the rate (3/3, 2/3, 1/3).
3. **Isolate** — vary data, browser, role, database, version; note what changes.
4. **Generalize** — could it happen elsewhere, or worse?
5. **Compare** — did the same test pass before, or somewhere else?
6. **Summarize** — one sentence about the impact on the user.
7. **Condense** — cut steps that don't matter.
8. **Be clear** — no words with double meanings.
9. **Neutralize** — facts only; no blame, jokes, or exaggeration.
10. **Review** — a teammate reads it before or right after it's filed.

## 3. Draft the report

- Fill in every field from the YAML, in the same order, using the **member's** facts. Never invent steps, versions,
  results, or evidence — ask, or write "unknown".
- Title: `AREA: what goes wrong`.
- Severity from decision D-004 (severity and priority scale). Be conservative (it builds trust). Priority is optional
  in the form and set at triage at the latest. The RPN goes in `bug-log.md`, not in the form.
- Give the draft as `Field: value` pairs so the member can paste them into the form. **The member submits the Issue.**
  Don't create Issues yourself unless the member explicitly asks and your tools allow it.

## 4. After it's filed

- Add a row to `bug-log.md` with the Issue number.
- When the state changes (Confirmed, Fixed, Retested, Closed…), update the row. The Issue timeline keeps the history.
- **Confirmation test:** re-run exactly the steps in the report and record the result in the Issue.

## Never

- Never name or blame a person as the cause; describe the behavior.
- Never fabricate evidence or results.
- Don't report to the SUT's own repository unless the team has decided to (still open: backlog item B-008, "report
  new SUT bugs upstream?", in `docs/BACKLOG.md`).
