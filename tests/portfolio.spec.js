import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test.beforeEach(async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".open-project")).toHaveCount(6);
});

for (const [index, language] of ["de-CH", "en", "fr-CH", "it-CH"].entries()) {
  test(
    "Responsive layout and project covers · " + language,
    async ({ page }) => {
      if (index) {
        await page.locator(".language-trigger").click();
        await page.locator(".language-option").nth(index).click();
      }
      await expect(page.locator("html")).toHaveAttribute("lang", language);
      await page.evaluate(() => document.fonts.ready);
      for (const [width, height] of [
        [320, 568],
        [360, 740],
        [390, 844],
        [667, 375],
        [768, 1024],
        [1024, 768],
        [1120, 760],
        [1121, 760],
        [1280, 720],
        [1920, 1080],
      ]) {
        await page.setViewportSize({ width, height });
        const problems = await page.evaluate(() => {
          const issues = [];
          if (document.documentElement.scrollWidth > innerWidth)
            issues.push("page");
          const launch = document
            .querySelector(".efe-ai-launch")
            .getBoundingClientRect();
          for (const el of document.querySelectorAll(
            ".brand, .header-actions button, #main-menu",
          )) {
            const r = el.getBoundingClientRect();
            if (
              r.width &&
              r.left < launch.right &&
              r.right > launch.left &&
              r.top < launch.bottom &&
              r.bottom > launch.top
            )
              issues.push(el.className);
          }
          const box = document
            .querySelector(".sbc-cover")
            .getBoundingClientRect();
          for (const node of document.querySelectorAll(
            ".sbc-logos svg, .sbc-logos figcaption",
          )) {
            const rect = node.getBoundingClientRect();
            if (
              rect.left < box.left ||
              rect.right > box.right ||
              rect.bottom > box.bottom
            )
              issues.push(node.tagName);
          }
          for (const node of document.querySelectorAll(
            ".project-content, .credential-link, .nav-shell",
          )) {
            if (node.scrollWidth > node.clientWidth + 1)
              issues.push(node.className);
          }
          return issues;
        });
        expect(problems, String(width)).toEqual([]);
      }
    },
  );
}

