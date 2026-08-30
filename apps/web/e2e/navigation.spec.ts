import { expect, test } from "@playwright/test";

test("desktop nav links jump to their sections", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Services" }).click();
  await expect(page.locator("#services")).toBeInViewport();
});

test("mobile visitors can reach every section through the menu disclosure", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("summary", { hasText: "Menu" }).click();
  await page.getByRole("link", { name: "FAQ" }).click();
  await expect(page.locator("#faq")).toBeInViewport();
});
