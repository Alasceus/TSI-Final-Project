# Testing Principles: takeaways for this project

> **What this is:** the testing ideas from the TSI lectures (Sessions 1–13) that directly shape how we work, written in
> our own words, with corrections where the lectures are outdated. Use this instead of re-reading the slides.
> **Use as Reference, not rulebook.** We value practical, industry-standard practice. Where the slides are dated,
> this file says so and gives the modern version (ISTQB CTFL v4.0, ISO/IEC/IEEE 29119), or also refer to other internet sources.
> with disclosure of source and implication when giving suggestions.
> **When sources disagree:** professor's word (when available or if any, stated by the user > `docs/SOAL.md` > `docs/DECISIONS.md` this file. Lecture slides aren't available in the shared repository.
> `S#` = lecture session number. **→** lines say what it means for our project.

## 1. Core vocabulary

- **Error (mistake)**:  a human action that produces a wrong result. **Defect (bug, fault)**:the flaw it leaves in a
  work product. **Failure**: the system visibly doing the wrong thing when it runs, e.g outtage/incompatibility/resource/bottleneck. (S1)
- **Verification** : was it built to spec? **Validation**: is it fit for its real use? (S1)
- **Test basis**: what tests are derived from (docs, API spec, UI text, user stories). **Test object**: what is
  tested. **Test condition**: something worth checking. **Test case**: preconditions, inputs, actions, expected
  results, postconditions. **Testware**: everything produced for testing: cases, scripts, data, reports. (S3, S5)
- **Test scenario**: a flow to verify, described at a high level, made into one or more test cases (closest course
  terms: test condition, high-level test case). **Test suite**: a set of test cases or scripts run together. (S3, S7)
  **End to end**: one complete user task through every layer, start to finish; not the same as covering every
  feature. (S5)
- **Test environment**: the hardware, software, tools, and data needed to run tests. (S5)
- **Confirmation testing (re-testing)**: re-run a failed test after a fix, exactly as the bug report describes.
  **Regression testing**:re-run passed tests to catch side effects of a change. (S5)
- **Debugging is not testing**: testing finds failures; debugging finds and removes their cause. (S1)

→ We *observe a failure* and *report the defect*. Use these words the same way in every deliverable and bug report. In our project
**scenarios** are counted; each **test case** has the ID that results, reports and bug reports point to.

## 2. Seven testing principles (S1; CTFL v4.0 names in brackets)

1. Testing shows defects are present, not that they are absent.
2. Exhaustive testing is impossible: prioritize by risk.
3. Early testing saves time and money ("shift left").
4. Defects cluster together: test the hot spots harder.
5. Pesticide paradox [tests wear out]: refresh test cases over time.
6. Testing is context dependent.
7. Absence-of-errors fallacy [absence-of-defects fallacy]: a bug-free system can still be useless.

→ Principles 2 and 4 justify risk-based prioritization (Deliverable 2). Principle 5 justifies updating regression
suites. Principle 7 is why our big scenarios follow Mealie's core use cases, not only single functions.

## 3. Test process and traceability (S3)

Seven activities: **planning** - **monitoring & control** - **analysis** ("what to test") - **design** ("how to test") ·
**implementation** (scripts, data, environment) - **execution** (run, compare, log, report defects) - **completion**
(close out, report, lessons learned). 

> Note: Monitoring & Control, exclusively, is a continuous process in real development, meaning it isn't a sequential step in itself, but constant monitoring of progress, statuses, milestones, and the controlling the test progress by "levers" and actionable adjustment when necessary. It can directly done or impact any other major activities, like analysis, design, implementation, execution, or completion.

- **Traceability**: every test case links back to its test basis item and forward to its script, result, and bugs.
  Keep it both ways.
- During execution, **record versions**: SUT version/commit, tool versions, environment.
- **High-level test case** (no concrete values; close to a *test scenario*) vs **low-level test case** (concrete data).

→ Deliverable 1 ≈ analysis + high-level design; Deliverable 2 ≈ design techniques; Deliverable 4 ≈ implementation,
execution, completion. Keep a traceability matrix: basis item → big scenario → unit scenario → test case (ID) → script → result → bug.

## 4. Test levels (S2, S5): core of Deliverable 1

For **each level**, state: Objectives - Test Basis -  Test Object - Typical Defects and Failures - Approach and Responsibilities - Environment. (S5)

