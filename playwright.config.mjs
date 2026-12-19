import { defineConfig, devices } from "@playwright/test";

// Builds the docs, serves them, and runs accessibility and screenshot checks.
// Screenshot baselines are per operating system; CI runs only the accessibility checks.
export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.mjs",
  fullyParallel: true,
  reporter: "list",
  snapshotPathTemplate: "tests/__screenshots__/{platform}/{arg}{ext}",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: "disabled" } },
  use: { baseURL: "http://127.0.0.1:4400/lorekit/", ...devices["Desktop Chrome"] },
  webServer: {
    command: "npm --prefix docs run build && node tests/serve.mjs 4400",
    url: "http://127.0.0.1:4400/lorekit/",
    reuseExistingServer: !process.env.CI,
    timeout: 180000,
  },
});
