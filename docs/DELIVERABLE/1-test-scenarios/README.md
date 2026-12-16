# 1. Test Levels and Types: Analysis and Scenarios

**Due:** Session 5, **Graded under:** Criterion 1 (20%), **Status:** In progress

**System under test:** Mealie `v3.32.0`, **Version:** 1.1, **Date:** 2026-12-16

## Requirement

A full analysis and example test scenarios covering each test level and the test types
([`docs/SOAL.md`](../../SOAL.md), Sections 3, 5.1 and 7):

- At least **5 unit test scenarios per member**.
- At least **5 big test scenarios** for the group, at integration level or higher.

## Contents

| File | What it holds |
|---|---|
| `README.md` | Overview: approach, analysis of the test levels, work split |
| [`test-scenarios.md`](test-scenarios.md) | The five big scenarios, and which scenarios belong to each |
| [`test-cases-jce.md`](test-cases-jce.md) | Scenarios and test cases of JCE |
| [`test-cases-jpk.md`](test-cases-jpk.md) | Scenarios and test cases of JPK |
| [`test-cases-baw.md`](test-cases-baw.md) | Scenarios and test cases of BAW |
| [`test-cases-wrp.md`](test-cases-wrp.md) | Scenarios and test cases of WRP |

## Approach

The scenarios follow one user through Mealie. The journey is divided into five big scenarios, and each one is divided into
smaller scenarios, each with one tester.

```text
                          Mealie user journey
                                  |
     +-------------+-------------+-------------+-------------+
     |             |             |             |             |
 S1 Account    S2 Create     S3 Edit and   S4 Meal Plan  S5 AI
    Setup         and Import    Parse         and List      Features
     |             |             |             |             |
     +-------------+------ each scenario ------+-------------+
                                  |
        Unit scenarios: 4, one per member
        API and browser tests: S1 to S4
        Manual testing: the whole flow
```

## Test levels

| Level | Scope | Test type | Scenarios |
|---|---|---|---|
| Unit | One frontend or backend function, isolated from the rest of Mealie | Functional; black-box and white-box | 20 |
| Integration | API requests to the running Mealie: API, business rules and database together | Functional; black-box | 4 |
| System, automated | A user task in the browser with Playwright | Functional; black-box | 5 |
| System, manual | A full big scenario by hand | Functional and usability; experience-based | 5 |

Unit tests cover the frontend and the backend. As the basis for white-box, the functions are chosen by reading the code, and
branch coverage is measured. The input values are chosen with black-box techniques
([Deliverable 2](../2-test-techniques/README.md)).

## Analysis of each test level

| Aspect | Unit | Integration | System |
|---|---|---|---|
| **Objective** | Find wrong logic in one function | Check that API, rules and database work together | Check that a user can finish a task |
| **Test basis** | Source code and field rules | API documentation and Mealie's rules | The five big scenarios and the screens |
| **Test object** | Single functions | API requests | The running application |
| **Typical defects** | Missing check, wrong amount, wrong handling of boundary values | Wrong status code, changed data | Lost data, unclear message |
| **Approach** | Automated, per tester | Automated, per tester | Automated in the browser, and by hand |
| **Environment** | Each tester's computer, without Mealie running | Mealie in Docker on each tester's computer | The same Mealie, with a browser |

## IDs

| Kind | Format | Example |
|---|---|---|
| Unit, frontend | `Sx-UFy` | `S1-UF5` |
| Unit, backend | `Sx-UBy` | `S3-UB1` |
| API | `Sx-APIy` | `S1-API3` |
| Playwright | `Sx-PLWy` | `S2-PLW1` |
| Manual | `Sx-MANy` | `S5-MAN1` |
| Test case | Scenario ID + `-TC-z` | `S1-UF5-TC-1` |

`x` is the big scenario. `y` isn't continuous, because only the selected scenarios are listed. A rule that exists in both the
frontend and the backend is tested on its main side.

## Work split

Every member has:

- **5 unit scenarios**, one in each big scenario.
- **1 API test**, at integration level.
- **At least 1 browser test** with Playwright, at system level.
- **At least 1 big scenario** to test manually.

| Tester | Unit | API | Playwright | Manual |
|---|---|---|---|---|
| [JCE](test-cases-jce.md) | S1-UF5, S2-UF2, S3-UF7, S4-UB7, S5-UB9 | S4-API2 | S1-PLW3, S3-PLW1 | S3, S5 |
| [JPK](test-cases-jpk.md) | S1-UF2, S2-UF8, S3-UB10, S4-UF12, S5-UB8 | S3-API1 | S4-PLW2 | S4 |
| [BAW](test-cases-baw.md) | S1-UB4, S2-UB4, S3-UB2, S4-UF6, S5-UB5 | S2-API4 | S2-PLW3 | S1 |
| [WRP](test-cases-wrp.md) | S1-UF1, S2-UB7, S3-UB1, S4-UB3, S5-UB1 | S1-API3 | S2-PLW1 | S2 |

## Coverage

| Big scenario | Unit | API | Playwright | Manual |
|---|---|---|---|---|
| S1 Account Setup | 4 | 1 | 1 | 1 |
| S2 Create and Import Recipe | 4 | 1 | 2 | 1 |
| S3 Edit and Parse Recipe | 4 | 1 | 1 | 1 |
| S4 Meal Plan and Shopping List | 4 | 1 | 1 | 1 |
| S5 AI Features | 4 | - | - | 1 |
| **Total** | **20** | **4** | **5** | **5** |

Above unit level, S5 is tested manually only. AI answers change each time and need a real key, so a script can't check them
reliably. The manual test runs the whole flow on the running Mealie.

## Test conditions

- All members use Mealie `v3.32.0` with the seed data loaded. Each member keeps their own Mealie and its data, so the tests
  create the data they need.
- The setup wizard in S1-MAN1 is tested on a separate, temporary Mealie.
- AI stays off for S1 to S4 and is turned on only for S5.
- Account lock, and AI import from video or audio, are out of scope.

## Glossary

| Term | Meaning |
|---|---|
| Branch coverage | The share of the branches (if and else paths) in the code that the tests have reached |
| Big scenario | A complete user flow in Mealie, shared by the group |
| Name | A short label for a scenario, such as "Passwords match" |
| Test scenario | One sentence that says what is verified, under which conditions, and what should happen |
| Test case | One exact try of a scenario: one set of inputs or steps with its expected result |
| Positive, Negative | Positive: valid use that should work. Negative: wrong use that should be refused or handled |
| Postconditions | What is true in Mealie after the scenario has run |
| Stand-in | A fake version of another part, such as the server, so that one function can be tested alone |
| Tester | The member who runs a scenario and records its result |

Members: [`docs/MEMBERS.md`](../../MEMBERS.md).
