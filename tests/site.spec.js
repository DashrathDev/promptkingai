const { test, expect } = require("@playwright/test");
test.beforeEach(async ({ page }) => {
  await page.route(
    /^https:\/\/(pagead2\.googlesyndication|www\.googletagmanager)\.com/,
    (route) => route.abort(),
  );
});
const store = "https://play.google.com/store/apps/details?id=com.promtking.app";
test("responsive gallery, navigation, assets and product rules", async ({
  page,
}) => {
  test.setTimeout(120000);
  await page.goto("/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(
    page.getByRole("button", { name: /like|favorite/i }),
  ).toHaveCount(0);
  for (const [width, columns] of [
    [1440, 4],
    [820, 2],
    [390, 2],
    [320, 2],
  ]) {
    await page.setViewportSize({ width, height: 950 });
    await expect(page.locator(".prompt-grid").first()).toBeVisible();
    const count = await page
      .locator(".prompt-grid")
      .first()
      .evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
      );
    expect(count).toBe(columns);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeHidden();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "All Categories", exact: true })
    .click();
  await expect(page).toHaveURL(/\/categories$/);
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeHidden();
  await page.goto("/");
  const links = await page
    .locator('a[href*="play.google.com"]')
    .evaluateAll((a) => a.map((x) => x.href));
  expect(links.length).toBeGreaterThan(3);
  expect(links.every((x) => x === store)).toBe(true);
  // Hold the carousel still while inspecting each image, including lazy images below it.
  await page.getByRole("button", { name: "Pause animation" }).click();
  for (const img of await page.locator("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }
  await expect
    .poll(() =>
      page
        .locator("img")
        .evaluateAll((imgs) =>
          imgs.every((i) => i.complete && i.naturalWidth > 0),
        ),
    )
    .toBe(true);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  // Hold the carousel still while inspecting each image, including lazy images below it.
  await page.getByRole("button", { name: "Pause animation" }).click();
  for (const img of await page.locator("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({
    path: "test-results/home-mobile.png",
    fullPage: true,
  });
});
test("search, category, detail copy and troubleshooting", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/explore");
  const input = page.getByRole("searchbox");
  await input.fill("couple");
  await expect(page.locator(".prompt-card")).toHaveCount(8);
  await input.fill("zzzz-no-such-prompt");
  await expect(
    page.getByRole("heading", { name: "No prompts found" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.locator(".prompt-card")).toHaveCount(8);
  await page.goto("/category/festival");
  expect(await page.locator(".prompt-card").count()).toBeGreaterThan(0);
  await page.goto(
    "/prompt/magical-diwali-night-rooftop-photoshoot-6aed942b176abafe76a8cef2",
  );
  await expect(page.locator("h1")).toHaveCount(1);
  await page.getByRole("button", { name: "Copy Prompt", exact: true }).click();
  await expect(page.getByRole("button", { name: "Copied!" })).toBeVisible();
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  expect(clip).toBe(await page.locator(".prompt-text").innerText());
  await page.getByText("Face too dark?", { exact: true }).click();
  await expect(page.getByText(/A diffused warm light/)).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({
    path: "test-results/prompt-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    await page
      .locator("main article:has(.prompt-card-wrapper)")
      .evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
      ),
  ).toBe(1);
  await page.screenshot({
    path: "test-results/prompt-mobile.png",
    fullPage: true,
  });
});
test("all sitemap routes, metadata, internal links, and 404", async ({
  page,
  request,
}) => {
  test.setTimeout(400000);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const urls = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  const titles = new Set();
  for (const url of urls) {
    const response = await request.get(url);
    expect(response.status(), url).toBe(200);
    const html = await response.text();
    expect(html.match(/<h1[ >]/g), url).toHaveLength(1);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    expect(title, url).toBeTruthy();
    expect(titles.has(title), title).toBe(false);
    titles.add(title);
    expect(html, url).toContain(
      'rel="canonical" href="https://promptkingai.com' +
        (url === "/" ? "" : url) +
        '"',
    );
    expect(html, url).toContain('property="og:title"');
    expect(html, url).not.toContain('href="#"');
    if (url.startsWith("/blog/"))
      expect(html, url).toContain('class="guide-example"');
    if (url.startsWith("/prompt/")) {
      expect(html, url).not.toContain("Tested AI Compatibility");
      expect(html, url).not.toContain("Start with Use");
      expect(html, url).toContain("View full image");
      expect(html, url).not.toContain('href="/category/prompt"');
    }
    await response.dispose();
  }
  const response = await page.goto("/prompt/not-a-real-prompt");
  expect(response.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "Prompt not found" }),
  ).toBeVisible();
  expect((await request.get("/robots.txt")).status()).toBe(200);
});
