import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 10_000 },
  retries: 1,
  workers: 1, // be gentle with a public government site
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.gov.il',
    locale: 'he-IL',
    timezoneId: 'Asia/Jerusalem',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 45_000, // clicks wait for the page navigation they trigger, and gov.il is slow
    navigationTimeout: 60_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }], // real Chrome: no browser download, less bot-blocking
});
