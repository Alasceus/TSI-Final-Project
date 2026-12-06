# Session 2: SUT Compatibility Review and Smoke Test

- **Date:** 2026-12-04
- **Contributors:** Jason Cornelio Effendi / @Alasceus
- **Tools used:** Claude Code (Claude Opus 5.5)
- **Session summary:** Re-checked both SUT candidates (Docist and Mealie) against our requirements, dropped Docist
  because of its license, smoke-tested Mealie end to end on a real desktop, and wrote a setup guide with strategies
  for the group to choose from.

## 1. Goal

Find out whether *Docist* or *Mealie* can really be tested by our group. That means checking them against the project
requirements (frontend, backend and API; unit, integration and system levels; at least 5 test cases per member per
test object), how hard they are to set up on members' laptops, how they fit our GitHub workflow, and how much
bug-finding and bug-management material they offer (Criterion 4). The goal was to give the group facts to decide
on, not to decide alone.

## 2. What was done

- **Re-investigated both candidates** from their source code, licenses, install files and GitHub activity, sorting
  each complication into a *hard gate* (stops us) or *acceptable* (costs effort).
- **Dropped Docist.** Its license only allows reading the code (Proprietary License). Running, copying or modifying it needs the author's
  written permission, and `docs/SOAL.md` 4.2 forbids putting proprietary code into AI tools without permission.
- **Smoke-tested Mealie `v3.32.0`** on JCE's Windows laptop with Docker Desktop. It was healthy within about 30
  seconds; the website, the API docs (`/docs`) and the OpenAPI file all loaded. Sample data (recipes, foods, units,
  a meal plan, a shopping list) went in through Mealie's own API, and a Playwright browser check opened the main
  pages with no console errors. Measured: about 1.4 GB to download, about 5–6 GB on disk, about 3 GB of RAM while
  running (Mealie itself about 320 MiB).
- **Found two anomalies during the smoke test:** a *test bug* (our script called an API route that doesn't exist)
  and an unconfirmed display issue on the meal-plan page, still to be isolated.
- **Gave Mealie a permanent, provisional home in the repo:** `sut/compose.yaml` (starts and stops Mealie),
  `sut/seed_sample_data.py` (loads the same sample data for everyone), and Mealie's source in `sut/mealie/`,
  which is gitignored so Mealie's code is never committed (its AGPL-3.0 license vs our Apache-2.0).
- **Wrote `docs/guide/SETUP-GUIDE.md`** (requirements, measured numbers, five strategies for spreading the work,
  what-ifs, risks, setup steps, and how everything can be removed after the project), and **moved `GUIDE.md`**
  into `docs/guide/`.
- **Hid Mealie's own AI-agent files** (`AGENTS.md`, `CLAUDE.md`, a skill, an MCP config) from our agents, after
  checking that Claude Code loads them as soon as it reads Mealie's code. The setup step now leaves them out of the
  local copy.
- **Synced with GitHub:** JCE added an Apache-2.0 `LICENSE`; the setup work (`aa138a0`) and the agent-file fix
  (`065a7e8`) were merged into `main`.

## 3. Decisions made

**Recorded in the decisions log (`docs/DECISIONS.md`):** none this session. The SUT is not confirmed yet, so backlog
item B-004 (choose the SUT) stays open.

**What Jason/@Alasceus decided and contributed:**

- **Dropped Docist** as a hard no, because of its license.
- **Asked for a real smoke test** before any decision, and for the Mealie version we test (and its data) to live
  permanently with the project, not in a temporary folder.
- **Chose the provisional `sut/` layout:** Mealie's source readable in the IDE, but kept out of git.
- **Set what goes into shared documents:** only what the group needs; no member's computer specs.
- **Asked for a real fix**, not a "please ignore" rule for the mealie agent files problem, so that no agent can be steered by Mealie's own agent files in the repo clone.
- **Allowed a one-time exception** to decision D-002 (branch + pull request + review): the setup work was merged
  without a teammate's review because no other member had joined the repository yet. D-002 itself is unchanged.

**What we worked out together:**

- **Sorted the complications** into hard gates and acceptable costs.
- **Listed five ways to spread the setup work** (everyone sets up; a few hosts; one shared server; cloud dev
  environment; tests run in CI), with what-ifs and one clearly labelled suggestion, for the group to decide.
- **Chose how to share sample data** without copying Mealie's files into our repo (the seed script reads them from
  the local clone).

## 4. External sources used

- **The candidates:** Mealie (`github.com/mealie-recipes/mealie`, AGPL-3.0, its install docs and test suites) and
  Docist (`github.com/CodeManEthan/docist`, its proprietary license).
- **Docker documentation:** Docker Desktop for Windows requirements, and uninstalling Docker Desktop.
- **GitHub documentation:** the GitHub Codespaces free quota, and the GitHub CLI (`gh`) manual.
- **Claude Code documentation:** how `CLAUDE.md`, `AGENTS.md` and skills load from subfolders.
- **PyPI:** whether `python-ldap` (a Mealie dependency) installs on Windows. It doesn't, which is why backend tests
  need Linux, WSL2, or similar.

## 5. Open items

- **Confirm the SUT** (backlog item B-004, choose the SUT) after the group reads the setup guide.
- **How the SUT code is brought in** (currently JCE only) (backlog item B-005): the `sut/` layout is provisional.
- **Backend and frontend unit tests** haven't been tried yet. This is the biggest unknown in the setup guide.
- **The meal-plan display anomaly:** isolate it and reproduce it 3 times before any bug report.
- **Each member's setup:** who can run what, and which strategy we use.
- **Whether to install the GitHub CLI (`gh`)** so agents can open pull requests and issues from the terminal, and
  with which safeguards.
- **Members using OpenCode:** check that Mealie's agent files are absent in their copy (`sut/mealie` has no
  `AGENTS.md` or `CLAUDE.md`).
- **Still to ask the professor:** Deliverable 6's scope (backlog item B-001) and the "four bug-tracking issues"
  (backlog item B-002).

## 6. Next steps

- [x] The group reads `docs/guide/SETUP-GUIDE.md` and picks a strategy.
- [x] Confirm the SUT and record it in the decisions log.
- [x] Run a second smoke test for backend (pytest) and frontend unit tests (Vitest).
- [x] Members join the GitHub repository, so pull requests can be reviewed as decision D-002 says.
- [] Start Deliverable 1 (test levels, test cases, scenarios), including the test case template.

## 7. AI tools used

**Claude (Claude Code, Claude Opus 5.5).** Claude acted as an assistant. It read both candidates' code, licenses and
install files, and checked the official documentation (Docker, GitHub, Claude Code). It set out the complications,
strategies and trade-offs, and ran the smoke test on JCE's laptop with real commands; every number above comes from
those runs. From JCE's decisions it drafted the setup guide, the `sut/` files and the rule updates, checked them
(link checks, a fresh Mealie start, the sample-data script), and committed them in stages. It made one mistake that
JCE caught: it answered a question about whether things *can* be uninstalled as if they were steps to carry out.
Nothing was uninstalled. It made no decisions on its own.

**Jason Cornelio Effendi / @Alasceus.** Jason led the session. He set the criteria for judging the candidates, dropped Docist,
asked for the smoke test and the permanent setup, decided what belongs in shared documents, pushed back when an
answer or a proposed fix wasn't good enough, and decided what was merged. He edited this report before it was
committed.
