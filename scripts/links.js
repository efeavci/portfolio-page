import { chromium } from "@playwright/test";
import { preview } from "vite";

const server = await preview({
  preview: { host: "127.0.0.1", port: 4180, strictPort: true },
});
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
  });
  const page = await browser.newPage();
  const local = await page.goto("http://127.0.0.1:4180/portfolio-page/");
  if (!local.ok()) throw new Error("Local preview " + local.status());
  await page.waitForSelector(".project-card");
  const urls = await page
    .locator('a[href^="https://"]')
    .evaluateAll((links) => [...new Set(links.map((a) => a.href))]);
  if (!urls.length) throw new Error("No external links found");
  for (const url of urls) {
    const tab = await browser.newPage({
      proxy: process.env.HTTPS_PROXY ? {server:process.env.HTTPS_PROXY} : undefined,
    });
    try {
      const response = await tab.goto(url, {
        waitUntil: "commit",
        timeout: 20000,
      });
      if (!response?.ok()) throw new Error("HTTP " + response?.status());
      await tab.locator("body").waitFor({ timeout: 10000 });
      console.log(response.status(), url);
    } catch (error) {
      console.error(url, error.message);
      process.exitCode = 1;
    } finally {
      await tab.close();
    }
  }
} finally {
  await browser?.close();
  await server.close();
}
