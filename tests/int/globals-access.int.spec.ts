import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import type { About, SiteSetting } from '@/studio/payload-types'

let payload: Payload
let saved: { about: Omit<About, Stamp>; settings: Omit<SiteSetting, Stamp> }

type Stamp = 'id' | 'createdAt' | 'updatedAt'
/** A global's own fields, without the ones Payload sets. */
const fieldsOf = <T extends Partial<Record<Stamp, unknown>>>({
  id: _id,
  createdAt: _c,
  updatedAt: _u,
  ...fields
}: T) => fields

// Globals are single rows shared with the browser tests, so the sample values are put back afterwards.
describe('Settings and page texts', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    const [about, settings] = await Promise.all([
      payload.findGlobal({ slug: 'about', depth: 0 }),
      payload.findGlobal({ slug: 'site-settings', depth: 0 }),
    ])
    saved = { about: fieldsOf(about), settings: fieldsOf(settings) }
  })

  afterAll(async () => {
    await payload.updateGlobal({ slug: 'about', data: saved.about })
    await payload.updateGlobal({ slug: 'site-settings', data: saved.settings })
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
