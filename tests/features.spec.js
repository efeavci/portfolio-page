import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const theme of ["dark", "light"]) {
  test("WCAG checks in " + theme + " theme", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator(".theme-toggle")).toBeVisible();
    if (theme === "light") await page.locator(".theme-toggle").click();
    await page.evaluate(() => document.fonts.ready);
    for (const selector of [
      null,
      ".open-project",
      ".credential-link",
      ".efe-ai-launch",
    ]) {
      if (selector) await page.locator(selector).first().click();
      if (selector === ".efe-ai-launch")
        await expect(page.locator("#efe-ai-input")).toBeVisible();
      await page.evaluate(async () => {
        await Promise.allSettled(
          document
            .getAnimations()
            .filter((a) => a.effect?.getTiming().iterations !== Infinity)
            .map((a) => a.finished),
        );
      });
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const errors = result.violations.map((v) => [
        v.id,
        v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
      ]);
      expect.soft(errors, selector || "page").toEqual([]);
      if (selector) await page.keyboard.press("Escape");
    }
  });
}

test("Copy e-mail and safe chat formatting", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./");
  await page.locator(".email-copy button").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "efe.avci037@gmail.com",
  );
  await page.route("**/*.workers.dev/**", (route) =>
    route.fulfill({ json: { reply: "**EcoCharge** <script>unsafe</script>" } }),
  );
  await page.locator(".efe-ai-launch").click();
  const input = page.locator("#efe-ai-input");
  await input.fill("Was ist EcoCharge?");
  await input.press("Enter");
  const reply = page.locator(".efe-ai-msg.assistant").last();
  await expect(reply).toContainText("EcoCharge");
  await expect(reply).not.toContainText("**");
  await expect(page.locator(".efe-ai-msg script")).toHaveCount(0);
});
