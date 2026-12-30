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
