import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import { hit, refund } from '@/server/rate-limit'

let payload: Payload
// A fresh rule name and address per run, so rows from earlier runs never count.
const run = Date.now().toString(36)
const rule = { name: `test-${run}`, limit: 2, windowMs: 60_000 }
const ip = '203.0.113.50'

describe('rate limiter in Postgres', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  it('allows the limit, then blocks that address only', async () => {
    expect((await hit(payload, rule, ip)).allowed).toBe(true)
    expect((await hit(payload, rule, ip)).allowed).toBe(true)
    expect((await hit(payload, rule, ip)).allowed).toBe(false)
    expect((await hit(payload, rule, '203.0.113.51')).allowed).toBe(true)
  })

  it('lets only the limit through when requests arrive at the same time', async () => {
    const verdicts = await Promise.all(
      Array.from({ length: 10 }, () => hit(payload, { ...rule, name: `${rule.name}-parallel` }, ip)),
    )
    expect(verdicts.filter((v) => v.allowed)).toHaveLength(rule.limit)
  })

  it('a refund gives one request back', async () => {
    const refunded = { ...rule, name: `${rule.name}-refund` }
    const now = Date.now()
    await hit(payload, refunded, ip, now)
    await hit(payload, refunded, ip, now)
    await refund(payload, refunded, ip, now)
    expect((await hit(payload, refunded, ip, now)).allowed).toBe(true)
    expect((await hit(payload, refunded, ip, now)).allowed).toBe(false)
  })

  it('stores a hash, never the address', async () => {
    const { rows } = await payload.db.drizzle.execute(
      `SELECT key FROM rate_limits WHERE key LIKE 'test-${run}%'`,
    )
    expect(rows).toHaveLength(4)
    expect(JSON.stringify(rows)).not.toContain('203.0.113')
  })
})
