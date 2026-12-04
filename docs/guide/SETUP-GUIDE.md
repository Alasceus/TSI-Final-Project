# Setup guide: running the SUT (Mealie)

> **Status: draft, for the group to discuss (last updated 2026-12-04).**
> - The SUT is **not confirmed yet** (backlog item B-004, choose the SUT). Mealie `v3.32.0` is the remaining
>   candidate; Docist was dropped because its license forbids running or modifying it without the author's written
>   permission.
> - The `sut/` folder layout is **provisional** until we decide backlog item B-005 (how the SUT code is brought in).
> - Once we choose a SUT and a strategy (section 4), this file shrinks to brief context plus the setup steps for
>   that strategy.
>
> Labels used below: **measured** (we ran it), **official** (from the vendor's docs), **unverified** (expected, not
> tried yet).

Contents: [1. What has to run](#1-what-has-to-run-and-where) · [2. Smoke test results](#2-smoke-test-results) ·
[3. Requirements](#3-requirements) · [4. Strategies](#4-strategies-for-spreading-the-work) ·
[5. Risks](#5-risks-and-concerns) · [6. Setup steps](#6-setup-steps) ·
[7. Removing it after the project](#7-can-it-all-be-removed-after-the-project)

## 1. What has to run, and where

**Key point:** `docs/SOAL.md` Section 7 asks **every member** for at least 5 test cases per test object
(frontend, backend, API), across unit, integration, and system levels. Every result must come from a real run
(`docs/SOAL.md` 4.2). So **every member needs some way to run each kind of test**, backend included. Section 4
lists the ways to do that.

| What we run | Test object · level | What it needs | Works on native Windows? |
|---|---|---|---|
| **Mealie itself** (website + API in one container) | Needed for all system-level tests | Docker | Yes, through Docker Desktop (which uses WSL2) |
| **API tests** (e.g. Postman) | API · integration, system | A running Mealie URL | Yes |
| **Browser tests** (e.g. Playwright) | Frontend · system | A running Mealie URL | Yes |
| **Frontend unit tests** (Vitest, as Mealie uses) | Frontend · unit | Mealie's source (`sut/mealie/frontend`), Node 26, pnpm | Expected yes (**unverified**) |
| **Backend unit and integration tests** (pytest) | Backend · unit, integration | Mealie's source, Python 3.14, Linux build packages for `python-ldap` | **No.** Needs Linux, WSL2, a Linux VM, a dev container, or CI (**unverified**, next smoke test) |

API and browser tests don't need Mealie's source code at all; they only use the address `http://localhost:9925`.

## 2. Smoke test results

Run by JCE on 2026-12-04 on Windows 11 with Docker Desktop. Everything below is **measured** unless marked
otherwise.

- **Started:** Mealie `v3.32.0` was healthy 26–31 seconds after starting.
- **API and docs:** the website, the API docs page (`/docs`) and the OpenAPI file all loaded. Postman can import
  the OpenAPI file.
- **Sample data:** loaded through Mealie's own API with `sut/seed_sample_data.py`:
  - 4 recipes, including one imported from another recipe app's export file;
  - 580 foods, 26 units and 20 labels;
  - 1 meal-plan entry, and 1 shopping list with 12 items.
- **Browser check (Playwright):** the login page, the recipe list, a recipe page and the meal planner opened with no
  console errors.
- **Two anomalies**, already examples of the lecture's "system bug or test bug?" question
  (`docs/TESTING-PRINCIPLES.md` §11):
  1. **Test bug.** Our script called a labels seeder that doesn't exist (HTTP 405). That was our mistake, and it's
     fixed.
  2. **Unconfirmed.** On the meal-plan week view, the dinner entry is in the page but wasn't visible in the
     screenshot. It could be a display bug or screenshot timing; it needs isolating and 3 reproductions before any
     report.

## 3. Requirements

### Windows (Docker Desktop)

**Official** minimums from [Docker's Windows install page](https://docs.docker.com/desktop/setup/install/windows-install/):

| Need | Minimum | How to check |
|---|---|---|
| Windows | Windows 11 23H2 (build 22631) or Windows 10 22H2 (build 19045), 64-bit | Settings → System → About |
| Edition | Home works for Mealie (it only needs Linux containers; **measured** on Windows 11 Home) | Same page |
| Virtualization | Switched on in BIOS/UEFI; 64-bit CPU with SLAT | Task Manager → Performance → CPU → "Virtualization: Enabled" |
| RAM | 8 GB system RAM | Task Manager → Performance → Memory |
| WSL | Version 2.1.5 or later | `wsl --version` in PowerShell |
| Other | The Windows "Server" service (LanmanServer) set to Automatic; admin rights once, to install WSL | Services app |

### Linux (Arch, Debian, or a Linux VM such as VirtualBox)

- **Docker Engine** with the Compose plugin; Docker Desktop isn't needed on Linux.
- **In a VM:** containers don't need nested virtualization, but the VM itself needs enough RAM (see the RAM table)
  and disk.
- **Backend tests** are expected to be easiest here, because Linux is what Mealie's own tooling targets
  (**unverified**).

### Downloads and disk

| Item | Download | On disk | Source |
|---|---|---|---|
| WSL (Windows only) | 351 MB | not measured | official release file |
| Docker Desktop (Windows only) | 576 MB | 3.29 GB | measured on one laptop |
| Mealie image `v3.32.0` | 375 MB | 1.57 GB | measured |
| Mealie source (`sut/mealie`, one version, no history) | about 56 MB | 56 MB | measured |
| Mealie data (database, images) | – | a few MB with sample data; grows with use | measured |
| **Total for running Mealie on Windows** | **about 1.4 GB** | **about 5–6 GB**, so keep **about 10 GB free** | |

- **The disk file grows.** Docker keeps images and data in one disk file that grows and doesn't shrink on its own.
  On Windows its location can be moved to another drive in Docker Desktop → Settings → Resources → Advanced.
- **Not counted above:** backend and frontend test tooling (Python packages, `node_modules`, Playwright browsers).
  These can add several GB (**unverified**; measured in the next smoke test).

### RAM and CPU while Mealie runs (Windows, measured)

| Part | RAM |
|---|---|
| Mealie container (capped at 1000 MiB in `sut/compose.yaml`) | about 320 MiB |
| Docker's Linux VM (`vmmemWSL`) | about 2.2 GB |
| Docker Desktop app | about 0.8 GB |
| **Total** | **about 3 GB**, on top of the browser, IDE, etc. |

- **CPU:** about 0.2% when idle.
- **On Linux:** no Docker Desktop app and no Windows VM layer, so expect less RAM (**unverified**).
- **Freeing the RAM:** quit Docker Desktop when you're not testing.

## 4. Strategies for spreading the work

These are options to discuss, not decisions. They can be mixed.

| Strategy | How it works | Pros | Cons |
|---|---|---|---|
| **A. Full setup for all** | Every member installs Docker and runs Mealie and all test tools on their own laptop | Independent; nobody waits for anyone; same version everywhere | Every laptop must meet section 3; 4 setups to support; backend tooling on Windows needs WSL2 |
| **B. A few hosts** | Only the machines that meet section 3 run Mealie and backend tests; others work on those machines in joint sessions, or reach them on the same Wi-Fi | Fewer setups; works around weak laptops | People depend on the host being available; sharing over Wi-Fi means opening the port beyond `127.0.0.1` (the default login is public knowledge) |
| **C. One shared server** | One always-on machine (e.g. a member's home server) runs Mealie; everyone points API and browser tests at it over a private network (e.g. a VPN such as Tailscale, never open to the internet) | One setup; everyone sees the same data | Shared data: one person's test changes another's results; single point of failure (power, internet, owner); security setup needed; backend unit tests still need a local or cloud environment |
| **D. Cloud dev environment** | GitHub Codespaces opens Mealie's own dev container in the browser | No local install; Linux, so backend tests are expected to work | Free quota: **120 hours of compute and 15 GB-month storage per month** on GitHub Free, 180 h and 20 GB-month on GitHub Pro ([official](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces)); needs internet; untested with Mealie |
| **E. Tests run in CI** | Members write tests and push; GitHub Actions runs them on GitHub's Linux machines and keeps the logs as evidence | No laptop limits for running tests; one shared, recorded result per run | Slower feedback (push, wait, read the log); someone has to set the workflow up; members still need some way to try tests while writing them |

### What if…

| What if… | Then |
|---|---|
| A laptop can't switch on virtualization, or has under 8 GB RAM | That member uses D (Codespaces) or E (CI) for running tests, plus B or C for a Mealie to test against |
| A laptop is low on disk | Move Docker's disk file to another drive (section 3), or use D |
| The host or shared server is offline before a deadline | Have a fallback: everyone with a working setup (A), or D/E |
| Members' data drifts apart | Re-create Mealie from scratch and run `sut/seed_sample_data.py` again: everyone gets the same data |
| Mealie releases a new version mid-project | We stay on `v3.32.0` (pinned in `sut/compose.yaml` and the clone command); upgrading would be a team decision |
| Someone's setup breaks right before a deadline | Don't fix it alone at the last minute: switch to a teammate's machine, D, or E, and note it |
| Backend tests turn out to be hard to run on Windows | Backend test runs move to Linux, WSL2, D, or E; writing the tests can still happen anywhere |

> **Suggested approach (drafted with Claude, not decided).**
> - **Everyone whose laptop meets section 3 runs their own Mealie (A).** Running Mealie is light and quick, so API
>   and browser tests stay independent.
> - **Backend tests run on Linux-capable setups** (WSL2, a Linux laptop, or a Linux VM), with **CI (E) as the
>   shared, recorded run** for everyone, so no member is blocked by their laptop.
> - **Codespaces (D) is the fallback** for anyone whose laptop can't run Docker.
> - **A shared server (C) is optional later**, for demos, not as the only way to test. It's a single point of failure,
>   and shared data mixes up results.

## 5. Risks and concerns

- **Pinned version.** Mealie releases every 2–3 weeks. Everyone must use `v3.32.0`, or bug reports won't reproduce
  for others.
- **Default login.** `changeme@example.com` / `MyPassword` is public, so keep Mealie bound to `127.0.0.1` (as in
  `sut/compose.yaml`) unless it's behind a private network.
- **Disk grows.** Docker's disk file needs room and doesn't shrink on its own (section 7).
- **Internet for images.** Recipe text imports offline; recipe pictures are downloaded from their original
  websites.
- **Backend tests are untested.** Section 1's last row is the biggest unknown, and the next smoke test covers it.
- **Licenses.** Mealie is AGPL-3.0 and our repo is Apache-2.0. **Never copy Mealie's code into our repo.** That's
  why `sut/mealie/` is gitignored and each member clones it.
- **Docker Desktop license.** It's free for personal and education use per Docker's subscription terms. Confirm at
  docker.com before relying on it.
- **Out of scope.** Mealie's AI features (paid API keys) and recipe-scraper features (internet-dependent, slow to
  repeat) stay out of our test scope.

## 6. Setup steps

These are the current best path, the one used in the smoke test.

### 6.1 Windows: install WSL and Docker Desktop

1. Check section 3, especially that virtualization is enabled.
2. Open PowerShell **as Administrator**:
   ```powershell
   wsl --install --no-distribution
   ```
   Restart the computer. This installs WSL itself; Docker brings its own small Linux, so you don't need Ubuntu
   just to run Mealie.
3. Install **Docker Desktop** from [docker.com](https://www.docker.com/products/docker-desktop/) and keep "Use WSL 2"
   ticked.
4. Open Docker Desktop, accept the terms, and wait until it shows the engine running.
5. Optional: Settings → Resources → Advanced → move the disk image location to a drive with more free space.

### 6.2 Linux: install Docker Engine

- **Arch:**
  ```bash
  sudo pacman -S docker docker-compose
  sudo systemctl enable --now docker
  ```
- **Debian** (on a laptop or in a VM): follow Docker's official guide,
  <https://docs.docker.com/engine/install/debian/>.
- Optional, to run `docker` without `sudo`: `sudo usermod -aG docker $USER`, then log out and back in.

### 6.3 Get our repo and Mealie's source

You need Git (see `docs/guide/GUIDE.md` §2) and Python 3 (any recent version, for the seed script;
[python.org](https://www.python.org/downloads/) on Windows; usually preinstalled on Linux).

```bash
git clone https://github.com/Alasceus/TSI-Final-Project.git
cd TSI-Final-Project
git clone --depth 1 --branch v3.32.0 https://github.com/mealie-recipes/mealie.git sut/mealie
git -C sut/mealie sparse-checkout set --no-cone '*' '!AGENTS.md' '!CLAUDE.md' '!.claude/**' '!.mcp.json'
```

- **Why the last line:** Mealie ships instructions for *its own* developers' AI agents (`AGENTS.md`, `CLAUDE.md`,
  a skill, an MCP config). AI agents like Claude Code load such files as soon as they read Mealie's code, so they
  would mix Mealie's rules into ours. This line tells git to leave those 4 files out of your copy; Mealie's app and
  tests don't use them. Check: `sut/mealie` has no `AGENTS.md` or `CLAUDE.md`.
- `sut/mealie/` is gitignored: it stays on your computer and is never committed.
- Opening the repo folder in VS Code shows Mealie's code under `sut/mealie/` (greyed out because it's ignored).
- VS Code's Source Control may list `sut/mealie` as a second repository. It's Mealie's own: never commit there.

### 6.4 Start Mealie and load the sample data

```bash
cd sut
docker compose up -d              # first time: downloads the image (about 375 MB)
python seed_sample_data.py        # once, on a fresh Mealie (use python3 on Linux)
```

- Open <http://localhost:9925> and log in with `changeme@example.com` / `MyPassword`.
- **First-time setup:** Mealie may show a first-time setup page. You can skip it or fill it in. Changing the admin
  email or password means the seed script won't log in any more.
- **Stop and start** (data is kept): `docker compose stop` / `docker compose start`, or the buttons in Docker
  Desktop → Containers → `tsi-mealie`.
- **Fresh start** (deletes Mealie's data): `docker compose down -v`, then `docker compose up -d`, then the seed
  script again.

### 6.5 Testing tools

Not set up yet. The tool choice is open (backlog item B-006, testing tools); `docs/SOAL.md` §7 names Playwright,
Selenium, Appium, or Katalon for the frontend, pytest, Vitest, or Jest for the backend, and Postman for the API.
The backend and frontend unit-test setup is checked in the next smoke test, and the steps will be added here.

## 7. Can it all be removed after the project?

Yes. Everything can be removed later, piece by piece, whenever you choose. Nothing here needs doing now.

| What | How to remove it later |
|---|---|
| Mealie's data | `docker compose down -v` in `sut/` |
| The Mealie image (1.57 GB) | `docker image rm ghcr.io/mealie-recipes/mealie:v3.32.0` |
| Mealie's source | Delete the `sut/mealie/` folder |
| Unused Docker leftovers | `docker system prune -a` (removes all unused images and caches) |
| Docker Desktop (Windows) | Settings → Apps → Docker Desktop → Uninstall; then delete the leftover folders listed in [Docker's uninstall guide](https://docs.docker.com/desktop/uninstall/) (the disk file lives in `%LOCALAPPDATA%\Docker`) |
| Docker Engine (Linux) | Remove the Docker packages with your package manager, then delete `/var/lib/docker` |

Keeping Docker Desktop and removing only Mealie is fine too. Note that the disk file may not shrink right away even
after images are removed.
