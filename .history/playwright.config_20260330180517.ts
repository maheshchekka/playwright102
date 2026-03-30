import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testMatch: ["tests/*.ts"],

  timeout: 60000,
  workers: 1,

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
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }]
  ],

  projects: [
    {
      name: 'Chromium (Windows)',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Chromium (Linux)',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
});