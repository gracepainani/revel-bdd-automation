import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const testDir = defineBddConfig({
  features: 'tests/feature/***.feature',
  steps: ['tests/steps/***.steps.ts', 'tests/fixture/fixtures.ts']
});


export default defineConfig({
  testDir,
  timeout: 30000,
  expect: { timeout: 5000 },
  reporter: [
  ['list'],
  ['html', { open: 'never' }]],
  use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    trace: 'on-first-retry',
    // storageState: 'storageState.json',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    ignoreHTTPSErrors: true,
    screenshot: 'on',
    video: 'on',
    launchOptions: { slowMo: 50 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
