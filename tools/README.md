# Test Tools

## Installation

1. [Node.js](https://nodejs.org) 24 and the [Postman](https://www.postman.com/downloads/) app are installed. Mealie runs
   ([setup guide](../docs/guide/SETUP-GUIDE.md)).
2. Vitest and Playwright, in the main folder (about 220 MB; Playwright uses the installed Edge, or Chrome on Linux):

   ```bash
   npm install
   ```

3. Pytest, added to the Mealie image (18 MB):

   ```bash
   docker compose -f tools/pytest/compose.yaml build
   ```

4. For the browser tests, `tools/.env.example` is copied to `tools/.env`, with the login of the own Mealie. For Postman, the same
   login is saved in an environment as `username` and `password`. Neither is part of the repository.

## Check

| Command | Expected |
|---|---|
| `npm run test:unit -- s1-uf5` | 6 passed |
| `npm run test:unit:backend -- -k s5_ub9` | 4 passed |
| `npm run test:browser -- s1-plw3` | 5 passed |

## Temporary Mealie for S1-MAN1

The setup wizard appears only on a new Mealie. This command starts an empty one at `http://localhost:9926`, with the login
`changeme@example.com` and `MyPassword`. Ctrl+C stops it and deletes its data. The own Mealie is not touched.

```bash
docker run --rm --name tsi-mealie-temp -p 127.0.0.1:9926:9000 -e ALLOW_SIGNUP=false -e BASE_URL=http://localhost:9926 ghcr.io/mealie-recipes/mealie:v3.32.0
```

## Common problems

| Message | Solution |
|---|---|
| `running scripts is disabled on this system` | `npm.cmd` instead of `npm` |
| `Fill in MEALIE_USER and MEALIE_PASSWORD` | `tools/.env` is missing or empty |
| `failed to connect to the docker API` | Docker Desktop is not running |
| `Cannot find module '~/...'` | Mealie's source code is missing (setup guide, section 7) |
| Edge or Chrome is not found | `npx playwright install chromium`, and `BROWSER_CHANNEL=chromium` in `tools/.env` (not tried yet) |
| Linux: no permission to write in `test-results` | `mkdir test-results` before the first backend test |
