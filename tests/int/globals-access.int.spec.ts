import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { beforeAll, describe, expect, it } from 'vitest'

let payload: Payload

// Globals are single rows, so the test database keeps the last test values; nothing reads them.
describe('Settings and page texts', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  it('lets visitors read a global, and shows a saved change at once', async () => {
    await payload.updateGlobal({
      slug: 'about',
      data: { statement: 'Test statement.', highlight: 'Test words' },
    })
    const about = await payload.findGlobal({ slug: 'about', overrideAccess: false })
    expect(about.statement).toBe('Test statement.')
  })

  it('does not let visitors change a global', async () => {
    await expect(
      payload.updateGlobal({
        slug: 'site-settings',
        data: { name: 'Changed' } as never,
        overrideAccess: false,
      }),
    ).rejects.toThrow()
  })

  it('accepts a WhatsApp number only as digits with country code', async () => {
    const base = { name: 'Test', role: 'Test', summary: 'Test', description: 'Test' }
    await expect(
      payload.updateGlobal({ slug: 'site-settings', data: { ...base, whatsAppNumber: '+91 98765 43210' } }),
    ).rejects.toThrow()
    const saved = await payload.updateGlobal({
      slug: 'site-settings',
      data: { ...base, whatsAppNumber: '919876543210' },
    })
    expect(saved.whatsAppNumber).toBe('919876543210')
  })
})
