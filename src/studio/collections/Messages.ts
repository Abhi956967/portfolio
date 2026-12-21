import type { CollectionConfig } from 'payload'

import { isOwner } from '../access/is-owner'

/** Every message, newest first (Inbox › Messages). Created only by the contact form's server code. */
export const Messages: CollectionConfig = {
  slug: 'messages',
  admin: {
    group: 'Inbox',
    useAsTitle: 'body',
    defaultColumns: ['body', 'lead', 'sentAt'],
  },
  defaultSort: '-sentAt',
  access: { create: () => false, read: isOwner, update: isOwner, delete: isOwner },
  fields: [
    { name: 'lead', label: 'From', type: 'relationship', relationTo: 'leads', required: true, index: true },
    {
      name: 'direction',
      type: 'select',
      required: true,
      defaultValue: 'in',
      options: [
        { label: 'Received', value: 'in' },
        { label: 'Sent', value: 'out' },
      ],
    },
    { name: 'body', label: 'Message', type: 'textarea', required: true },
    { name: 'sentAt', label: 'Sent', type: 'date', required: true, index: true },
    {
      // Sent by the form with each message, so a double click or a retry is stored once.
      name: 'idempotencyKey',
      type: 'text',
      unique: true,
      admin: { readOnly: true, position: 'sidebar' },
    },
  ],
}
