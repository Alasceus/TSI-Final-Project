# 3. Automation Testing Technique: Choice and Suitability

**Due:** Session 9, **Graded under:** Criterion 3 (20%, together with Deliverable 4), **Status:** In progress

**System under test:** Mealie `v3.32.0`, **Version:** 1.0, **Date:** 2026-12-16

## Requirement

The choice and justification of one or more automation testing techniques, and their suitability
([`docs/SOAL.md`](../../SOAL.md), Sections 3 and 5.3).

## Technique: modular automation

The tests are built from small scripts, one per scenario. The scripts are grouped into one test suite per big scenario, and the
suites are run in the order of the user's journey.

```text
 S1 Account --> S2 Create and --> S3 Edit and --> S4 Meal Plan --> S5 AI
    Setup          Import            Parse           and List         Features
```

It is suitable for this project because:

- It follows the five big scenarios of [Deliverable 1](../1-test-scenarios/README.md).
- Every tester works on their own scripts.
- Steps that many tests need, such as the login, are written once.

Above unit level, S5 is tested by hand, because AI answers change each time.

## Tools

| Tool | Used for | Reason |
|---|---|---|
| Vitest | Frontend unit tests | Works directly with Mealie's frontend |
| Pytest | Backend unit tests | Taught in class; Mealie's backend is written in Python |
| Postman | API tests | Taught in class; requests are made without much code |
| Playwright | Browser tests | Taught in class; tests Mealie like a user does |

All four are named in the project brief ([`docs/SOAL.md`](../../SOAL.md), Section 7), are free to use, and work with Mealie. The
scripts are in [`src/`](../../../src/README.md).
