import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  // Pictures, the resume PDF, and short MP4 demo clips for v1 (Bunny Stream takes over video in v2).
  upload: { mimeTypes: ['image/*', 'application/pdf', 'video/mp4'] },
}
