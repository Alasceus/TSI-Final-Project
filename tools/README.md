# Test Tools

Installation and use of the four test tools. The installation takes about 150 MB, without Postman.

| Tool | Used for |
|---|---|
| Vitest | Unit tests, frontend |
| Pytest | Unit tests, backend |
| Postman | API tests |
| Playwright | Browser tests |

## Requirements

- Docker, with Mealie running ([setup guide](../docs/guide/SETUP-GUIDE.md))
- [Node.js](https://nodejs.org) 24
- [Postman](https://www.postman.com/downloads/), desktop application
- Microsoft Edge (Windows) or Google Chrome (Linux)

## Installation

1. Install Vitest and Playwright, in the main folder of the repository:

   ```bash
   npm install
   ```

2. Copy `tools/.env.example` to `tools/.env`, and fill in the login of your own Mealie. Git ignores this file.

Pytest needs no installation. Docker adds it to the Mealie image the first time the backend tests are run.

## Check

Each command shows a version number.

| Tool | Command |
|---|---|
| Vitest | `npx vitest --version` |
| Pytest | `npm run test:unit:backend -- --version` |
| Playwright | `npx playwright --version` |

## Running the tests

| Tests | Command |
|---|---|
| Unit, frontend | `npm run test:unit` |
| Unit, backend | `npm run test:unit:backend` |
| Browser | `npm run test:browser` |
| API | Import the collection into Postman and run it |

The results are shown in the terminal, and in Postman for the API tests. Browser tests also save a report, screenshots and videos in
`test-results/`. The next run replaces them, and Git ignores the folder.

## Files

| File | Purpose |
|---|---|
| `package.json` | List of the packages, and the commands above |
| `package-lock.json` | Exact version of every package, written by npm |
| `tools/compose.yaml` | Adds Pytest to the Mealie image and runs the backend tests |
| `tools/vitest.config.ts`, `tools/vitest.setup.ts` | Settings of Vitest |
| `tools/playwright.config.ts` | Settings of Playwright |
| `tools/.env.example` | Empty form for the Mealie login |

## Backend tests with Pytest

Pytest runs in Docker because it needs Mealie's backend, with Python 3.14 and all its packages. The Mealie image already contains
them. For each run, Docker starts a temporary container from this image, and Pytest calls Mealie's functions directly. The
container is removed afterwards. The running Mealie and its data are not used.

1. Start Docker.
2. Save the script in `src/<initials>/`. The name starts with the scenario ID and uses `_`, such as `s5_ub1_provider_fields.py`.
   Pytest does not find other names.
3. Run only this scenario:

   ```bash
   npm run test:unit:backend -- -k s5_ub1
   ```

Without Node.js, the command is `docker compose -f tools/compose.yaml run --rm pytest -k s5_ub1`.

## Temporary Mealie for S1-MAN1

The setup wizard appears only on a new Mealie. This command starts an empty one at `http://localhost:9926`, with the login
`changeme@example.com` and `MyPassword`. Ctrl+C stops it and deletes its data.

```bash
docker run --rm --name tsi-mealie-temp -p 127.0.0.1:9926:9000 -e ALLOW_SIGNUP=false -e BASE_URL=http://localhost:9926 ghcr.io/mealie-recipes/mealie:v3.32.0
```

## Common problems

| Message | Solution |
|---|---|
| `running scripts is disabled on this system` | Use `npm.cmd` and `npx.cmd` |
| `failed to connect to the docker API` | Start Docker Desktop |
| `Fill in MEALIE_USER and MEALIE_PASSWORD` | Fill in `tools/.env` |
| `Cannot find module '~/...'` | Download Mealie's source code (setup guide, section 7) |
