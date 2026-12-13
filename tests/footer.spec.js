const { test, expect } = require("@playwright/test");

test("footer navigation works across screen sizes", async ({ page }) => {
  await page.route(
    /^https:\/\/(pagead2\.googlesyndication|www\.googletagmanager)\.com/,
    (route) => route.abort(),
  );
  await page.goto("/about", { waitUntil: "domcontentloaded" });
  const footer = page.getByRole("contentinfo");
  await page.evaluate(() => document.fonts.ready);
  const nav = footer.getByRole("navigation", { name: "Footer navigation" });
  const hrefs = await footer
    .locator("a")
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(new Set(hrefs).size).toEqual(hrefs.length);
  expect(hrefs).toEqual(
    expect.arrayContaining([
      "/privacy-policy",
      "/terms",
      "/disclaimer",
      "/dmca",
      "/cookie-policy",
      "/editorial-policy",
      "/contact",
      "mailto:contact@promptkingai.com",
    ]),
  );

  for (const width of [390, 1440, 820, 320]) {
    await page.setViewportSize({ width, height: 880 });
    await footer.scrollIntoViewIfNeeded();
    expect(await footer.evaluate((el) => el.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await expect(footer.getByRole("link", { name: "Privacy" })).toBeVisible();
    await footer.screenshot({
      path: `test-results/footer-${width}.png`,
      animations: "disabled",
    });
    if (width > 720) {
      await expect(nav.getByRole("link")).toHaveCount(16);
      await expect(nav.getByRole("button")).toHaveCount(0);
    } else {
      expect((await footer.boundingBox()).height).toBeLessThan(700);
      await expect(nav.getByRole("button")).toHaveCount(4);
      for (const button of await nav.getByRole("button").all()) {
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-expanded", "true");
        await expect(nav.getByRole("link")).toHaveCount(4);
        await button.press("Space");
        await expect(nav.getByRole("link")).toHaveCount(0);
      }
    }
    await footer.getByRole("link", { name: "Back to top" }).click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  }
});
