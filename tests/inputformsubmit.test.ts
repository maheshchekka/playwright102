import { test, chromium, expect } from '@playwright/test';
const capabilities = {
  browserName: "chrome",
  browserVersion: "latest",
  "LT:Options": {
    platform: "Windows 10",
    build: "Playwright102",
    name: "Playwright test1",
       username: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    network: true,
    video: true,
    console: true
  },
};
test("Test Scenario 3 - Input Form Submit", async () => {

  const browser = await chromium.connect(
    `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`
  );

  const context = await browser.newContext();
  const page = await context.newPage();

  // Step 1: Open page
await page.goto("https://www.testmuai.com/selenium-playground/", {
  waitUntil: "domcontentloaded"
});

await page.getByRole('link', { name: 'Input Form Submit' }).click();

// Wait for actual field instead of form
await expect(page.locator("input[name='name']"))
  .toBeVisible({ timeout: 15000 });

  // Step 2: Click submit without filling
  await page.getByRole('button', { name: 'Submit' }).click();

  // Step 3: Assert validation message
  const nameField = page.locator("input[name='name']");
  const validationMessage = await nameField.evaluate((el: any) => el.validationMessage);

  expect(validationMessage).toContain("Please fill");

  // Step 4: Fill form
  await nameField.fill("Cherry");
  const emailField = page.locator("#inputEmail4");
await expect(emailField).toBeVisible({ timeout: 15000 });
await emailField.fill("cherry@test.com");
  await page.fill("input[name='password']", "Password123");
  await page.fill("input[name='company']", "TestCompany");
  await page.fill("input[name='website']", "https://test.com");

  // Step 5: Select country using TEXT (as required)
  await page.selectOption("select[name='country']", {
    label: "United States"
  });

  // Step 6: Fill remaining fields
  await page.fill("input[name='city']", "New York");
  await page.fill("input[name='address_line1']", "Street 1");
  await page.fill("input[name='address_line2']", "Street 2");
  const stateField = page.locator("#inputState");

await stateField.scrollIntoViewIfNeeded();
await expect(stateField).toBeVisible({ timeout: 15000 });
await stateField.fill("NY");
  await page.fill("input[name='zip']", "10001");

  // Submit form
  await page.getByRole('button', { name: 'Submit' }).click();

  // Step 7: Validate success message
  const successMsg = page.locator(".success-msg");

  await expect(successMsg).toBeVisible({ timeout: 15000 });

  await expect(successMsg).toHaveText(
    "Thanks for contacting us, we will get back to you shortly."
  );

  await browser.close();
});