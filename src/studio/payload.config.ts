import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { env } from '../lib/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  // Studio lives at /studio (see docs/tech.md). The folder
  // src/app/(payload)/studio must keep the same name.
  routes: {
    admin: '/studio',
  },
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' · Studio',
      robots: 'noindex, nofollow',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media],
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET,
  // GraphQL is off: nothing needs it and it widens the attack surface.
  graphQL: {
    disable: true,
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: env.DATABASE_URL,
    },
    // Schema changes ship as migration files in ./migrations (docs/tech.md, "Database changes").
    // Only the local development database is synced straight from the config ("push"),
    // so tests, CI and the online database always use the migration files.
    migrationDir: path.resolve(dirname, 'migrations'),
    push: env.NODE_ENV === 'development',
  }),
  sharp,
  plugins: [],
})
