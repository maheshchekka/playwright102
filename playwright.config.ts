import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testMatch: ["tests/*.ts"],

  timeout: 60000,
  workers: 1, // avoid duplicate runs in HyperExecute

  use: {
    baseURL: 'https://www.testmuai.com/selenium-playground/',
    headless: true,

    actionTimeout: 20000,
    navigationTimeout: 40000,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  reporter: [
    ['dot'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }]
  ],

  // ✅ Fixed projects section
  projects: [
    {
      name: 'Windows Chrome',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'Linux Firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    }
  ],
});