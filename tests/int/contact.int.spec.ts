import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { postContact } from '@/site/contact/contact-route'

// Uses Cloudflare's always-pass Turnstile test keys from .env, so it needs the internet.
let payload: Payload
const domain = `${Date.now().toString(36)}.contact-test.example`
const email = `priya@${domain}`
// A fresh address per run: the 5-an-hour limit remembers earlier runs.
const runIp = `203.0.113.${Date.now() % 250}`

function send(body: unknown, ip = runIp) {
  return postContact(
    new Request('http://localhost/api/v1/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  )
}
const message = (text: string) => ({
  name: 'Priya S.',
  email,
  message: text,
  token: 'XXXX.DUMMY.TOKEN.XXXX',
  key: crypto.randomUUID(),
})
const leadsHere = () => payload.find({ collection: 'leads', where: { contact: { like: domain } }, depth: 0 })
const messagesHere = async () => {
  const { docs } = await leadsHere()
  return payload.find({
    collection: 'messages',
    where: { lead: { in: docs.map((d) => d.id) } },
    sort: 'sentAt',
  })
}

describe('POST /api/v1/contact', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    const { docs } = await leadsHere()
    const ids = docs.map((d) => d.id)
    await payload.delete({ collection: 'messages', where: { lead: { in: ids } } })
    await payload.delete({ collection: 'leads', where: { id: { in: ids } } })
  })

  it('stores the sender and the message, with a request id', async () => {
    const response = await send(message('Can we talk this week?'))
    expect(response.status).toBe(201)
    expect(response.headers.get('X-Request-Id')).toMatch(/^req_/)
    const { docs } = await leadsHere()
    expect(docs).toHaveLength(1)
    expect(docs[0]).toMatchObject({ name: 'Priya S.', contact: email, unread: true, source: 'form' })
  })

  it('stores a retry with the same key once, and a new message under the same person', async () => {
    const retry = message('Sent twice by a double click.')
    expect((await send(retry)).status).toBe(201)
    expect((await send(retry)).status).toBe(201)
    expect((await leadsHere()).docs).toHaveLength(1)
    expect((await messagesHere()).docs.map((m) => m.body)).toEqual([
      'Can we talk this week?',
      'Sent twice by a double click.',
    ])
  })

  it('answers bad input with the shared error shape', async () => {
    const bad = await send({ ...message('x'), email: 'nope' })
    expect(bad.status).toBe(422)
    expect(await bad.json()).toMatchObject({ error: { code: 'validation_failed' } })
    expect((await send('not json')).status).toBe(400)
    expect((await send({ ...message('x'.repeat(70_000)) })).status).toBe(413)
  })

  it('allows 5 messages an hour from one address, then answers 429 with Retry-After', async () => {
    const ip = `198.51.100.${(Date.now() + 1) % 250}`
    for (let i = 0; i < 5; i++) expect((await send(message(`Limit ${i}`), ip)).status).toBe(201)
    const blocked = await send(message('One too many'), ip)
    expect(blocked.status).toBe(429)
    expect(Number(blocked.headers.get('Retry-After'))).toBeGreaterThan(0)
  })
})