| Level | Tests… | Typical test basis | Typical defects |
|---|---|---|---|
| **Unit** (component) | Single functions, classes, modules in isolation | Code, module design | Wrong logic, data-flow problems |
| **Integration** | Interfaces and interactions between components or systems (incl. API and database) | Architecture, interface/API specs, sequence diagrams | Interface mismatch, wrong data format, timing, communication failures |
| **System** | The whole system end to end, functional and non-functional | Requirements, user stories, use cases, manuals | Can't complete end-to-end tasks, wrong behavior, not as documented |
| **Acceptance** | Fitness for users and the business (validation) | Business processes, user needs | Workflows don't meet user needs, wrong business rules |

  - V-model pairs (S2):1) User requirements ↔ acceptance test, 2) System requirements ↔ system test, 3) Architecture Design ↔ Integration test, 4) Module design ↔ unit test.
- CTFL v4.0 splits integration into **component integration** and **system integration** (five levels).

→ SOAL Section 7 counts **scenarios by level**, not by test object, and more than the minimum is accepted. Each member
writes at least **5 unit scenarios**, and the group writes at least **5 big scenarios** at integration level or higher,
shared between members. Unit scenarios can be split out of the big scenarios. A unit scenario tests one item **in
isolation**, usually one function or method. For the API, the unit is the function that handles the request or its
output, called directly in the test (pytest) with stand-ins for what it calls; calling the endpoint over HTTP (Postman)
is integration. **System testing is not required**, but we cover it: big scenarios that run a complete user task on the
deployed Mealie (through the API or the browser) are system tests, and together they cover Mealie's core use cases
(such as importing recipes, creating recipes, meal planning, groceries) and form one test suite. **Acceptance is not
part of this project.** The table above stays as course vocabulary.

## 5. Test types (S5)

- **Functional**: *what* the system does. **Non-functional**: *how well*: performance, usability, security,
  reliability… (CTFL v4.0 uses the ISO/IEC 25010 quality characteristics.)
- **Black-box**: based on specs and behavior. Doesn't look at codes. Only the user-facing interface and output only, like a black-box. **White-box / Glass-box**: based on internal structure, measured by coverage, looks at code directly. Like looking at a transparent aquarium.
- **Change-related**: confirmation and regression testing. (CTFL v4.0 treats these as their own topic, not a type.)
- Any type can appear at any level.

→ In Deliverable 1, say which types apply at each level and why.

## 6. Static testing and reviews (S4)

- **Static testing**: checking work products without running code (reviews, static analysis). It finds defects, not
  failures.
- Review types, least to most formal: **informal review** → **walkthrough** → **technical review** → **inspection**.
- Review steps: plan → kick off → review individually → discuss findings → fix and report.
- **Testware is reviewable**: test cases, scripts, and bug reports.

→ Our pull-request reviews are real static testing: a teammate reviews test cases and bug reports before they merge.
Linters and type checkers on code count as static analysis.

## 7. Test techniques (S6): core of Deliverable 2

- **Black-box (specification-based):**
  - **Equivalence partitioning (EP)**: split inputs into groups that behave the same; test one value per group,
    including invalid groups.
  - **Boundary value analysis (BVA)**:  test the edges of each group: min, max, and just outside. (CTFL v4.0 has
    2-value and 3-value BVA.)
  - **Decision table**:  combinations of conditions (if-else) and their output → actions; one test per rule.
  - **State transition**: states, events, transitions; cover all states, valid transitions, and invalid ones.
  - **Use case**: run user scenarios end to end. (CTFL v4.0 replaced it with collaboration-based approaches: user
    stories, acceptance criteria, ATDD.)
- **White-box (structure-based):** **statement coverage** and **branch (decision) coverage**, measured with coverage tools.
- **Experience-based:** **1) error guessing** (testers tests where bugs usually hide or common patterns, deduction), 2) **exploratory testing** (design and run at once, guided by a **test charter**), 3) **checklist-based testing**.
- **Choosing a technique** depends on: type of system · complexity · regulations · customer/contract requirements ·
  risk level and type · test objectives. (S6)

→ Justify each technique against those six factors, and say which scenario and level it applies to (the test object is context, not a requirement). Write down partition and boundary assumptions so others can challenge them.

## 8. Test management (S7, S9)

