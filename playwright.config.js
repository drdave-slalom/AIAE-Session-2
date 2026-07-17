// @ts-check
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir:   path.join(__dirname, 'tests/e2e'),
  fullyParallel: false,
  retries:   0,
  workers:   1,
  reporter:  'list',

  use: {
    baseURL:     'http://localhost:3000',
    headless:    true,
    screenshot:  'only-on-failure',
    video:       'off',
  },

  // Single browser only (per testing guidelines)
  projects: [
    {
      name:  'chromium',
      use:   { ...devices['Desktop Chrome'] },
    },
  ],

  // Start both servers before running tests
  webServer: [
    {
      command:         'npm run start:backend',
      url:             'http://localhost:3030',
      reuseExistingServer: !process.env.CI,
      timeout:         30_000,
    },
    {
      command:         'npm run start:frontend',
      url:             'http://localhost:3000',
      reuseExistingServer: !process.env.CI,
      timeout:         60_000,
    },
  ],
});
