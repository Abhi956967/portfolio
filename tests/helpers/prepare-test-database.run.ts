import prepareTestDatabase from './prepare-test-database'

// Run by the browser tests' web server before `next build`, which reads the test database.
await prepareTestDatabase()
process.exit(0)
