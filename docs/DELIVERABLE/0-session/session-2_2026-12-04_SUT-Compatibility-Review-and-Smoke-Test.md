# Session 2: SUT Compatibility Review and Smoke Test

- **Date:** 2026-12-04
- **Who took part:** Jason Cornelio Effendi / @Alasceus
- **Goal:** Find out whether our group can really test Docist or Mealie, so the group can decide with facts.
- **AI used for:** Claude Code (Claude Opus 5.5): reading both candidates' code and licenses, running the smoke test on
  JCE's laptop, and drafting the setup guide.

## What we did

| Topic | Result | Who |
|---|---|---|
| Docist | Dropped. Its license only allows reading the code; running or changing it needs the author's written permission | JCE |
| Mealie smoke test | `v3.32.0` ran on a Windows laptop with Docker Desktop, healthy in about 30 seconds. The website, the API docs and a Playwright check of the main pages worked with no console errors | JCE |
| Measured size | About 1.4 GB to download, 5 to 6 GB on disk, and 3 GB of memory while running (Mealie itself about 320 MiB) | JCE |
| Test bug | Our own sample data script called an API route that doesn't exist | JCE |
| Mealie in our project | `sut/` starts Mealie and loads the same sample data for everyone. Mealie's source stays out of git because of its license (AGPL-3.0, ours is Apache-2.0) | JCE |
| Setup guide | `docs/guide/SETUP-GUIDE.md`: requirements, five ways to spread the setup work, risks, and how to remove everything | JCE |
| Mealie's own AI agent files | Left out of our local copy, so they can't steer our agents | JCE |

## Decisions

- None.

## Still open and next steps

- [x] The group reads `docs/guide/SETUP-GUIDE.md` and picks a strategy.
- [x] Confirm the system to test and record it (backlog item B-004).
- [x] Run a second smoke test for backend (pytest) and frontend unit tests (Vitest).
- [x] Members join the GitHub repository, so pull requests can be reviewed.
- [x] Decide how Mealie's source code is brought in (backlog item B-005).
- [x] Decide whether to install the GitHub CLI (`gh`), and with which safeguards.
- [x] Members using OpenCode: check that `sut/mealie` has no `AGENTS.md` or `CLAUDE.md`.
- [ ] Confirm Deliverable 6's scope (B-001) and the "four bug-tracking issues" (B-002).
- [ ] Start Deliverable 1 (test levels, test cases, scenarios), including the test case template.
