// Runs our browser tests against the running Mealie, in the browser that is already installed.
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@playwright/test";

const tools = path.dirname(fileURLToPath(import.meta.url));
const results = path.resolve(tools, "../test-results");
const envFile = path.join(tools, ".env");
if (existsSync(envFile)) process.loadEnvFile(envFile);
// Pause between the steps, in milliseconds. 0 is full speed.
const slowMo = Number(process.env.SLOW_MO) || 0;

export default defineConfig({
  testDir: path.resolve(tools, "../src"),
  testMatch: "*/*.spec.ts",
  outputDir: path.join(results, "browser"),
  // One test at a time, because all tests use the same Mealie.
  workers: 1,
  fullyParallel: false,
  retries: 0,
  timeout: slowMo ? 180_000 : 30_000,
  reporter: [
    ["list"],
    ["html", { outputFolder: path.join(results, "browser-report"), open: "never" }],
  ],
  use: {
    baseURL: process.env.MEALIE_URL || "http://localhost:9925",
    channel: process.env.BROWSER_CHANNEL || (process.platform === "win32" ? "msedge" : "chrome"),
    locale: "en-US",
    launchOptions: { slowMo },
    screenshot: "on",
    video: "on",
    trace: "retain-on-failure",
  },
});
