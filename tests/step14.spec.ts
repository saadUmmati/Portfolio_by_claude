import { test, expect } from "@playwright/test";

// Step 14 (performance). Run against a production build:  npm run build && npm run start
//   npx playwright test tests/step14.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
});

test("home page: below-the-fold sections load only when you scroll near them", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  expect(await page.locator("#faq [role='option']").count()).toBe(0);
  expect(await page.locator("#contact form").count()).toBe(0);
  expect(await page.locator("#stack .logo-track").count()).toBe(0);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.locator("#contact form").first()).toBeAttached({ timeout: 8000 });
});

test("Dock jump to Contact still works before the section has loaded", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /^Contact$/ }).click();
  await expect(page.locator("#contact form").first()).toBeVisible({ timeout: 10000 });
});

test("phone: no heavy scripts are requested (WebGL background, cubes, cursors, dock)", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
  const files: string[] = [];
  page.on("response", (r) => { if (r.url().includes("/_next/static/") && r.url().endsWith(".js")) files.push(r.url()); });
  await page.goto(`${BASE}/services`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  let total = 0;
  for (const u of files) { const b = await (await page.request.get(u)).body(); total += b.length; }
  // raw (not gzipped) size of everything a phone downloads on an inner page: stays under ~1.1 MB
  expect(total).toBeLessThan(1_100_000);
  await ctx.close();
});

test("images: the optimiser serves modern formats", async ({ request }) => {
  const r = await request.get(`${BASE}/_next/image?url=%2Fimages%2Fprojects%2Fclipgallery%2Fhero.png&w=1200&q=90`, { headers: { accept: "image/avif,image/webp,*/*" } });
  expect(r.ok()).toBe(true);
  expect(r.headers()["content-type"]).toMatch(/avif|webp/);
});
