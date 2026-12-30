import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const KEY_ROUTES = [
  "/",
  "/guard",
  "/guard/web-app-vapt",
  "/guard/network-cloud-review",
  "/guard/iso-27001-readiness",
  "/guard/methodology",
  "/academy",
  "/academy/workshops",
  "/academy/certificate-verification",
  "/products",
  "/labs",
  "/products/identity-sentinel",
  "/shield",
  "/shield/early-access",
  "/shield/pricing",
  "/tools/readiness",
  "/tools/exposure",
  "/company",
  "/contact",
  "/resources",
  "/trust",
  "/trust/disclosure",
  "/legal/privacy",
  "/legal/terms",
];

const VIEWPORTS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920, 2560];

test.describe("CYFRA Public Website E2E & Accessibility", () => {
  for (const route of KEY_ROUTES) {
    test(`renders ${route} with valid heading, metadata, and no axe violations`, async ({
      page,
    }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test("has no horizontal overflow across 11 responsive viewports", async ({ page }) => {
    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Horizontal overflow at ${width}px`).toBe(false);
    }
  });

  test("keyboard navigation opens mega menu and closes on Escape", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const servicesBtn = page.getByRole("button", { name: /services/i });
    await servicesBtn.focus();
    await servicesBtn.click();
    await expect(page.getByRole("link", { name: /web application vapt/i })).toBeVisible();
    await page.screenshot({ path: "tests/e2e/screenshots/megamenu-desktop.png" });
    await page.keyboard.press("Escape");
    await expect(page.getByRole("link", { name: /web application vapt/i })).not.toBeVisible();
  });

  test("contact form validates required privacy acknowledgement", async ({ page }) => {
    await page.goto("/contact");
    if (!process.env.CYFRA_API_ORIGIN) {
      await expect(page.getByText("Preview only")).toBeVisible();
      await expect(page.getByLabel(/business email/i)).toHaveCount(0);
      const download = page.getByRole("button", { name: "Download draft" });
      await expect(download).toBeDisabled();
      await page.getByRole("textbox").fill("Plan a cloud review");
      const saved = page.waitForEvent("download");
      await download.click();
      expect((await saved).suggestedFilename()).toBe("CYFRA-brief.txt");
      return;
    }
    await page.getByLabel(/full name/i).fill("Ananya Menon");
    await page.getByLabel(/business email/i).fill("ananya@example.in");
    await page.getByLabel(/organisation/i).fill("Kochi FinTech");
    await page.getByLabel(/scope summary/i).fill("Web portal and 10 APIs prior to audit.");
    await page.getByRole("button", { name: /submit scoped enquiry/i }).click();
    await expect(page.locator('form [role="alert"]')).toContainText(/privacy notice/i);
  });

  test("all internal links on home and products return HTTP 200", async ({ page, request }) => {
    const checked = new Set<string>();
    for (const startRoute of ["/", "/products"]) {
      await page.goto(startRoute);
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href^="/"]')).map(
          (a) => a.getAttribute("href") || "/",
        ),
      );
      for (const href of hrefs) {
        if (checked.has(href)) continue;
        checked.add(href);
        const res = await request.get(href);
        expect(res.status(), `Broken link ${href}`).toBe(200);
      }
    }
  });

  test("captures required desktop and mobile visual QA screenshots", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const desktopCaptures: Array<[string, string]> = [
      ["/", "home-desktop-1440.png"],
      ["/guard", "guard-desktop.png"],
      ["/guard/web-app-vapt", "service-vapt-desktop.png"],
      ["/shield", "shield-desktop.png"],
      ["/academy", "academy-desktop.png"],
      ["/resources", "resources-desktop.png"],
      ["/company", "company-desktop.png"],
      ["/contact", "contact-desktop.png"],
      ["/trust", "trust-desktop.png"],
    ];
    for (const [route, file] of desktopCaptures) {
      await page.goto(route);
      await page.screenshot({ path: `tests/e2e/screenshots/${file}` });
    }

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.screenshot({ path: "tests/e2e/screenshots/home-mobile-375.png" });
    await page.getByRole("button", { name: /open navigation menu/i }).click();
    await page.screenshot({ path: "tests/e2e/screenshots/mobile-drawer.png" });
  });
});
