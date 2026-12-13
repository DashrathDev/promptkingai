const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.route(
    /^https:\/\/(pagead2\.googlesyndication|www\.googletagmanager)\.com/,
    (route) => route.abort(),
  );
});

test("latest per category uses dates, not feed order, and sends only card data", async () => {
  const { latestPerCategory } = await import("../lib/hero-slides.mjs");
  const base = {
    id: "a",
    category: "festival",
    categoryName: "Festival",
    title: "Festival",
    slug: "first",
    image: "first.jpg",
    createdAt: "2025-01-01T10:00:00",
    description: "Not part of a hero slide",
  };
  const updates = latestPerCategory([
    {
      ...base,
      id: "b",
      slug: "new",
      image: "new.jpg",
      createdAt: "2026-01-01T10:00:00.123000",
    },
    base,
    { ...base, id: "c", category: "couple" },
    { ...base, id: "d", image: "", createdAt: "2027-01-01T00:00:00Z" },
  ]);
  expect(updates.map((row) => row.id)).toEqual(["b", "c"]);
  expect(updates[0].image).toBe("new.jpg");
  expect(updates[0]).not.toHaveProperty("description");
});

test("hero photos, View links, search and category controls", async ({
  page,
  request,
}) => {
  test.setTimeout(90000);
  const response = await request.get("/api/hero");
  expect(response.status()).toBe(200);
  const slides = await response.json();
  expect(slides.length).toBeGreaterThan(4);
  expect(new Set(slides.map((r) => r.category)).size).toBe(slides.length);
  expect(
    slides.some((r) => r.prompt || r.id === "695e071278b6ef663470e6dc"),
  ).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const hero = page.getByRole("region", { name: "Free AI photo prompts" });
  await expect(
    hero.getByRole("heading", { name: "Copy. Paste. Create." }),
  ).toBeVisible();
  await expect(
    hero.getByRole("button", { name: "Play animation" }),
  ).toBeVisible();
  const view = hero.locator("a").filter({ hasText: "View" });
  const select = hero.getByRole("combobox");
  const foreground = hero.locator('[data-slot="0"] img');
  await expect(hero.locator("img")).toHaveCount(5);
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 640],
    [424, 640],
    [768, 1024],
    [1024, 768],
  ]) {
    await page.setViewportSize({ width, height });
    await expect
      .poll(
        () =>
          hero
            .locator("img")
            .evaluateAll((imgs) =>
              imgs.every((img) => img.complete && img.naturalWidth > 0),
            ),
        { timeout: 15000 },
      )
      .toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    const button = await view.boundingBox();
    expect(button.y).toBeLessThan(height);
    if (width <= 760) {
      const photo = await foreground.boundingBox();
      expect(photo.width).toBeGreaterThan(width * 0.44);
      expect(button.y).toBeGreaterThan(photo.y + photo.height);
      expect(button.width).toBeLessThan(photo.width / 2);
      expect(button.y + button.height).toBeLessThanOrEqual(height);
    }
    await page.screenshot({
      path: `test-results/orbit-${width}.jpg`,
      quality: 92,
    });
  }
  for (const slide of slides) {
    await select.selectOption(slide.category);
    await expect(view).toHaveAttribute("href", "/prompt/" + slide.slug);
    await expect(hero.locator('[data-slot="0"] a')).toHaveAttribute(
      "href",
      "/prompt/" + slide.slug,
    );
    await expect(foreground).toHaveAttribute(
      "alt",
      slide.title + " visual reference",
    );
  }
  await hero.getByRole("button", { name: "Next category" }).click();
  await expect(select).toHaveValue(slides[0].category);
  await hero.getByRole("button", { name: "Previous category" }).click();
  await expect(select).toHaveValue(slides.at(-1).category);
  const home = page.url();
  const tabs = page.context().pages().length;
  for (const [width, link] of [
    [390, view],
    [1440, hero.locator('[data-slot="0"] a')],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await select.selectOption(slides.at(-1).category);
    await expect(hero.locator('a[target="_blank"]')).toHaveCount(0);
    await link.click();
    await expect(page).toHaveURL(
      new URL("/prompt/" + slides.at(-1).slug, home).href,
    );
    expect(page.context().pages().length).toBe(tabs);
    await page.goBack({ waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(home);
    await expect(view).toBeVisible();
  }
  await hero.getByRole("searchbox").fill("couple");
  await hero.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/\/explore\?q=couple$/);
});

test("auto-refresh updates the photo and destination together, auto-play can pause", async ({
  page,
  request,
}) => {
  test.setTimeout(45000);
  const slides = await (await request.get("/api/hero")).json();
  const first = {
    ...slides[0],
    title: "New photo",
    image: slides[1].image,
    slug: "new-photo",
    id: "new",
  };
  await page.route("**/api/hero", (route) =>
    route.fulfill({ json: [first, ...slides.slice(1)] }),
  );
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const hero = page.getByRole("region", { name: "Free AI photo prompts" });
  const view = hero.locator("a").filter({ hasText: "View" });
  await expect(view).toHaveAttribute("href", "/prompt/new-photo");
  await expect(hero.locator('[data-slot="0"] img')).toHaveAttribute(
    "alt",
    "New photo visual reference",
  );
  await expect(view).toHaveAttribute("href", "/prompt/" + slides[1].slug, {
    timeout: 8500,
  });
  await hero.getByRole("button", { name: "Pause animation" }).click();
  await expect(hero).toHaveAttribute("data-paused", "true");
  await expect(
    hero.getByRole("button", { name: "Play animation" }),
  ).toBeVisible();
});
