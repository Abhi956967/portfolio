import 'dotenv/config'
import type { Migration } from 'payload'

import { TEST_DATABASE_URL, selectTestDatabase } from './test-database'

/**
 * Brings the test database up to date the way the online database is updated (migration files),
 * then fills it with the sample content, so pages and tests read the same data every run.
 * Used as Vitest's global setup and by the browser tests before they build the site.
 */
export default async function prepareTestDatabase(): Promise<void> {
  selectTestDatabase()
  const { getPayload } = await import('payload')
  const { default: config } = await import('../../src/studio/payload.config')
  const { migrations } = await import('../../src/studio/migrations')
  const { seed } = await import('../../src/studio/seed/seed')
  const payload = await getPayload({ config })
  if (process.env.DATABASE_URL !== TEST_DATABASE_URL) {
    throw new Error('Refusing to prepare: DATABASE_URL is not the test database.')
  }
  // The list from migrations/index.ts, so the files load through the test runner's TypeScript support.
  // Payload types migrate() arguments as `unknown`, so the generated list needs a cast.
  await payload.db.migrate({ migrations: migrations as unknown as Migration[] })
  await seed(payload) // adds only what is missing
  await payload.destroy()
}
