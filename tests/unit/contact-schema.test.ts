import { describe, expect, it } from 'vitest'

import { contactSchema } from '@/site/contact/contact-schema'

const good = {
  name: '  Priya S.  ',
  email: ' Priya.S@Example.com ',
  message: ' Can we talk this week? ',
  token: 'XXXX.DUMMY.TOKEN.XXXX',
  key: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
}

describe('contactSchema', () => {
  it('trims the text and stores the email in lower case', () => {
    const r = contactSchema.parse(good)
    expect(r).toMatchObject({
      name: 'Priya S.',
      email: 'priya.s@example.com',
      message: 'Can we talk this week?',
    })
  })

  it('rejects empty, too long or malformed fields', () => {
    expect(contactSchema.safeParse({ ...good, name: '   ' }).success).toBe(false)
    expect(contactSchema.safeParse({ ...good, email: 'not-an-email' }).success).toBe(false)
    expect(contactSchema.safeParse({ ...good, message: 'x'.repeat(4001) }).success).toBe(false)
    expect(contactSchema.safeParse({ ...good, key: 'not-a-uuid' }).success).toBe(false)
  })

  it('rejects fields it does not know', () => {
    expect(contactSchema.safeParse({ ...good, admin: true }).success).toBe(false)
  })
})
