import { describe, expect, it } from 'vitest'

import { envSchema } from '@/lib/env'

const good = {
  DATABASE_URL: 'postgresql://u:p@127.0.0.1:5434/db',
  PAYLOAD_SECRET: 'x'.repeat(32),
  TURNSTILE_SITE_KEY: 'site-key',
  TURNSTILE_SECRET_KEY: 'secret-key',
}

describe('env', () => {
  it('accepts a valid set and fills defaults', () => {
    const r = envSchema.parse(good)
    expect(r.NEXT_PUBLIC_SITE_URL).toBe('http://localhost:3000')
  })

  it('rejects a short secret', () => {
    expect(envSchema.safeParse({ ...good, PAYLOAD_SECRET: 'short' }).success).toBe(false)
  })

  it('rejects a non-Postgres database URL', () => {
    expect(envSchema.safeParse({ ...good, DATABASE_URL: 'mongodb://127.0.0.1/db' }).success).toBe(false)
  })
})
