import type { CollectionConfig } from 'payload'

import { isOwner } from '../access/is-owner'

/**
 * One row per person who wrote in, shown in Studio as Inbox › Contacts; their messages are listed
 * inside. Created only by the contact form's server code, never through the API.
 */
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Contact', plural: 'Contacts' },
  admin: {
    group: 'Inbox',
    useAsTitle: 'name',
    defaultColumns: ['name', 'contact', 'unread', 'isLead', 'lastMessageAt'],
    listSearchableFields: ['name', 'contact'],
  },
  defaultSort: '-lastMessageAt',
  access: { create: () => false, read: isOwner, update: isOwner, delete: isOwner },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'contact',
      type: 'text',
      required: true,
      unique: true,
      admin: { description: 'Email address, stored in lower case.' },
    },
    {
      name: 'source',
      type: 'select',
      required: true,
      defaultValue: 'form',
      options: [{ label: 'Contact form', value: 'form' }],
    },
    {
      type: 'row',
      fields: [
        { name: 'unread', type: 'checkbox', defaultValue: true },
        { name: 'isLead', label: 'Is a lead', type: 'checkbox', defaultValue: false },
        { name: 'archived', type: 'checkbox', defaultValue: false },
      ],
    },
    { name: 'lastMessageAt', label: 'Last message', type: 'date', required: true, index: true },
    {
      name: 'messages',
      type: 'join',
      collection: 'messages',
      on: 'lead',
      defaultSort: '-sentAt',
      admin: { defaultColumns: ['body', 'sentAt'] },
    },
  ],
}
