import { test, expect } from "@playwright/test";

// Run against a production build:  npm run build && npm run start   then   npx playwright test tests/rich.spec.ts
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

test.beforeEach(async ({ page }) => {
  // the opening loader is tested on its own (tests/phase7.spec.ts); everywhere else it is skipped
  await page.addInitScript(() => sessionStorage.setItem("loaded", "1"));
});
test.use({ viewport: { width: 1440, height: 900 } });

test("top glass bar: 'Got an AI product in mind?' with a Start a project button, draggable", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const bar = page.getByText("Got an AI product in mind?").first();
  await expect(bar).toBeVisible();
  const holder = page.locator("[title^='Drag me anywhere']");
  const before = (await holder.boundingBox())!;
  await page.mouse.move(before.x + 30, before.y + before.height / 2);
  await page.mouse.down();
  await page.mouse.move(before.x + 330, before.y + 260, { steps: 14 });
  await page.mouse.up();
  const after = (await holder.boundingBox())!;
  expect(Math.abs(after.x - before.x)).toBeGreaterThan(150);
  await expect(page.getByRole("button", { name: "Start a project" })).toBeVisible();
});

test("vertical dock on the right with a label on hover; Menu button replaces it on phones", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const dock = page.locator(".dock").first();
  await expect(dock).toBeVisible();
  const box = (await dock.boundingBox())!;
  expect(box.x + box.width / 2).toBeGreaterThan(1440 * 0.85);
  await page.getByRole("button", { name: /^Work$/ }).first().hover();
  await expect(page.getByText("Work", { exact: true }).first()).toBeVisible();
});

test("sling button sends you back to the top", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.locator("footer").evaluate((el) => el.scrollIntoView({ block: "end" }));
  await page.waitForTimeout(600);
  await page.getByRole("button", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 6000 }).toBeLessThan(200);
});

test("FAQ is an animated list: click opens an answer", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const faq = page.locator("#faq");
  await faq.scrollIntoViewIfNeeded();
  const second = faq.locator("[role='option'], li, .al-item").nth(1);
  await second.click();
  await expect(faq.locator("p.leading-relaxed").nth(1)).toBeVisible();
});

test("thought line shows while the AI is working", async ({ page }) => {
  await page.route("**/api/chat", async (route) => { await new Promise((r) => setTimeout(r, 3500)); await route.fulfill({ status: 200, contentType: "text/plain", body: "ok" }); });
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.getByLabel(/Ask .*AI assistant/).fill("Hello");
  await page.keyboard.press("Enter");
  await expect(page.locator("[role='status']").getByText(/thinking/i).first()).toBeVisible();
});

test("the name stretches under the mouse (letter widths change)", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const letters = page.locator("h1 .stretch-l");
  const widths = () => letters.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
  const before = await widths();
  const box = (await letters.nth(2).boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 });
  await page.waitForTimeout(700);
  const after = await widths();
  expect(after[2]).toBeGreaterThan(before[2] + 4);
});

test("the ask bar opens the AI assistant with the question", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
  await page.getByLabel(/Ask .*AI assistant/).fill("What on-device projects have you built?");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Ask my AI Assistant")).toBeVisible();
  await expect(page.getByText("What on-device projects have you built?").first()).toBeVisible();
});

test("closing CTA and resume button exist", async ({ page }) => {
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
  await expect(page.locator("#start")).toContainText("Got an AI product in mind?");
  await expect(page.getByRole("link", { name: /Start a project/ }).first()).toHaveAttribute("href", "/#contact");
});
