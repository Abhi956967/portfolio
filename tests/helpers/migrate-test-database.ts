import 'dotenv/config'
import type { Migration } from 'payload'

import { TEST_DATABASE_URL, selectTestDatabase } from './test-database'

/**
 * Global setup for Vitest and Playwright: brings the test database up to date by running the
 * migration files, the same way the online database is updated.
 */
export default async function migrateTestDatabase(): Promise<void> {
  selectTestDatabase()
  const { getPayload } = await import('payload')
  const { default: config } = await import('../../src/studio/payload.config')
  const { migrations } = await import('../../src/studio/migrations')
  const payload = await getPayload({ config })
  if (process.env.DATABASE_URL !== TEST_DATABASE_URL) {
    throw new Error('Refusing to migrate: DATABASE_URL is not the test database.')
  }
  // The list from migrations/index.ts, so the files load through the test runner's TypeScript support.
  // Payload types migrate() arguments as `unknown`, so the generated list needs a cast.
  await payload.db.migrate({ migrations: migrations as unknown as Migration[] })
  await payload.destroy()
}
