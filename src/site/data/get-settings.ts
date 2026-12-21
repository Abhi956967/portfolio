import type { GlobalSlug } from 'payload'
import { cache } from 'react'

import type { Config } from '@/studio/payload-types'

import { readAs, payload } from './payload'

/** One Studio global (site settings or a page's texts), read once per request or build. */
const getGlobal = <S extends GlobalSlug>(slug: S) =>
  cache(async () => {
    const client = await payload()
    return client.findGlobal({ slug, depth: 1, ...(await readAs()) }) as Promise<Config['globals'][S]>
  })

export const getSettings = getGlobal('site-settings')
export const getHome = getGlobal('home')
export const getAbout = getGlobal('about')
export const getResume = getGlobal('resume')
