import { describe, expect, it } from 'vitest'

import { clientIp, judge } from '@/server/rate-limit'

const rule = { name: 'test', limit: 5, windowMs: 60_000 }
const windowStart = 60_000 * 1000
const at = (seconds: number) => windowStart + seconds * 1000

describe('judge', () => {
  it('allows up to the limit and blocks the next one', () => {
    expect(judge({ current: 5, previous: 0 }, rule, at(0))).toEqual({ allowed: true })
    expect(judge({ current: 6, previous: 0 }, rule, at(0)).allowed).toBe(false)
  })

  it('counts a request not yet stored when asked about one more', () => {
    expect(judge({ current: 4, previous: 0 }, rule, at(0), 1)).toEqual({ allowed: true })
    expect(judge({ current: 5, previous: 0 }, rule, at(0), 1).allowed).toBe(false)
  })

  it('weighs the previous window by how much of it still overlaps', () => {
    // Half way through: 2 + 8 × 0.5 = 6, over 5.
    expect(judge({ current: 2, previous: 8 }, rule, at(30)).allowed).toBe(false)
    // Three quarters through: 2 + 8 × 0.25 = 4.
    expect(judge({ current: 2, previous: 8 }, rule, at(45))).toEqual({ allowed: true })
  })

  it('says how long until one more request fits', () => {
    // In this window, once the previous count has faded enough: 3 + 8 × 0.25 = 5 at 45 s.
    expect(judge({ current: 2, previous: 8 }, rule, at(30))).toEqual({
      allowed: false,
      retryAfterSeconds: 15,
    })
    // In the next window: 1 + 6 × (1 − ⅓) = 5, a third of the way in, so 60 + 20 s.
    expect(judge({ current: 6, previous: 0 }, rule, at(0))).toEqual({ allowed: false, retryAfterSeconds: 80 })
  })
})

describe('clientIp', () => {
  it('takes the first address the host forwarded', () => {
    expect(clientIp(new Headers({ 'x-forwarded-for': '203.0.113.9, 10.0.0.1' }))).toBe('203.0.113.9')
    expect(clientIp(new Headers({ 'x-real-ip': '203.0.113.7' }))).toBe('203.0.113.7')
  })

  it('returns null for calls from server code', () => {
    expect(clientIp(new Headers())).toBeNull()
  })
})
