import { defineConfig } from 'vitest/config'

import { selectTestDatabase } from './tests/helpers/test-database'

// Set before any test or setup file loads the Payload config.
selectTestDatabase()

export default defineConfig({
  // Reads the "@/..." and "@payload-config" aliases from tsconfig.json.
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'node',
    globalSetup: ['./tests/helpers/migrate-test-database.ts'],
    setupFiles: ['./vitest.setup.ts'],
    include: ['tests/unit/**/*.test.ts', 'tests/int/**/*.int.spec.ts'],
  },
})
