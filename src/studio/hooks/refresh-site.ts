import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

import { env } from '../../lib/env'

/**
 * Marks every public page stale, so each is rebuilt with fresh content on its next visit. The whole
 * site, not single pages: every page carries the quick menu (all titles) and the header and footer
 * (site settings), so almost any change reaches every page, and rebuilding a small site is cheap.
 */
function refreshSite() {
  // Outside the Next.js server (seed script, tests) there are no built pages to refresh.
  if (!env.NEXT_RUNTIME) return
  revalidatePath('/', 'layout')
}

type Status = { _status?: 'draft' | 'published' | null }

/** After a save that changes what visitors see: a publish, an update to a live item, or an unpublish. */
export const refreshOnChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  const live = (doc as Status)._status === 'published' || (previousDoc as Status)?._status === 'published'
  // Autosave writes drafts every few seconds; visitors never see drafts, so nothing to refresh.
  if (live && req.query?.autosave !== 'true') refreshSite()
  return doc
}

/** After deleting an item that was live. */
export const refreshOnDelete: CollectionAfterDeleteHook = ({ doc }) => {
  if ((doc as Status)._status === 'published') refreshSite()
  return doc
}

/** Globals go live on save, so every save refreshes. */
export const refreshOnGlobalChange: GlobalAfterChangeHook = ({ doc }) => {
  refreshSite()
  return doc
}
