import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'

import { payload } from '@/site/data/payload'

const SELF = 'http://site.invalid'

/**
 * Only a path on this site, so the preview link can never send anyone elsewhere. The path is read
 * the way a browser reads it (`/\evil.com` and `//evil.com` both mean another site), and anything
 * that leaves this site becomes the home page.
 */
export function sitePath(path: string | null): string {
  if (!path?.startsWith('/')) return '/'
  const url = new URL(path, SELF)
  return url.origin === SELF ? `${url.pathname}${url.search}${url.hash}` : '/'
}

/** GET /preview?path=…: for the signed-in owner, turns on draft mode and opens the page. */
export async function enterPreview(request: Request) {
  const path = sitePath(new URL(request.url).searchParams.get('path'))
  const client = await payload()
  const { user } = await client.auth({ headers: await headers() })
  if (!user) return new Response('Sign in to Studio to preview drafts.', { status: 401 })
  ;(await draftMode()).enable()
  redirect(path)
}

/** GET /preview/exit?path=…: back to the published site on the same page. */
export async function exitPreview(request: Request) {
  ;(await draftMode()).disable()
  redirect(sitePath(new URL(request.url).searchParams.get('path')))
}