- **Test plan** parts (S7): objectives · scope (in and out) · test items · resources and roles · environment · schedule ·
  risks and mitigation. CTFL v4.0 / ISO 29119-3 add: stakeholders, communication, test approach (levels, types,
  techniques, entry/exit criteria, metrics), test data needs.
- **Entry criteria** (Definition of Ready):  what must be true to start. **Exit criteria** (Definition of Done):  what
  must be true to finish: planned tests run, pass rate, coverage, open defects by severity. (S7)
- **Tag tests** (level, test object, priority, smoke/regression) so suites can be grouped. (S7)
- **Risk** = likelihood × impact. **Product risk** hurts quality; **project risk** hurts the project (e.g. late SUT
  setup). Responses: mitigate · contingency · transfer · ignore (today usually called "accept"). **Risk-based testing**: riskiest areas first and
  deepest. (S9)
- **Independence**: reviewing each other's work gives some independence from the author. (S7)
- Estimation: the slides show expert-based vs metrics-based; CTFL v4.0 lists ratio-based, extrapolation, Wideband
  Delphi, three-point estimation.

→ Write measurable entry/exit criteria per level. Tags map to pytest markers, Playwright tags, and Postman folders.

## 9. Automation (S8, S10): core of Deliverables 3 and 4

- **What to automate** (S8): repetitive tests · tests with many data inputs · critical business tests · deterministic
  (clear pass/fail) tests · laborious tests. Keep exploratory and usability checks manual.
- **Framework styles** (S8): linear (record-and-replay style) · modular · data-driven (test data separate from scripts) ·
  keyword-driven · hybrid (a mix).
- **Techniques** (S8): test case prioritization (P1–P4) · data-driven testing · BDD (Given–When–Then) · continuous
  testing in CI.
- **Tool categories** (S10): functional (UI) · performance · API · continuous (CI).
- **Choosing a tool** (S10): project requirements · team expertise · budget (incl. hidden costs) · integration and
  compatibility (CI, tech stack) · reporting · community and support.
- **Test pyramid** (CTFL v4.0): many fast unit tests, fewer integration tests, few slow end-to-end tests.
- Modern equivalents missing from the slides: Playwright (browser end-to-end), pytest / Vitest / Jest (unit runners),
  Postman + Newman CLI (API tests in CI), GitHub Actions (CI). Data-driven in practice: `pytest.mark.parametrize`,
  parameterized Playwright tests, Postman data files.

→ Justify technique and tool choices with the slides' own criteria plus current facts, and record the chosen tools in
`docs/DECISIONS.md`. Evidence (reports, screenshots, videos) must come from real runs. Our counts follow the test pyramid: many unit
scenarios, fewer big ones, one combined suite.

## 10. Monitoring, reporting, and evidence (S9)

- **Test monitoring**: Compare progress with the plan. **Test control**: act when it drifts.
- Useful metrics: test cases planned / run / passed / failed / blocked · defects found / fixed / open by severity ·
  coverage (requirements, risks, code) · progress against milestones.
- Per-test record (S9): test ID · suite/case · status (Pass / Fail / Warn / Skip) · configuration · bug ID (+ RPN) ·
  run by · planned and actual date · effort · duration · comment.
