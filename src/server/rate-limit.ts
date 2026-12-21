import { createHmac } from 'node:crypto'

import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

import { env } from '../lib/env'

/**
 * Sliding-window rate limits stored in Postgres (docs/tech.md, "Rate limits and security").
 * Each key keeps a count for the current window and the one before; the estimate weighs the old
 * count by how much of it still overlaps the last `windowMs`. One query reads and bumps, so
 * parallel requests are each counted before any is let through.
 */
export type Rule = { name: string; limit: number; windowMs: number }
export type Verdict = { allowed: true } | { allowed: false; retryAfterSeconds: number }
type Counts = { current: number; previous: number }

const MINUTE = 60_000
export const limits = {
  /** Wrong Studio sign-ins per IP (the account itself also locks after 5). */
  login: { name: 'login', limit: 5, windowMs: 15 * MINUTE },
  /** Contact form messages per IP. */
  contact: { name: 'contact', limit: 5, windowMs: 60 * MINUTE },
  /** Any request under /api except image files; the signed-in owner is never held back. */
  api: { name: 'api', limit: 120, windowMs: MINUTE },
} satisfies Record<string, Rule>

/** Rows older than this are deleted; it must be longer than two of the longest window. */
const KEEP_MS = 2 * 24 * 60 * MINUTE

/** The visitor's IP. The host must set X-Forwarded-For itself (checked in phase 6). */
export function clientIp(headers: Headers): string | null {
  const ip = headers.get('x-forwarded-for')?.split(',')[0]?.trim() || headers.get('x-real-ip')
  return ip || null
}

/** Never store the raw IP: a keyed hash is enough to count. */
const keyFor = (rule: Rule, ip: string) =>
  `${rule.name}:${createHmac('sha256', env.PAYLOAD_SECRET).update(ip).digest('hex').slice(0, 32)}`

function windowsAt(rule: Rule, now: number) {
  const start = now - (now % rule.windowMs)
  return { start, previous: start - rule.windowMs, elapsed: (now - start) / rule.windowMs }
}

/**
 * Whether the counts so far fit within the rule. The previous window counts only for the part of
 * it that still falls in the last `windowMs`.
 */
export function judge({ current, previous }: Counts, rule: Rule, now: number): Verdict {
  const { elapsed } = windowsAt(rule, now)
  if (current + previous * (1 - elapsed) <= rule.limit) return { allowed: true }
  return { allowed: false, retryAfterSeconds: secondsUntilRoom({ current, previous }, rule, elapsed) }
}

/**
 * When one more request would fit: later in this window, as the previous count fades, or in the
 * next window, once this window's count has faded enough. Times are fractions of a window.
 */
function secondsUntilRoom({ current, previous }: Counts, rule: Rule, elapsed: number): number {
  const room = rule.limit - current - 1
  const at = room >= 0 && previous > 0 ? 1 - room / previous : 2 - (rule.limit - 1) / current
  // Round to whole milliseconds first, so float noise (80.0000001 s) does not add a second.
  const waitMs = Math.round((at - elapsed) * rule.windowMs)
  return Math.max(1, Math.ceil(waitMs / 1000))
}

const db = (payload: Payload) => payload.db.drizzle
const toCounts = (row: Record<string, unknown> | undefined): Counts => ({
  current: Number(row?.current ?? 0),
  previous: Number(row?.previous ?? 0),
})

/** Counts one request against the rule and says whether it is allowed. */
export async function hit(payload: Payload, rule: Rule, ip: string, now = Date.now()): Promise<Verdict> {
  const key = keyFor(rule, ip)
  const { start, previous } = windowsAt(rule, now)
  const { rows } = await db(payload).execute(sql`
    WITH cleanup AS (DELETE FROM rate_limits WHERE start < ${now - KEEP_MS}),
    bump AS (
      INSERT INTO rate_limits (key, start, count) VALUES (${key}, ${start}, 1)
      ON CONFLICT (key, start) DO UPDATE SET count = rate_limits.count + 1
      RETURNING count
    )
    SELECT (SELECT count FROM bump) AS current,
      (SELECT count FROM rate_limits WHERE key = ${key} AND start = ${previous}) AS previous`)
  return judge(toCounts(rows[0]), rule, now)
}

/**
 * Takes back one request counted by `hit` at time `at`, for a request that turned out fine
 * (a correct sign-in). Counting first and refunding later keeps parallel requests from all
 * slipping through before any of them is counted.
 */
export async function refund(payload: Payload, rule: Rule, ip: string, at: number): Promise<void> {
  const { start } = windowsAt(rule, at)
  await db(payload).execute(sql`
    UPDATE rate_limits SET count = count - 1
    WHERE key = ${keyFor(rule, ip)} AND start = ${start} AND count > 0`)
}
