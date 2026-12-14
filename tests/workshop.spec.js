const { test, expect } = require("@playwright/test");
const { lessons } = require("../data/category-lessons");
const { categories } = require("../data/categories");

test("each category exercise opens the matching public prompt with two alternatives", async ({
  request,
}) => {
  test.setTimeout(90000);
  for (const { slug } of categories) {
    const lesson = lessons[slug];
    const category = await request.get("/category/" + slug);
    expect(category.ok(), slug).toBeTruthy();
    const html = await category.text();
    const link = html.match(
      new RegExp(
        'href="(/prompt/[^"]+-' + lesson.id + ')"[^>]*>Try both variations',
      ),
    );
    expect(link, slug).toBeTruthy();
    const example = await request.get(link[1]);
    expect(example.ok(), slug).toBeTruthy();
    const body = await example.text();
    for (const { label } of lesson.variants)
      expect(body).toContain(">" + label + "</button>");
    expect(body).toContain(lesson.fixes[0][0]);
    expect(body).toContain("Edit prompt");
  }
});

test.beforeEach(async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.route(
    /^https:\/\/(pagead2\.googlesyndication|www\.googletagmanager)\.com/,
    (route) => route.abort(),
  );
  await page.setViewportSize({ width: 360, height: 800 });
});

test("edit, compare, copy and reset without changing other versions", async ({
  page,
}) => {
  const button = (name) => page.getByRole("button", { name, exact: true });
  await page.goto("/category/enhance");
  await page.getByText(lessons.enhance.heading).click();
  await page.getByRole("link", { name: /Try both variations/ }).click();
  await button("Reduce noise").click();
  await button("Edit prompt").click();
  const input = page.getByRole("textbox", { name: "Edit prompt text" });
  const start = lessons.enhance.variants[0].prompt;
  await expect(input).toHaveValue(start);
  await input.fill("  ");
  await expect(button("Copy edit")).toBeDisabled();
  await input.fill("Reduce noise in the dark wall only.");
  await page.getByText("Compare with starting text").click();
  await expect(page.getByText(start, { exact: true })).toBeVisible();
  await button("Lift shadows").click();
  await expect(input).toHaveCount(1);
  await expect(input).toHaveValue(lessons.enhance.variants[1].prompt);
  await button("Reduce noise").click();
  await expect(input).toHaveValue("Reduce noise in the dark wall only.");
  await button("Done").click();
  await button("Copy edit").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "Reduce noise in the dark wall only.",
  );
  await button("Reset").click();
  await expect(page.locator(".prompt-text")).toHaveText(start);
  await expect(button("Copy Prompt")).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});
test("generated examples have a working image and copy the actual two-panel prompt", async ({
  page,
}) => {
  test.setTimeout(60000);
  for (const slug of [
    "ai-photo-prompt-camera-angles-framing",
    "mastering-studio-cinematic-lighting-ai-prompts",
    "food-gastronomy-ai-photography-prompts",
  ]) {
    await page.goto("/blog/" + slug + "#visual-example");
    const section = page.locator("#visual-example");
    await section.scrollIntoViewIfNeeded();
    await expect
      .poll(() => section.locator("img").evaluate((img) => img.naturalWidth))
      .toBeGreaterThan(300);
    await section.locator("summary").click();
    await section.getByRole("button", { name: "Copy example" }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      await section.locator("details p").innerText(),
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);
  }
});
