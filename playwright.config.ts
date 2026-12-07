import { defineConfig, devices } from '@playwright/test';

const port = 4300;
const ci = Boolean(process.env.CI);
// Locally the installed Chrome and Edge are used; CI runs the bundled engines.
const chrome = ci ? {} : { channel: 'chrome' };

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: ci,
  retries: 0,
  reporter: [['list'], ['json', { outputFile: 'reports/e2e.json' }]],
  use: { baseURL: `http://127.0.0.1:${port}`, trace: 'retain-on-failure' },
  webServer: { command: 'node scripts/serve.mjs', url: `http://127.0.0.1:${port}/ar/`, env: { PORT: String(port) }, reuseExistingServer: false },
  projects: [
    { name: 'chrome-desktop', use: { ...devices['Desktop Chrome'], ...chrome, viewport: { width: 1440, height: 900 } } },
    { name: 'firefox-laptop', use: { ...devices['Desktop Firefox'], viewport: { width: 1366, height: 768 } } },
    { name: 'webkit-tablet', use: { ...devices['iPad (gen 7)'] } },
    { name: 'webkit-phone', use: { ...devices['iPhone 13'] } },
    { name: 'chrome-phone', use: { ...devices['Pixel 7'], ...chrome } },
    ...(ci ? [] : [{ name: 'edge-desktop', use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: { width: 1920, height: 1080 } } }]),
  ],
});
