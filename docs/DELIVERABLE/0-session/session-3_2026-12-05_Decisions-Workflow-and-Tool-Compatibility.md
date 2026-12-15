# Session 3: Decisions, Workflow, and Tool Compatibility

- **Date:** 2026-12-05 to 2026-12-06
- **Who took part:** Bryan Alexander Widjaja / @bryasnew, Jason Cornelio Effendi / @Alasceus, Jessen Prawira
  Kwee / @jessp69, William Reynold Pramudya / @wilrey7
- **Goal:** Record the group's decisions, and check with real runs which testing tools work with Mealie.
- **AI used for:** Claude Code (Claude Opus 5.5): running the tool checks on JCE's laptop, and drafting the decision
  entries, the guides and the Mealie map.

## What we did

| Topic | Result | Who |
|---|---|---|
| Group decisions | Recorded the choice of Mealie and the setup strategy, and filled in `docs/MEMBERS.md` | BAW, JCE, JPK, WRP |
| Setup guide | Rewritten as a step-by-step install for Windows, Arch Linux and Debian | JCE |
| Review workflow | Exact GitHub ruleset settings, and a review guide with a practice round | BAW, JCE, JPK, WRP |
| Bug report form | Cut from 24 fields (13 required) to 14 (11 required) | JCE |
| Backend tests (pytest) | Don't install on plain Windows (`python-ldap` needs Linux). Mealie's own tests pass in a Linux container: 3,956 tests, 0 failures, 16 skipped. Our own tests run inside Mealie's Docker image with pytest added (about 15 MB) | JCE |
| Frontend unit tests (Vitest) | Mealie's own 860 tests pass on Windows | JCE |
| Browser and API tools | Playwright, Selenium, Newman (Postman), and pytest with httpx all worked against our Mealie | JCE |
| Mealie map | `docs/guide/mealie-map.html`: how Mealie is built, its 288 API operations, and a draft of what's in and out of scope | JCE |

## Decisions

Decided by the whole group:
- **D-005, the system to test:** Mealie `v3.32.0`.
- **D-006, setup:** every member does the full setup.
- **D-002, review workflow:** a setup phase first, then every change needs 1 approval from another member, with no bypass.

## Still open and next steps

- [x] Members pull or clone `main`, follow `docs/guide/SETUP-GUIDE.md`, and report which path they used and any failed step.
- [x] Practice round: each member opens one small pull request and reviews one; then JCE switches the ruleset on.
- [x] Confirm what SOAL Section 7 counts (test scenarios).
- [ ] Members read `docs/guide/mealie-map.html` before the first planning discussion.
- [ ] Pick the testing tools (backlog item B-006) and how to run backend tests (WSL Ubuntu, a plain container, or
  Mealie's own image); then fill in setup guide section 9.
- [ ] Review the scope draft in the Mealie map.
- [ ] GitHub labels, and inviting the lecturer (backlog item B-007).
- [ ] Confirm Deliverable 6's scope (B-001). JCE decided not to ask about B-002 (the "four bug-tracking issues").
- [ ] Start Deliverable 1 (test levels, test cases, scenarios), including the test case template (backlog item B-009).
