import type { GlobalConfig } from 'payload'

import { globalDefaults } from '../fields/global-defaults'

/** The About section on Home: statement, three columns and the career path. */
export const About: GlobalConfig = {
  slug: 'about',
  label: 'About',
  admin: { group: 'Pages' },
  ...globalDefaults,
  fields: [
    { name: 'statement', type: 'textarea', required: true },
    {
      name: 'highlight',
      type: 'text',
      required: true,
      admin: { description: 'The gold words that end the statement.' },
    },
    {
      name: 'columns',
      type: 'array',
      maxRows: 3,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea', required: true },
      ],
    },
    {
      name: 'path',
      label: 'Career path',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'when', type: 'text', required: true, admin: { width: '25%' } },
            { name: 'what', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
