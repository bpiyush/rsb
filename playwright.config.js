import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";
const localChrome =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 3,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: process.env.TEST_URL || "http://127.0.0.1:4173/rsb/",
    launchOptions: existsSync(localChrome)
      ? { executablePath: localChrome }
      : {},
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "mobile",
      use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" },
    },
  ],
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: "node scripts/serve.mjs --dist",
        url: "http://127.0.0.1:4173/rsb/",
        reuseExistingServer: !process.env.CI,
      },
});
