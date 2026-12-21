import { BlocksFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import type { Block, CollectionConfig } from 'payload'

import { isOwner } from '../access/is-owner'
import { publishedOnly } from '../access/published-only'
import { coverOptions, draftVersions } from '../fields/options'
import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'
import { refreshOnChange, refreshOnDelete } from '../hooks/refresh-site'
import { previewButton } from '../preview'

/** The three extra pieces an article page shows besides normal text. */
const bodyBlocks: Block[] = [
  {
    slug: 'callout',
    fields: [
      { name: 'title', type: 'text', required: true, admin: { description: 'Short, for example "Fix."' } },
      { name: 'text', type: 'textarea', required: true },
    ],
  },
  { slug: 'code', fields: [{ name: 'code', type: 'code', required: true }] },
  {
    slug: 'videoClip',
    labels: { singular: 'Video clip', plural: 'Video clips' },
    fields: [
      { name: 'video', type: 'upload', relationTo: 'media' },
      { name: 'caption', type: 'text', required: true },
    ],
  },
]

/**
 * Rich text for the body: the standard tools, headings limited to H2 and H3 (H2s make the table of
 * contents), and the extra blocks above.
 */
const bodyEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter((feature) => feature.key !== 'heading'),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
    BlocksFeature({ blocks: bodyBlocks }),
  ],
})

/** Articles, short notes and video posts. */
export const Writing: CollectionConfig = {
  slug: 'writing',
  labels: { singular: 'Writing', plural: 'Writing' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'topic', 'publishedAt', '_status'],
    group: 'Content',
    preview: previewButton('writing'),
  },
  defaultSort: '-publishedAt',
  access: { read: publishedOnly, create: isOwner, update: isOwner, delete: isOwner, readVersions: isOwner },
  versions: draftVersions,
  hooks: { afterChange: [refreshOnChange], afterDelete: [refreshOnDelete] },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      maxLength: 160,
      admin: { description: 'One sentence for cards, search results and the top of the page.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'kind',
          type: 'select',
          required: true,
          defaultValue: 'Article',
          options: ['Article', 'Note', 'Video'],
        },
        {
          name: 'topic',
          type: 'select',
          required: true,
          options: ['Voice', 'Evals', 'RAG', 'Speed', 'Career'],
        },
        { name: 'cover', type: 'select', required: true, defaultValue: 'rings', options: coverOptions },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'tags',
          type: 'text',
          admin: { description: 'Separated by " · ". Example: Voice · Telephony' },
        },
        { name: 'minutes', label: 'Read minutes', type: 'number', required: true, min: 1, max: 120 },
      ],
    },
    { name: 'body', type: 'richText', editor: bodyEditor },
    {
      name: 'project',
      label: 'Related case study',
      type: 'relationship',
      relationTo: 'projects',
      admin: { description: 'Linked at the end of the article.' },
    },
    {
      name: 'publishedAt',
      label: 'Date',
      type: 'date',
      required: true,
      defaultValue: () => new Date(),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show on Home under Engineering notes.' },
    },
    slugField,
    seoField,
  ],
}
