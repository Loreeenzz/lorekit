import { defineConfig, devices } from "@playwright/test";

// Builds the gallery, serves it, and runs the accessibility scan.
export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.mjs",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:4400/lorekit/", ...devices["Desktop Chrome"] },
  webServer: {
    command: "npm --prefix docs run build && node tests/serve.mjs 4400",
    url: "http://127.0.0.1:4400/lorekit/",
    reuseExistingServer: !process.env.CI,
    timeout: 180000,
  },
});
