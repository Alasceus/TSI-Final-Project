# Session 3: Decisions, Workflow, and Tool Compatibility

- **Date:** 2026-12-05 to 2026-12-06
- **Contributors:** Jason Cornelio Effendi / @Alasceus
- **Tools used:** Claude Code (Claude Opus 5.5)
- **Session summary:** Recorded the group's choice of Mealie and the full-setup strategy, rewrote the setup guide as
  a step-by-step install, slimmed the bug report form, prepared an enforced review workflow, checked which testing
  tools work with Mealie, and wrote a map guide of how Mealie is built.

## 1. Goal

Get the repository ready for the members to start working:
- **Record** the decisions the group made (the SUT and the setup strategy);
- **Fix** GIthub Issue Template that  felt too heavy (the bug report form) and unclear (the GitHub pull-merge workflow);
- **Find out**, with real runs, which testing tools COULD actually be used on Mealie and what blocks them.

## 2. What was done

- **Recorded the group's decisions** in `docs/DECISIONS.md`:
  - Decision D-005 (the SUT is Mealie `v3.32.0`, gitignored (local) clone).
  - Decision D-006 (full setup for all).
  - Backlog items B-004 (choose the SUT), B-005 (how the SUT code is brought in) and B-012 (fill in the members
    list) were closed. Commit `b28244d`.
- **Filled in `docs/MEMBERS.md`** with initials, full names and GitHub handles. Added a naming rule to the agent
  rules: initials or GitHub @ in discussion, full names only in formal records.
- **Rewrote `docs/guide/SETUP-GUIDE.md`** as a from-zero install guide. Commit `9c61c44`.
  - It starts with version checks, then gives install steps for Windows, Arch Linux, and Debian (laptop or
    VirtualBox VM).
  - It recommends a path per computer. The old strategy choices were removed.
- **Prepared the review workflow.** Commit `529441e`.
  - Decision D-002 (collaboration) was revised: direct pushes to `main` are allowed during the setup
    phase only. After that, a GitHub ruleset enforces a pull request plus 1 approval from another member, with no
    bypass.
  - `docs/guide/GUIDE.md` now has the exact ruleset settings and a click-by-click review guide with a practice
    round.
  - Agents must now ask before `gh pr merge` and `gh issue create`.
- **Slimmed the bug report form** from 24 fields (13 required) --> 14 fields (11 required). It has hints so one form fits
  UI, API and unit-test bugs, and priority can wait for triage. Decision D-003 (bug report form) was revised in
  place. Commit `238130f`.
- **Checked tool compatibility with real runs** on JCE's laptop (setup diagnosis purposes):  
Done to detect possible blockers, and their workarounds. No test scenarios/scripts made yet.
  - **Backend tests (pytest):**
    - Can't install on plain Windows, because Mealie needs `python-ldap`, which needs Linux to compile;
    - Mealie's own suite passes in a Linux container: 3,956 tests, 0 failures, 16 skipped;
    - Our own tests also run inside Mealie's own Docker image with only pytest added (about 15 MB, no extra
      download).
  - **Frontend unit tests (Vitest):** Mealie's own suite passes natively on Windows (860 tests).
  - **Browser and API tools:** Playwright, Selenium, Newman (Postman's runner), and pytest with httpx all worked on
    Windows against our Mealie.
- **Wrote `docs/guide/mealie-map.html`**, a page the group can open offline. Commit `08b9be9`. It covers:
  - Mealie's architecture, a feature map of all 288 API operations, layers, data model, pipelines (recipe import,
    login, meal plan to shopping list), dependencies, a testing map, and a glossary;
  - a draft scope boundary of what can and can't be tested, for the group to decide.

## 3. Decisions made

**Recorded in the decisions log (`docs/DECISIONS.md`):**
- D-005, the SUT is Mealie `v3.32.0`. Decided by the whole team.
- D-006, Setup Strategy: full setup for all. Decided by the whole team.
- D-002, Collaboration: revised to a setup phase, then enforced review with no bypass.
- D-003, Bug report form: revised to v1.

**What Jason/@Alasceus decided and contributed:**

