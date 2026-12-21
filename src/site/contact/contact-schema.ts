import { z } from 'zod'

import { contactRules } from './contact-rules'

/** The body of POST /api/v1/contact. Unknown fields are rejected. */
export const contactSchema = z.strictObject({
  name: z.string().trim().min(1).max(contactRules.nameMax),
  email: z.string().trim().toLowerCase().max(contactRules.emailMax).pipe(z.email()),
  message: z.string().trim().min(1).max(contactRules.messageMax),
  /** Turnstile's token from the widget. */
  token: z.string().min(1).max(2048),
  /** Made by the form once per message, so a retry is stored once. */
  key: z.uuid(),
})

export type ContactInput = z.infer<typeof contactSchema>
