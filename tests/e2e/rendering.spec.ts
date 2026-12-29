import { test, expect } from "@playwright/test";
import { LAUNCH_ROUTES } from "../../apps/web/src/lib/site-config";

test("public pages include their headings before JavaScript runs", async ({ request }) => {
  for (const path of LAUNCH_ROUTES) {
    const response = await request.get(path, { headers: { cookie: "cyfra-theme=dark" } });
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    expect(html, path).toContain('data-theme="dark"');
    expect(html, path).toMatch(/<h1[ >]/);
  }
});

test("the theme survives navigation and reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Use dark mode" }).click();
  await page.getByRole("link", { name: "Talk to an expert" }).click();
  await page.waitForURL("**/contact");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Use light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("the services shortcut and illustration work without hydration", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.locator(".scene img")).toBeVisible();
  await page.getByRole("link", { name: "Explore services" }).click();
  await expect(page.locator("#services")).toBeInViewport();
  await page.close();
});
