import payloadConfig from '@payload-config'
import { NextResponse, type NextRequest } from 'next/server'
import { getPayload } from 'payload'

import { errorResponse, newRequestId } from './server/http'
import { clientIp, hit, limits } from './server/rate-limit'

/**
 * 120 requests a minute per IP under /api (docs/tech.md, "Rate limits and security"). Image files
 * are left out: one page asks for many, and so does the image optimizer. Only over the limit do we
 * check the session, so the owner's Studio work (autosave, lists, preview) never trips it and
 * normal requests cost one database query.
 */
export async function proxy(request: NextRequest) {
  const ip = clientIp(request.headers)
  if (!ip) return NextResponse.next()
  const payload = await getPayload({ config: payloadConfig })
  const verdict = await hit(payload, limits.api, ip)
  if (verdict.allowed) return NextResponse.next()
  const { user } = await payload.auth({ headers: request.headers })
  if (user) return NextResponse.next()
  return errorResponse('rate_limited', 'Too many requests. Try again in a minute.', newRequestId(), {
    'Retry-After': String(verdict.retryAfterSeconds),
  })
}

export const config = { matcher: '/api/((?!media/file/).*)' }
