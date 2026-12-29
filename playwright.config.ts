import { defineConfig, devices } from "@playwright/test";

// Set BASE_URL to test a server that is already running, such as the container.
// It must be built with MAIL_ADDRESS=test@example.com.
const external = process.env.BASE_URL;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: external ?? "http://localhost:4321", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: external
    ? undefined
    : {
        command: "npm run build && npx astro preview --port 4321 --ignore-lock",
        url: "http://localhost:4321",
        env: { MAIL_ADDRESS: "test@example.com", GOOGLE_ANALYTICS_ID: "" },
        timeout: 90_000,
      },
});
