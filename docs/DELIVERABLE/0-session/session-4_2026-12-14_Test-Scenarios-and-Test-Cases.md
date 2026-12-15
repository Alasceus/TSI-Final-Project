# Session 4: Test Scenarios and Test Cases

- **Date:** 2026-12-14 to 2026-12-15
- **Who took part:** Bryan Alexander Widjaja / @bryasnew, Jason Cornelio Effendi / @Alasceus, Jessen Prawira
  Kwee / @jessp69, William Reynold Pramudya / @wilrey7. (Though committed through @Alasceus)
- **Goal:** Agree on the test scenarios for Deliverable 1, divide them between the members, and write the test cases.
- **AI used for:** Claude Code (Claude Opus 5.5): checking our ideas about big scenarios against Mealie's code, listing options to pick from,
  and drafting the scenario descriptions, and the test cases.

## What we did

| Topic | Result | Who |
|---|---|---|
| Big scenarios | Five, following one user through Mealie: Account Setup, Create and Import Recipe, Edit and Parse Recipe, Meal Plan and Shopping List, AI Features  | BAW, JCE, JPK, WRP |
| Determine splits              | Discuss, Determine, Decide how 5 big scenario - unit scenario - and each test cases; across Frontend, Backend, and API are split, including the decision to add Manual Testing.                                                                                                                                                   | BAW, JCE, JPK, WRP                   |
| Unit scenarios | 20 picked from 55 options: 5 per member, one in each big scenario (8 frontend, 12 backend) | BAW, JCE, JPK, WRP |
| API and Playwright tests | 4 API and 5 Playwright tests picked from 37 options, all in big scenarios 1 to 4 | BAW, JCE, JPK, WRP |
| Manual testing | Each big scenario has one person who tests it by hand | BAW, JCE, JPK, WRP |
| Test cases | 169 test cases for the 34 scenarios, in one file per person in charge (PIC). **None have been run yet** | BAW, JCE, JPK, WRP |
| IDs and format | IDs show the kind of test, such as `S1-UF5` (unit, frontend) or `S3-API1` (API). Each scenario has a card with its test cases below it | BAW, JCE, JPK, WRP |
| Session report format | Shortened to one page. Members write it, and the AI fills in only what it can prove. Reports 1 to 3 were shortened to match  | JCE |
| Declaration form<br>temporary draft                       | Temporary AI-Use-Declaration file, template note solid yet.                                                                                                                             | JCE    |

Files: 
- the [test-scenarios/README](../1-test-scenarios/README.md) for full documentation of the full split and how, and the
 
- [test scenarios](../1-test-scenarios/test-scenarios.md) link to every test case, grouped by PIC/Members for easier read and management.

## Decisions

None are recorded in `docs/DECISIONS.md` yet. Agreed in this session:

- Each member has 5 unit scenarios, 1 API test, at least 1 Playwright test, and at least 1 big scenario to test by hand.
- Above unit level, AI Features is tested by hand only, because AI answers change each time and need a real key.
- Expected results say what a user expects, even if Mealie may do something else.

## Still open and next steps

- [x] Each PIC reviews their own test case file and changes "Reviewed by" at the top.
- [ ] Write the analysis of each test level for Deliverable 1 (objectives, test basis, typical defects, environment).
- [ ] Choose the testing tools for each part (backlog item B-006).
- [x] Confirm the test case and scenario format as our template (backlog item B-009).
- [x] Decide who provides the AI key for the manual test of AI Features.
- [x] Add this session's AI use to the AI Use Declaration.
- [ ] Run the test cases and fill in the actual results.