- **Asked for a shorter bug report form** that fits every kind of bug, and chose one slim form over two separate
  forms.
- **Chose a ruleset for Github Collaboration Workflows:** Need One approval from another member, to ensure no unreviewed changes are made (that could be accidental).
- **Asked for the setup guide to become one full install guide** for every member's kind of computer, with version
  checks first.
- **Asked for a compatibility check, not testing,** and for scope boundaries to be thought through before more
  probes: what's in scope, what's out, and why (compatibility wise). Mealie environment and architecture taken into account for viability of                           possible testing tools
- **Asked for a map of how Mealie is built,** and for test-design observations to stay out of it.
- **Set writing rules for documents:** no em dashes or middle dots; initials or GitHub @ in discussion.

**What we worked out together:**

- **The scope boundary draft.**
  - **Eligible**: all API operations except those needing an outside service (AI, live websites, LDAP/OIDC login,
    email, notification delivery). The same rule applies to the frontend and the backend.
  - Code that talks to outside services can still be unit tested with stand-ins (mocks).
  - It's a draft for the group, not a decision.
- **Three ways to run backend tests:** WSL Ubuntu, a plain Python container, or Mealie's own image. Mealie's own
  image is proven to work and needs the least.

## 4. External sources used

- **GitHub documentation:** CODEOWNERS (file locations, required owner review) and repository rulesets (bypass
  options, who they apply to).
- **Docker documentation:** installing Docker Engine on Debian (supported versions, the official package
  repository).
- **OpenCode documentation:** permission rules for asking before shell commands.
- **Mealie's source code** (`sut/mealie`, read only): Dockerfile, settings, scraper, AI service, security, data
  models, frontend pages, and its own test setup. Plus Mealie's OpenAPI description, for the operation counts.

## 5. Open items

- **How members run backend tests** (WSL Ubuntu, a plain container, or Mealie's own image), and whether to add a
  one-command helper.
- **Testing tools for each test object** (backlog item B-006).
- **The scope boundary draft:** the group reviews it as input for the Deliverable 1 analysis.
- **GitHub labels and inviting the professor** (backlog item B-007, partly done).
- **Setup guide Section 9 (testing tools)** is still empty until the tools are chosen.
- **Still to ask the professor:** Deliverable 6's scope (backlog item B-001), and whether SOAL §7 counts test cases
  or scenarios. JCE decided not to ask about backlog item B-002 (the "four bug-tracking issues").
- **The meal-plan display anomaly** from session 2: isolate it and reproduce it 3 times before any bug report.

## 6. Next steps

- [] Members pull or clone `main`, follow `docs/guide/SETUP-GUIDE.md`, and report which path they used and any failed step.
- [] Members read `docs/guide/mealie-map.html` before the first planning discussion.
- [] The group picks the testing tools and the way to run backend tests; then fill in setup guide §9.
- [] Practice round: each member opens one small pull request and reviews one; then JCE switches the ruleset on.
- [] Start Deliverable 1 (test levels, test cases, scenarios), including the test case template (backlog item B-009).

## 7. AI tools used

**Claude (Claude Code, Claude Opus 5.5).** Claude acted as an assistant.
- It read our rules and Mealie's source code, checked GitHub, Docker and OpenCode documentation, and laid out the
  options and trade-offs for each topic.
- From JCE's decisions it drafted the decision entries, the setup guide, the bug form, the review guide and the
  Mealie map, checked them (link checks, form parsing, browser rendering), and committed them in stages.
- It ran the compatibility probes on JCE's laptop with real commands, in throwaway containers and temporary
  folders; every number above comes from those runs.
- Two of its own mistakes were caught and fixed before anything was committed: an automatic punctuation
  replacement mangled a table and one rule line, and a first frontend probe failed because of how it launched the
  package manager.
- It made no decisions on its own.

**Jason Cornelio Effendi / @Alasceus.** Jason led the session. He brought the group's decisions (Mealie, full setup strategy),
set the direction for the bug form, the workflow and the setup guide, pushed back on proposals that added
complexity without earning it, asked for the compatibility check and the map, and decided what was committed and
pushed. Edited this report before it was committed.
