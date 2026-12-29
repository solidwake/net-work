import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/browser',
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4173',
    // Use the Chrome that's already installed, with no extra download.
    channel: 'chrome',
  },
  // Start the app before the tests and stop it afterward.
  webServer: {
    command: 'npm start',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
  },
});
