import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  workers: 1,
  projects: [
    {
      name: "chromium",
      use: {
        launchOptions: {
          executablePath: process.env.CHROMIUM_PATH || undefined,
        },
      },
    },
    {
      name: "firefox",
      use: { browserName: "firefox" },
      testMatch: "**/compatibility.spec.js",
    },
    {
      name: "webkit",
      use: { browserName: "webkit" },
      testMatch: "**/compatibility.spec.js",
    },
  ],
  timeout: 60000,
  use: {
    baseURL: "http://127.0.0.1:4173/portfolio-page/",
    reducedMotion: "reduce",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    url: "http://127.0.0.1:4173/portfolio-page/",
  },
});
