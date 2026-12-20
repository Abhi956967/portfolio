import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Media } from './cms/collections/Media'
import { Users } from './cms/collections/Users'
import { env } from './config/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  // Studio lives at /studio (see docs/system-design.md). The folder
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
    outputFile: path.resolve(dirname, 'types/payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: env.DATABASE_URL,
    },
  }),
  sharp,
  plugins: [],
})
