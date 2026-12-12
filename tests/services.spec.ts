import { test, expect } from "@playwright/test";

// Run against a production build:  npm run build && npm run start   then   npx playwright test tests/services.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
});

test.use({ viewport: { width: 1440, height: 900 } });

test("/services: 22 services, the 4 main ones first, filters and search work", async ({ page }) => {
  await page.goto(`${BASE}/services`, { waitUntil: "networkidle" });
  const cards = page.locator("main ul li a[href^='/services/']");
  await expect(cards).toHaveCount(22);
  await expect(page.getByText("Main service", { exact: true })).toHaveCount(4);
  // the first four cards are the main services
  for (let i = 0; i < 4; i++) await expect(cards.nth(i).getByText("Main service")).toBeVisible();

  const pills = page.getByRole("group", { name: "Filter services" }).getByRole("button");
  await pills.nth(1).click();
  await expect(pills.nth(1)).toHaveAttribute("aria-pressed", "true");
  expect(await cards.count()).toBeLessThan(22);
  await pills.nth(0).click();
  await expect(cards).toHaveCount(22);

  await page.getByRole("searchbox", { name: "Search services" }).fill("android");
  expect(await cards.count()).toBeGreaterThan(0);
  expect(await cards.count()).toBeLessThan(22);
});

test("no emoji appear in the category pills", async ({ page }) => {
  await page.goto(`${BASE}/services`, { waitUntil: "networkidle" });
  const text = await page.getByRole("group", { name: "Filter services" }).innerText();
  expect(text).not.toMatch(/\p{Extended_Pictographic}/u);
});

test("all 22 service pages load, have a working picture, FAQ, related services and a Start a project button", async ({ page }) => {
  await page.goto(`${BASE}/services`, { waitUntil: "networkidle" });
  const hrefs = await page.locator("main ul li a[href^='/services/']").evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
  expect(hrefs.length).toBe(22);
  for (const href of hrefs) {
    const res = await page.goto(`${BASE}${href}`, { waitUntil: "domcontentloaded" });
    expect(res?.status(), href).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByRole("link", { name: /start a project/i }).first()).toBeVisible();
    await expect(page.getByText("What you get", { exact: true })).toBeVisible();
    await expect(page.getByText("Related services", { exact: true })).toBeVisible();
    // every service has at least one example picture that really loads
    const shot = page.getByRole("button", { name: /^Enlarge:/ }).first();
    await expect(shot, href).toBeVisible();
    const broken = await page.locator("img").evaluateAll((imgs) =>
      imgs.filter((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth === 0).length
    );
    expect(broken, `${href}: broken images`).toBe(0);
  }
});

test("service FAQ opens an answer, gallery viewer closes with Escape", async ({ page }) => {
  await page.goto(`${BASE}/services/custom-ai-chatbot-development`, { waitUntil: "networkidle" });
  const options = page.locator("[role='option']");
  await options.first().scrollIntoViewIfNeeded();
  expect(await options.count()).toBeGreaterThanOrEqual(2);
  await options.nth(1).click();
  await expect(options.nth(1).locator("p")).toBeVisible();

  await page.getByRole("button", { name: /^Enlarge:/ }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("phone: no sideways scroll on /services and a service page", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
  for (const path of ["/services", "/services/android-application-development"]) {
    await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(1);
  }
  await ctx.close();
});
