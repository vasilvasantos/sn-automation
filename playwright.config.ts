import { defineConfig } from "@playwright/test";
import * as dotenv from "dotenv";
import path from "path";

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, ".env.local") });

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: 70000,
  expect: {
    timeout: 70000,
  },
  reporter: [
    ["html"],
    ["allure-playwright"]
  ],
  use: {
    baseURL: process.env.HOMEPAGE_URL,
    headless: true,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure"
  },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        viewport: null
      }
    }
  ]
});