- **Test progress report** (during testing) vs **test completion report** (at the end; the slides call it "test summary
  report"). Contents: what was tested · what happened · deviations from plan · status against exit criteria · blockers ·
  metrics · residual risks · reusable testware.
- **Configuration management**: version test items and testware; link every result to an exact SUT version.

→ Deliverable 4's report follows these contents. Pin one SUT version for the whole team. Keep curated evidence in the
deliverable folder. Results are keyed by **test case ID**.

## 11. Bug management (S9, S11): core of Deliverable 5 (Criterion 4)

- **Anomaly → bug?** An unexpected result may come from a **system bug** (developer error) *or* a **test bug** (tester
  error: bad script, data, or expectation). Rule out the second before reporting. (S11)
- **A good bug report** has three parts: **summary** (one or two sentences, user impact) · **steps to reproduce**
  (precise, with reproduction rate) · **isolation** (what you varied and what changed). (S11)
- **Ten steps for better bug reports** (S11): structure · reproduce (3 tries; give the rate) · isolate · generalize ·
  compare · summarize · condense · be clear · neutralize (facts, no blame) · review (a peer reads it first).
- **Severity** (impact on the system) and **priority** (importance to users and the business), each 1–5;
  **RPN = severity × priority** (1 = most dangerous, 25 = trivial). (S11) Our named scale is in `docs/DECISIONS.md`.
- **Defect report fields** (S9, ISTQB): ID · title · date and tester · severity · where it was found · description,
  steps, isolation · expected vs actual · priority · state · conclusions · other areas affected · change history ·
  references (test case, spec).
- **Lifecycle** (S9): Reported → Opened → Assigned → Fixed → Closed, plus Rejected, Deferred, Reopened.
- **Root cause**: sort bugs into categories to improve the process, not to blame a person. (S11)
- **The four bug-tracking issues** (S11, "Managing Bug Tracking"; to confirm with the professor: `docs/BACKLOG.md`):
  1. **Politics and misuse of bug data**: bug data can embarrass people and be misused in real world social environments.
  2. **Don't fail to build trust**: quality reports, an open mind, conservative severity and priority.
  3. **Don't be a backseat driver**: testers report, track, retest, and summarize; *whether, when, and how* a bug is
     fixed is someone else's call.
  4. **Don't make individuals look bad**: no reports that rank or blame people.
- **Sticky wickets** (S11): bug or feature? · irreproducible bugs · deferring trivia vs creating test escapes.

→ Criterion 4 wants each issue explained with a **real case from our own tracker**, so track honestly from day one,
including our own test bugs. We test the SUT but don't develop it: SUT bugs are tracked (and maybe reported upstream);
test bugs are fixed by us.

## 12. System implementation and pilot rollout (S12, S13): Deliverable 6 (Criterion 5)

- **System implementation** = moving a system from development and testing into real operation. (S13)
- Three approaches in the slides (S13): **direct cutover** (switch at once; fast, risky) · **parallel** (old and new run
  together; safe, costly) · **phased** (module by module or site by site; learn as you go).
- **Pilot**: not defined in the slides. Commonly: release to one small group or site first, test it in real use, fix,
  then expand. Users and user-surrogates often take part in alpha, beta, pilot, or acceptance testing. (S12)
- Supporting points (S13): clean data before migrating it · scripted plus exploratory ("monkey") testing, with test
  reports · train everyone · go live in phases with a fallback · the final report compares planned vs actual, including
  test plans and results · post-implementation review.
- Modern equivalents: canary releases, blue-green deployments, feature flags.

→ Deliverable 6 is a real-world case study (scope to confirm: `docs/BACKLOG.md`). Link its testing process to its
rollout approach.

## 13. Outdated in the slides → what we use

| Slides say | Use instead | Why |
|---|---|---|
| "Test summary report" | "Test completion report" (mention both, might use both) | Renamed in CTFL v4.0 |
| Four test levels | Unit/Module, Integration, System, Acceptance Tests | Easier to remember, more familiar and recognizable |
| "Decision testing" | Branch testing / branch coverage | v4.0 term |
| Use case testing as a core technique | Keep, but note v4.0's collaboration-based approach | v4.0 change |
| Protractor | Playwright (or Cypress / Selenium) | Protractor reached end of life in 2023 |
| SpecFlow | Reqnroll | SpecFlow was retired |
| Jest as a "front-end automation tool" | Jest / Vitest = unit runners; Playwright = browser end-to-end | Category mix-up |
| Jenkins / CircleCI only | GitHub Actions | Default for GitHub repos |
| Expert vs metrics estimation only | Add three-point, Wideband Delphi | v4.0 |
| No test pyramid | Test pyramid + testing quadrants | v4.0 |
| 1× → 16× defect-cost chart | true, but Illustrative only; don't cite the numbers as fact | Weak evidence |

## 14. Sources

- TSI lecture Sessions 1–13: Foundation of Testing · SDLC Models · Test Process · Static Test · Test Levels & Types ·
  Test Techniques & Design · Test Management · Automation Testing · Test Monitoring & Control · Automation Testing
  Tools · Bug Management · Other Players · System Implementation.
- ISTQB Certified Tester Foundation Level (CTFL) syllabus v4.0.
- ISO/IEC/IEEE 29119-3, software test documentation.
- Black, R. (2009). *Managing the Testing Process* (3rd ed.). Wiley.
- Graham, D., Black, R., & van Veenendaal, E. (2019). *Foundations of Software Testing: ISTQB Certification* (4th ed.).
