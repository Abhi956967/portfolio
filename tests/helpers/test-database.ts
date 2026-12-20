/**
 * Tests never touch the development database. They use `portfolio_test` on the same local Postgres
 * (CI runs a Postgres service on the same port). Payload creates the database if it is missing.
 * Override with TEST_DATABASE_URL if needed.
 */
export const TEST_DATABASE_URL =
  process.env.TEST_DATABASE_URL ?? 'postgresql://portfolio:portfolio@127.0.0.1:5434/portfolio_test'

/**
 * Points every Payload call in this process (and its child processes) at the test database, and
 * marks it as a test run so Payload never "pushes" the schema: the test database only changes
 * through migration files, like the online one.
 */
export function selectTestDatabase(): void {
  Object.assign(process.env, { DATABASE_URL: TEST_DATABASE_URL, NODE_ENV: 'test' })
}