test("Mobile menu, contact, navigation, theme and language persistence", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const id of ["work", "focus", "about", "skills", "journey", "contact"]) {
    await page.locator(".menu-button").click();
    await page.locator('nav.open a[href="#' + id + '"]').click();
    await expect(page.locator("#" + id)).toBeInViewport();
  }
  await page.locator(".theme-toggle").click();
  await page.locator(".language-trigger").click();
  await page.locator(".language-option").nth(2).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr-CH");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr-CH");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("All project chapters, focus return, image viewer and flow diagrams", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  let total = 0;
  for (const trigger of await page.locator(".open-project").all()) {
    await trigger.click();
    const dialog = page.locator(".project-dialog[open]");
    await expect(dialog).toBeVisible();
    const nav = dialog.locator(".chapter-nav");
    expect(
      await nav.evaluate((n) => n.scrollWidth - n.clientWidth),
    ).toBeLessThanOrEqual(1);
    for (const button of await nav.locator("button").all()) {
      await button.click();
      await expect(button).toHaveAttribute("aria-current", "location");
      total++;
    }
    if (await dialog.locator(".shot-stage").count()) {
      await dialog.locator(".shot-stage").first().click();
      await expect(page.locator(".lightbox-close")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeVisible();
    }
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
  expect(total).toBe(31);
  await expect(page.locator(".project-flow")).toHaveCount(3);
});

test("Seven credential buttons, previews and three distinct PDFs", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const files = new Set();
  const triggers = page.locator(".credential-link");
  await expect(triggers).toHaveCount(7);
  for (const trigger of await triggers.all()) {
    await trigger.click();
    const preview = page.locator(".credential-paper img");
    await expect
      .poll(() => preview.evaluate((e) => e.naturalWidth))
      .toBeGreaterThan(0);
    const pending = page.waitForEvent("download");
    await page.locator(".credential-download").click();
    const download = await pending;
    files.add(download.suggestedFilename());
    expect(
      (await readFile(await download.path())).subarray(0, 5).toString(),
    ).toBe("%PDF-");
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
  expect(files.size).toBe(3);
});

test("Chat uses project facts, retries invalid history and handles rate limits", async ({
  page,
}) => {
  const calls = [];
  await page.route("**/*.workers.dev/**", (route) => {
    calls.push(route.request().postDataJSON().messages);
    const status = [200, 400, 200, 429][calls.length - 1];
    return route.fulfill({
      status,
      json: { reply: calls.length === 1 ? "A".repeat(980) : "**Antwort**" },
    });
  });
  await page.locator(".efe-ai-launch").click();
  const input = page.locator("#efe-ai-input");
  async function ask(text) {
    await input.fill(text);
    await input.press("Enter");
    await expect(input).toBeEnabled();
  }
  await ask("Was hat Efe mit Raspberry Pis und 3CX gemacht?");
  await expect(page.locator(".efe-ai-messages")).toContainText("Tunnel");
  expect(calls).toHaveLength(0);
  await ask("Was ist EcoCharge?");
  await expect(page.locator(".efe-ai-msg").last()).toHaveText("A".repeat(980));
  await ask("Welche Sprachen spricht Efe?");
  await expect(page.locator(".efe-ai-msg").last()).toHaveText("Antwort");
  expect(calls[1].at(-2).content).toHaveLength(500);
  expect(calls[2]).toHaveLength(1);
  await ask("Wie erreiche ich Efe?");
  await expect(page.locator(".efe-ai-msg.error")).toContainText("Minute");
  await expect(input).toHaveValue("Wie erreiche ich Efe?");
});

test("Locale cache and failed language changes preserve the current content", async ({
  page,
}) => {
  let englishRequests = 0;
  await page.route("**/locales/en.json", (route) => {
    englishRequests++;
    return route.continue();
  });
  await page.route("**/locales/it.json", (route) =>
    route.fulfill({ status: 503, body: "Unavailable" }),
  );
  async function choose(i) {
    await page.locator(".language-trigger").click();
    await page.locator(".language-option").nth(i).click();
  }
  for (const [i, lang] of [
    [1, "en"],
    [0, "de-CH"],
    [1, "en"],
  ]) {
    await choose(i);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
  }
  expect(englishRequests).toBe(1);
  await choose(3);
  await expect(page.locator(".locale-error")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("Project deep links open, close and return to the project list", async ({
  page,
}) => {
  for (const id of ["ki", "sbc", "gws", "hotchilli", "monitoring", "ecocharge"]) {
    await page.goto("./#" + id + "-details");
    await page.reload();
    await expect(page.locator("#" + id + "-details")).toBeVisible();
    await page.locator("dialog[open] .dialog-bar button").click();
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await expect(page).toHaveURL(/#work$/);
  }
});

test("AI moves out of the page content and returns with the introduction", async ({ page }) => {
  for (const [width, height] of [[320, 568], [667, 375], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(page.locator("#ai-entry .launch-label")).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 1200));
    const dock = page.locator(".efe-ai > .efe-ai-launch");
    await expect(dock).toBeVisible();
    const rect = await dock.boundingBox();
    expect(rect.y + rect.height).toBeLessThanOrEqual(64);
    expect(rect.x).toBeGreaterThanOrEqual(await page.locator(".brand").evaluate(el => el.getBoundingClientRect().right));
    expect(rect.x + rect.width).toBeLessThanOrEqual(await page.locator(".language-trigger").evaluate(el => el.getBoundingClientRect().left));
    await dock.click();
    await page.keyboard.press("Escape");
    await expect(dock).toBeFocused();
  }
});

test("Galleries keep the chosen picture until another is selected", async ({ page }) => {
  await page.setViewportSize({width: 360, height: 740});
  await page.clock.install();
  await page.goto("./#ecocharge-details");
  const dialog = page.locator("#ecocharge-details");
  const picker = dialog.locator(".gallery-dots").first();
  const second = picker.getByRole("button").nth(1);
  await second.click();
  await expect(second).toHaveAttribute("aria-current", "true");
  await page.clock.fastForward(20000);
  await expect(second).toHaveAttribute("aria-current", "true");
  const controls = dialog.locator(".gallery-picker").first();
  await controls.getByRole("button", { name: "Nächstes Bild" }).click();
  await expect(picker.locator("button").first()).toHaveAttribute("aria-current", "true");
  await controls.getByRole("button", { name: "Vorheriges Bild" }).click();
  await expect(second).toHaveAttribute("aria-current", "true");
  await picker.getByRole("button").first().click();
  await expect(second).not.toHaveAttribute("aria-current", "true");

  await page.goto("./#monitoring-details");
  const shot = page.locator(".shot").filter({ has: page.locator(".gallery-picker") }).first();
  const image = shot.locator("img");
  const original = await image.getAttribute("src");
  await shot.getByRole("button", { name: "Nächstes Bild" }).click();
  await expect(image).toHaveCount(1);
  await expect(image).not.toHaveAttribute("src", original);
  await shot.locator(".shot-stage").click();
  const zoom = page.locator(".lightbox[open]");
  await zoom.getByRole("button", { name: "Vorheriges Bild" }).click();
  await expect(zoom.locator("img")).toHaveAttribute("src", original);
});
