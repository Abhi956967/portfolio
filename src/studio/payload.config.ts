import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Leads } from './collections/Leads'
import { Media } from './collections/Media'
import { Messages } from './collections/Messages'
import { Projects } from './collections/Projects'
import { RateLimits } from './collections/RateLimits'
import { Users } from './collections/Users'
import { Writing } from './collections/Writing'
import { About } from './globals/About'
import { Home } from './globals/Home'
import { Resume } from './globals/Resume'
import { SiteSettings } from './globals/SiteSettings'
import { livePreview } from './preview'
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
    livePreview,
    // Our colours, fonts and logo (src/studio/theme). Paths are read by the import map.
    components: {
      graphics: { Logo: '/theme/Logo#Logo', Icon: '/theme/Icon#Icon' },
      providers: ['/theme/StudioTheme#StudioTheme'],
    },
  },
  collections: [Projects, Writing, Media, Leads, Messages, Users, RateLimits],
  globals: [Home, About, Resume, SiteSettings],
  editor: lexicalEditor(),
  // Contact form emails. SMTP to Mailpit on this laptop and in CI; Resend replaces it at launch.
  // skipVerify: the app and builds start even when Mailpit is not running.
  email: nodemailerAdapter({
    defaultFromAddress: env.EMAIL_FROM,
    defaultFromName: 'Abhishek Maurya',
    skipVerify: true,
    transportOptions: { host: env.SMTP_HOST, port: env.SMTP_PORT, secure: false },
  }),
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
  // Runs queued jobs, such as scheduled publishing, every minute in the running server. Not during
  // `next build` or tests, which are short-lived processes.
  jobs: {
    autoRun: [{ cron: '* * * * *', queue: 'default' }],
    shouldAutoRun: () => env.NODE_ENV !== 'test' && env.NEXT_PHASE !== 'phase-production-build',
  },
  plugins: [],
})
