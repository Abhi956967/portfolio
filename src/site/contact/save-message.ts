import type { Payload } from 'payload'

import type { ContactInput } from './contact-schema'

/** Whether a message with this key is already stored (a double click or a retry). */
async function alreadySaved(payload: Payload, key: string): Promise<boolean> {
  const { totalDocs } = await payload.count({
    collection: 'messages',
    where: { idempotencyKey: { equals: key } },
  })
  return totalDocs > 0
}

/** The person's row, made on their first message; a new message marks it unread and not archived. */
async function upsertLead(payload: Payload, { name, email }: ContactInput, now: string) {
  const changes = { name, lastMessageAt: now, unread: true, archived: false }
  const { docs } = await payload.find({
    collection: 'leads',
    where: { contact: { equals: email } },
    limit: 1,
  })
  const existing = docs[0]
  if (existing) return payload.update({ collection: 'leads', id: existing.id, data: changes })
  return payload.create({ collection: 'leads', data: { ...changes, contact: email, source: 'form' } })
}

/**
 * Stores a contact form message under its sender. Safe to call twice with the same key: the second
 * call stores nothing. Returns the sender's id when this call stored it, otherwise null.
 */
export async function saveMessage(payload: Payload, input: ContactInput): Promise<number | null> {
  if (await alreadySaved(payload, input.key)) return null
  const now = new Date().toISOString()
  const lead = await upsertLead(payload, input, now)
  try {
    await payload.create({
      collection: 'messages',
      data: { lead: lead.id, direction: 'in', body: input.message, sentAt: now, idempotencyKey: input.key },
    })
    return lead.id
  } catch (error) {
    // Two copies at the same moment: the unique key let one in, and that is the one we wanted.
    if (await alreadySaved(payload, input.key)) return null
    throw error
  }
}
