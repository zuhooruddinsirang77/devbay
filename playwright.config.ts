import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests', fullyParallel: false, workers: 1, timeout: 45000,
  expect: { timeout: 10000 }, reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: process.env.TEST_URL || 'http://localhost:3001', channel: 'chrome', headless: true, screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  // TEST_URL points the suite at a server that is already running, such as a production build.
  webServer: process.env.TEST_URL ? undefined : { command: 'npm run dev', url: 'http://localhost:3001', reuseExistingServer: !process.env.CI, timeout: 120000 },
});
