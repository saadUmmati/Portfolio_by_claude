import { test, expect } from "@playwright/test";

// Phase 10 (extra effects). Run against a production build:
//   npm run build && npm run start     then     npx playwright test tests/phase10.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
});

test.describe("desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("no SAAD wordmark; Dock Work opens /projects and Services opens /services", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    expect(await page.locator("header a[href='/']").count()).toBe(0);
    await page.getByRole("button", { name: /^Work$/ }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await page.getByRole("button", { name: /^Services$/ }).click();
    await expect(page).toHaveURL(/\/services$/);
  });

  test("site background (Grid Scan) and the swarm cursor in the hero exist", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    expect(await page.locator(".grid-scan-canvas").count()).toBe(1);
    expect(await page.locator("[data-cursor='hero'] .swarm-cursor-canvas").count()).toBe(1);
  });

  test("target cursor follows the mouse outside the hero and steps aside inside it", async ({ page }) => {
    await page.goto(`${BASE}/services`, { waitUntil: "networkidle" });
    await page.mouse.move(600, 500);
    await page.mouse.move(640, 520);
    await expect(page.locator(".target-cursor").first()).toBeAttached();
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.mouse.move(600, 400);
    await page.mouse.move(640, 420);
    await page.waitForTimeout(300);
    expect(await page.locator(".target-cursor").count()).toBe(0);
  });

  test("work cards show only a name, and the picture appears on hover", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const card = page.locator("#work .pixelated-image-card").first();
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator(".pixelated-image-card__default h3")).toBeVisible();
    await card.hover();
    await page.waitForTimeout(1600);
    await expect(card.locator(".pixelated-image-card__active img")).toBeVisible();
  });

  test("chat button: the two options stack straight up with a small gap", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const fab = page.getByRole("button", { name: "Contact options" });
    await fab.hover();
    const a = page.getByRole("link", { name: "Chat on WhatsApp" });
    const b = page.getByRole("button", { name: "Chat with AI assistant" });
    await expect(a).toBeVisible();
    const [ba, bb, bf] = [await a.boundingBox(), await b.boundingBox(), await fab.boundingBox()];
    const cx = (r: { x: number; width: number }) => r.x + r.width / 2;
    expect(Math.abs(cx(ba!) - cx(bf!))).toBeLessThan(6);
    expect(Math.abs(cx(bb!) - cx(bf!))).toBeLessThan(6);
    expect(bf!.y - (bb!.y + bb!.height)).toBeLessThan(14);
  });

  test("footer: four link columns, cubes background and the stay-in-the-loop pointer", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const footer = page.locator("footer");
    await footer.evaluate((el) => el.scrollIntoView({ block: "end" }));
    await expect(footer.getByRole("heading", { name: "Socials" })).toBeVisible();
    expect(await footer.locator(".cubes-canvas").count()).toBe(1);
    const box = footer.getByText("Stay in the loop").locator("xpath=ancestor::div[@data-cursor='own']");
    await box.hover();
    await page.mouse.move((await box.boundingBox())!.x + 200, (await box.boundingBox())!.y + 40);
    await expect(box.getByText("Follow along")).toBeVisible();
  });

  test("the typewriter heading finishes on /services and the globe loads at the bottom", async ({ page }) => {
    await page.goto(`${BASE}/services`, { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 2, name: "What I can build for you" })).toBeVisible();
    await page.getByText("Open to opportunities").scrollIntoViewIfNeeded();
    await expect(page.locator("section[aria-label='Open to opportunities'] canvas")).toBeVisible({ timeout: 8000 });
  });

  test("/projects shows the same pixel-transition name cards as the home page", async ({ page }) => {
    await page.goto(`${BASE}/projects`, { waitUntil: "networkidle" });
    const cards = page.locator(".pixelated-image-card");
    await expect(cards).toHaveCount(13);
    await cards.first().hover();
    await page.waitForTimeout(1600);
    await expect(cards.first().locator(".pixelated-image-card__active img")).toBeVisible();
  });

  test("no borders: footer top line, Send a message box, chat window", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const footerTop = await page.locator("footer").evaluate((el) => getComputedStyle(el).borderTopWidth);
    expect(footerTop).toBe("0px");
    expect(await page.locator("footer > div.h-px").count()).toBe(0);
    await page.locator("#contact").scrollIntoViewIfNeeded();
    const form = page.locator("#contact form").first();
    await form.waitFor({ state: "attached" });
    expect(await form.evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe("0px");
    await page.getByRole("button", { name: "Contact options" }).hover();
    await page.getByRole("button", { name: "Chat with AI assistant" }).click();
    const panel = page.locator(".animate-slide-in-right").first();
    await expect(panel).toBeVisible();
    expect(await panel.evaluate((el) => getComputedStyle(el).borderLeftWidth)).toBe("0px");
  });

  test("footer cubes fill the whole footer", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const footer = page.locator("footer");
    await footer.evaluate((el) => el.scrollIntoView({ block: "end" }));
    const f = await footer.boundingBox();
    const c = await footer.locator(".cubes-canvas").boundingBox();
    expect(c!.x).toBeLessThanOrEqual(f!.x + 2);
    expect(c!.x + c!.width).toBeGreaterThanOrEqual(f!.x + f!.width - 2);
    expect(c!.y).toBeLessThanOrEqual(f!.y + 2);
    expect(c!.y + c!.height).toBeGreaterThanOrEqual(f!.y + f!.height - 2);
  });

  test("blog has category tabs and a featured article", async ({ page }) => {
    await page.goto(`${BASE}/blog`, { waitUntil: "networkidle" });
    const tabs = page.getByRole("group", { name: "Filter articles" }).getByRole("button");
    expect(await tabs.count()).toBeGreaterThan(2);
    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-pressed", "true");
    expect(await page.locator("a[href^='/blog/']").count()).toBeGreaterThanOrEqual(1);
  });

  test("Summarize with AI shows the full-screen loader, then the summary", async ({ page }) => {
    await page.route("**/api/summarize-blog", (r) => r.fulfill({ json: { summary: "A short test summary." } }));
    await page.goto(`${BASE}/blog/why-python-is-ideal-for-automation`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /summarize with ai/i }).click();
    await expect(page.locator("[role='status'] canvas")).toBeVisible();
    await expect(page.getByText("A short test summary.")).toBeVisible({ timeout: 8000 });
    await expect(page.locator("[role='status'] canvas")).toBeHidden();
  });

  test("theme toggle in the Dock switches the theme without moving", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const btn = page.getByRole("button", { name: /light theme/i });
    const before = await btn.boundingBox();
    await btn.click();
    await page.waitForTimeout(1000);
    expect(await page.evaluate(() => document.documentElement.classList.contains("dark"))).toBe(false);
    const after = await page.getByRole("button", { name: /dark theme/i }).boundingBox();
    expect(Math.abs(after!.x - before!.x)).toBeLessThan(4);
  });

  test("about: the encrypted sentence ends up readable", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const s = page.getByLabel(/^I build LLM-powered AI agents/);
    await s.scrollIntoViewIfNeeded();
    await page.waitForTimeout(3200);
    await expect(s).toContainText("workflows end to end.");
  });

  test("tools & integrations is a logo scroller, FAQ pops in one by one", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    await page.locator("#stack").scrollIntoViewIfNeeded();
    await page.locator("#stack .logo-track").first().waitFor({ state: "attached" });
    expect(await page.locator("#stack .logo-track").count()).toBeGreaterThanOrEqual(2);
    await page.locator("#faq").scrollIntoViewIfNeeded();
    await page.waitForTimeout(3600);
    expect(await page.locator("#faq [role='option']").count()).toBeGreaterThan(3);
  });
});

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("heavy effects stay off: no WebGL background, no cubes, no custom cursor; no sideways scroll", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    expect(await page.locator(".grid-scan-canvas").count()).toBe(0);
    expect(await page.locator(".cubes-canvas").count()).toBe(0);
    expect(await page.locator(".target-cursor").count()).toBe(0);
    for (const p of ["/", "/services", "/blog", "/projects"]) {
      await page.goto(`${BASE}${p}`, { waitUntil: "networkidle" });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), p).toBeLessThanOrEqual(1);
    }
  });

  test("first tap on a work card shows the picture, second tap opens the project", async ({ page }) => {
    await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
    const link = page.locator("#work a[href^='/projects/']").first();
    await link.scrollIntoViewIfNeeded();
    await link.tap();
    await page.waitForTimeout(1200);
    await expect(page).toHaveURL(`${BASE}/`);
    await link.tap();
    await expect(page).toHaveURL(/\/projects\/.+/);
  });
});
