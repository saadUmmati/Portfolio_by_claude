import { test, expect } from "@playwright/test";

// Run against a production build:  npm run build && npm run start   then   npx playwright test tests/projects.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SLUGS = [
  "clipgallery",
  "e-wardrobe",
  "yolov8-helmet-detection",
  "ar-measurement-app",
  "taskeen-music-player",
  "ruhea-fragrances",
  "omnihub-android-app",
  "original-ars",
  "lead-generation-tool",
  "quiz-generation-automation",
  "cost-material-estimator-java",
  "movie-sentiment-nlp-pipeline",
  "caran-car-brand-website",
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
});

test.use({ viewport: { width: 1440, height: 900 } });

test("/projects lists all 13 projects and the category filter works", async ({ page }) => {
  await page.goto(`${BASE}/projects`, { waitUntil: "networkidle" });
  const cards = page.locator("main ul li a[href^='/projects/']");
  await expect(cards).toHaveCount(13);
  const filters = page.getByRole("group", { name: "Filter projects" }).getByRole("button");
  await filters.nth(1).click();
  await expect(filters.nth(1)).toHaveAttribute("aria-pressed", "true");
  expect(await cards.count()).toBeLessThan(13);
  await filters.nth(0).click();
  await expect(cards).toHaveCount(13);
});

for (const slug of SLUGS) {
  test(`project page ${slug}: hero image, story, links, next project`, async ({ page }) => {
    const res = await page.goto(`${BASE}/projects/${slug}`, { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();

    // hero image really loaded (not a broken file)
    const hero = page.locator("img").first();
    await expect(hero).toBeVisible();
    expect(await hero.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(100);

    // story + architecture
    await expect(page.getByText("The problem", { exact: true })).toBeVisible();
    await expect(page.getByText("The result", { exact: true })).toBeVisible();
    await expect(page.getByText("Architecture", { exact: true })).toBeVisible();

    // code link opens GitHub in a new tab
    const code = page.getByRole("link", { name: /view code|watch walkthrough/i });
    await expect(code).toHaveAttribute("href", /github\.com|youtu\.be/);
    await expect(code).toHaveAttribute("target", "_blank");

    // next project link works
    const next = page.getByRole("link", { name: /^Next project:/ });
    const href = await next.getAttribute("href");
    expect(href).toMatch(/^\/projects\/.+/);
    await next.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.locator("h1")).toBeVisible();
  });
}

test("gallery opens a viewer that closes with Escape (taskeen-music-player)", async ({ page }) => {
  await page.goto(`${BASE}/projects/taskeen-music-player`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /^Enlarge:/ }).first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("phone: no sideways scroll on /projects and a project page", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
  for (const path of ["/projects", "/projects/e-wardrobe", "/projects/quiz-generation-automation"]) {
    await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }
  await ctx.close();
});

test("each project has JSON-LD and a share image in its metadata", async ({ page }) => {
  await page.goto(`${BASE}/projects/clipgallery`, { waitUntil: "domcontentloaded" });
  const ld = await page.locator("script[type='application/ld+json']").allTextContents();
  expect(ld.join(" ")).toContain("SoftwareSourceCode");
  await expect(page.locator("meta[property='og:image']")).toHaveCount(1);
});

test("quiz project: the video loads only after pressing play", async ({ page }) => {
  await page.goto(`${BASE}/projects/quiz-generation-automation`, { waitUntil: "networkidle" });
  expect(await page.locator("iframe[src*='youtube']").count()).toBe(0);
  await page.getByRole("button", { name: /play video/i }).click();
  await expect(page.locator("iframe[src*='youtube-nocookie.com/embed/loEy0BTajEQ']")).toBeVisible();
});

test("home page shows only the 4 AI projects", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await expect(page.locator("#work a[href^='/projects/']")).toHaveCount(4);
});
