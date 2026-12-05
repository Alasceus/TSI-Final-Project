# Setup guide: running the SUT (Mealie) on your computer

> **What this is:** step-by-step instructions to install everything needed to run our SUT, **Mealie `v3.32.0`**
> (decision D-005, SUT choice), on your own computer. Every member does this (decision D-006, full setup for all).
> It assumes nothing is installed yet and starts by checking what you already have.
>
> Labels used below: **measured** (we ran it), **official** (from the vendor's docs), **not tested by us**.
> Last updated 2026-12-05.

Contents:

1. [What you'll end up with](#1-what-youll-end-up-with)
2. [Which path to follow](#2-which-path-to-follow)
3. [Check what you already have](#3-check-what-you-already-have)
4. [Install on Windows](#4-install-on-windows)
5. [Install on Arch Linux](#5-install-on-arch-linux)
6. [Install on Debian (laptop or VirtualBox VM)](#6-install-on-debian-laptop-or-virtualbox-vm)
7. [Get our repo and Mealie's source](#7-get-our-repo-and-mealies-source)
8. [Start Mealie and load the sample data](#8-start-mealie-and-load-the-sample-data)
9. [Testing tools](#9-testing-tools)
10. [Good to know](#10-good-to-know)
11. [Removing it after the project](#11-removing-it-after-the-project)

## 1. What you'll end up with

- **Mealie `v3.32.0` running at <http://localhost:9925>**, filled with the same sample data as everyone else
  (recipes, foods, units, a meal plan, a shopping list).
- **Mealie's source code in `sut/mealie/`**, readable in your editor, for unit and integration tests.
- **The tools to run it:** Docker (Docker Desktop on Windows, Docker Engine on Linux), Git, and Python 3.

What each kind of test needs:

| Test | Needs |
|---|---|
| API tests (e.g. Postman) and browser tests (e.g. Playwright) | Only a running Mealie at `http://localhost:9925` |
| Frontend unit tests (Vitest) | Mealie's source, Node and pnpm (steps come in section 9) |
| Backend unit and integration tests (pytest) | Mealie's source, and Linux or WSL2 (expected, **not tested by us** yet; section 9) |

## 2. Which path to follow

| Your computer | Follow | Why |
|---|---|---|
| **Windows laptop** | Section 4 (Windows) | The setup we **measured** end to end, so teammates can help each other |
| **Arch Linux laptop** | Section 5 (Arch) | Docker runs natively: no VM and no Docker Desktop, so it's the lightest setup |
| **Windows laptop that also has a Debian VM in VirtualBox** | **Section 4 (Windows) recommended.** Section 6 (Debian) also works | See below |

**Windows or the Debian VM?** Both can run Mealie. We recommend Windows, because:

- **It's the measured path.** Every step and number here comes from a real run on Windows. The Debian VM path is
  from Docker's official guide, **not tested by us**.
- **The VM needs its own memory** on top of Windows. Windows keeps running underneath, so the laptop carries two
  systems at once.
- **VirtualBox can slow down when WSL2 is switched on** on the same Windows, because VirtualBox then runs on top of
  Windows' own virtualization (Hyper-V). This is known VirtualBox behaviour, **not tested by us**.
- **Browser tests would run inside the VM.** Mealie is bound to `127.0.0.1` for safety, so Windows' own browser
  can't reach a Mealie running inside the VM.

The Debian VM has one real upside: it's Linux, which Mealie's backend tests are built for (section 9). If Windows
gives trouble with backend tests later, the VM is a good second option.

**Can Debian do it with its own packages?** Debian has a `docker.io` package of its own, but it's unofficial.
Docker's install guide says to remove it and use Docker's repository instead (**official**), so section 6 does that.
Docker supports **Debian 13 (Trixie)** and **Debian 12 (Bookworm)** (**official**). Containers run fine inside a VM:
Docker Engine doesn't need nested virtualization.

## 3. Check what you already have

Run each check. If one passes, skip its install step.

### Windows (in PowerShell)

| Check | Command or place | You need | If not |
|---|---|---|---|
| Windows version | `(Get-CimInstance Win32_OperatingSystem).BuildNumber` | 22631 or higher (Windows 11 23H2), or 19045 (Windows 10 22H2) | Run Windows Update first |
| Edition | Settings > System > About | Home, Pro or Education all work (**measured** on Windows 11 Home) | |
| Virtualization | Task Manager > Performance > CPU > "Virtualization" | Enabled | Switch it on in the BIOS/UEFI (the key and menu depend on the laptop brand) |
| RAM | Task Manager > Performance > Memory | 8 GB or more (**official** minimum for Docker Desktop) | Ask the team before going further |
| Free disk | File Explorer > This PC | About 10 GB free | Free some space, or move Docker's disk later (section 10) |
| WSL | `wsl --version` | Version 2.1.5 or later | Step 4.1 (an error or a help text means it isn't installed) |
| Docker | `docker --version` and `docker compose version` | Both print a version | Step 4.2 |
| Git | `git --version` | Prints a version | Step 4.3 |
| Python | `python --version` | 3.10 or later | Step 4.4 (if it opens the Microsoft Store or says "Python was not found", it isn't installed) |

**Known-good versions** (**measured**, JCE's laptop, 2026-12-05): WSL 2.7.10, Docker 29.6.1 with Compose v5.2.0,
Git 2.54.0, Python 3.10.9. Newer versions are fine; only Mealie itself is pinned.

### Linux (in a terminal)

| Check | Command | You need | If not |
|---|---|---|---|
| Distribution | `. /etc/os-release && echo "$PRETTY_NAME"` | Arch, or Debian 12 or 13 | |
| Docker | `docker --version` and `docker compose version` | Both print a version | Section 5 (Arch) or 6 (Debian) |
| Docker works | `docker run hello-world` | Prints "Hello from Docker!" | Section 5 or 6, last steps |
| Git | `git --version` | Prints a version | Arch: `sudo pacman -S git` / Debian: `sudo apt install git` |
| Python | `python3 --version` | 3.10 or later | Arch: `sudo pacman -S python` / Debian: `sudo apt install python3` |
| Free disk | `df -h ~` | About 10 GB free | Free some space |

## 4. Install on Windows

You need administrator rights once. Each step shows a `winget` command (Windows' built-in installer, run in
PowerShell) or the website to download from. Either way works.

### 4.1 WSL

Open PowerShell **as Administrator** and run:

```powershell
wsl --install --no-distribution
```

Restart the computer. This installs WSL itself. Docker brings its own small Linux, so you don't need Ubuntu just to
run Mealie. If `wsl --version` showed a version older than 2.1.5, run `wsl --update` instead.

### 4.2 Docker Desktop

```powershell
winget install -e --id Docker.DockerDesktop
```

Or download it from [docker.com](https://www.docker.com/products/docker-desktop/).

1. In the installer, keep **"Use WSL 2 instead of Hyper-V"** ticked. It may ask you to sign out and back in.
2. Open **Docker Desktop** from the Start menu and accept the terms. Signing in to a Docker account is optional; you
   can skip it.
3. Wait until the bottom-left corner shows the engine running.

### 4.3 Git

```powershell
winget install -e --id Git.Git
```

Or download it from [git-scm.com](https://git-scm.com). Then tell Git who you are, as in
[`GUIDE.md`](GUIDE.md) §2.

### 4.4 Python

```powershell
winget install -e --id Python.Python.3.13
```

Or download it from [python.org](https://www.python.org/downloads/) and tick **"Add python.exe to PATH"** in the
installer.

### 4.5 Check again

**Close every terminal and open a new one** (VS Code too: close the whole window). Terminals opened before an
install don't see the new programs. Then run the checks in section 3 again. All of them should pass.

## 5. Install on Arch Linux

From the Arch Wiki (**official**, **not tested by us**):

```bash
sudo pacman -S docker docker-compose git python
sudo systemctl enable --now docker.service
sudo usermod -aG docker $USER
```

1. Log out and back in, so the last line takes effect. It lets you run `docker` without `sudo`.
2. Check: `docker run hello-world` prints "Hello from Docker!".
3. Run the checks in section 3 again.

## 6. Install on Debian (laptop or VirtualBox VM)

From Docker's official Debian guide (**official**, **not tested by us**). In a VM, run everything inside the VM.

1. **Remove the unofficial Docker packages**, if any are installed:

   ```bash
   sudo apt remove $(dpkg --get-selections docker.io docker-compose docker-doc docker-buildx podman-docker containerd runc | cut -f1)
   ```

2. **Add Docker's repository:**

   ```bash
   sudo apt update
   sudo apt install ca-certificates curl
   sudo install -m 0755 -d /etc/apt/keyrings
   sudo curl -fsSL https://download.docker.com/linux/debian/gpg -o /etc/apt/keyrings/docker.asc
   sudo chmod a+r /etc/apt/keyrings/docker.asc
   sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
   Types: deb
   URIs: https://download.docker.com/linux/debian
   Suites: $(. /etc/os-release && echo "$VERSION_CODENAME")
   Components: stable
   Architectures: $(dpkg --print-architecture)
   Signed-By: /etc/apt/keyrings/docker.asc
   EOF
   sudo apt update
   ```

3. **Install Docker, Git and Python:**

   ```bash
   sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin git python3
   sudo usermod -aG docker $USER
   ```

4. Log out and back in (or restart the VM). Check: `docker run hello-world` prints "Hello from Docker!".
5. Run the checks in section 3 again.

**VM tips:** give the VM enough memory for Debian, a browser and Mealie together (Mealie itself used about 320 MiB,
**measured**), and about 10 GB of free disk inside the VM. Use the browser inside the VM to open Mealie.

## 7. Get our repo and Mealie's source

Run these in PowerShell (Windows) or a terminal (Linux), in the folder where you keep your projects:

```bash
git clone https://github.com/Alasceus/TSI-Final-Project.git
cd TSI-Final-Project
git clone --depth 1 --branch v3.32.0 https://github.com/mealie-recipes/mealie.git sut/mealie
git -C sut/mealie sparse-checkout set --no-cone '*' '!AGENTS.md' '!CLAUDE.md' '!.claude/**' '!.mcp.json'
```

- **The third line** downloads Mealie's source at exactly `v3.32.0`, without its history (about 56 MB).
- **Why the last line:** Mealie ships instructions for *its own* developers' AI agents (`AGENTS.md`, `CLAUDE.md`,
  a skill, an MCP config). AI agents like Claude Code load such files as soon as they read Mealie's code, so they
  would mix Mealie's rules into ours. This line tells git to leave those 4 files out of your copy; Mealie's app and
  tests don't use them. Check: `sut/mealie` has no `AGENTS.md` or `CLAUDE.md`.
- `sut/mealie/` is gitignored: it stays on your computer and is never committed. **Never copy Mealie's code into our
  repo** (its license is AGPL-3.0; ours is Apache-2.0).
- Opening the repo folder in VS Code shows Mealie's code under `sut/mealie/` (greyed out because it's ignored).
  VS Code's Source Control may list `sut/mealie` as a second repository. It's Mealie's own: never commit there.

## 8. Start Mealie and load the sample data

Docker must be running (on Windows: Docker Desktop open, engine running). Then, from the repo folder:

```bash
cd sut
docker compose up -d
python seed_sample_data.py
```

- `docker compose up -d` downloads the Mealie image the first time (about 375 MB) and starts it. Mealie was ready
  about 30 seconds after starting (**measured**).
- `python seed_sample_data.py` loads the sample data. Run it **once**, on a fresh Mealie; running it twice adds the
  recipes again. On Linux, use `python3`.

**How to know it worked:**

1. The script's last step adds a recipe's ingredients to the shopping list (`items=12`), then it prints
   `--- totals ---`: recipes 4, foods 580, units 26, labels 20, meal plan entries 1, shopping lists 1 (**measured**).
2. Open <http://localhost:9925> and log in with `changeme@example.com` / `MyPassword`. The recipe list shows 4
   recipes.
3. The API docs open at <http://localhost:9925/docs>.

**First-time setup page:** Mealie may show one after login. You can skip it or fill it in, but keep the admin email
and password as they are: the seed script logs in with them.

**Daily use:**

- **Stop and start** (data is kept): `docker compose stop` / `docker compose start` in `sut/`, or the buttons in
  Docker Desktop > Containers > `tsi-mealie`.
- **Fresh start** (deletes Mealie's data): `docker compose down -v`, then `docker compose up -d`, then the seed script
  again.

## 9. Testing tools

Not set up yet. The tool choice is still open (backlog item B-006, testing tools). `docs/SOAL.md` §7 names
Playwright, Selenium, Appium, or Katalon for the frontend, pytest, Vitest, or Jest for the backend, and Postman for
the API. The backend and frontend unit-test setup is checked in the next smoke test, and its steps will be added
here. On Windows, backend tests are expected to need an Ubuntu distribution in WSL (**not tested by us** yet).

## 10. Good to know

### Space and memory (measured on Windows)

| Item | Download | On disk |
|---|---|---|
| WSL | 351 MB | not measured |
| Docker Desktop | 576 MB | 3.29 GB |
| Mealie image `v3.32.0` | 375 MB | 1.57 GB |
| Mealie source (`sut/mealie`) | about 56 MB | 56 MB |
| **Total** | **about 1.4 GB** | **about 5 to 6 GB**, so keep **about 10 GB free** |

- **While Mealie runs:** about 3 GB of RAM in total on Windows (Mealie about 320 MiB, Docker's Linux VM about 2.2 GB,
  the Docker Desktop app about 0.8 GB). CPU use is near zero when idle. Quit Docker Desktop when you're not testing
  to free the memory.
- **Docker's disk file grows** and doesn't shrink on its own. On Windows you can move it to another drive in Docker
  Desktop > Settings > Resources > Advanced.
- **Not counted above:** test tools (Python packages, `node_modules`, Playwright browsers) can add several GB.

### Rules that keep our results comparable

- **Everyone stays on `v3.32.0`.** It's pinned in `sut/compose.yaml` and the clone command. Otherwise bug reports
  won't reproduce for others. Upgrading is a team decision (decision D-005).
- **Mealie stays on `127.0.0.1`.** The default login is public knowledge, so `sut/compose.yaml` only lets your own
  computer reach Mealie.
- **Out of test scope:** Mealie's AI features (they need paid API keys) and recipe scraping from websites (depends on
  the internet, slow to repeat). Recipe pictures in the sample data are also downloaded from the internet.

### When something goes wrong

| What you see | What to do |
|---|---|
| `failed to connect to the docker API` or `Cannot connect to the Docker daemon` | Docker isn't running. Windows: open Docker Desktop and wait for the engine. Linux: `sudo systemctl start docker` |
| `permission denied` when running `docker` on Linux | Your user isn't in the `docker` group yet: run the `usermod` line from section 5 or 6, then log out and back in |
| A command "is not recognized" right after installing it | The terminal was open before the install. Close it (VS Code: the whole window) and open a new one |
| `python` opens the Microsoft Store or says "Python was not found" | Python isn't installed: step 4.4. If it still happens, turn off the `python.exe` entries in Settings > Apps > Advanced app settings > App execution aliases |
| `port is already allocated` for 9925 | Something else already uses that port, often an old Mealie container. Check `docker ps` and stop the old one |
| The seed script can't log in | The admin email or password was changed. Do a fresh start (section 8) |

## 11. Removing it after the project

Everything can be removed later, piece by piece, whenever you choose. Nothing here needs doing now.

| What | How to remove it later |
|---|---|
| Mealie's data | `docker compose down -v` in `sut/` |
| The Mealie image (1.57 GB) | `docker image rm ghcr.io/mealie-recipes/mealie:v3.32.0` |
| Mealie's source | Delete the `sut/mealie/` folder |
| Unused Docker leftovers | `docker system prune -a` (removes all unused images and caches) |
| Docker Desktop (Windows) | Settings > Apps > Docker Desktop > Uninstall; then delete the leftover folders listed in [Docker's uninstall guide](https://docs.docker.com/desktop/uninstall/) (the disk file lives in `%LOCALAPPDATA%\Docker`) |
| Docker Engine (Linux) | Remove the Docker packages with your package manager, then delete `/var/lib/docker` |

Keeping Docker and removing only Mealie is fine too. The disk file may not shrink right away even after images are
removed.
