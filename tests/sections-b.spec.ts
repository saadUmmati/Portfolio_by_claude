import { test, expect } from "@playwright/test";

// Run against a production build:  npm run build && npm run start   then   npx playwright test tests/sections-b.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  // the opening loader is tested on its own (tests/phase7.spec.ts); everywhere else it is skipped
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
});

test.use({ viewport: { width: 1440, height: 900 } });

test("experience: chroma grid cards, click shows details, filters work", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const section = page.locator("#experience");
  await section.evaluate((el) => el.scrollIntoView({ block: "start" }));
  await section.locator("a[href^='#']").first().waitFor({ state: "attached" }); // the section loads when you scroll near it
  const cards = section.locator("a[href^='#']");
  const n = await cards.count();
  expect(n).toBeGreaterThan(2);
  await cards.nth(1).click();
  const title = await section.locator("article h3").innerText();
  await cards.nth(2).click();
  expect(await section.locator("article h3").innerText()).not.toBe(title);
  const buttons = page.getByRole("group", { name: "Filter experience" }).getByRole("button");
  await buttons.nth(1).click();
  await expect(buttons.nth(1)).toHaveAttribute("aria-pressed", "true");
  expect(await section.locator("a[href^='#']").count()).toBeLessThanOrEqual(n);
});

test("proof network: hovering a point shows a solid tooltip", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const node = page.getByRole("button", { name: /^90%/ });
  await node.scrollIntoViewIfNeeded();
  await node.hover();
  await expect(page.getByText("Manual work eliminated on a client's ops pipeline").first()).toBeVisible();
});

test("blog cards render and the testimonial row can be dragged", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  expect(await page.locator("a[href^='/blog/']").count()).toBeGreaterThanOrEqual(3);
  const wrap = page.locator("#testimonials .cursor-grab");
  await wrap.evaluate((el) => el.scrollIntoView({ block: "center" }));
  const box = (await wrap.boundingBox())!;
  const x = () => page.locator("#testimonials .select-none").evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
  const before = await x();
  await page.mouse.move(box.x + box.width * 0.7, box.y + 150);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.2, box.y + 150, { steps: 14 });
  await page.mouse.up();
  await page.waitForTimeout(600);
  expect(await x()).toBeLessThan(before - 50);
});
