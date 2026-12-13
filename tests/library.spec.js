const { test, expect } = require("@playwright/test");
const diwali =
  "/prompt/magical-diwali-night-rooftop-photoshoot-6aed942b176abafe76a8cef2";
const duplicate =
  "/prompt/diwali-rooftop-fireworks-ai-photo-prompt-for-girls-6aed9876176abafe76a8cef4";
const horse =
  "/prompt/olive-shearling-jacket-portrait-with-a-thoroughbred-horse-695ab2d878b6ef663470e690";
const blue =
  "/prompt/royal-blue-saree-boat-portrait-on-a-lily-lake-6a3507734bddd7066641daea";
test.beforeEach(async ({ page }) => {
  await page.route(
    /^https:\/\/(pagead2\.googlesyndication|www\.googletagmanager)\.com/,
    (route) => route.abort(),
  );
});
test("catalog boundaries, held records, canonical recipes and detail ratios", async ({
  request,
}) => {
  test.setTimeout(90000);
  for (const [path, status] of [
    [horse, 200],
    ["/category/cricket", 200],
    ["/category/premium", 404],
    ["/latest?page=0", 404],
    ["/latest?page=9999", 404],
    [
      "/prompt/green-mekhela-chador-against-a-tree-in-mustard-fields-695e071278b6ef663470e6dc",
      404,
    ],
    [duplicate, 308],
    [blue, 200],
  ]) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toEqual(status);
    if (path === duplicate)
      expect(response.headers().location).toContain(diwali);
    const html = await response.text();
    if (path === blue)
      expect(html).toMatch(/Aspect Ratio:<\/strong>.{0,30}4:5/);
    if (status === 404) expect(html).not.toContain("adsbygoogle.js");
  }
  const first = await (await request.get("/latest")).text();
  const total = Number(
    first.replaceAll("<!-- -->", "").match(/Page 1 of (\d+)/)?.[1],
  );
  expect(total).toBeGreaterThan(1);
  const urls = new Set();
  for (let i = 1; i <= total; i++) {
    const html =
      i === 1 ? first : await (await request.get("/latest?page=" + i)).text();
    const page = new Set(
      Array.from(
        html.matchAll(/<a [^>]*href="(\/prompt\/[^"]+)"/g),
        (m) => m[1],
      ),
    );
    expect(page.size).toBeGreaterThan(0);
    for (const u of page) {
      expect(urls.has(u)).toBe(false);
      urls.add(u);
    }
  }
  expect((await request.get("/latest?page=" + (total + 1))).status()).toBe(404);
  expect(await (await request.get("/")).text()).toContain(
    'class="hero-stat-num">' + urls.size + "</span>",
  );
  console.log({ total, prompts: urls.size });
});
test("full preview, variants, prompt expansion, reduced motion and layout", async ({
  page,
}, testInfo) => {
  test.setTimeout(60000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(diwali);
  const view = page.getByRole("button", { name: "View full image" });
  await expect(view.locator("img")).toHaveCSS("object-fit", "contain");
  await expect
    .poll(
      () =>
        view.locator("img").evaluate((e) => (e.complete ? e.naturalWidth : 0)),
      { timeout: 15000 },
    )
    .toBeGreaterThan(0);
  for (const width of [390, 320, 820, 1440]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 940 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    await view.locator("img").evaluate((e) => e.decode());
    const frame = await view.boundingBox();
    const photo = await view.locator("img").boundingBox();
    expect(Math.abs(frame.width - photo.width)).toBeLessThan(1);
    expect(Math.abs(frame.height - photo.height)).toBeLessThan(1);
    const ratio = await view
      .locator("img")
      .evaluate((e) => e.naturalWidth / e.naturalHeight);
    expect(frame.width / frame.height).toBeCloseTo(ratio, 2);
    await page.screenshot({
      path: testInfo.outputPath("preview-" + width + ".png"),
    });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await view.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect
    .poll(
      () =>
        page
          .locator("dialog > img")
          .evaluate((e) => (e.complete ? e.naturalWidth : 0)),
      { timeout: 15000 },
    )
    .toBeGreaterThan(0);
  await page.screenshot({
    path: testInfo.outputPath("preview-full.png"),
    animations: "disabled",
  });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(view).toBeFocused();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await view.click();
  await expect(page.locator("dialog > img")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.getByRole("button", { name: "Close full image" }).click();
  await expect(
    page.getByRole("button", { name: "Copy Prompt", exact: true }),
  ).toHaveCount(1);
  await page.getByRole("button", { name: "Couple", exact: true }).click();
  await expect(page.locator(".prompt-text")).toContainText(
    "two uploaded portraits",
  );
  await page.getByRole("button", { name: "Show Full Prompt" }).click();
  await expect(page.getByRole("button", { name: "Show Less" })).toBeVisible();
  await expect(page.locator('main a[href*="play.google.com"]')).toHaveCount(1);
  await expect(page.locator("main")).not.toContainText(
    "Tested AI Compatibility",
  );
  expect(errors).toEqual([]);
});

test("preview frame follows square and landscape photos without letterboxing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of [
    "public/brand/prompt-king-icon.png",
    "public/images/food-gastronomy-ai-photography-prompts.jpg",
  ]) {
    const handle = (route) => route.fulfill({ path });
    const match = /17567b24-0886-45ad-ac94-9abe6bee65c2/;
    await page.route(match, handle);
    await page.goto(diwali);
    const button = page.getByRole("button", { name: "View full image" });
    await expect
      .poll(() =>
        button.evaluate((el) => {
          const img = el.querySelector("img");
          return (
            img.complete &&
            img.naturalWidth &&
            Math.abs(
              el.offsetWidth / el.offsetHeight -
                img.naturalWidth / img.naturalHeight,
            ) < 0.01
          );
        }),
      )
      .toBe(true);
    await expect
      .poll(() =>
        button
          .locator("img")
          .evaluate((img) => img.naturalWidth / img.naturalHeight),
      )
      .toBeGreaterThan(0.95);
    await page.unroute(match, handle);
  }
});
