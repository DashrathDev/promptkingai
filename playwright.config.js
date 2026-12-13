const baseURL = "http://127.0.0.1:" + (process.env.TEST_PORT || "3000");
const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL,
    headless: true,
    launchOptions: { executablePath: process.env.TEST_CHROMIUM || undefined },
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p " + new URL(baseURL).port,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
