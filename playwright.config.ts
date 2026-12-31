import { defineConfig } from '@playwright/test';
import { baseURL, isLocal } from './utils/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'results.json' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'api', testDir: './tests/api' },
    { name: 'db', testDir: './tests/db' },
    { name: 'ui', testDir: './tests/ui' },
  ],
  webServer: isLocal
    ? { command: 'npm start', url: `${baseURL}/login.html`, reuseExistingServer: !process.env.CI }
    : undefined,
});
