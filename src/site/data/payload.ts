import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Media } from '@/studio/payload-types'

/** The Payload client for reading Studio content (one shared instance per process). */
export const payload = () => getPayload({ config })

/**
 * True while the signed-in owner previews drafts: draft mode is on (only /preview turns it on, after
 * checking the Studio login) and the Studio login is still valid. Signing out ends the preview.
 */
export const isPreview = cache(async (): Promise<boolean> => {
  try {
    if (!(await draftMode()).isEnabled) return false
  } catch {
    return false // outside a request (build-time lists, scripts, tests) there is no draft mode
  }
  const client = await payload()
  const { user } = await client.auth({ headers: await headers() })
  return Boolean(user)
})

/**
 * How the site reads Studio. Visitors go through Studio's access rules, so drafts never reach a
 * page even though this code runs on the server. In preview the owner sees the latest drafts.
 */
export async function readAs() {
  return (await isPreview())
    ? ({ draft: true, overrideAccess: true } as const)
    : ({ overrideAccess: false } as const)
}

/**
 * Lists leave out items with no slug: the untitled drafts Studio's autosave makes when a new item
 * is opened. Only the owner's preview could show them, as empty cards.
 */
export const hasSlug = { slug: { exists: true } } as const

/** The file address of an uploaded picture, video or PDF, or null when there is none. */
export function fileUrl(media: number | Media | null | undefined): string | null {
  return typeof media === 'object' && media?.url ? media.url : null
}

/** The rows of a Studio list field without Payload's row ids; an empty list when nothing was added. */
export function rowsOf<Row extends { id?: string | null }>(
  rows: Row[] | null | undefined,
): Omit<Row, 'id'>[] {
  return (rows ?? []).map(({ id: _id, ...row }) => row)
}
