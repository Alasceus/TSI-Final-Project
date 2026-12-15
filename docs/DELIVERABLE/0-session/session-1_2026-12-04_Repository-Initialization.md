# Session 1: Repository Initialization

- **Date:** 2026-12-04
- **Who took part:** Jason Cornelio Effendi / @Alasceus
- **Goal:** Turn the empty project folder into a shared GitHub workspace before any testing starts.
- **AI used for:** Claude Code (Claude Opus 5.5): comparing options, researching the two candidate systems, and drafting
  the rules, templates and guides.

## What we did

| Topic | Result | Who |
|---|---|---|
| Repository | Folder structure with one folder per deliverable, pushed to GitHub. Course materials stay private | JCE |
| Rules for AI agents | `CLAUDE.md` and `AGENTS.md`: three work phases, and members decide while the agent proposes. Skills for session reports, decisions and bug reports | JCE |
| Testing principles | `docs/TESTING-PRINCIPLES.md`: lecture takeaways in our own words, with notes where the slides are outdated. Checked against ISTQB CTFL v4.0, ISO/IEC/IEEE 29119-3 and IEEE 829 | JCE |
| Logs and guide | Decisions log, backlog, member guide, and a pull request template | JCE |
| Bug report form | A GitHub Issues form (version 0) with a field guide and a bug log, based on the Usersnap template from class | JCE |
| System to test | Compared Mealie (open source, AGPL-3.0, official Docker image) and Docist (proprietary license, no native Windows). Choice left for later | JCE |

## Decisions

- **D-001, bug tracking:** bugs are GitHub Issues in our own repository, and all are listed in a bug log.
- **D-002, collaboration:** every task gets its own branch and a pull request, reviewed by one teammate.
- **D-004, severity and priority:** both rated 1 to 5 with names, and RPN = severity x priority.

## Still open and next steps

- [x] Decide the system to test (Mealie, Docist, or another).
- [x] Agree on the format of `docs/MEMBERS.md`.
- [x] Ask the backlog questions: what Deliverable 6 should be (B-001), and what the "four bug-tracking issues" are (B-002).
- [ ] Start Deliverable 1 (test levels, test cases, scenarios), including the test case template.
