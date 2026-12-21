import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

import { check, hit } from '@/server/rate-limit'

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
    expect(await check(payload, rule, ip)).toEqual({ allowed: true })
    expect((await hit(payload, rule, ip)).allowed).toBe(true)
    expect((await check(payload, rule, ip)).allowed).toBe(false)
    expect((await hit(payload, rule, ip)).allowed).toBe(false)
    expect((await hit(payload, rule, '203.0.113.51')).allowed).toBe(true)
  })

  it('stores a hash, never the address', async () => {
    const { rows } = await payload.db.drizzle.execute(
      `SELECT key FROM rate_limits WHERE key LIKE 'test-${run}:%'`,
    )
    expect(rows).toHaveLength(2)
    expect(JSON.stringify(rows)).not.toContain('203.0.113')
  })
})
