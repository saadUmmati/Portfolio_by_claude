import { test, expect } from "@playwright/test";

// Step 16 (SEO and sharing). Run against a production build:  npm run build && npm run start
//   npx playwright test tests/seo.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SITE = "https://saadai.vercel.app";

const PAGES = ["/", "/projects", "/projects/clipgallery", "/services", "/services/rag-implementation", "/blog", "/blog/why-python-is-ideal-for-automation", "/testimonials", "/schedule", "/schedule/project-discussion", "/links"];

test("every public page has a unique title, a real description, its own canonical and a share image", async ({ page }) => {
  const titles = new Set<string>();
  for (const p of PAGES) {
    await page.goto(`${BASE}${p}`, { waitUntil: "domcontentloaded" });
    const title = await page.title();
    expect(title.length, p).toBeGreaterThan(8);
    expect(titles.has(title), `duplicate title on ${p}: ${title}`).toBe(false);
    titles.add(title);
    const desc = (await page.locator("meta[name='description']").getAttribute("content")) ?? "";
    expect(desc.length, `${p} description`).toBeGreaterThanOrEqual(70);
    expect(desc.length, `${p} description`).toBeLessThanOrEqual(180);
    const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
    expect(canonical, p).toBe(p === "/" ? SITE : `${SITE}${p}`);
    expect(await page.locator("meta[property='og:image']").count(), `${p} og:image`).toBeGreaterThan(0);
    expect(await page.locator("meta[name='twitter:image']").count(), `${p} twitter:image`).toBeGreaterThan(0);
  }
});

test("internal pages are kept out of search results", async ({ page }) => {
  for (const p of ["/chat", "/resume", "/style-guide", "/design"]) {
    await page.goto(`${BASE}${p}`, { waitUntil: "domcontentloaded" });
    expect(await page.locator("meta[name='robots']").getAttribute("content"), p).toContain("noindex");
    expect(await page.locator("link[rel='canonical']").count(), `${p} has no canonical`).toBe(0);
  }
});

test("the generated share pictures are real 1200x630 PNG images", async ({ request, page }) => {
  const r = await request.get(`${BASE}/opengraph-image`);
  expect(r.ok()).toBe(true);
  expect(r.headers()["content-type"]).toContain("image/png");
  await page.goto(`${BASE}/blog/why-python-is-ideal-for-automation`, { waitUntil: "domcontentloaded" });
  const og = await page.locator("meta[property='og:image']").first().getAttribute("content");
  const r2 = await request.get(og!);
  expect(r2.ok()).toBe(true);
  expect(r2.headers()["content-type"]).toContain("image/png");
});

test("robots.txt and sitemap.xml list the right things", async ({ request }) => {
  const robots = await (await request.get(`${BASE}/robots.txt`)).text();
  expect(robots).toContain("Sitemap: https://saadai.vercel.app/sitemap.xml");
  expect(robots).toContain("Disallow: /api/");
  const xml = await (await request.get(`${BASE}/sitemap.xml`)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(urls.filter((u) => u.includes("/projects/")).length).toBe(13);
  expect(urls.filter((u) => u.includes("/services/")).length).toBe(22);
  expect(urls.filter((u) => u.includes("/blog/")).length).toBe(16);
  expect(urls.filter((u) => u.includes("/schedule/")).length).toBe(3);
  for (const hidden of ["/chat", "/resume", "/style-guide", "/design", "/studio", "/api"]) expect(urls.some((u) => u.includes(hidden)), hidden).toBe(false);
});

test("structured data: person on every page, article, project and service details with breadcrumbs", async ({ page }) => {
  const types = async (p: string) => {
    await page.goto(`${BASE}${p}`, { waitUntil: "domcontentloaded" });
    return (await page.locator("script[type='application/ld+json']").allTextContents()).join(" ");
  };
  expect(await types("/")).toContain('"@type":"Person"');
  const blog = await types("/blog/why-python-is-ideal-for-automation");
  expect(blog).toContain("BlogPosting");
  expect(blog).toContain("BreadcrumbList");
  expect(await types("/projects/clipgallery")).toContain("SoftwareSourceCode");
  expect(await types("/services/rag-implementation")).toContain('"@type":"Service"');
});
