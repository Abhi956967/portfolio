import { getPayload } from 'payload'

import config from '../payload.config'
import { env } from '../../lib/env'
import { seed } from './seed'

// `pnpm seed`: sample content for the development database. Never for the live site.
if (env.NODE_ENV === 'production') throw new Error('pnpm seed is for local databases only.')

const payload = await getPayload({ config })
const report = await seed(payload)
payload.logger.info(
  `Seed added ${report.projects} projects, ${report.writing} pieces of writing and ` +
    `${report.globals.length ? report.globals.join(', ') : 'no globals'}.`,
)
process.exit(0)
