import config from '@payload-config'
import { getPayload } from 'payload'

import { type ErrorCode, errorResponse, jsonResponse, newRequestId, readJson } from '@/server/http'
import { clientIp, hit, limits } from '@/server/rate-limit'
import { isHuman } from '@/server/spam-check'

import { contactSchema } from './contact-schema'
import { sendContactEmails } from './notify'
import { saveMessage } from './save-message'

const MAX_BODY_BYTES = 64 * 1024

/**
 * POST /api/v1/contact (docs/tech.md, "API"): read and validate the body, apply the per-IP limit,
 * check Turnstile, store the message, then email the owner and the visitor. Cheap checks run first;
 * Cloudflare is asked last.
 */
export async function postContact(request: Request): Promise<Response> {
  const requestId = newRequestId()
  const fail = (code: ErrorCode, message: string) => errorResponse(code, message, requestId)

  const body = await readJson(request, MAX_BODY_BYTES)
  if (body === null) return fail('payload_too_large', 'The message is too long.')
  if (body === undefined) return fail('bad_request', 'The request was not valid JSON.')
  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) return fail('validation_failed', 'Please check your name, email and message.')

  const payload = await getPayload({ config })
  const ip = clientIp(request.headers)
  const verdict = await hit(payload, limits.contact, ip ?? 'unknown')
  if (!verdict.allowed) {
    const minutes = Math.ceil(verdict.retryAfterSeconds / 60)
    return errorResponse('rate_limited', `Too many messages. Try again in ${minutes} minutes.`, requestId, {
      'Retry-After': String(verdict.retryAfterSeconds),
    })
  }

  try {
    if (!(await isHuman(parsed.data.token, ip))) {
      return fail('forbidden', 'The spam check did not pass. Please try again.')
    }
  } catch {
    return fail('unavailable', 'The spam check is not answering. Please try again in a minute.')
  }

  // A retry of a stored message sends nothing again.
  const leadId = await saveMessage(payload, parsed.data)
  if (leadId !== null) await sendContactEmails(payload, parsed.data, leadId)
  return jsonResponse({ ok: true, requestId }, 201, requestId)
}
