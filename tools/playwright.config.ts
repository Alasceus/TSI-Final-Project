// Runs our browser tests against the running Mealie, in the browser that is already installed.
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@playwright/test";

const tools = path.dirname(fileURLToPath(import.meta.url));
const results = path.resolve(tools, "../test-results");
const envFile = path.join(tools, ".env");
if (existsSync(envFile)) process.loadEnvFile(envFile);

export default defineConfig({
  testDir: path.resolve(tools, "../src"),
  testMatch: "*/*.spec.ts",
  outputDir: path.join(results, "browser"),
  // One test at a time, because all tests use the same Mealie.
  workers: 1,
  fullyParallel: false,
  retries: 0,
  reporter: [
    ["list"],
    ["html", { outputFolder: path.join(results, "browser-report"), open: "never" }],
    ["junit", { outputFile: path.join(results, "browser.xml") }],
  ],
  use: {
    baseURL: process.env.MEALIE_URL || "http://localhost:9925",
    channel: process.env.BROWSER_CHANNEL || (process.platform === "win32" ? "msedge" : "chrome"),
    locale: "en-US",
    screenshot: "on",
    video: "on",
    trace: "retain-on-failure",
  },
});
