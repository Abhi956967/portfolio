import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'

import { payload } from '@/site/data/payload'

/** Only a path on this site, so the preview link can never send anyone elsewhere. */
const sitePath = (path: string | null) => (path?.startsWith('/') && !path.startsWith('//') ? path : '/')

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
