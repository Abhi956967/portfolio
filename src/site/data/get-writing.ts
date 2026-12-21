import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { cache } from 'react'

import type { Writing as WritingDoc } from '@/studio/payload-types'

import type { Writing } from './content'
import { hasSlug, payload, readAs } from './payload'

/** A Studio writing document in the shape the site uses (exported for tests). */
export function toWriting(doc: WritingDoc): Writing {
  const project = typeof doc.project === 'object' && doc.project ? doc.project : null
  return {
    slug: doc.slug ?? '',
    title: doc.title,
    summary: doc.summary,
    kind: doc.kind,
    topic: doc.topic,
    minutes: doc.minutes,
    cover: doc.cover,
    date: doc.publishedAt.slice(0, 10),
    featured: Boolean(doc.featured),
    tags: doc.tags ?? null,
    project: project && { slug: project.slug ?? '', title: project.title },
    body: (doc.body as SerializedEditorState | null | undefined) ?? null,
    seo: { title: doc.seo?.title ?? undefined, description: doc.seo?.description ?? undefined },
  }
}

/** Published writing, newest first, without bodies (lists and cards never need them). */
export const getWriting = cache(async (): Promise<Writing[]> => {
  const client = await payload()
  const { docs } = await client.find({
    collection: 'writing',
    sort: '-publishedAt',
    where: hasSlug,
    pagination: false,
    depth: 1,
    select: { body: false },
    ...(await readAs()),
  })
  return docs.map((doc) => toWriting(doc as WritingDoc))
})

/** One published piece by its slug, with its body, or undefined. */
export const getWritingItem = cache(async (slug: string): Promise<Writing | undefined> => {
  const client = await payload()
  const { docs } = await client.find({
    collection: 'writing',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
    ...(await readAs()),
  })
  return docs[0] && toWriting(docs[0])
})
