import config from '@payload-config'
import { getPayload } from 'payload'

import type { Media } from '@/studio/payload-types'

/** The Payload client for reading Studio content (one shared instance per process). */
export const payload = () => getPayload({ config })

/**
 * Every site read goes through Studio's access rules as a visitor, so drafts never reach a page
 * even though this code runs on the server.
 */
export const asVisitor = { overrideAccess: false } as const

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
