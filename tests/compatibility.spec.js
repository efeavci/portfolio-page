import { test, expect } from "@playwright/test";

test("Filters, project history, skill links and certificate zoom", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  const cards = page.locator(".project-card:visible");
  for (const [name, count] of [
    ["Web", 3],
    ["KI", 1],
    ["Infrastruktur", 2],
    ["Alle", 6],
  ]) {
    await page
      .locator(".project-filters")
      .getByRole("button", { name, exact: true })
      .click();
    await expect(cards).toHaveCount(count);
  }
  await cards.first().locator(".open-project").click();
  await expect(page).toHaveURL(/#ki-details$/);
  await page.goBack();
  await expect(page.locator("dialog[open]")).toHaveCount(0);
  await page.locator('.skill-links a[href="#sbc-details"]').click();
  await expect(page.locator("#sbc-details")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".credential-link").first().click();
  await page.getByRole("button", { name: "Vergrössern" }).click();
  await expect(page.locator(".zoom-tools")).toContainText("150 %");
  await page.getByRole("button", { name: "Zoom zurücksetzen" }).click();
  await expect(page.locator(".zoom-tools")).toContainText("100 %");
  await page.keyboard.press("Escape");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBeTruthy();
});

test("Navigation marks the visible section and tracks progress", async ({
  page,
}) => {
  await page.goto("./");
  await page.locator('#main-menu [href="#skills"]').click();
  await expect(page.locator("#main-menu [aria-current]")).toHaveAttribute(
    "href",
    "#skills",
  );
  expect(
    await page
      .locator(".reading-progress")
      .evaluate((el) => el.getBoundingClientRect().width),
  ).toBeGreaterThan(0);
  await page.locator(".header-contact").click();
  await expect(page.locator(".header-contact")).toHaveAttribute(
    "aria-current",
    "location",
  );
});
