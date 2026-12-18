import { defineConfig, devices } from "@playwright/test";

// Interaction tests (see CLAUDE.md → Quality). Runs against the dev server, starting one if none is running.
// BASE_URL=http://localhost:3001 npx playwright test  → test a server you already started elsewhere.
const baseURL = process.env.BASE_URL ?? "http://localhost:3000";
export default defineConfig({
  testDir: "tests",
  timeout: 60_000,
  use: { baseURL },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, hasTouch: true } },
  ],
  webServer: process.env.BASE_URL ? undefined : { command: "npm run dev", url: baseURL, reuseExistingServer: true, timeout: 120_000 },
});
