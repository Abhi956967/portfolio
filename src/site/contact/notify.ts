import type { Payload } from 'payload'

import { env } from '@/lib/env'

import type { ContactInput } from './contact-schema'

/** One line, for a subject: names can hold line breaks or runs of spaces. */
const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim()

/** To the owner: the whole message, with Reply-To set so a plain reply reaches the visitor. */
function ownerEmail(to: string, { name, email, message }: ContactInput, leadId: number) {
  const studioLink = new URL(`/studio/collections/leads/${leadId}`, env.NEXT_PUBLIC_SITE_URL).href
  return {
    to,
    replyTo: email,
    subject: `New message from ${oneLine(name)}`,
    text: `${name} <${email}> wrote through the contact form:\n\n${message}\n\nReply to this email to answer.\nIn Studio: ${studioLink}\n`,
  }
}

/**
 * To the visitor: a fixed note. It never repeats anything they typed, not even their name, so the
 * form cannot be used to send someone else a stranger's text (docs/PROJECT.md, decisions).
 */
function visitorEmail(to: string, replyTime: string | null | undefined) {
  const when = replyTime ? ` I usually reply ${replyTime.toLowerCase()}.` : ''
  return {
    to,
    subject: 'Thanks for your message',
    text: `Hello,\n\nThanks for writing. Your message reached me.${when}\n\nIf you did not write to me, you can ignore this email.\n\nAbhishek Maurya\n${env.NEXT_PUBLIC_SITE_URL}\n`,
  }
}

/**
 * Sends both emails after a message is stored. A failed email never fails the request: the message
 * is already safe in Studio. Failures are logged without addresses or text.
 */
export async function sendContactEmails(
  payload: Payload,
  input: ContactInput,
  leadId: number,
): Promise<void> {
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const emails = [visitorEmail(input.email, settings.replyTime)]
  if (settings.email) emails.push(ownerEmail(settings.email, input, leadId))
  else payload.logger.warn('Contact email to the owner skipped: no email in Site settings.')

  const results = await Promise.allSettled(emails.map((email) => payload.sendEmail(email)))
  for (const result of results) {
    if (result.status === 'rejected') payload.logger.error('A contact form email could not be sent.')
  }
}
