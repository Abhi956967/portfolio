import type { CollectionConfig } from 'payload'

import { isOwner } from '../access/is-owner'
import { publishedOnly } from '../access/published-only'
import { coverOptions, draftVersions } from '../fields/options'
import { seoField } from '../fields/seo'
import { slugField } from '../fields/slug'
import { refreshOnChange, refreshOnDelete } from '../hooks/refresh-site'
import { previewButton } from '../preview'
import { statFields } from '../fields/stat'

/**
 * A project and its case study. The case study has one part per section of the page in the
 * mock-up (facts, problem, how it works, what broke, results), so the page always keeps its layout.
 */
export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'kind', 'year', 'featured', '_status', 'updatedAt'],
    group: 'Content',
    preview: previewButton('projects'),
  },
  defaultSort: '-year',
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
      admin: { description: 'One sentence for cards and search results.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'kind', type: 'select', required: true, options: ['Voice', 'Chat', 'RAG', 'Automation'] },
        { name: 'year', type: 'number', required: true, min: 2015, max: 2100 },
        { name: 'cover', type: 'select', required: true, defaultValue: 'rings', options: coverOptions },
      ],
    },
    {
      name: 'tags',
      type: 'text',
      required: true,
      admin: { description: 'Tools, separated by " · ". Example: Python · STT / TTS · LLM' },
    },
    {
      name: 'demoVideo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'A short MP4. Until it is uploaded, planned chapters show a "coming soon" player.',
      },
    },
    {
      name: 'demoLength',
      label: 'Planned demo length (seconds)',
      type: 'number',
      min: 10,
      admin: { description: 'Places the chapter marks until the video exists; then its own length is used.' },
    },
    {
      name: 'demoChapters',
      type: 'array',
      admin: {
        description:
          'Marks on the player. With chapters or a video the case study gets a demo section; the Home demo uses them too.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'at', label: 'Starts at (seconds)', type: 'number', required: true, min: 0 },
            { name: 'title', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show on Home under Selected work.' },
    },
    {
      name: 'visual',
      type: 'select',
      options: ['voice', 'doc', 'chat'],
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data?.featured),
        description: 'The small live picture on the Home card.',
      },
    },
    {
      name: 'metrics',
      type: 'text',
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data?.featured),
        description: 'One line under the Home card.',
      },
    },
    slugField,
    seoField,
    {
      name: 'caseStudy',
      type: 'group',
      fields: [
        { name: 'lede', type: 'textarea', admin: { description: 'The opening paragraph under the title.' } },
        { name: 'facts', type: 'array', maxRows: 4, fields: statFields },
        {
          name: 'problem',
          type: 'group',
          fields: [
            { name: 'statement', type: 'textarea' },
            {
              name: 'points',
              type: 'array',
              maxRows: 3,
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          name: 'steps',
          label: 'How it works',
          type: 'array',
          maxRows: 8,
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'text', type: 'textarea', required: true },
            { name: 'tags', type: 'text' },
          ],
        },
        {
          name: 'broke',
          label: 'What broke',
          labels: { singular: 'Problem', plural: 'Problems' },
          type: 'array',
          maxRows: 6,
          fields: [
            { name: 'problem', type: 'text', required: true },
            { name: 'detail', type: 'text' },
            { name: 'found', label: 'How I found it', type: 'textarea', required: true },
            { name: 'fix', label: 'The fix', type: 'textarea', required: true },
          ],
        },
        { name: 'results', type: 'array', maxRows: 4, fields: statFields },
        {
          name: 'resultNote',
          type: 'text',
          admin: { description: 'Example: Measured after 6 weeks in production.' },
        },
      ],
    },
  ],
}
