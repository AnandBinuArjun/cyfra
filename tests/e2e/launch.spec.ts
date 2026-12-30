import { test, expect } from "@playwright/test";

test("product walkthrough preserves the selected product", async ({ page }) => {
  await page.goto("/products/identity-sentinel");
  await page.getByRole("button", { name: /02 · Decide/ }).click();
  await expect(page.getByText(/Compare current duties/)).toBeVisible();
  await page.getByRole("link", { name: /Discuss IdentitySentinel/ }).click();
  await expect(page.locator("h1")).toHaveText("Discuss IdentitySentinel");
});

test("the Labs checklist downloads locally", async ({ page }) => {
  await page.goto("/labs");
  await page.getByLabel("Goal").selectOption({ label: "Incident response" });
  await page.getByRole("checkbox").first().check();
  await expect(page.getByText("1 of 4 complete")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: /Download checklist/ }).click();
  expect((await download).suggestedFilename()).toBe("CYFRA-plan.txt");
});

test("no public access to admin proxy and no submissions in offline mode", async ({ request }) => {
  expect((await request.get("/api/v1/admin/leads")).status()).toBe(404);
  if (!process.env.CYFRA_API_ORIGIN)
    expect((await request.post("/api/v1/leads", { data: {} })).status()).toBe(503);
});

test("keyboard search and direct planning links", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator(".plan-links a").nth(1).click();
  await expect(page.getByLabel("Goal")).toHaveValue("1");
});

test("reduced motion loads the static brand model and all six services", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".assembly img")).toBeVisible();
  await expect(page.locator(".assembly canvas")).toHaveCSS("opacity", "0");
  await expect(page.locator("#services .service-art")).toHaveCount(6);
});

test("the sample workspace follows product decisions", async ({ page }) => {
  await page.goto("/products/cloud-sentinel");
  await page.getByRole("button", { name: /03 · Verify/ }).click();
  await expect(page.locator(".console-view")).toContainText("Baseline met");
});
