import { defineConfig, devices } from '@playwright/test'
import 'dotenv/config'

import { TEST_DATABASE_URL, selectTestDatabase } from './tests/helpers/test-database'

// Browser tests run against a production build on port 3001 with the test database,
// so they never touch the development server or its data.
selectTestDatabase()
const baseURL = 'http://localhost:3001'

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      // Uses the Google Chrome installed on the machine, so no separate browser download is needed.
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],
  webServer: {
    // The web server starts before any global setup, so it prepares the test database itself:
    // the build reads Studio content from it.
    command: 'tsx tests/helpers/prepare-test-database.run.ts && pnpm build && pnpm start --port 3001',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 240_000,
    // The site address matches the test server, so Studio's live preview frame opens this build.
    env: { DATABASE_URL: TEST_DATABASE_URL, NODE_ENV: 'production', NEXT_PUBLIC_SITE_URL: baseURL },
  },
})
