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
test("Test Scenario 2 - Drag & Drop Slider", async () => {

  const browser = await chromium.connect(
    `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`
  );

  const context = await browser.newContext();
  const page = await context.newPage();

  // Step 1: Open URL
  await page.goto("https://www.testmuai.com/selenium-playground/");

  // Click Drag & Drop Sliders
  await page.getByText("Drag & Drop Sliders").click();

  // Step 2: Locate slider
  const slider = page.locator("input[value='15']").first();

  await slider.click();

  // Go to max (100)
  await slider.press('End');

  // Come back to 95
  for (let i = 0; i < 5; i++) {
    await slider.press('ArrowLeft');
  }

  // Validate value
  await expect(page.locator("#rangeSuccess")).toHaveText("95", {
    timeout: 10000
  });

  // ✅ IMPORTANT: close browser
  await browser.close();

});