import type { GlobalConfig } from 'payload'

import { globalDefaults } from '../fields/global-defaults'

/** The resume page and preview. Skills come from Site settings, the PDF too. */
export const Resume: GlobalConfig = {
  slug: 'resume',
  label: 'Resume',
  admin: { group: 'Pages' },
  ...globalDefaults,
  fields: [
    { name: 'summary', type: 'textarea', required: true },
    {
      name: 'experience',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'role', type: 'text', required: true },
            { name: 'org', label: 'Company', type: 'text', required: true },
            {
              name: 'period',
              type: 'text',
              required: true,
              admin: { description: 'Example: 2024 – Present' },
            },
          ],
        },
        { name: 'points', type: 'array', fields: [{ name: 'text', type: 'textarea', required: true }] },
      ],
    },
    {
      name: 'education',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', label: 'Degree and subject', type: 'text', required: true },
            { name: 'org', label: 'School', type: 'text', required: true },
            { name: 'period', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
