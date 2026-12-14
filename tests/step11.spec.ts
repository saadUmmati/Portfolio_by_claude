import { test, expect } from "@playwright/test";

// Step 11. Run against a production build:  npm run build && npm run start   then   npx playwright test tests/step11.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
});

test.use({ viewport: { width: 1440, height: 900 } });

test("blog article: big title, table of contents, share links, summarize at the top, more articles", async ({ page }) => {
  await page.goto(`${BASE}/blog/why-python-is-ideal-for-automation`, { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toBeVisible();
  const toc = page.getByRole("navigation", { name: "Table of contents" });
  await expect(toc).toBeVisible();
  const links = toc.locator("a");
  expect(await links.count()).toBeGreaterThanOrEqual(2);
  await links.nth(1).click();
  await expect(links.nth(1)).toHaveClass(/bg-accent/);
  await expect(page.getByRole("link", { name: "Share on LinkedIn" }).first()).toHaveAttribute("href", /linkedin\.com/);
  await expect(page.getByRole("button", { name: /summarize with ai/i })).toBeVisible();
  expect(await page.locator("section[aria-label='More articles'] a[href^='/blog/']").count()).toBeGreaterThanOrEqual(1);
  const ld = await page.locator("script[type='application/ld+json']").allTextContents();
  expect(ld.join(" ")).toContain("BlogPosting");
});

test("blog article: copy link works", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(`${BASE}/blog/why-python-is-ideal-for-automation`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Copy link" }).first().click();
  await expect(page.getByRole("button", { name: "Link copied" }).first()).toBeVisible();
});

test("testimonials: every card has a quote, a name and a link to its project", async ({ page }) => {
  await page.goto(`${BASE}/testimonials`, { waitUntil: "networkidle" });
  const cards = page.locator("figure");
  expect(await cards.count()).toBe(8);
  await expect(cards.first().locator("blockquote")).toBeVisible();
  await expect(cards.first().locator("figcaption")).toBeVisible();
  await expect(cards.first().getByRole("link", { name: /↗/ })).toBeVisible();
});

test("schedule: meeting cards open a booking page with the embed frame", async ({ page }) => {
  await page.goto(`${BASE}/schedule`, { waitUntil: "networkidle" });
  const cards = page.locator("main ul a[href^='/schedule/']");
  expect(await cards.count()).toBeGreaterThanOrEqual(1);
  await cards.first().click();
  await expect(page).toHaveURL(/\/schedule\/.+/);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.getByRole("link", { name: /all meeting types/i })).toBeVisible();
});

test("schedule: the send-details form has no code-editor chrome and no outlines", async ({ page }) => {
  await page.goto(`${BASE}/schedule`, { waitUntil: "networkidle" });
  await expect(page.getByText("new_message.tsx")).toHaveCount(0);
  const input = page.getByPlaceholder("Jane Doe");
  await input.scrollIntoViewIfNeeded();
  expect(await input.evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe("0px");
});

test("chat page: assistant box, no developer text shown to visitors", async ({ page }) => {
  await page.goto(`${BASE}/chat`, { waitUntil: "networkidle" });
  await expect(page.getByPlaceholder("Ask a question…")).toBeVisible();
  await expect(page.getByText("GEMINI_API_KEY")).toHaveCount(0);
});

test("links page: groups of big buttons, external ones open in a new tab", async ({ page }) => {
  await page.goto(`${BASE}/links`, { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toBeVisible();
  const ext = page.locator("a[target='_blank']").first();
  await expect(ext).toHaveAttribute("rel", /noreferrer/);
  expect(await page.locator("section[aria-label] ul li a").count()).toBeGreaterThanOrEqual(3);
});

test("proof network: soft shapes, no outlines, hover shows a card", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const section = page.locator("#proof");
  await section.evaluate((el) => el.scrollIntoView({ block: "start" }));
  const node = section.getByRole("button").first();
  await node.waitFor({ state: "attached" });
  await node.hover();
  await expect(section.locator(".shadow-xl")).toBeVisible();
  expect(await node.evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe("0px");
});

test("inner pages: the top bar never covers the page title", async ({ page }) => {
  for (const p of ["/testimonials", "/schedule", "/chat", "/links", "/blog", "/services", "/projects"]) {
    await page.goto(`${BASE}${p}`, { waitUntil: "networkidle" });
    const bar = await page.locator("div[title^='Drag me']").boundingBox();
    const h = await page.locator("main h1, main h2").first().boundingBox();
    expect(h!.y, p).toBeGreaterThan(bar!.y + bar!.height - 4);
  }
});

test("phone: no sideways scroll on the step 11 pages", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
  for (const p of ["/blog/why-python-is-ideal-for-automation", "/testimonials", "/schedule", "/chat", "/links"]) {
    await page.goto(`${BASE}${p}`, { waitUntil: "networkidle" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), p).toBeLessThanOrEqual(1);
  }
  await ctx.close();
});

test("step 13b: no location, no clocks, no example images, 3 meeting types, 5 FAQs", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(/Wah Cantt|Karachi|Pakistan|PKT/);
  await page.goto(`${BASE}/schedule`, { waitUntil: "networkidle" });
  expect(await page.locator("main ul a[href^='/schedule/']").count()).toBe(3);
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.locator("#faq").scrollIntoViewIfNeeded();
  await page.waitForTimeout(2600);
  expect(await page.locator("#faq [role='option']").count()).toBe(5);
});

test("small fixes: Schedule a call button beside Email, LinkedIn and Resume; trail pictures sit in front and are clipped", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.locator("#contact").scrollIntoViewIfNeeded();
  const schedule = page.getByRole("link", { name: /schedule a call/i });
  await expect(schedule).toBeVisible({ timeout: 8000 });
  await expect(schedule).toHaveAttribute("href", "/schedule");
  await expect(page.locator("#contact").getByRole("link", { name: "Email" })).toBeVisible();
  await expect(page.locator("#contact").getByRole("link", { name: "LinkedIn" })).toBeVisible();
  await expect(page.locator("#contact").getByRole("link", { name: /download resume/i })).toBeVisible();

  const trail = page.locator("#start div.overflow-hidden.z-20").first();
  await expect(trail).toBeAttached();
  expect(await trail.evaluate((el) => getComputedStyle(el).overflow)).toBe("hidden");
});

test("experience cards show company logos (whole, not cropped), never service diagrams", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.locator("#experience").evaluate((el) => el.scrollIntoView({ block: "start" }));
  const imgs = page.locator("#experience .chroma-mono");
  await imgs.first().waitFor({ state: "attached" });
  const srcs = await imgs.evaluateAll((els) => els.map((e) => (e as HTMLImageElement).src));
  expect(srcs.length).toBeGreaterThanOrEqual(4);
  for (const s of srcs) expect(s).not.toContain("/images/gallery/");
  expect(await page.locator("#experience .chroma-media[data-fit='contain']").count()).toBe(srcs.length);
});
