import { expect, test } from "@playwright/test";

test("visitor can submit the contact form happy path", async ({ page }) => {
  await page.goto("/");
  await page.locator("#contact").scrollIntoViewIfNeeded();

  await page.getByLabel("Your name").fill("Jane Banda");
  await page.getByLabel("Email").fill("jane@example.com");
  await page.getByRole("button", { name: "Send enquiry" }).click();

  await expect(
    page.getByText("Thank you — we will reply within one working day."),
  ).toBeVisible();
});
