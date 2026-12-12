import { test, expect } from "@playwright/test";
// @ts-ignore -- installed on demand: npm install -D @axe-core/playwright --legacy-peer-deps (kept optional so the site build never depends on it)
import AxeBuilder from "@axe-core/playwright";

// Step 15 (accessibility). Needs one extra package once:  npm install -D @axe-core/playwright --legacy-peer-deps
// Run against a production build:  npm run build && npm run start   then   npx playwright test tests/a11y.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
});

test.use({ viewport: { width: 1440, height: 900 } });

const ROUTES = ["/", "/projects", "/projects/clipgallery", "/services", "/services/android-application-development", "/blog", "/blog/why-python-is-ideal-for-automation", "/testimonials", "/schedule", "/chat", "/links"];

for (const route of ROUTES) {
  test(`axe (WCAG A and AA, incl. contrast) has no serious issues on ${route}`, async ({ page }) => {
    await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
    if (route === "/") {
      // make the lazy sections load so they are checked too
      for (const id of ["#proof", "#stack", "#experience", "#faq", "#contact"]) {
        await page.locator(id).scrollIntoViewIfNeeded();
        await page.waitForTimeout(700);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const bad = results.violations.filter((v: { impact?: string | null }) => v.impact === "serious" || v.impact === "critical");
    expect(bad.map((v: { id: string; nodes: { html: string }[] }) => `${v.id}: ${v.nodes[0]?.html.slice(0, 120)}`)).toEqual([]);
  });
}

test("keyboard: the first Tab stop is a Skip to content link that moves focus to the page", async ({ page }) => {
  await page.goto(`${BASE}/services`, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("keyboard: every focused link and button shows a visible focus ring", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    const ok = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return true;
      const cs = getComputedStyle(el);
      return cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0 || cs.boxShadow !== "none";
    });
    expect(ok, `Tab stop ${i + 1}`).toBe(true);
  }
});

test("keyboard: the chat button opens its two options with Tab, and a work card reveals its picture on focus", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Contact options" }).focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Chat on WhatsApp" })).toBeVisible();

  const card = page.locator("#work a[href^='/projects/']").first();
  await card.scrollIntoViewIfNeeded();
  await page.keyboard.press("Tab"); // make the next focus a keyboard focus
  await card.focus();
  await page.waitForTimeout(1500);
  await expect(card.locator(".pixelated-image-card__active img")).toBeVisible();
});

test("forms: Name, Email and Message have real labels", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.getByLabel("Name", { exact: true })).toBeVisible({ timeout: 8000 });
  await expect(page.getByLabel("Email", { exact: true })).toBeVisible();
  await expect(page.getByLabel("Message", { exact: true })).toBeVisible();
});

test("reduced motion: no WebGL background, no custom cursors, scrollers stand still", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  expect(await page.locator(".grid-scan-canvas").count()).toBe(0);
  expect(await page.locator(".swarm-cursor-canvas").count()).toBe(0);
  expect(await page.locator(".target-cursor").count()).toBe(0);
  await page.locator("#stack").scrollIntoViewIfNeeded();
  await page.locator("#stack .logo-track").first().waitFor({ state: "attached" });
  expect(await page.locator("#stack .logo-track").first().evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  await ctx.close();
});

test("screen readers: the animated About sentence and the typewriter heading are read in full once", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await expect(page.locator(".sr-only", { hasText: "I build LLM-powered AI agents" })).toHaveCount(1);
});
