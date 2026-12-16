# Session 5: Test Techniques and Tools

- **Date:** 2026-12-16
- **Who took part:** Bryan Alexander Widjaja / @bryasnew, Jason Cornelio Effendi / @Alasceus, Jessen Prawira
  Kwee / @jessp69, William Reynold Pramudya / @wilrey7. (Though committed through @Alasceus)
- **Goal:** Continue session 4: finish Deliverable 1, write Deliverables 2 and 3, and choose the test tools.
- **AI used for:** Claude Code (Claude Opus 5.5): drafting and help writing the level analysis, the techniques and their reasons, and the tool
  setup with four example scripts from the discussion.

## What we did

| Topic | Result | Who |
|---|---|---|
| Discussion | Deliverables 1 to 3 were discussed as a continuation of session 4 | BAW, JCE, JPK, WRP |
| Deliverable 1 | Added a short analysis of each test level, and the test technique of every scenario. Swapped the terms used from "PIC" is now "Tester" | BAW, JCE, JPK, WRP |
| Test cases | 3 added at the limits of a rule, such as an amount of 0: now 172. **None have been run yet** | BAW, JCE, JPK, WRP |
| Deliverable 2 | One technique or more for each of the 34 scenarios, with a reason. Manual tests are experience-based | BAW, JCE, JPK, WRP |
| Deliverable 3 | Modular automation, with one test suite per big scenario | BAW, JCE, JPK, WRP |
| Test tools | A light installation for Vitest, Pytest and Playwright, about 150 MB. Tried on JCE's laptop only | JCE |
| Example scripts | One per tool, to check the setup. No real test scenarios run yet.         | JCE |

## Decisions

- **D-007, test structure and tools:** five big scenarios as test suites, modular automation, and Vitest, Pytest, Postman and
  Playwright.

## Still open and next steps

- [ ] Review the example scripts, then add the `src/` folder to the repository.
- [ ] Each member installs the tools (`tools/README.md`).
- [ ] Write the other 25 scripts, run all test cases, and fill in the results.
- [ ] Write the test report with evidence (Deliverable 4).
