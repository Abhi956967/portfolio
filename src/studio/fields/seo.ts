import type { GroupField } from 'payload'

/** Optional search and share text. Left empty, the page uses its title and summary. */
export const seoField: GroupField = {
  name: 'seo',
  label: 'Search and sharing',
  type: 'group',
  admin: { position: 'sidebar' },
  fields: [
    { name: 'title', type: 'text', maxLength: 70, admin: { description: 'Instead of the title.' } },
    {
      name: 'description',
      type: 'textarea',
      maxLength: 160,
      admin: { description: 'Instead of the summary.' },
    },
  ],
}
