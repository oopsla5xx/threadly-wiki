import { defineConfig, devices } from "@playwright/test";

const HOST = "127.0.0.1";
const PORT = 3100;
const BASE_URL = `http://${HOST}:${PORT}`;

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: BASE_URL,
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: `pnpm dev --hostname ${HOST} --port ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
