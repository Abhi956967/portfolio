import type { GlobalConfig } from 'payload'

import { globalDefaults } from '../fields/global-defaults'

/** Details shown across the whole site: who, status, how to reach me, the resume file and skills. */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { group: 'Settings' },
  ...globalDefaults,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'About me',
          fields: [
            { name: 'name', type: 'text', required: true },
            {
              name: 'role',
              type: 'text',
              required: true,
              admin: { description: 'Header and share images.' },
            },
            {
              name: 'summary',
              type: 'text',
              required: true,
              admin: { description: 'One line in the footer.' },
            },
            {
              name: 'description',
              type: 'textarea',
              required: true,
              maxLength: 160,
              admin: { description: 'Search and share text for Home and pages without their own.' },
            },
            {
              name: 'photo',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Home, At a glance.' },
            },
          ],
        },
        {
          label: 'Status',
          fields: [
            { name: 'openToWork', label: 'Open to work', type: 'checkbox', defaultValue: true },
            {
              name: 'statusText',
              type: 'text',
              defaultValue: 'Open to work',
              admin: {
                condition: (data) => Boolean(data?.openToWork),
                description: 'The green badge in the header.',
              },
            },
            { name: 'replyTime', type: 'text', admin: { description: 'Example: Within a day' } },
            {
              name: 'openTo',
              type: 'text',
              admin: { description: 'Example: Full-time roles, FDE projects' },
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            { name: 'email', type: 'email' },
            { name: 'linkedIn', label: 'LinkedIn', type: 'text', admin: { description: 'Full address.' } },
            { name: 'gitHub', label: 'GitHub', type: 'text', admin: { description: 'Full address.' } },
            {
              name: 'whatsAppNumber',
              label: 'WhatsApp number',
              type: 'text',
              validate: (value: string | null | undefined) =>
                !value || /^\d{8,15}$/.test(value) || 'Digits only, with country code. Example: 919876543210',
              admin: {
                description: 'Digits only, with country code. Empty: the button opens only the panel.',
              },
            },
            { name: 'whatsAppMessage', label: 'WhatsApp message', type: 'textarea' },
          ],
        },
        {
          label: 'Resume and skills',
          fields: [
            {
              name: 'resumePdf',
              label: 'Resume PDF',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Empty: Download PDF says "coming soon".' },
            },
            {
              name: 'skillGroups',
              type: 'array',
              admin: { description: 'Home Skills section and the resume.' },
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'items', type: 'text', hasMany: true, required: true },
              ],
            },
          ],
        },
      ],
    },
  ],
}
