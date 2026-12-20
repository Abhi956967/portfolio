import type { Field, GlobalConfig } from 'payload'

import { globalDefaults } from '../fields/global-defaults'
import { statFields } from '../fields/stat'

/** A tab of the Home form with one group named after a Home section. */
const sectionTab = (label: string, name: string, fields: Field[]) => ({
  label,
  fields: [{ name, type: 'group' as const, label: false as const, fields }],
})

/** Texts and numbers of the Home sections. Projects and writing on Home come from their own lists. */
export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home page',
  admin: { group: 'Pages' },
  ...globalDefaults,
  fields: [
    {
      type: 'tabs',
      tabs: [
        sectionTab('Hero', 'hero', [
          { name: 'eyebrow', type: 'text', required: true },
          {
            name: 'lines',
            label: 'Headline lines',
            type: 'text',
            hasMany: true,
            required: true,
            maxRows: 3,
            admin: { description: 'One entry per line; the last line gets the gold shine.' },
          },
          { name: 'lede', type: 'textarea', required: true },
          { name: 'agentLabel', label: 'Call screen label', type: 'text' },
          {
            name: 'call',
            label: 'Sample call',
            labels: { singular: 'Line', plural: 'Lines' },
            type: 'array',
            admin: { description: 'Loops three lines at a time on the call screen.' },
            fields: [
              {
                type: 'row',
                fields: [
                  {
                    name: 'who',
                    type: 'select',
                    required: true,
                    options: ['Agent', 'Lead'],
                    admin: { width: '25%' },
                  },
                  { name: 'text', type: 'text', required: true },
                ],
              },
            ],
          },
          { name: 'agentBadges', label: 'Call screen badges', type: 'text', hasMany: true },
          { name: 'marquee', label: 'Moving words under the hero', type: 'text', hasMany: true },
        ]),
        sectionTab('At a glance', 'glance', [
          { name: 'tagline', type: 'text' },
          {
            type: 'row',
            fields: [
              { name: 'years', label: 'Years in AI', type: 'text' },
              { name: 'systemsLive', label: 'Systems live', type: 'text' },
              { name: 'contributions', type: 'text' },
            ],
          },
          {
            type: 'row',
            fields: [
              { name: 'nowBuilding', type: 'text' },
              { name: 'company', type: 'text' },
            ],
          },
        ]),
        sectionTab('Demo', 'demo', [
          {
            name: 'project',
            type: 'relationship',
            relationTo: 'projects',
            admin: { description: 'Its demo video, chapters and tags play on Home.' },
          },
        ]),
        sectionTab('Call flow', 'flow', [
          {
            name: 'steps',
            type: 'array',
            maxRows: 6,
            fields: [
              {
                type: 'row',
                fields: [
                  {
                    name: 'icon',
                    type: 'select',
                    required: true,
                    options: ['form', 'phone', 'mic', 'spark', 'speaker', 'database'],
                  },
                  { name: 'title', type: 'text', required: true },
                  { name: 'tag', type: 'text', required: true },
                ],
              },
            ],
          },
          { name: 'badges', type: 'text', hasMany: true },
        ]),
        sectionTab('How I work', 'process', [
          {
            name: 'steps',
            type: 'array',
            maxRows: 4,
            fields: [
              { name: 'title', type: 'text', required: true },
              { name: 'text', type: 'textarea', required: true },
            ],
          },
        ]),
        sectionTab('Tested', 'evals', [
          {
            type: 'row',
            fields: [
              { name: 'score', type: 'text', admin: { description: 'Example: 92%' } },
              { name: 'questions', type: 'number', min: 1, max: 200 },
              { name: 'passRate', label: 'Pass rate (%)', type: 'number', min: 0, max: 100 },
            ],
          },
          {
            name: 'bars',
            type: 'array',
            maxRows: 6,
            fields: [
              {
                type: 'row',
                fields: [
                  { name: 'label', type: 'text', required: true },
                  { name: 'value', label: 'Percent', type: 'number', required: true, min: 0, max: 100 },
                ],
              },
            ],
          },
          {
            name: 'failed',
            label: 'Failed question numbers',
            type: 'number',
            hasMany: true,
            admin: { description: 'Counted from 1; shown as outlined squares.' },
          },
        ]),
        sectionTab('All projects page', 'proof', [
          {
            name: 'numbers',
            label: 'Proof numbers',
            type: 'array',
            maxRows: 3,
            admin: { description: 'The row on top of All projects.' },
            fields: statFields,
          },
        ]),
      ],
    },
  ],
}
