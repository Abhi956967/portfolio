import { env } from '../lib/env'

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

/**
 * Asks Cloudflare Turnstile whether the form was sent by a person. Throws when Cloudflare cannot be
 * reached, so the caller can answer "try again" instead of letting the message through unchecked.
 */
export async function isHuman(token: string, ip: string | null): Promise<boolean> {
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token })
  if (ip) body.set('remoteip', ip)
  const response = await fetch(VERIFY_URL, { method: 'POST', body, signal: AbortSignal.timeout(10_000) })
  if (!response.ok) throw new Error(`Turnstile answered ${response.status}`)
  const result = (await response.json()) as { success?: boolean }
  return result.success === true
}
