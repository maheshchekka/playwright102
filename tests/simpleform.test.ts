import { test, chromium, expect } from '@playwright/test';
// ---------------- SCENARIO 1 ----------------
const capabilities = {
  browserName: process.env.BROWSER || "chrome",
  browserVersion: "latest",
  "LT:Options": {
    platform: process.env.PLATFORM_NAME || "Windows 10",
    build: "Playwright102",
    name: "Assignment Test",
    username: process.env.LT_USERNAME,
    accessKey: process.env.LT_ACCESS_KEY,
    network: true,
    video: true,
    console: true
  },
};
test("Test Scenario 1 - Simple Form Demo", async () => {

  const browser = await chromium.connect(
    `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities ))}`
  );

  const context = await browser.newContext();
  const page = await context.newPage();

 await page.goto("https://www.testmuai.com/selenium-playground/");
  await page.click("text=Simple Form Demo");

  await expect(page).toHaveURL(/simple-form-demo/);

  const message = "Welcome to TestMu AI";

  // Reliable typing - use first input with id user-message
  await page.locator("input#user-message").click();
  await page.locator("input#user-message").type(message);

  // Wait + click
  await Promise.all([
    page.waitForFunction(() => {
      const el = document.querySelector('#message');
      return el && el.textContent && el.textContent.trim().length > 0;
    }),
    page.click('#showInput')
  ]);

  await expect(page.locator('#message')).toHaveText(message);

  await browser.close();
});


