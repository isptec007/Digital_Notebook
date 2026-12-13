import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  use: { ...devices["Desktop Chrome"], baseURL },
  webServer: {
    command: "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    env: { API_BACKEND_URL: process.env.TEST_BACKEND_URL || "http://127.0.0.1:15385" },
    reuseExistingServer: false,
  },
});
