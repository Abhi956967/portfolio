import { randomUUID } from 'node:crypto'

/** docs/tech.md, "API": one error shape, and X-Request-Id on every response. */
export type ErrorCode =
  'bad_request' | 'forbidden' | 'payload_too_large' | 'validation_failed' | 'rate_limited' | 'unavailable'

const statusOf: Record<ErrorCode, number> = {
  bad_request: 400,
  forbidden: 403,
  payload_too_large: 413,
  validation_failed: 422,
  rate_limited: 429,
  unavailable: 503,
}

export const newRequestId = () => `req_${randomUUID().replaceAll('-', '').slice(0, 16)}`

export function jsonResponse(body: unknown, status: number, requestId: string, headers: HeadersInit = {}) {
  return Response.json(body, { status, headers: { ...headers, 'X-Request-Id': requestId } })
}

export function errorResponse(
  code: ErrorCode,
  message: string,
  requestId: string,
  headers: HeadersInit = {},
) {
  return jsonResponse({ error: { code, message, requestId } }, statusOf[code], requestId, headers)
}

/** Reads a JSON body of at most `maxBytes`; `null` when too big, `undefined` when not JSON. */
export async function readJson(request: Request, maxBytes: number): Promise<unknown> {
  const text = await request.text()
  if (new TextEncoder().encode(text).length > maxBytes) return null
  try {
    return JSON.parse(text) as unknown
  } catch {
    return undefined
  }
}
