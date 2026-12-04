import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../src/content/projects";

const routes = [
  "/",
  "/projects/",
  "/experience/",
  "/research/",
  "/skills/",
  "/education/",
  "/certifications/",
  "/workflow/",
  "/about/",
  "/contact/",
  ...projects.map((p) => `/projects/${p.slug}/`),
];

for (const route of routes) {
  test.describe(route, () => {
    test("loads with one h1, a title, a description and no console errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));

      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Daksh Garg/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      expect(errors).toEqual([]);
    });

    test("every image loads and has alt text", async ({ page }) => {
      await page.goto(route);
      const images = page.locator("img");
      for (const img of await images.all()) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toHaveAttribute("alt");
        await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      }
    });

    test("internal links resolve", async ({ page, request }) => {
      await page.goto(route);
      const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href")!))]);
      for (const href of hrefs) {
        const res = await request.get(href);
        expect(res.status(), href).toBe(200);
      }
    });

    test("has no serious accessibility violations", async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  });
}

test("résumé PDF is served", async ({ request }) => {
  const res = await request.get("/resume/Daksh_Garg_Resume.pdf");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("pdf");
});

test("sitemap and robots exist", async ({ request }) => {
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
});

test("project filter narrows the list", async ({ page }) => {
  await page.goto("/projects/");
  const cards = page.locator("main ul li article");
  const all = await cards.count();
  await page.getByRole("button", { name: "Robotics" }).click();
  await expect(page.getByRole("button", { name: "Robotics" })).toHaveAttribute("aria-pressed", "true");
  expect(await cards.count()).toBeLessThan(all);
});

test("theme toggle switches and persists", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /switch to light theme/i }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("research lightbox opens, navigates and closes with Escape", async ({ page }) => {
  await page.goto("/research/");
  const first = page.getByRole("button", { name: /^Open image:/ }).first();
  await first.click();
  const dialog = page.locator("dialog[open]");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("1 /");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("2 /");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(first).toBeFocused();
});
