import type { TextField } from 'payload'

import { slugify } from '@/lib/slugify'

/**
 * The item's web address (`/projects/<slug>`). Filled from the title when left empty, always cleaned
 * to lower-case words and dashes, and unique so two items never share an address. Not marked
 * required, so the Studio form lets it stay empty; the hook always fills it from the title.
 */
export const slugField: TextField = {
  name: 'slug',
  type: 'text',
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'The web address. Left empty, it is made from the title.',
  },
  hooks: {
    // Autosave makes an untitled draft as soon as a new item opens; it keeps no slug (null, not
    // ''), so several untitled drafts never clash on the unique index.
    beforeValidate: [({ value, data }) => slugify(String(value || data?.title || '')) || null],
  },
}
