import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * See https://playwright.dev/docs/test-configuration
 */
const reporters: (readonly [string] | readonly [string, any])[] = [['list'], ['html', { open: 'never' }]];

// ReportPortal integration (enabled only when env vars are provided)
if (process.env.RP_ENDPOINT && process.env.RP_PROJECT && (process.env.RP_API_KEY || process.env.RP_TOKEN)) {
  reporters.push([
    '@reportportal/agent-js-playwright',
    {
      endpoint: process.env.RP_ENDPOINT,
      apiKey: process.env.RP_API_KEY ?? process.env.RP_TOKEN,
      project: process.env.RP_PROJECT,
      launch: process.env.RP_LAUNCH ?? 'playwright',
      attributes: [
        { key: 'repo', value: 'playwright_test' },
        { key: 'env', value: process.env.CI ? 'ci' : 'local' },
      ],
      description: 'Playwright run',
      uploadVideo: true,
      uploadTrace: true,
      launchUuidPrint: true,
    },
  ]);
}

export default defineConfig({
  testDir: './tests',
  globalSetup: require.resolve('./tests/global-setup'),
  /* Run tests in files in parallel */
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: reporters,

  use: {
    baseURL: process.env.BASE_URL ?? process.env.SAUCE_BASE_URL ?? 'https://www.saucedemo.com',
    // Many apps (incl. saucedemo.com) use `data-test` instead of `data-testid`.
    testIdAttribute: 'data-test',
    // Reuse auth state created in global setup.
    storageState: 'storageState/sauce.json',

    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: {
      slowMo: process.env.PW_SLOWMO ? Number(process.env.PW_SLOWMO) : 0,
    },
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    // WebKit on Linux can be flaky depending on system deps/graphics.
    // Re-enable when stable in your environment (or run via Docker).
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  /* Uncomment to run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
